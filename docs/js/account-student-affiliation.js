(()=>{
 'use strict';
 window.createBiomedStudentAffiliation=({getSession,isCurrent,verify})=>{
  const e=k=>document.getElementById('asa-'+k),panel=e('panel');if(!panel)return null;
  const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
  const uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(x);
  const keys=(v,a)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===a.slice().sort().join('|');
  const names={pending:['قيد المراجعة','Pending review'],approved:['انتساب موثّق','Verified affiliation'],revoked:['مسحوب','Withdrawn'],rejected:['مرفوض','Rejected']};
  let current=null,data=null,busy=false,generation=0;
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  function labels(){for(const [id,ar,en] of [['title','تسجيل جامعتي وتوثيق الانتساب','Register and verify my university'],['intro','اختر الجامعة المسجلة التي تدرس فيها. تتحقق الإدارة من الانتساب قبل إتاحة رتب الجامعة.','Choose your registered university. The administration verifies affiliation before university ranks become available.'],['rank-label','طلب رتبة جامعية','Request a university rank'],['missing','إذا لم تظهر جامعتك في القائمة، تواصل مع إدارة الموسوعة لتسجيلها؛ لا يوجد اعتماد تلقائي.','If your university is missing, contact the encyclopedia administration to register it; there is no automatic approval.'],['step-select','١. اختيار الجامعة وإرسال الطلب','1. Choose your university and submit'],['step-review','٢. مراجعة الإدارة','2. Administrative review'],['step-rank','٣. طلب رتبة جامعية','3. Request a university rank'],['label','اختر جامعتك المسجلة','Choose your registered university'],['consent-label','أوافق على تسجيل طلب انتسابي ومراجعته من إدارة الموسوعة.','I consent to recording and reviewing my affiliation request.'],['submit-label','إرسال طلب الانتساب','Submit affiliation request'],['refresh-label','تحديث حالة الانتساب','Refresh affiliation status'],['withdraw-label','سحب الطلب أو الانتساب','Withdraw affiliation or request']])e(id).textContent=tr(ar,en);}
  function clear(){generation++;current=null;data=null;busy=false;e('state').replaceChildren();e('university').replaceChildren();e('form').hidden=true;e('withdraw').hidden=true;e('consent').checked=false;e('rank').hidden=true;e('rank').disabled=true;for(const item of e('steps').children)item.removeAttribute('aria-current');e('status').textContent=tr('سجّل الدخول للتحقق من انتسابك.','Sign in to verify your affiliation.');e('refresh').disabled=false;panel.hidden=true;labels();}
  function valid(d,s){if(!keys(d,['actor','mine','universities','truncated'])||d.actor!==s.id||typeof d.truncated!=='boolean'||!keys(d.mine,['affiliation','request'])||!Array.isArray(d.universities)||d.universities.length>500)return false;const a=d.mine.affiliation,r=d.mine.request;if(a!==null&&(!keys(a,['university_id','version'])||!uuid(a.university_id)||!Number.isFinite(Date.parse(a.version))))return false;if(r!==null&&(!keys(r,['id','university_id','state','version'])||!uuid(r.id)||!uuid(r.university_id)||!Object.hasOwn(names,r.state)||(r.state==='pending'?r.version!==null:!Number.isFinite(Date.parse(r.version)))))return false;return d.universities.every(u=>keys(u,['id','name_ar','country_ar'])&&uuid(u.id)&&typeof u.name_ar==='string'&&u.name_ar.trim()&&u.name_ar.length<=200&&(u.country_ar===null||typeof u.country_ar==='string'&&u.country_ar.length<=160));}
  function display(d){
   const previous=data?.mine?.affiliation?.university_id??null;data=d;const r=d.mine.request,a=d.mine.affiliation,n=d.universities.find(u=>u.id===(a?.university_id??r?.university_id));
   const dst=e('state');dst.replaceChildren();const step=a?2:r?.state==='pending'?1:0;[...e('steps').children].forEach((item,i)=>{if(i===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')});e('rank').hidden=!a;e('rank').disabled=!a||busy;
   dst.append(node('p',a?tr('انتساب موثّق','Verified affiliation'):r?tr(...names[r.state]):tr('لا يوجد طلب انتساب.','No affiliation request.')));
   if(n)dst.append(node('strong',n.name_ar+(n.country_ar?' · '+n.country_ar:'')));if(a)dst.append(node('p',tr('تم توثيق جامعتك. يمكنك الآن فتح طلب رتبة جامعية.','Your university is verified. You may now open the university rank request.')));else if(r?.state==='pending')dst.append(node('p',tr('طلبك مرسل. يظهر زر الرتبة الجامعية بعد أن تعتمد الإدارة الانتساب.','Your request was sent. The university rank button appears after affiliation approval.')));
   e('university').replaceChildren(node('option',tr('اختر الجامعة','Choose university')));e('university').firstChild.value='';
   for(const u of d.universities){const o=node('option',u.name_ar+(u.country_ar?' · '+u.country_ar:''));o.value=u.id;e('university').append(o);}
   e('consent').checked=false;e('submit').disabled=true;e('form').hidden=Boolean(a||r?.state==='pending'||!d.universities.length||d.truncated);
   e('withdraw').hidden=!(r&&['pending','approved'].includes(r.state));
   if(!d.universities.length)dst.append(node('p',tr('لا توجد جامعات مسجّلة متاحة حالياً.','No registered universities are available yet.')));
   if(d.truncated)dst.append(node('p',tr('القائمة غير مكتملة؛ اطلب من الإدارة تحديث الدليل.','The directory is incomplete; ask the administrator to update it.')));
   if(previous!==(a?.university_id??null))document.getElementById('amb-panel')?.dispatchEvent(new Event('biomed:affiliation-updated'));
  }
  async function run(action=null){
   const s=getSession(),gen=generation;if(!s||busy||!isCurrent(s))return;busy=true;current=s;panel.hidden=false;labels();e('refresh').disabled=e('submit').disabled=e('withdraw').disabled=e('rank').disabled=true;e('status').textContent=tr('جارٍ التحقق من الخادم…','Checking with the server…');
   const live=()=>gen===generation&&isCurrent(s);
   async function rpc(cmd){await verify(s);if(!live())throw Error('session');const r=await s.client.rpc('biomedapp_student_affiliation_v1',{cmd});if(!live()||r.error||r.data===null)throw Error('unconfirmed');return r.data;}
   try{
    if(action){try{await rpc(action)}catch{/* Never resend automatically; read actual state. */}}
    const d=await rpc({op:'list'});await verify(s);if(!live()||!valid(d,s))throw Error('readback');display(d);
    let confirmed=true;if(action?.op==='request')confirmed=d.mine.request?.university_id===action.university_id&&d.mine.request?.state==='pending';if(action?.op==='withdraw')confirmed=d.mine.request?.id===action.request_id&&d.mine.request?.state==='revoked';
    e('status').textContent=confirmed?tr('تأكدت حالة الانتساب من الخادم.','Affiliation status confirmed by the server.'):tr('لم يؤكد الخادم تنفيذ الطلب؛ لا تعِد الإرسال قبل التحقق.','The action was not confirmed. Check the status before sending again.');
   }catch{if(live()){data=null;e('state').replaceChildren();e('form').hidden=true;e('withdraw').hidden=true;e('rank').hidden=true;for(const item of e('steps').children)item.removeAttribute('aria-current');e('status').textContent=tr('تعذّر تأكيد الانتساب لهذا الحساب. حدّث الحالة إذا كان حسابك طالباً.','Affiliation could not be confirmed for this account. Refresh if this is a student account.');panel.hidden=true;}}
   finally{if(live()){busy=false;e('refresh').disabled=false;e('withdraw').disabled=false;e('rank').disabled=!data?.mine?.affiliation;}}
  }
  const can=()=>!busy&&data&&e('consent').checked&&data.universities.some(u=>u.id===e('university').value);
  e('consent').addEventListener('change',()=>e('submit').disabled=!can());e('university').addEventListener('change',()=>e('submit').disabled=!can());
  e('form').addEventListener('submit',ev=>{ev.preventDefault();if(can())void run({op:'request',university_id:e('university').value,consent:true});});
  e('withdraw').addEventListener('click',()=>{const r=data?.mine?.request;if(!busy&&r&&['pending','approved'].includes(r.state))void run({op:'withdraw',request_id:r.id,version:r.version});});
  e('rank').addEventListener('click',()=>{const s=getSession();if(!busy&&s&&isCurrent(s)&&data?.actor===s.id&&data.mine.affiliation)document.getElementById('amb-panel')?.dispatchEvent(new Event('biomed:open-university-rank'));});
  e('refresh').addEventListener('click',()=>void run());if(typeof MutationObserver==='function')new MutationObserver(()=>{labels();if(data&&current&&isCurrent(current))display(data);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  clear();return{clear,load:()=>run()};
 };
})();
