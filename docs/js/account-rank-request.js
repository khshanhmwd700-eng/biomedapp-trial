/* Encyclopedia rank applications. The server supplies eligibility and owns all decisions. */
(()=>{'use strict';
 window.createBiomedRankRequest=({getSession,isCurrent,verify})=>{
 const mine=document.getElementById('brrank-mine'),queue=document.getElementById('brrank-owner');
 if(!mine||!queue)return null;
 const e=(p,s)=>p.querySelector(s),mp=e(mine,'[data-rank-status]'),mb=e(mine,'[data-rank-body]'),qp=e(queue,'[data-rank-status]'),qb=e(queue,'[data-rank-body]');
 const names={student:['طالب','Student'],contributor:['مساهم','Contributor'],reviewer:['مراجع علمي','Scientific reviewer'],editor:['محرر علمي','Scientific editor'],content_manager:['مدير المحتوى','Content manager'],super_admin:['المدير الرئيسي','Main administrator'],owner:['المالك','Owner']};
 const possible=new Set(['contributor','reviewer','editor','content_manager']);
 const statuses={pending:['قيد المراجعة','Pending review'],approved:['مقبول','Approved'],rejected:['مرفوض','Rejected'],cancelled:['ملغى','Cancelled'],withdrawn:['مسحوب','Withdrawn']};
 const tr=(ar,en)=>document.documentElement.lang?.startsWith('en')?en:ar;
 const local=(n,pair)=>{n.dataset.rankAr=pair[0];n.dataset.rankEn=pair[1];n.textContent=tr(...pair);return n;};
 const add=(p,t,value)=>{const n=document.createElement(t);if(value!==undefined)n.textContent=String(value);p.append(n);return n;};
 const label=(p,t,ar,en)=>local(add(p,t),[ar,en]);
 const button=(p,ar,en,fn)=>{const b=label(p,'button',ar,en);b.type='button';b.addEventListener('click',fn);return b;};
 const rank=(n,r)=>local(n,names[r]||['رتبة غير معروفة','Unknown rank']);
 const state=(n,r)=>local(n,statuses[r]||['حالة سابقة','Previous state']);
 const idOK=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
 const str=(x,len)=>typeof x==='string'&&[...x].length<=len;
 const date=x=>{const d=new Date(x);return typeof x==='string'&&!isNaN(d.getTime())?d.toISOString().slice(0,10):'—';};
 let gen=0,busy=false,loading=false;
 const active=(s,g)=>isCurrent(s)&&g===gen;
 const clear=()=>{gen++;busy=loading=false;mb.replaceChildren();qb.replaceChildren();mp.textContent=qp.textContent='';delete mp.dataset.rankAr;delete mp.dataset.rankEn;delete qp.dataset.rankAr;delete qp.dataset.rankEn;mine.hidden=queue.hidden=true;};
 const setDisabled=x=>{for(const panel of [mine,queue])for(const el of panel.querySelectorAll('button,select,textarea'))el.disabled=x;};
 const status=(n,ar,en)=>local(n,[ar,en]);
 async function rpc(s,g,cmd){
   await verify(s);if(!active(s,g))throw Error();
   const r=await s.client.rpc('biomedapp_rank_request_v2',{cmd});
   if(r.error||!active(s,g))throw Error();
   await verify(s);if(!active(s,g))throw Error();return r.data;
 }
 async function own(s,g){
   await verify(s);if(!active(s,g))throw Error();
   const r=await s.client.rpc('biomedapp_is_current_user_owner');
   if(r.error||!active(s,g)||typeof r.data!=='boolean')throw Error();return r.data;
 }
 async function aal2(s,g){
   if(!await own(s,g))return false;
   const a=await s.client.auth.mfa.getAuthenticatorAssuranceLevel();
   if(a.error||!active(s,g))throw Error();return a.data?.currentLevel==='aal2';
 }
 const rowOK=r=>r&&str(r.id,240)&&r.id.trim().length>0&&typeof r.requested_role==='string'&&str(r.requested_role,80)&&str(r.note,600)&&str(r.status,80)&&typeof r.created_at==='string';
 const mineOK=(d,s)=>d&&d.actor===s.id&&Object.hasOwn(names,d.current_role)&&typeof d.has_pending==='boolean'&&Array.isArray(d.eligible_roles)&&d.eligible_roles.every(x=>possible.has(x))&&new Set(d.eligible_roles).size===d.eligible_roles.length&&Array.isArray(d.requests)&&d.requests.every(rowOK);
 const queueOK=(d,s)=>d&&d.actor===s.id&&Array.isArray(d.requests)&&d.requests.every(r=>rowOK(r)&&idOK(r.user_id)&&r.user_id!==s.id&&str(r.full_name,200)&&str(r.email,320)&&str(r.university,400)&&str(r.current_role,80)&&typeof r.reviewable==='boolean'&&typeof r.can_approve==='boolean'&&(!r.reviewable||idOK(r.id))&&(!r.can_approve||(r.reviewable&&idOK(r.id))));
 function showRow(p,r){
   const item=add(p,'fieldset'),legend=add(item,'legend');rank(legend,r.requested_role);
   const st=add(item,'p');state(st,r.status);
   const t=add(item,'p');t.textContent=date(r.created_at);
   if(r.note)add(item,'p',r.note);
   return item;
 }
 function focusRequested(panel){
   if(location.hash!=='#'+panel.id)return;
   const raf=typeof requestAnimationFrame==='function'?requestAnimationFrame:f=>setTimeout(f,0);
   raf(()=>{if(!panel.hidden&&location.hash==='#'+panel.id)panel.scrollIntoView?.({block:'start'});});
 }
 function renderMine(s,g,d){
   if(!active(s,g)||!mineOK(d,s))throw Error();
   mine.hidden=false;mb.replaceChildren();
   const role=add(mb,'p');label(role,'strong','رتبتي الحالية: ','Current rank: ');rank(add(role,'span'),d.current_role);
   label(mb,'p','هذه الرتب للموسوعة فقط، ولا تمنح تكليفاً في فريق الجامعة. يُراجع المالك طلبك ولا تتغير رتبتك إلا بعد الاعتماد.','These are encyclopedia ranks only, not university team appointments. The owner reviews your request; your rank changes only after approval.');
   if(!d.has_pending&&d.requests.some(r=>r.status==='pending'))label(mb,'p','تظهر طلبات سابقة في السجل؛ لا تمنع إرسال طلب جديد مستوفٍ للشروط.','Previous applications are retained in history; they do not block a new eligible application.');
   if(d.eligible_roles.length&&!d.has_pending){
     const form=add(mb,'form'),field=add(form,'label');label(field,'span','الرتبة المطلوبة','Requested rank');
     const sel=add(field,'select');sel.required=true;for(const r of d.eligible_roles){const opt=add(sel,'option');opt.value=r;rank(opt,r);}
     const why=add(form,'label');label(why,'span','سبب الطلب ومؤهلاتك باختصار','Reason and qualifications (briefly)');
     const note=add(why,'textarea');note.rows=3;note.required=true;note.minLength=1;note.maxLength=600;
     const send=label(form,'button','إرسال طلب الرتبة','Submit rank application');send.type='submit';
     form.addEventListener('submit',async ev=>{
       ev.preventDefault();if(busy||!active(s,g)||!d.eligible_roles.includes(sel.value))return;
       const v=note.value.trim(),r=sel.value;
       if(!v||[...v].length>600){status(mp,'اكتب سبباً مختصراً للطلب.','Enter a brief reason for applying.');return;}
       if(!window.confirm(tr('إرسال الطلب للمالك؟ لا تتغير رتبتك الآن.','Send the application to the owner? Your rank will not change now.')))return;
       busy=true;setDisabled(true);
       try{
         const out=await rpc(s,g,{op:'submit',requested_role:r,note:v});
         if(out?.ok!==true||!idOK(out.id)||out.status!=='pending')throw Error();
         const fresh=await rpc(s,g,{op:'mine'});
         if(!mineOK(fresh,s)||!fresh.has_pending||!fresh.requests.some(x=>x.id===out.id&&x.status==='pending'&&x.requested_role===r))throw Error();
         renderMine(s,g,fresh);status(mp,'أُرسل الطلب وتأكد من الخادم. الحالة: قيد المراجعة.','Application confirmed by the server. Status: pending review.');
       }catch{if(active(s,g)){mb.replaceChildren();status(mp,'لم يتأكد الإرسال. حدّث الطلبات لمعرفة حالته قبل إعادة المحاولة.','Submission was not confirmed. Refresh applications to check before retrying.');}}
       finally{if(active(s,g)){busy=false;setDisabled(false);}}
     });
   }else if(d.has_pending)label(mb,'p','لديك طلب قيد المراجعة؛ انتظر القرار.','You already have a pending request. Await the decision.');
   else label(mb,'p','لا توجد رتبة إضافية مؤهلة للطلب حالياً.','No additional rank is currently eligible for application.');
   label(mb,'h3','طلباتي السابقة','My applications');
   if(!d.requests.length)label(mb,'p','لا توجد طلبات مسجلة.','No registered applications.');
   d.requests.forEach(r=>showRow(mb,r));
   focusRequested(mine);
 }
 function renderQueue(s,g,d){
   if(!active(s,g)||!queueOK(d,s))throw Error();
   queue.hidden=false;qb.replaceChildren();
   label(qb,'p','تُعرض طلبات الأعضاء هنا فقط للمالك بعد التحقق الثنائي. الموافقة تُطبّق الرتبة المؤهلة فقط؛ الرفض لا يغيّرها.','Member applications are listed only for the owner after two-factor authentication. Approval assigns an eligible rank only; rejection leaves the rank unchanged.');
   if(!d.requests.length)label(qb,'p','لا توجد طلبات مسجلة.','No registered applications.');
   for(const r of d.requests){
     const item=showRow(qb,r);add(item,'p',r.full_name||r.user_id);const email=add(item,'p',r.email);email.dir='ltr';if(r.university)add(item,'p',r.university);
     const before=add(item,'p');label(before,'strong','الرتبة الحالية: ','Current rank: ');rank(add(before,'span'),r.current_role);
     if(r.status!=='pending')continue;
     if(r.reviewable!==true){label(item,'p','هذا طلب سابق أو غير مستوفٍ للشروط؛ لا يمكن اعتماده بهذه الأداة.','This is a legacy or ineligible request and cannot be approved here.');continue;}
     if(r.can_approve!==true)label(item,'p','الطلب لم يعد مستوفياً لشروط الاعتماد؛ يمكنك رفضه فقط.','The application is no longer eligible for approval; you may reject it only.');
    for(const action of r.can_approve===true?['approve','reject']:['reject'])button(item,action==='approve'?'اعتماد الرتبة':'رفض الطلب',action==='approve'?'Approve rank':'Reject request',async()=>{
       if(busy||!active(s,g))return;
       const confirm=action==='approve'?tr('تأكيد اعتماد رتبة العضو المحدد؟','Confirm approving this member’s rank?')+(r.current_role==='student'?tr('\nتنبيه: ترقية رتبة الموسوعة قد تؤثر حالياً في بعض وظائف الطالب الجامعية وأهلية البحث. راجع الأهلية قبل الاعتماد.','\nCaution: promotion may currently affect some university student functions and research eligibility. Review eligibility before approval.'):''):tr('تأكيد رفض الطلب المحدد؟','Confirm rejecting this request?');
       if(!window.confirm(confirm))return;busy=true;setDisabled(true);
       try{
         if(!await aal2(s,g))throw Error();
         const expect=action==='approve'?'approved':'rejected';
         const out=await rpc(s,g,{op:action,id:r.id});
         if(out?.ok!==true||out.id!==r.id||out.status!==expect)throw Error();
         const fresh=await rpc(s,g,{op:'queue'});
         if(!queueOK(fresh,s)||!fresh.requests.some(x=>x.id===r.id&&x.status===expect))throw Error();
         renderQueue(s,g,fresh);status(qp,'حُفظ القرار وتأكدت الحالة من الخادم.','Decision saved and status confirmed by the server.');
       }catch{if(active(s,g)){qb.replaceChildren();status(qp,'لم يتأكد القرار. حدّث القائمة قبل تكراره.','The decision was not confirmed. Refresh before retrying.');}}
       finally{if(active(s,g)){busy=false;setDisabled(false);}}
     });
   }
   focusRequested(queue);
 }
 async function load(){
   const s=getSession();if(!s||busy)return;
   clear();const g=gen;loading=true;setDisabled(true);
   let owner;
   try{
     owner=await own(s,g);if(!active(s,g))return;
     if(owner){
       if(location.hash==='#brrank-mine')location.hash='#brrank-owner';
       queue.hidden=false;status(qp,'جارٍ التحقق من صلاحية المالك…','Checking owner access…');focusRequested(queue);
       if(!await aal2(s,g)){
         status(qp,'يلزم إكمال تحقق المالك لهذه الجلسة.','Complete owner verification for this session.');
         const a=label(qb,'a','فتح إدارة المالك للتحقق','Open owner administration to verify');a.href='#owner-tools';a.addEventListener('click',()=>document.querySelector('[data-role-target="owner-tools"]')?.click());return;
       }
       renderQueue(s,g,await rpc(s,g,{op:'queue'}));status(qp,'قائمة الطلبات مؤكدة من الخادم.','Application list confirmed by the server.');
     }else{
       mine.hidden=false;status(mp,'جارٍ قراءة أهلية الرتب والطلبات…','Checking rank eligibility and applications…');focusRequested(mine);
       renderMine(s,g,await rpc(s,g,{op:'mine'}));status(mp,'حالة الرتبة والطلبات مؤكدة من الخادم.','Rank and application status confirmed by the server.');
     }
   }catch{
     if(active(s,g)){
       if(owner===true){queue.hidden=false;qb.replaceChildren();status(qp,'تعذّر التحقق من الطلبات؛ لم تُفتح أي صلاحية. حدّث القائمة لاحقاً.','Applications could not be verified; no permissions were opened. Refresh later.');}
       else{mine.hidden=false;mb.replaceChildren();status(mp,'خدمة طلب الرتبة غير متاحة الآن أو تعذّر التحقق من حسابك. حدّث الحالة لاحقاً.','Rank applications are unavailable or your account could not be verified. Refresh later.');focusRequested(mine);}
     }
   }finally{if(active(s,g)){loading=false;setDisabled(false);}}
 }
 for(const panel of [mine,queue]){
   panel.querySelector('[data-rank-refresh]').addEventListener('click',()=>{if(!busy&&!loading)void load();});
 }
 window.addEventListener('biomed:account-language',()=>{
   for(const panel of [mine,queue])for(const n of panel.querySelectorAll('[data-rank-ar][data-rank-en]'))n.textContent=tr(n.dataset.rankAr,n.dataset.rankEn);
 });
 return {load,clear};
 };
})();
