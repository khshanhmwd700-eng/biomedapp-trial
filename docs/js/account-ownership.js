(()=>{
'use strict';
window.createBiomedOwnership=({getSession,isCurrent,verify,ownerFactors,verifyOwnerFactor,ownerFactorStatus,enrollOwnerFactor,cancelOwnerPending})=>{
 const e=x=>document.getElementById('boc-'+x),panel=e('panel');if(!panel)return null;
 const uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
 const sha=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
 const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
 let epoch=0,busy=false,profile=null,identities=[],setupSecretNode=null;
 const eraseSetup=()=>{if(setupSecretNode)setupSecretNode.textContent='';setupSecretNode=null;};
 const stateLabel=s=>tr(({pending:'بانتظار الموافقة',verified:'موثقة',withdrawn:'مسحوبة',unavailable:'غير متاحة',declared:'مرتبط بالمشروع',declare_ready:'جاهز للربط',agreed:'موافق',valid:'سارية',issue_ready:'جاهزة للإصدار',issued:'صادرة',revoked:'ملغاة'})[s]||'غير متاحة',({pending:'Pending',verified:'Verified',withdrawn:'Withdrawn',unavailable:'Unavailable',declared:'Linked',declare_ready:'Ready to link',agreed:'Agreed',valid:'Valid',issue_ready:'Ready to issue',issued:'Issued',revoked:'Revoked'})[s]||'Unavailable');
 const live=(s,g)=>g===epoch&&isCurrent(s);
 const say=t=>e('status').textContent=t;
 const node=(p,tag,t)=>{const a=document.createElement(tag);if(t)a.textContent=t;p.append(a);return a;};
 const read='biomedapp_project_ownership_list_v1',individual='biomedapp_project_ownership_v1',group='biomedapp_group_ownership_v1';
 async function rpc(s,g,name,cmd){await verify(s);if(!live(s,g))throw Error();const r=await s.client.rpc(name,{cmd});if(!live(s,g)||r.error||r.data===null)throw Error();return r.data;}
 async function list(s,g,kind,extras={}){const data=await rpc(s,g,read,{kind,...extras});if(data.actor!==s.id||data.kind!==kind||!Array.isArray(data.items)||data.items.length>50||data.items.some(x=>!uuid(x.id)))throw Error();return data;}
 function label(){e('title').textContent=tr('ملكية المشاريع والشهادات','Project ownership and certificates');e('refresh').textContent=tr('عرض السجلات','View records');}
 function clear(){eraseSetup();epoch++;busy=false;profile=null;identities=[];e('records').replaceChildren();e('refresh').disabled=false;label();say(tr('سجّل الدخول أولاً.','Sign in first.'));panel.hidden=true;}
 function button(p,label,fn){const b=node(p,'button',label);b.type='button';b.addEventListener('click',fn);return b;}
 function check(p,t){const l=node(p,'label'),c=node(l,'input');c.type='checkbox';node(l,'span',t);return c;}
 function input(p,t,max){const l=node(p,'label',t),i=node(l,'input');i.type='text';i.maxLength=max;return i;}
 function row(parent,text){const l=node(parent,'div');node(l,'p',text);return l;}
 function identityPick(parent){const label=node(parent,'label',tr('الهوية الموثقة','Verified identity')),sel=node(label,'select');for(const it of identities.filter(x=>x.state==='verified'&&uuid(x.identity)))node(sel,'option',it.declared_name).value=it.identity;return sel;}
 async function action(s,g,fn,expected,after){
  if(busy||!live(s,g))return;busy=true;say(tr('جارٍ التحقق من الخادم…','Checking with the server…'));
  try{const result=await fn();if(!live(s,g)||!result||result.state!==expected)throw Error();say(tr('استلم الخادم الإجراء. أعد عرض السجلات للتأكد من الحالة.','The server acknowledged the action. Refresh records to confirm state.'));if(after)await after(result);}
  catch{if(live(s,g))say(tr('لم يتأكد الإجراء. لا تفترض نجاحه؛ أعد عرض السجلات.','Action not confirmed. Refresh records before retrying.'));}
  finally{if(live(s,g))busy=false;}
 }
 function projectCertificate(p,s,g,x){
  button(p,tr('عرض الشهادة','View certificate'),()=>action(s,g,()=>rpc(s,g,individual,{op:'mine',certificate:x.id}),'valid',result=>{
   if(!sha(result.original_sha256)||result.legal_patent!==false||!uuid(result.verification)||!live(s,g))throw Error();
   const box=node(p,'section');node(box,'h3',tr('إقرار إيداع مشروع','Project deposit record'));
   for(const v of [result.verified_name,result.university,result.project_title,result.original_sha256,result.deposited_at,result.verification])node(box,'p',String(v||''));
   node(box,'p',tr('إقرار تعليمي؛ ليس براءة اختراع أو اعتماداً أكاديمياً.','Educational record; not a patent or academic accreditation.'));
  }));
 }
 async function student(s,g,root){
  const first=await list(s,g,'identity');identities=first.items;const block=node(root,'section');node(block,'h3',tr('الهوية الجامعية الموثقة','Verified university identity'));
  if(!identities.length){const name=input(block,tr('الاسم الحقيقي المتوقع مطابقته مع الدليل الجامعي','Name to be checked against university evidence'),100);
   const agree=check(block,tr('أوافق على إرسال الاسم إلى المالك للتحقق من الهوية الجامعية.','I consent to sharing this name with the owner for identity verification.'));
   button(block,tr('طلب التحقق','Request verification'),()=>{const n=name.value.trim();if(agree.checked&&n.length>=2)void action(s,g,()=>rpc(s,g,individual,{op:'identity_consent',name:n,consent:true}),'identity_pending');});
  }
  for(const x of identities){const r=row(block,x.declared_name+' / '+stateLabel(x.state));if(x.state!=='withdrawn')button(r,tr('سحب الموافقة','Withdraw consent'),()=>void action(s,g,()=>rpc(s,g,individual,{op:'identity_withdraw',consent_id:x.id}),'withdrawn'));}
  const deposits=await list(s,g,'deposits');const dp=node(root,'section');node(dp,'h3',tr('إيداعات المشاريع المفحوصة','Scanned project deposits'));
  for(const x of deposits.items){if(!sha(x.original_sha256))continue;const r=row(dp,(x.title||tr('إيداع','Deposit'))+' / '+x.original_sha256);
   if(x.state==='declare_ready'&&identities.some(y=>y.state==='verified')){const title=input(r,tr('عنوان المشروع','Project title'),180),sel=identityPick(r);
    button(r,tr('ربط الإيداع بالهوية','Link deposit to identity'),()=>{if(uuid(sel.value)&&title.value.trim().length>=2)void action(s,g,()=>rpc(s,g,individual,{op:'declare',job:x.id,identity:sel.value,title:title.value.trim()}),'declared_held');});}
   if(x.state==='declared'){button(r,tr('اقتراح المشاركين في ملكية المشروع','Propose project contributors'),async()=>{
    if(busy||!live(s,g))return;busy=true;try{const data=await list(s,g,'group_members',{job:x.id});if(!live(s,g))return;const box=node(r,'fieldset');node(box,'legend',tr('اختَر المؤلفين الفعليين فقط. لا يستطيع أي شخص الموافقة عنهم.','Select actual authors only. No person can consent for another.'));
    const picks=[];for(const m of data.items){const c=check(box,m.display_name);c.checked=m.self===true;c.disabled=m.self===true;picks.push([m.id,c]);}
    button(box,tr('إرسال دعوات الموافقة','Send consent invitations'),()=>{const members=picks.filter(([,c])=>c.checked).map(([v])=>v);if(members.length>=2)void action(s,g,()=>rpc(s,g,group,{op:'propose',job:x.id,members}),'pending_unanimous_consent');});
    }catch{if(live(s,g))say(tr('لم تتأكد قائمة الفريق.','Team roster not confirmed.'));}finally{if(live(s,g))busy=false;}
   });}
  }
  const certs=await list(s,g,'certificates');const cp=node(root,'section');node(cp,'h3',tr('شهاداتي الفردية','My individual records'));for(const x of certs.items){const r=row(cp,x.title+' / '+stateLabel(x.state));if(x.state==='valid')projectCertificate(r,s,g,x);}
  const invites=await rpc(s,g,group,{op:'invitations'});if(!Array.isArray(invites)||invites.length>50||invites.some(x=>!uuid(x.proposal)||!sha(x.original_sha256)))throw Error();
  const gp=node(root,'section');node(gp,'h3',tr('مساهماتي الجماعية','My group contributions'));
  for(const x of invites){const r=row(gp,x.title+' / '+x.original_sha256+' / '+stateLabel(x.state));
   if(x.state==='pending'&&identities.some(y=>y.state==='verified')){const sel=identityPick(r),c=check(r,tr('أنا مؤلف مشارك وأوافق على عرض اسمي الموثق وأسماء المجموعة لأصحاب الشهادة فقط.','I am a contributor and consent to verified names being shown only to the certificate participants.'));
    button(r,tr('الموافقة على المشاركة','Confirm contribution'),()=>{if(c.checked&&uuid(sel.value))void action(s,g,()=>rpc(s,g,group,{op:'agree',proposal:x.proposal,identity:sel.value,share_names:true}),'agreed');});}
   if(x.state!=='withdrawn')button(r,tr('سحب مشاركتي','Withdraw my consent'),()=>void action(s,g,()=>rpc(s,g,group,{op:'withdraw',proposal:x.proposal}),'withdrawn'));
   if(x.state==='agreed')button(r,tr('عرض الشهادة الجماعية','View group record'),()=>void action(s,g,()=>rpc(s,g,group,{op:'mine',proposal:x.proposal}),'valid',v=>{if(!sha(v.original_sha256)||!uuid(v.verification)||!Array.isArray(v.participants)||v.legal_patent!==false||!live(s,g))throw Error();const box=node(r,'section');node(box,'h3',v.title);for(const n of v.participants)node(box,'p',String(n.name)+' / '+String(n.university));for(const q of [v.original_sha256,v.deposited_at,v.verification])node(box,'p',String(q));node(box,'p',tr('إقرار تعليمي وليس براءة اختراع أو اعتماداً أكاديمياً.','Educational record, not a patent or academic accreditation.'));}));
  }
 }
 async function owner(s,g,root){
  const pending=await list(s,g,'identity_review');const box=node(root,'section');node(box,'h3',tr('التحقق من الهوية بموافقة الطالب','Consented identity review'));
  for(const x of pending.items){const r=row(box,x.declared_name+' / '+x.university),n=input(r,tr('الاسم بعد مطابقة دليل حقيقي','Name after actual evidence verification'),100),evidence=input(r,tr('معرّف الدليل الداخلي الموثق، لا ترفع وثيقة هنا','Verified internal evidence reference, do not upload documents here'),80),c=check(r,tr('تحققت من الدليل الحقيقي بنفسي.','I independently checked the actual evidence.'));
   button(r,tr('اعتماد الهوية','Verify identity'),()=>{if(c.checked&&n.value.trim()===x.declared_name&&/^[A-Za-z0-9_-]{12,80}$/.test(evidence.value))void action(s,g,()=>rpc(s,g,individual,{op:'identity_verify',consent_id:x.id,verified_name:n.value.trim(),evidence_ref:evidence.value}),'identity_verified');});}
  for(const [kind,route] of [['issue_review',individual],['group_review',group]]){const data=await list(s,g,kind),p=node(root,'section');node(p,'h3',kind==='group_review'?tr('الشهادات الجماعية','Group certificates'):tr('شهادات المشاريع الفردية','Individual project certificates'));
   for(const x of data.items){const r=row(p,x.id+' / '+stateLabel(x.state));
    if(x.state==='issue_ready')button(r,tr('إصدار بعد الاعتماد','Issue approved record'),()=>void action(s,g,()=>rpc(s,g,route,{op:'issue',[kind==='group_review'?'proposal':'share']:x.id}),'issued'));
    if(uuid(x.certificate))button(r,tr('إلغاء الشهادة','Revoke certificate'),()=>{if(window.confirm(tr('تأكيد إلغاء هذه الشهادة؟','Revoke this certificate?')))void action(s,g,()=>rpc(s,g,route,{op:'revoke',certificate:x.certificate}),'revoked');});}
  }
 }
 async function load(){const s=getSession();if(!s||busy)return;const g=++epoch;busy=true;eraseSetup();panel.hidden=false;label();e('records').replaceChildren();say(tr('جارٍ قراءة صلاحيات الشهادات…','Reading certificate permissions…'));
  const root=document.createElement('div');let rendered=false;
  try{await student(s,g,root);rendered=true;}catch{}
  if(!rendered&&live(s,g)){root.replaceChildren();try{await owner(s,g,root);rendered=true;}catch{}}
  if(!rendered&&live(s,g)&&typeof ownerFactorStatus==='function'&&typeof enrollOwnerFactor==='function'){
   try{
    const status=await ownerFactorStatus(s);
    if(live(s,g)&&status?.owner===true&&Array.isArray(status.verified)&&status.verified.length===0&&Array.isArray(status.pending)){
     root.replaceChildren();
     const intro=tr('لحماية حساب المالك، فعّل التحقق الثنائي بتطبيق المصادقة. لا تشارك مفتاح الإعداد أو الرمز مع أي شخص.','Protect the owner account using an authenticator app. Never share the setup key or code.');
     node(root,'p',intro);
     if(status.pending.length){
      for(const v of status.pending.filter(uuid))button(root,tr('إلغاء إعداد غير مكتمل','Cancel unfinished setup'),async()=>{
       if(!live(s,g)||busy||!window.confirm(tr('إلغاء إعداد غير موثق فقط؟','Cancel only this unverified setup?')))return;busy=true;
       try{if(await cancelOwnerPending(s,v)&&live(s,g)){busy=false;await load();return;}}catch{}finally{if(live(s,g)){busy=false;say(tr('لم يتأكد إلغاء الإعداد.','Setup cancellation not confirmed.'));}}
      });
     } else {
      button(root,tr('إنشاء مفتاح التحقق الثنائي','Create authenticator setup key'),async()=>{
       if(!live(s,g)||busy||!window.confirm(tr('سيُنشئ هذا إعداد تحقق ثنائي لحساب المالك. هل تريد المتابعة؟','Create a two-factor setup for the owner account?')))return;busy=true;
       try{
        const setup=await enrollOwnerFactor(s);if(!live(s,g)||!uuid(setup?.id)||typeof setup.secret!=='string')throw Error();
        root.replaceChildren();node(root,'p',tr('افتح تطبيق المصادقة، واختر إضافة حساب باسم BIOMEDAPP ثم أدخل مفتاح الإعداد الظاهر هنا.','In your authenticator app, add BIOMEDAPP using the setup key shown here.'));
        const keyNode=node(root,'code',setup.secret);setupSecretNode=keyNode;setup.secret='';
        button(root,tr('نسخ مفتاح الإعداد','Copy setup key'),async()=>{if(!live(s,g))return;try{await navigator.clipboard.writeText(keyNode.textContent);say(tr('تم النسخ. لا ترسل المفتاح لأي شخص.','Copied. Do not send this key to anyone.'));}catch{say(tr('انسخ المفتاح يدوياً.','Copy the key manually.'));}});
        const code=input(root,tr('رمز تطبيق المصادقة المكوّن من ٦ أرقام','Six-digit authenticator code'),6);code.inputMode='numeric';code.autocomplete='one-time-code';code.type='password';
        button(root,tr('تأكيد التحقق الثنائي','Confirm two-factor authentication'),async()=>{if(busy||!live(s,g)||!/^\d{6}$/.test(code.value))return;const value=code.value;code.value='';busy=true;try{if(await verifyOwnerFactor(s,setup.id,value)&&live(s,g)){keyNode.textContent='';root.replaceChildren();node(root,'p',tr('تأكد التحقق الثنائي من خدمة الحساب. قد تبقى واجهات الاعتماد مقفلة للاختبار.','Two-factor authentication verified by Auth. Approval interfaces may remain closed for testing.'));say(tr('التحقق الثنائي ناجح.','Two-factor verification succeeded.'));return;}}catch{if(live(s,g))say(tr('لم يتأكد الرمز. جرّب الرمز الحالي من تطبيق المصادقة.','Code not confirmed. Try the current authenticator code.'));}finally{if(live(s,g))busy=false;}});
        button(root,tr('إلغاء الإعداد غير المكتمل','Cancel unfinished setup'),async()=>{if(!live(s,g)||busy||!window.confirm(tr('إلغاء إعداد غير موثق؟','Cancel unverified setup?')))return;busy=true;try{if(await cancelOwnerPending(s,setup.id)&&live(s,g)){keyNode.textContent='';busy=false;await load();return;}}catch{}finally{if(live(s,g)){busy=false;say(tr('لم يتأكد إلغاء الإعداد.','Setup cancellation not confirmed.'));}}});
       }catch{if(live(s,g))say(tr('لم يتأكد إنشاء مفتاح الإعداد. أعد عرض السجلات قبل المحاولة.','Setup key not confirmed. Refresh before retrying.'));}finally{if(live(s,g))busy=false;}
      });
     }
     e('records').replaceChildren(root);say(tr('لا يوجد تحقق ثنائي موثق لحساب المالك.','No verified two-factor authentication for this owner account.'));busy=false;return;
    }
   }catch{}
  }
  if(!rendered&&live(s,g)&&typeof ownerFactors==='function'&&typeof verifyOwnerFactor==='function'){
   try{const factors=await ownerFactors(s);if(live(s,g)&&Array.isArray(factors)&&factors.length){root.replaceChildren();let sel=node(root,'select');factors.forEach((v,i)=>{if(uuid(v))node(sel,'option',tr('تطبيق التحقق ','Authenticator ')+(i+1)).value=v;});
    const code=input(root,tr('رمز تطبيق التحقق (٦ أرقام)','Authenticator code (6 digits)'),6);code.inputMode='numeric';code.autocomplete='one-time-code';code.type='password';
    button(root,tr('تأكيد التحقق الثنائي','Confirm two-factor authentication'),async()=>{if(busy||!live(s,g)||!factors.includes(sel.value)||!/^\d{6}$/.test(code.value))return;const value=code.value;code.value='';busy=true;try{if(await verifyOwnerFactor(s,sel.value,value)&&live(s,g)){root.replaceChildren();node(root,'p',tr('تأكد التحقق الثنائي من خدمة الحساب. اضغط عرض السجلات مرة أخرى.','Two-factor authentication verified by Auth. Select View records again.'));say(tr('التحقق الثنائي ناجح.','Two-factor verification succeeded.'));return;}}catch{}finally{if(live(s,g)){busy=false;say(tr('لم يتأكد التحقق الثنائي من الخادم.','Two-factor authentication not confirmed by server.'));}}});
    e('records').replaceChildren(root);say(tr('المالك: أكمل التحقق الثنائي لعرض سجلات الاعتماد.','Owner: complete two-factor verification to view approval records.'));busy=false;return;}}
   catch{}
  }
  if(live(s,g)){if(rendered){e('records').replaceChildren(root);say(tr('قُرئت السجلات الحالية من الخادم.','Current records read from server.'));}else say(tr('نظام الشهادات غير متاح لهذا الحساب حالياً.','Certificate records are not available to this account.'));busy=false;}
 }
 e('refresh').addEventListener('click',load);return {clear,load:()=>{panel.hidden=false;label();say(tr('اضغط لعرض سجلات الملكية الخاصة بك.','Select to view your ownership records.'));}};
};
})();
