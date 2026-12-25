(()=>{
'use strict';
window.createBiomedResearchReview=({getSession,isCurrent,verify})=>{
 const e=k=>document.getElementById('brr-'+k),panel=e('panel');if(!panel)return null;
 const U=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i,H=/^[a-f0-9]{64}$/,uuid=x=>typeof x==='string'&&U.test(x);
 const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
 const names={consent_required:['الموافقة مطلوبة','Consent required'],consented:['بانتظار تعيين مراجع','Awaiting reviewer assignment'],review_pending:['بانتظار المراجعة','Review pending'],reviewed:['راجعه المختص','Reviewer checked'],eligible_metadata_only:['تم اعتماد الأهلية؛ تحقق من شروط الرفع المنفصلة','Eligibility approved; check separate upload conditions'],share_ready:['اكتمل الفحص، ولا يُنشر الملف تلقائياً','Scan complete; not automatically published'],approve:['مراجعة مؤيدة','Review approved'],reject:['مراجعة مرفوضة','Review rejected'],closed:['مغلق','Closed'],valid:['ساري','Valid'],revoked_or_unavailable:['ملغى أو غير متاح','Revoked or unavailable']};
 const label=s=>names[s]?tr(...names[s]):tr('غير متاح','Unavailable');
 const node=(p,tag,t)=>{const a=document.createElement(tag);if(t)a.textContent=t;p.append(a);return a;};
 const button=(p,t,fn)=>{const b=node(p,'button',t);b.type='button';b.addEventListener('click',fn);return b;};
 const check=(p,t)=>{const l=node(p,'label'),c=node(l,'input');c.type='checkbox';node(l,'span',t);return c;};
 let gen=0,busy=false,urls=[];
 const valid=(s,g)=>g===gen&&isCurrent(s);
 const say=t=>e('status').textContent=t;
 const clearUrls=()=>{urls.forEach(x=>URL.revokeObjectURL(x));urls=[];};
 function labels(){e('title').textContent=tr('أهلية تقديم البحث','Research eligibility');e('refresh').textContent=tr('عرض السجلات','View records');}
 function clear(){gen++;busy=false;clearUrls();e('rows').replaceChildren();panel.hidden=true;labels();say('');}
 async function rpc(s,g,name,cmd){await verify(s);if(!valid(s,g))throw Error();const r=await s.client.rpc(name,{cmd});if(!valid(s,g)||r.error||r.data===null)throw Error();return r.data;}
 async function act(s,g,fn,state,after){if(busy||!valid(s,g))return;busy=true;say(tr('جارٍ التحقق من الخادم…','Checking with server…'));
 try{const x=await fn();if(!valid(s,g)||x?.state!==state)throw Error();if(after)await after(x);else{busy=false;await load();return;}}
 catch{if(valid(s,g))say(tr('لم يتأكد الإجراء. أعد عرض السجلات قبل المحاولة مجدداً.','Not confirmed. Refresh records before retrying.'));}
 finally{if(valid(s,g))busy=false;}}
 const elist='biomedapp_research_eligibility_list_v1',erpc='biomedapp_research_eligibility_v1';
 async function eligibility(root,s,g,op='list'){
  const v=await rpc(s,g,elist,{op});if(v.actor!==s.id||!['student','reviewer','owner'].includes(v.mode)||(op==='mine_list'&&v.mode!=='student')||!Array.isArray(v.items)||v.items.length>40||!Array.isArray(v.reviewers)||v.reviewers.length>40||v.items.some(x=>!uuid(x.membership)))throw Error();
  node(root,'h3',v.mode==='student'?tr('أهلية بحثي الشخصي','My research eligibility'):v.mode==='reviewer'?tr('طلبات الأهلية المسندة إليّ كمراجع','Assigned research eligibility reviews'):tr('إدارة أهلية تقديم البحث','Manage research eligibility'));
  if(!v.items.length)node(root,'p',v.mode==='student'?tr('لا توجد عضوية جامعية مؤكدة تستوفي شروط الأهلية حالياً. سجّل انتسابك وانضم إلى فريق إن أمكن.','No confirmed university membership currently meets eligibility conditions. Verify affiliation and join a team if available.'):tr('لا توجد سجلات أهلية متاحة للمراجعة حالياً.','No eligibility records are currently available for review.'));
  for(const x of v.items){
   const item=node(root,'fieldset');node(item,'legend',v.mode==='student'?String(x.team)+' / '+String(x.season):String(x.name));node(item,'p',label(x.state));
   if(v.mode==='student'){
    if(x.state==='consent_required'){const c=check(item,tr('أوافق على طلب التحقق من أهليتي للمراجعة؛ هذا لا ينشر بحثي.','I consent to eligibility review; this does not publish my research.'));
     button(item,tr('طلب مراجعة الأهلية','Request eligibility review'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,erpc,{op:'consent',membership_id:x.membership,consent:true}),'consented');});}
    else if(['consented','review_pending','reviewed','eligible_metadata_only'].includes(x.state))button(item,tr('سحب الموافقة وإغلاق الأهلية','Withdraw consent and close eligibility'),()=>{if(window.confirm(tr('تأكيد سحب الموافقة؟','Confirm withdrawal?')))void act(s,g,()=>rpc(s,g,erpc,{op:'withdraw',membership_id:x.membership}),'closed');});
   }else if(uuid(x.subject)){
    if(v.mode==='owner'&&x.state==='consented'){
     const reviewers=v.reviewers.filter(r=>uuid(r.id)&&r.id!==x.subject&&r.id!==s.id);
     if(reviewers.length){const sel=node(item,'select');sel.setAttribute('aria-label',tr('المراجع المستقل','Independent reviewer'));for(const r of reviewers)node(sel,'option',String(r.name)+' / '+String(r.role)).value=r.id;
     button(item,tr('تعيين مراجع مستقل','Assign independent reviewer'),()=>{if(uuid(sel.value)&&reviewers.some(r=>r.id===sel.value))void act(s,g,()=>rpc(s,g,erpc,{op:'assign',membership_id:x.membership,subject_id:x.subject,reviewer_id:sel.value}),'review_pending');});}
     else node(item,'p',tr('لا يوجد مراجع مستقل مؤهل متاح حالياً.','No eligible independent reviewer available right now.'));
    }
    if(v.mode==='reviewer'&&x.state==='review_pending'&&x.reviewer===s.id){const c=check(item,tr('تحققت من أهلية الطالب وعضويته، وليس محتوى ملف لم يُرفع بعد.','I checked student eligibility and membership, not any unuploaded document.'));
     button(item,tr('تأكيد مراجعة الأهلية','Confirm eligibility review'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,erpc,{op:'review',membership_id:x.membership,subject_id:x.subject}),'reviewed');});}
    if(v.mode==='owner'&&x.state==='reviewed'){const c=check(item,tr('راجعت تحقق الأهلية، وأعلم أن الرفع والفحص منفصلان.','I checked eligibility; upload and scanning are separately gated.'));
     button(item,tr('اعتماد الأهلية','Approve eligibility'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,erpc,{op:'approve',membership_id:x.membership,subject_id:x.subject}),'eligible_metadata_only');});}
    if(v.mode==='owner')button(item,tr('إلغاء أهلية الطالب','Revoke eligibility'),()=>{if(window.confirm(tr('تأكيد إلغاء الأهلية؟','Confirm revocation?')))void act(s,g,()=>rpc(s,g,erpc,{op:'revoke',membership_id:x.membership,subject_id:x.subject}),'closed');});
   }
  }return v.mode;
 }
 async function load(){const s=getSession();if(!s||busy)return;const g=++gen;busy=true;clearUrls();panel.hidden=true;labels();e('rows').replaceChildren();say(tr('جارٍ قراءة السجلات…','Reading records…'));
 const root=document.createElement('div');let mode,confirmed=false;
 try{mode=await eligibility(root,s,g,'list');confirmed=true;}catch{}
 if(valid(s,g)&&mode!=='student'&&mode!=='owner'){try{await eligibility(root,s,g,'mine_list');confirmed=true;}catch{}}
 if(!confirmed){if(valid(s,g)){panel.hidden=true;say(tr('لم تتأكد صلاحيات الأهلية.','Eligibility authorization was not confirmed.'));busy=false;}return;}
 if(valid(s,g))node(root,'p',tr('هذه أهلية تقديم البحث فقط. تحقق من شروط الرفع والموافقة على المعالجة في قسم رفع البحث الخاص.','Eligibility only. Check upload conditions and processing consent in Private research upload.'));
 if(valid(s,g)){panel.hidden=false;e('rows').replaceChildren(root);say(tr('قُرئت الأهلية من الخادم.','Eligibility read from server.'));busy=false;}
 }
 e('refresh').addEventListener('click',load);clear();return{clear,load};
};
})();
