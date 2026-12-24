(()=>{
 'use strict';
 window.createBiomedStudentOverview=({getSession,isCurrent,verify})=>{
  const e=id=>document.getElementById('oso-'+id), root=e('panel');
  if(!root)return null;
  const idOK=v=>typeof v==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(v);
  const keys=(v,a)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===a.slice().sort().join('|');
  const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
  const names={pending:['قيد المراجعة','Pending'],approved:['معتمد','Approved'],revoked:['مسحوب','Withdrawn'],rejected:['مرفوض','Rejected'],share_ready:['جاهز للمشاركة','Ready to share'],review_pending:['بانتظار المراجعة','Pending review'],approve:['مقبول','Approved'],reject:['مرفوض','Rejected'],unavailable:['غير متاح','Unavailable'],valid:['ساري','Valid'],revoked_or_unavailable:['ملغى أو غير متاح','Revoked or unavailable']};
  const label=x=>Object.hasOwn(names,x)?tr(...names[x]):null;
  let generation=0,busy=false,last=null,lastStatus="sign_in";
  function labels(){if(e("label"))e("label").textContent=tr("سجلاتي وإقراراتي","My records and deposit certificates");if(e("refresh-label"))e("refresh-label").textContent=tr("تحديث السجلات","Refresh records");}
  function say(state){lastStatus=state;const messages={sign_in:["سجّل الدخول للتحقق من سجلاتك.","Sign in to check your records."],loading:["جارٍ تأكيد السجلات من الخادم…","Confirming records from the server…"],confirmed:["تأكدت قراءة سجلات حسابك من الخادم.","Your account records were confirmed by the server."],error:["تعذّر تأكيد السجلات لهذا الحساب.","Account records could not be confirmed."]};e("status").textContent=tr(...messages[state]);}
  function clear(){generation++;busy=false;last=null;e('refresh').disabled=false;e('result').replaceChildren();say("sign_in");labels();root.hidden=true;}
  function sessionId(s){return s.client.auth.getSession().then(r=>{if(r.error||r.data?.session?.user?.id!==s.id)return null;try{const token=r.data.session.access_token.split('.')[1], c=JSON.parse(atob(token.replace(/-/g,'+').replace(/_/g,'/')));return c.sub===s.id&&c.role==='authenticated'&&idOK(c.session_id)?c.session_id:null;}catch{return null;}});}
  function valid(v,s,sid){
   if(!keys(v,['actor','session','affiliation','documents','documents_next','certificates','certificates_next','intake_enabled'])||v.actor!==s.id||v.session!==sid||v.intake_enabled!==false||!keys(v.affiliation,['affiliation','request']))return false;
   const a=v.affiliation.affiliation,r=v.affiliation.request;
   if(a!==null&&(!keys(a,['university_id','version'])||!idOK(a.university_id)||!Number.isFinite(Date.parse(a.version))))return false;
   if(r!==null&&(!keys(r,['id','university_id','state'])||!idOK(r.id)||!idOK(r.university_id)||!label(r.state)))return false;
   const docOK=x=>x&&idOK(x.lease)&&label(x.state)&&Object.hasOwn(names,x.state)&&((x.reviewer===null||idOK(x.reviewer))&&(x.share===null||idOK(x.share)))&&keys(x,['lease','reviewer','share','state']);
   const certOK=x=>x&&keys(x,['id','verification','issued_at','state'])&&idOK(x.id)&&typeof x.verification==='string'&&x.verification.length>=8&&x.verification.length<=180&&Number.isFinite(Date.parse(x.issued_at))&&['valid','revoked_or_unavailable'].includes(x.state);
   return Array.isArray(v.documents)&&v.documents.length<=20&&v.documents.every(docOK)&&Array.isArray(v.certificates)&&v.certificates.length<=20&&v.certificates.every(certOK)&&(v.documents_next===null||idOK(v.documents_next))&&(v.certificates_next===null||idOK(v.certificates_next));
  }
  const node=(tag,content)=>{const n=document.createElement(tag);n.textContent=content;n.setAttribute('data-account-runtime','');return n;};
  function paint(v){const target=e('result');target.replaceChildren();target.append(node('h3',tr('انتسابي الجامعي','My university affiliation')),node('p',v.affiliation.affiliation?tr('انتساب موثق','Verified affiliation'):v.affiliation.request?label(v.affiliation.request.state):tr('لا يوجد انتساب موثق.','No verified affiliation.')));
   target.append(node('h3',tr('ملفاتي البحثية','My research documents')));if(!v.documents.length)target.append(node('p',tr('لا توجد ملفات بحثية في سجلك.','No research documents in your records.')));for(const d of v.documents)target.append(node('p',d.lease+' · '+label(d.state)));
   if(v.documents_next)target.append(node('p',tr('توجد سجلات إضافية، لم تُعرض بعد.','Additional records not displayed.')));
   target.append(node('h3',tr('إقرارات الملكية','Project deposit records')));if(!v.certificates.length)target.append(node('p',tr('لا توجد إقرارات في سجلك.','No deposit records in your records.')));for(const c of v.certificates){target.append(node('p',label(c.state)+' · '+c.verification),node('p',tr('إقرار إيداع؛ ليس براءة اختراع أو اعتماداً أكاديمياً.','Deposit record; not a patent or academic accreditation.')));}
   if(v.certificates_next)target.append(node('p',tr('توجد سجلات إضافية، لم تُعرض بعد.','Additional records not displayed.')));
   target.append(node('p',tr('رفع الملفات غير مفتوح في هذه المعاينة.','File upload remains closed in this preview.')));
  }
  async function load(){const s=getSession(),g=generation;if(!s||busy||!isCurrent(s))return;busy=true;last=null;root.hidden=false;labels();e('refresh').disabled=true;e('result').replaceChildren();say("loading");const current=()=>g===generation&&isCurrent(s);
   try{await verify(s);if(!current())return;const sid=await sessionId(s);if(!sid||!current())throw Error('session');const r=await s.client.rpc('biomedapp_student_overview_v1');if(r.error||!current())throw Error('rpc');await verify(s);if(!current()||await sessionId(s)!==sid||!valid(r.data,s,sid))throw Error('readback');last={data:r.data,s,g};paint(r.data);say("confirmed");}
   catch{if(current()){e('result').replaceChildren();say("error");}}
   finally{if(current()){busy=false;e('refresh').disabled=false;}}
  }
  e('refresh').addEventListener('click',()=>void load());if(typeof MutationObserver==='function'){new MutationObserver(()=>{labels();say(lastStatus);if(last&&last.g===generation&&isCurrent(last.s))paint(last.data);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}clear();return {clear,load};
 };
})();
