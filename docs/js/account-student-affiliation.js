(()=>{
 'use strict';
 window.createBiomedStudentAffiliation=({getSession,isCurrent,verify})=>{
  const e=k=>document.getElementById('asa-'+k),panel=e('panel');if(!panel)return null;
  const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
  const uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(x);
  const keys=(v,a)=>v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).sort().join('|')===a.slice().sort().join('|');
  const names={pending:['قيد المراجعة','Pending review'],approved:['انتساب موثّق','Verified affiliation'],revoked:['مسحوب','Withdrawn'],rejected:['مرفوض','Rejected']};
  let current=null,data=null,busy=false,generation=0;
  const entry=document.getElementById('university-entry'),entryStatus=document.getElementById('university-entry-state'),entryNext=document.getElementById('university-entry-next'),entryRank=document.getElementById('university-entry-rank'),entryTeam=document.getElementById('university-entry-team');
  const requestedUniversity=(()=>{try{const x=new URLSearchParams(location.search).get('university');return uuid(x)?x:null;}catch{return null;}})();
  function entryState(state,verified=false){
   if(entryStatus)entryStatus.textContent=state;
   for(const b of [entryRank,entryTeam])if(b){b.hidden=!verified;b.disabled=!verified;}
  }
  function focusPanel(id){const target=document.getElementById(id);if(!target||target.hidden)return;location.hash=id;target.scrollIntoView?.({block:'start'});}
  if(entryNext)entryNext.addEventListener('click',()=>{if(data&&!panel.hidden)focusPanel('asa-panel');else void run(null,true);});
  if(entryRank)entryRank.addEventListener('click',()=>{if(!busy&&data?.mine?.affiliation&&!e('rank').disabled)e('rank').click();});
  if(entryTeam)entryTeam.addEventListener('click',()=>{if(!busy&&data?.mine?.affiliation){const target=document.getElementById('atm-panel');focusPanel(target&&!target.hidden?'atm-panel':'university-season');document.getElementById('atm-reload')?.click();}});
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  function labels(){for(const [id,ar,en] of [['title','تسجيل جامعتي وتوثيق الانتساب','Register and verify my university'],['intro','اختر الجامعة المسجلة التي تدرس فيها. تتحقق الإدارة من الانتساب قبل إتاحة رتب الجامعة.','Choose your registered university. The administration verifies affiliation before university ranks become available.'],['rank-label','طلب رتبة جامعية','Request a university rank'],['missing','إذا لم تظهر جامعتك في القائمة، تواصل مع إدارة الموسوعة لتسجيلها؛ لا يوجد اعتماد تلقائي.','If your university is missing, contact the encyclopedia administration to register it; there is no automatic approval.'],['step-select','١. اختيار الجامعة وإرسال الطلب','1. Choose your university and submit'],['step-review','٢. مراجعة الإدارة','2. Administrative review'],['step-rank','٣. طلب رتبة جامعية','3. Request a university rank'],['label','اختر جامعتك المسجلة','Choose your registered university'],['consent-label','أوافق على تسجيل طلب انتسابي ومراجعته من إدارة الموسوعة.','I consent to recording and reviewing my affiliation request.'],['submit-label','إرسال طلب الانتساب','Submit affiliation request'],['refresh-label','تحديث حالة الانتساب','Refresh affiliation status'],['withdraw-label','سحب الطلب أو الانتساب','Withdraw affiliation or request']])e(id).textContent=tr(ar,en);}
  function clear(){generation++;current=null;data=null;busy=false;e('state').replaceChildren();e('university').replaceChildren();e('form').hidden=true;e('withdraw').hidden=true;e('consent').checked=false;e('rank').hidden=true;e('rank').disabled=true;for(const item of e('steps').children)item.removeAttribute('aria-current');e('status').textContent=tr('سجّل الدخول للتحقق من انتسابك.','Sign in to verify your affiliation.');e('refresh').disabled=false;panel.hidden=true;labels();entryState(tr('سجّل الدخول للتحقق من انتسابك.','Sign in to verify your affiliation.'));}
  function valid(d,s){if(!keys(d,['actor','mine','universities','truncated'])||d.actor!==s.id||typeof d.truncated!=='boolean'||!keys(d.mine,['affiliation','request'])||!Array.isArray(d.universities)||d.universities.length>500)return false;const a=d.mine.affiliation,r=d.mine.request;if(a!==null&&(!keys(a,['university_id','version'])||!uuid(a.university_id)||!Number.isFinite(Date.parse(a.version))))return false;if(r!==null&&(!keys(r,['id','university_id','state','version'])||!uuid(r.id)||!uuid(r.university_id)||!Object.hasOwn(names,r.state)||(r.state==='pending'?r.version!==null:!Number.isFinite(Date.parse(r.version)))))return false;return d.universities.every(u=>keys(u,['id','name_ar','country_ar'])&&uuid(u.id)&&typeof u.name_ar==='string'&&u.name_ar.trim()&&u.name_ar.length<=200&&(u.country_ar===null||typeof u.country_ar==='string'&&u.country_ar.length<=160));}
  function display(d){
   const previous=data?.mine?.affiliation?.university_id??null;data=d;const r=d.mine.request,a=d.mine.affiliation,n=d.universities.find(u=>u.id===(a?.university_id??r?.university_id));
   const dst=e('state');dst.replaceChildren();const step=a?2:r?.state==='pending'?1:0;[...e('steps').children].forEach((item,i)=>{if(i===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')});e('rank').hidden=!a;e('rank').disabled=!a||busy;
   dst.append(node('p',a?tr('انتساب موثّق','Verified affiliation'):r?tr(...names[r.state]):tr('لا يوجد طلب انتساب.','No affiliation request.')));
   if(n)dst.append(node('strong',n.name_ar+(n.country_ar?' · '+n.country_ar:'')));if(a)dst.append(node('p',tr('تم توثيق جامعتك. يمكنك الآن فتح طلب رتبة جامعية.','Your university is verified. You may now open the university rank request.')));else if(r?.state==='pending')dst.append(node('p',tr('طلبك مرسل. يظهر زر الرتبة الجامعية بعد أن تعتمد الإدارة الانتساب.','Your request was sent. The university rank button appears after affiliation approval.')));
   e('university').replaceChildren(node('option',tr('اختر الجامعة','Choose university')));e('university').firstChild.value='';
   for(const u of d.universities){const o=node('option',u.name_ar+(u.country_ar?' · '+u.country_ar:''));o.value=u.id;e('university').append(o);}
   if(!a&&r?.state!=='pending'&&requestedUniversity&&d.universities.some(u=>u.id===requestedUniversity))e('university').value=requestedUniversity;
   e('consent').checked=false;e('submit').disabled=true;e('form').hidden=Boolean(a||r?.state==='pending'||!d.universities.length||d.truncated);
   entryState(a?tr('انتسابك موثّق. يمكنك عرض فريق جامعتك أو تقديم ترشيح السفارة.','Your affiliation is verified. View your university team or apply for ambassador nomination.'):r?.state==='pending'?tr('طلب الانتساب قيد المراجعة. ستتاح خيارات الفريق والرتبة بعد التوثيق.','Affiliation request pending. Team and rank options become available after verification.'):d.truncated?tr('دليل الجامعات غير مكتمل؛ راجع الإدارة قبل تقديم طلب.','The university directory is incomplete; contact administration before applying.'):!d.universities.length?tr('لا توجد جامعات متاحة لتقديم طلب انتساب الآن. يمكنك التصفح والانتظار حتى تسجّل الإدارة جامعتك.','No universities are available for affiliation requests yet. You may browse while administration registers your university.'):tr('اختر جامعتك المسجلة وقدّم طلب الانتساب.','Choose your registered university and submit your affiliation request.'),Boolean(a));
   e('withdraw').hidden=!(r&&['pending','approved'].includes(r.state));
   if(!d.universities.length)dst.append(node('p',tr('لا توجد جامعات مسجّلة متاحة للطلب حالياً؛ لا يمكن تقديم الطلب أو اكتساب رتبة قبل إتاحة جامعة.','No registered universities are currently available for applications; requests and ranks remain unavailable until a university is available.')));else if(!a&&r?.state!=='pending')dst.append(node('p',tr('ظهور جامعة في قائمة الطلب لا يعني أن الجامعة أو انتسابك موثّقان. تعتمد الإدارة الانتساب بصورة مستقلة.','Availability for application does not establish university or personal affiliation verification. Administration approves affiliation separately.')));
   if(d.truncated)dst.append(node('p',tr('القائمة غير مكتملة؛ اطلب من الإدارة تحديث الدليل.','The directory is incomplete; ask the administrator to update it.')));
   if(previous!==(a?.university_id??null))document.getElementById('amb-panel')?.dispatchEvent(new Event('biomed:affiliation-updated'));
  }
  async function run(action=null,focus=false){
   const s=getSession(),gen=generation;if(!s||busy||!isCurrent(s))return;busy=true;current=s;panel.hidden=false;labels();entryState(tr('جارٍ التحقق من خادم الحساب…','Checking with the account server…'));e('refresh').disabled=e('submit').disabled=e('withdraw').disabled=e('rank').disabled=true;e('status').textContent=tr('جارٍ التحقق من الخادم…','Checking with the server…');
   const live=()=>gen===generation&&isCurrent(s);
   async function rpc(cmd){await verify(s);if(!live())throw Error('session');const r=await s.client.rpc('biomedapp_student_affiliation_v1',{cmd});if(!live()||r.error||r.data===null)throw Error('unconfirmed');return r.data;}
   try{
    if(action){try{await rpc(action)}catch{/* Never resend automatically; read actual state. */}}
    const d=await rpc({op:'list'});await verify(s);if(!live()||!valid(d,s))throw Error('readback');display(d);if(focus)focusPanel('asa-panel');
    if(!action&&!d.mine.affiliation&&d.mine.request?.state!=='pending'&&!e('form').hidden&&!e('university').value){
     const priorChoice=e('university').value;
     try{
      const answer=await rpc({op:'suggest'});
      if(live()&&data===d&&!e('form').hidden&&!e('consent').checked&&e('university').value===priorChoice&&keys(answer,['actor','university_id'])&&answer.actor===s.id&&uuid(answer.university_id)&&d.universities.some(u=>u.id===answer.university_id)){
       e('university').value=answer.university_id;
       const hint=tr('تم اقتراح جامعتك حسب نطاق بريدك المؤكد. تحقّق من الاختيار ووافق على طلب الانتساب.','Your university was suggested from your confirmed email domain. Check the selection and consent before submitting.');
       e('state').append(node('p',hint));
      }
     }catch{/* Suggestion is optional; the server list and manual choice remain available. */}
    }
    if(!live())return;
    let confirmed=true;if(action?.op==='request')confirmed=d.mine.request?.university_id===action.university_id&&d.mine.request?.state==='pending';if(action?.op==='withdraw')confirmed=d.mine.request?.id===action.request_id&&d.mine.request?.state==='revoked';
    e('status').textContent=confirmed?tr('تأكدت حالة الانتساب من الخادم.','Affiliation status confirmed by the server.'):tr('لم يؤكد الخادم تنفيذ الطلب؛ لا تعِد الإرسال قبل التحقق.','The action was not confirmed. Check the status before sending again.');
   }catch{if(live()){data=null;e('state').replaceChildren();e('form').hidden=true;e('withdraw').hidden=true;e('rank').hidden=true;for(const item of e('steps').children)item.removeAttribute('aria-current');e('status').textContent=tr('تعذّر تأكيد الانتساب لهذا الحساب. حدّث الحالة إذا كان حسابك طالباً.','Affiliation could not be confirmed for this account. Refresh if this is a student account.');panel.hidden=true;entryState(tr('تعذّر تأكيد حالة الانتساب لهذا الحساب؛ حدّث الحالة أو راجع الإدارة.','Affiliation could not be confirmed for this account; refresh or contact administration.'));}}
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
