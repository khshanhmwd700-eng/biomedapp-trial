(()=>{
'use strict';
window.createBiomedResearchReview=({getSession,isCurrent,verify})=>{
 const e=k=>document.getElementById('brr-'+k),panel=e('panel');if(!panel)return null;
 const U=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i,H=/^[a-f0-9]{64}$/,uuid=x=>typeof x==='string'&&U.test(x);
 const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
 const names={consent_required:['الموافقة مطلوبة','Consent required'],consented:['بانتظار تعيين مراجع','Awaiting reviewer assignment'],review_pending:['بانتظار المراجعة','Review pending'],reviewed:['راجعه المختص','Reviewer checked'],eligible_metadata_only:['تم اعتماد الأهلية فقط، لم يُفتح الرفع','Eligibility approved only; upload remains gated'],share_ready:['جاهز للمشاركة بعد الفحص','Scanned, ready to share'],approve:['مراجعة مؤيدة','Review approved'],reject:['مراجعة مرفوضة','Review rejected'],closed:['مغلق','Closed'],valid:['ساري','Valid'],revoked_or_unavailable:['ملغى أو غير متاح','Revoked or unavailable']};
 const label=s=>names[s]?tr(...names[s]):tr('غير متاح','Unavailable');
 const node=(p,tag,t)=>{const a=document.createElement(tag);if(t)a.textContent=t;p.append(a);return a;};
 const button=(p,t,fn)=>{const b=node(p,'button',t);b.type='button';b.addEventListener('click',fn);return b;};
 const check=(p,t)=>{const l=node(p,'label'),c=node(l,'input');c.type='checkbox';node(l,'span',t);return c;};
 let gen=0,busy=false,urls=[];
 const valid=(s,g)=>g===gen&&isCurrent(s);
 const say=t=>e('status').textContent=t;
 const clearUrls=()=>{urls.forEach(x=>URL.revokeObjectURL(x));urls=[];};
 function labels(){e('title').textContent=tr('أهلية البحث ومراجعة الملفات','Research eligibility and document review');e('refresh').textContent=tr('عرض السجلات','View records');}
 function clear(){gen++;busy=false;clearUrls();e('rows').replaceChildren();panel.hidden=true;labels();say('');}
 async function rpc(s,g,name,cmd){await verify(s);if(!valid(s,g))throw Error();const r=await s.client.rpc(name,{cmd});if(!valid(s,g)||r.error||r.data===null)throw Error();return r.data;}
 async function act(s,g,fn,state,after){if(busy||!valid(s,g))return;busy=true;say(tr('جارٍ التحقق من الخادم…','Checking with server…'));
 try{const x=await fn();if(!valid(s,g)||x?.state!==state)throw Error();if(after)await after(x);else{busy=false;await load();return;}}
 catch{if(valid(s,g))say(tr('لم يتأكد الإجراء. أعد عرض السجلات قبل المحاولة مجدداً.','Not confirmed. Refresh records before retrying.'));}
 finally{if(valid(s,g))busy=false;}}
 const elist='biomedapp_research_eligibility_list_v1',erpc='biomedapp_research_eligibility_v1',dlist='biomedapp_ordinary_document_list_v1',drpc='biomedapp_ordinary_document_v1';
 async function eligibility(root,s,g){
  const v=await rpc(s,g,elist,{op:'list'});if(v.actor!==s.id||!['student','reviewer','owner'].includes(v.mode)||!Array.isArray(v.items)||v.items.length>40||!Array.isArray(v.reviewers)||v.reviewers.length>40||v.items.some(x=>!uuid(x.membership)))throw Error();
  node(root,'h3',tr('أهلية تقديم البحث','Research eligibility'));
  for(const x of v.items){
   const item=node(root,'fieldset');node(item,'legend',v.mode==='student'?String(x.team)+' / '+String(x.season):String(x.name));node(item,'p',label(x.state));
   if(v.mode==='student'){
    if(x.state==='consent_required'){const c=check(item,tr('أوافق على طلب التحقق من أهليتي للمراجعة؛ هذا لا ينشر بحثي.','I consent to eligibility review; this does not publish my research.'));
     button(item,tr('طلب مراجعة الأهلية','Request eligibility review'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,erpc,{op:'consent',membership_id:x.membership,consent:true}),'consented');});}
    else if(['consented','review_pending','reviewed','eligible_metadata_only'].includes(x.state))button(item,tr('سحب الموافقة وإغلاق الأهلية','Withdraw consent and close eligibility'),()=>{if(window.confirm(tr('تأكيد سحب الموافقة؟','Confirm withdrawal?')))void act(s,g,()=>rpc(s,g,erpc,{op:'withdraw',membership_id:x.membership}),'closed');});
   }else if(uuid(x.subject)){
    if(v.mode==='owner'&&x.state==='consented'){
     const sel=node(item,'select');for(const r of v.reviewers)if(uuid(r.id)&&r.id!==x.subject&&r.id!==s.id)node(sel,'option',String(r.name)+' / '+String(r.role)).value=r.id;
     button(item,tr('تعيين مراجع مستقل','Assign independent reviewer'),()=>{if(uuid(sel.value)&&v.reviewers.some(r=>r.id===sel.value))void act(s,g,()=>rpc(s,g,erpc,{op:'assign',membership_id:x.membership,subject_id:x.subject,reviewer_id:sel.value}),'review_pending');});
    }
    if(v.mode==='reviewer'&&x.state==='review_pending'&&x.reviewer===s.id){const c=check(item,tr('تحققت من أهلية الطالب وعضويته، وليس محتوى ملف لم يُرفع بعد.','I checked student eligibility and membership, not any unuploaded document.'));
     button(item,tr('تأكيد مراجعة الأهلية','Confirm eligibility review'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,erpc,{op:'review',membership_id:x.membership,subject_id:x.subject}),'reviewed');});}
    if(v.mode==='owner'&&x.state==='reviewed'){const c=check(item,tr('راجعت تحقق الأهلية، وأعلم أن الرفع والفحص منفصلان.','I checked eligibility; upload and scanning are separately gated.'));
     button(item,tr('اعتماد الأهلية','Approve eligibility'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,erpc,{op:'approve',membership_id:x.membership,subject_id:x.subject}),'eligible_metadata_only');});}
    if(v.mode==='owner')button(item,tr('إلغاء أهلية الطالب','Revoke eligibility'),()=>{if(window.confirm(tr('تأكيد إلغاء الأهلية؟','Confirm revocation?')))void act(s,g,()=>rpc(s,g,erpc,{op:'revoke',membership_id:x.membership,subject_id:x.subject}),'closed');});
   }
  }return v.mode;
 }
 async function receive(s,g,ticket){
  await verify(s);if(!valid(s,g)||!uuid(ticket))throw Error();const token=await s.client.auth.getSession(),session=token?.data?.session,cfg=window.biomedReleaseConfig;
  if(token.error||session?.user?.id!==s.id||typeof session.access_token!=='string'||!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(cfg?.apiOrigin||'')||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(cfg?.publishableKey||''))throw Error();
  const r=await fetch(cfg.apiOrigin+'/functions/v1/biomed-ordinary-review-v1',{method:'POST',headers:{apikey:cfg.publishableKey,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:JSON.stringify({ticket}),redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)});
  const receipt=r.headers.get('x-biomed-receipt'),digest=r.headers.get('x-biomed-digest'),n=Number(r.headers.get('content-length'));
  if(!r.ok||!valid(s,g)||!uuid(receipt)||!H.test(digest||'')||!Number.isSafeInteger(n)||n<5||n>16777216||r.headers.get('content-type')?.split(';')[0]!=='application/pdf'||!r.body)throw Error();
  const reader=r.body.getReader(),out=new Uint8Array(n);let off=0;
  try{for(;;){const x=await reader.read();if(x.done)break;if(!valid(s,g)||off+x.value.length>n){await reader.cancel();throw Error();}out.set(x.value,off);off+=x.value.length;}}finally{reader.releaseLock();}
  const got=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',out))).map(x=>x.toString(16).padStart(2,'0')).join('');
  await verify(s);if(!valid(s,g)||off!==n||got!==digest||new TextDecoder().decode(out.subarray(0,5))!=='%PDF-'){out.fill(0);throw Error();}
  const blob=new Blob([out],{type:'application/pdf'});out.fill(0);const url=URL.createObjectURL(blob);urls.push(url);return {receipt,digest,url};
 }
 async function documents(root,s,g,mode){
  const kind=mode==='student'?'student':mode==='reviewer'?'reviewer':'owner',v=await rpc(s,g,dlist,{kind});if(v.actor!==s.id||v.kind!==kind||!Array.isArray(v.items)||v.items.length>20)throw Error();
  node(root,'h3',tr('ملفات البحث المنقّاة','Sanitized research documents'));
  for(const x of v.items){const item=node(root,'fieldset');node(item,'legend',tr('سجل خاص','Private record'));node(item,'p',label(x.state));
   if(mode==='student'&&x.state==='share_ready'&&uuid(x.lease)&&uuid(x.reviewer)){
    const c=check(item,tr('أوافق على مشاركة النسخة المنقّاة فقط مع المراجع المحدد.','I consent to share only the sanitized copy with the assigned reviewer.'));
    button(item,tr('إرسال للمراجعة الخاصة','Send for private review'),()=>{if(c.checked)void act(s,g,()=>rpc(s,g,drpc,{op:'share',lease:x.lease,reviewer:x.reviewer,consent:true}),'review_pending');});
   }else if(mode==='student'&&uuid(x.share)){
    button(item,tr('سحب مشاركة الملف','Withdraw file sharing'),()=>{if(window.confirm(tr('تأكيد السحب؟','Confirm withdrawal?')))void act(s,g,()=>rpc(s,g,drpc,{op:'withdraw',share:x.share}),'withdrawn');});
   }else if(mode==='reviewer'&&x.state==='review_pending'&&uuid(x.share)){
    button(item,tr('استلام النسخة المنقّاة فقط','Retrieve sanitized copy only'),()=>void act(s,g,()=>rpc(s,g,drpc,{op:'start_read',share:x.share}),'read_pending',async t=>{
     const v=await receive(s,g,t.ticket);if(!valid(s,g))return;const link=node(item,'a',tr('نزّل النسخة للتحقق والمراجعة','Download copy for review'));link.href=v.url;link.download='biomed-reviewed-copy.pdf';
     let opened=false;link.addEventListener('click',()=>{opened=true;});
     const c=check(item,tr('استلمت النسخة وراجعتها بنفسي.','I received and personally reviewed the copy.'));
     button(item,tr('تأكيد الاستلام والمراجعة','Confirm receipt and review'),()=>{if(!opened||!c.checked)return;void act(s,g,()=>rpc(s,g,drpc,{op:'ack_read',share:x.share,receipt:v.receipt,digest:v.digest}),'read_confirmed',async()=>{
      node(item,'p',tr('تم تأكيد الاستلام. اختر قرار المراجعة.','Receipt confirmed. Choose your review decision.'));
      for(const [d,t] of [['approve',tr('اعتماد المراجعة فقط','Approve review only')],['reject',tr('رفض الملف','Reject document')]])button(item,t,()=>void act(s,g,()=>rpc(s,g,drpc,{op:'review',share:x.share,receipt:v.receipt,decision:d}),d));
     });});say(tr('تم التحقق من بصمة النسخة. لم تُنشر.','Copy fingerprint verified. Not published.'));
    }));
   }else if(mode==='owner')node(item,'p',tr('يتم إصدار إقرار المشروع من قسم الملكية بعد الموافقة والتحقق من الهوية. لا يمكن للمالك فتح الملف الخاص.','Issue the project record in Ownership after approval and verified identity. The owner cannot open the private file.'));
  }
 }
 async function load(){const s=getSession();if(!s||busy)return;const g=++gen;busy=true;clearUrls();panel.hidden=false;labels();e('rows').replaceChildren();say(tr('جارٍ قراءة السجلات…','Reading records…'));
 const root=document.createElement('div');let mode;
 try{mode=await eligibility(root,s,g);}catch{if(valid(s,g)){say(tr('لم تتأكد صلاحيات الأهلية. إذا كنت المالك أكمل التحقق الثنائي في قسم الملكية.','Eligibility unavailable. Owners must complete two-factor verification in Ownership.'));busy=false;}return;}
 try{await documents(root,s,g,mode);}catch{if(valid(s,g))node(root,'p',tr('لم يتأكد وصول سجلات مراجعة الملفات.','Document review records were not confirmed.'));}
 if(valid(s,g)){e('rows').replaceChildren(root);say(tr('قُرئت الأهلية من الخادم.','Eligibility read from server.'));busy=false;}
 }
 e('refresh').addEventListener('click',load);return{clear,load:()=>{panel.hidden=false;labels();say(tr('اضغط لقراءة سجلات الأهلية والمراجعة.','Select to read eligibility and review records.'));}};
};
})();
