(()=>{
 'use strict';
 window.createBiomedResearchUpload=({getSession,isCurrent,verify})=>{
  const e=x=>document.getElementById('aru-'+x),panel=e('panel');if(!panel)return null;
  const BUCKET='bio-private-research-ordinary-v1',cfg=window.biomedReleaseConfig,host=cfg?.apiOrigin||'';
  const key=cfg?.publishableKey||'';
  const uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(x);
  const hash=x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x);
  const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
  const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  let generation=0,busy=false,job=null,members=[],stage='closed',current=null,providerId=null,accessAvailable=false;
  function labels(){for(const [id,ar,en] of [['title','رفع البحث الآمن','Secure research upload'],['refresh-label','تحقق من الإتاحة','Check availability'],['member-label','عضويتي الجامعية','My university membership'],['file-label','ملف PDF (حتى 50 MB، بحد حجزين محفوظين لكل طالب)','PDF file (up to 50 MB; no more than 2 retained reservations per student)'],['submit-label','إرسال للحجر الآمن','Submit to private quarantine'],['status-label','تحقق من حالة الملف','Check file status'],['manage','إدارة موافقة معالجة الملف','Manage file-processing consent'],['provider-title','موافقة معالجة الملف','File-processing consent'],['provider-note','يبقى ملف البحث في الحجر الخاص لمدة انتظار تصل إلى 30 يوماً. عندما يشغّل المالك حاسبته ويسجّل الدخول ويعمل Docker، يُنقل إلى عامل Docker المعتمد للفحص والتنقية وإعادة الفحص ثم تُعاد نتيجة موثقة. لا يُنشر أو يُشارك تلقائياً، وتُحذف نسخة العمل المحلية عند انتهاء الفحص. يمكنك سحب الموافقة لإيقاف المعالجة اللاحقة. رفض الموافقة لا يؤثر على التصفح.','Your file remains privately quarantined for up to 30 days. When BIOMEDAPP’s owner starts the designated Windows PC, logs in, and Docker is running, its isolated Docker worker performs malware scanning, sanitization and a second scan and returns authenticated evidence. Nothing is automatically published or shared; the temporary local working copy is removed after processing. You may withdraw consent to block further processing. Declining does not affect browsing.'],['provider-checkbox-label','أوافق على معالجة ملفي بهذه الطريقة','I agree to this file processing'],['provider-accept','تأكيد الموافقة','Confirm consent'],['provider-withdraw','سحب موافقتي على المعالجة','Withdraw processing consent']])e(id).textContent=tr(ar,en);if(members.length===1)e('member-label').textContent=tr('عضويتي الجامعية: ','My university membership: ')+members[0].title;}
  function clear(){generation++;busy=false;job=null;members=[];current=null;providerId=null;accessAvailable=false;stage='closed';e('manage').hidden=true;e('form').hidden=true;e('provider').hidden=true;e('membership').hidden=true;e('provider-box').checked=false;e('provider-action').hidden=true;e('provider-withdraw').hidden=true;e('check').hidden=true;e('meter').hidden=true;e('meter').value=0;e('file').value='';e('member').replaceChildren();e('member').hidden=false;e('status').textContent=tr('سجّل الدخول للتحقق من إتاحة الرفع.','Sign in to check upload availability.');e('refresh').disabled=false;e('submit').disabled=false;panel.hidden=true;labels();}
  function safe(s,g){return generation===g&&isCurrent(s);}
  async function rpc(s,g,route,cmd){await verify(s);if(!safe(s,g))throw Error('session');const r=await s.client.rpc(route,{cmd});if(r.error||!safe(s,g))throw Error('rpc');return r.data;}
  const call=(s,g,cmd)=>rpc(s,g,'biomedapp_ordinary_upload_v1',cmd);
  function availability(x){if(!x||x.mode!=='storage-binary-insert-v1'||x.bucket!==BUCKET||typeof x.verified!=='boolean'||Object.keys(x).length!==3)throw Error('compatibility');return x.verified;}
  const PROVIDER='owner_windows_docker',PURPOSE='pdf_malware_scan_and_sanitization';
  const ask=(s,g,cmd)=>rpc(s,g,'biomedapp_worker_consent_v1',cmd);
  function closeForm(){stage='closed';providerId=null;e('form').hidden=true;e('provider').hidden=true;e('provider-action').hidden=true;e('provider-withdraw').hidden=true;e('provider-box').checked=false;e('file').value='';}
  async function providerStatus(s,g){
   closeForm();const m=e('member').value;if(!safe(s,g)||!members.some(x=>x.id===m))return;
   const c=await ask(s,g,{op:'mine',membership:m});if(!safe(s,g)||e('member').value!==m)return;
   if(c===null){
    const eligibility=await rpc(s,g,'biomedapp_research_eligibility_list_v1',{op:'mine_list'});
    if(!safe(s,g)||e('member').value!==m)return;
    if(!validMembershipList(eligibility,s))throw Error('eligibility');
    const own=eligibility.items.find(x=>x.membership===m);
    const reasons={
     consent_required:['طلب موافقة الأهلية أولاً في «أهلية تقديم البحث».','Request eligibility consent first in Research eligibility.'],
     consented:['موافقة الأهلية مسجلة؛ بانتظار تعيين مراجع مستقل.','Eligibility consent recorded; awaiting independent reviewer assignment.'],
     review_pending:['بانتظار مراجعة أهلية الطالب.','Awaiting student eligibility review.'],
     reviewed:['اكتملت مراجعة الأهلية؛ بانتظار اعتماد المالك.','Eligibility reviewed; awaiting owner approval.'],
     eligible_metadata_only:['لم يؤكد الخادم شروط الرفع الحالية رغم اعتماد الأهلية؛ حدّث الإتاحة.','Upload conditions not confirmed despite eligibility approval; refresh availability.']
    };
    e('status').textContent=(accessAvailable?'':tr('الرفع مغلق حالياً. ','Uploads are currently closed. '))+tr(...(reasons[own?.state]||['لم تتأكد عضوية وأهلية البحث لهذه العضوية؛ راجع الانتساب والأهلية.','Membership and research eligibility were not confirmed; check affiliation and eligibility.']));return;
   }
   if(!c||c.provider!==PROVIDER||c.purpose!==PURPOSE||!['consent_required','consented','withdrawn'].includes(c.state))throw Error('consent');
   e('provider').hidden=false;
   if(c.state==='consented'&&uuid(c.id)){providerId=c.id;stage=accessAvailable?'ready':'closed';e('provider-withdraw').hidden=false;e('form').hidden=!accessAvailable;e('status').textContent=accessAvailable?tr('تأكدت موافقتك وإتاحة الحجر من الخادم. يمكن إيداع الملف حتى إن كان الفاحص غير متصل؛ يبقى معزولاً بانتظار الفحص والتنقية والمراجعة. لا يعني ذلك نشره.','Your consent and quarantine intake are server-confirmed. A file can be reserved even while the scanner is offline; it remains isolated awaiting scanning, sanitization and review. This is not publication.'):tr('الرفع غير مفتوح الآن. تستطيع سحب موافقتك الحالية.','Uploads are closed. You can withdraw your existing consent.');return;}
   if(c.state==='consent_required'&&c.id===null){stage=accessAvailable?'consent_required':'closed';e('provider-action').hidden=!accessAvailable;e('status').textContent=accessAvailable?tr('اقرأ تفاصيل المعالجة وأكّد الموافقة إن رغبت.','Read the processing details and confirm only if you agree.'):tr('لا توجد موافقة سارية، والرفع غير متاح حالياً.','No active processing consent; uploads are closed.');return;}
   if(c.state==='withdrawn'&&uuid(c.id)){stage='withdrawn';e('status').textContent=tr('موافقتك مسحوبة. المعالجة اللاحقة متوقفة ولا تتجدد الموافقة تلقائياً.','Your consent is withdrawn. Further processing is blocked and consent is not renewed automatically.');return;}
   throw Error('consent state');
  }
  function validMembershipList(v,s){
    return v?.actor===s.id&&v.mode==='student'&&Array.isArray(v.items)&&v.items.length<=40&&new Set(v.items.map(x=>x.membership)).size===v.items.length&&v.items.every(x=>uuid(x.membership)&&typeof x.team==='string'&&x.team.length<=200&&typeof x.season==='string'&&x.season.length<=200);
  }
  async function loadMembership(s,g,eligibility){
    if(eligibility===undefined)eligibility=await rpc(s,g,'biomedapp_research_eligibility_list_v1',{op:'mine_list'});
    if(!safe(s,g)||!validMembershipList(eligibility,s))throw Error('membership');
    members=eligibility.items.map(x=>({id:x.membership,title:x.team+' / '+x.season}));
    if(!safe(s,g))return;e('member').replaceChildren();for(const m of members){const n=node('option',m.title);n.value=m.id;e('member').append(n);}if(!members.length){e('status').textContent=accessAvailable?tr('الحجر الخاص متاح وفق الخادم، لكن حسابك لا يملك عضوية جامعية مؤهلة للرفع. لا يُتاح نموذج الملف قبل إكمال الأهلية.','Private quarantine intake is available according to the server, but your account has no eligible university membership. The file form remains unavailable until eligibility is complete.'):tr('الرفع مغلق من الخادم حالياً، ولا توجد عضوية جامعية مؤكدة متاحة لحسابك.','Server upload intake is closed, and no verified university membership is available for your account.');return;}
    e('member').hidden=members.length===1;e('membership').hidden=false;if(members.length===1)e('member').value=members[0].id;labels();await providerStatus(s,g);
  }
  async function load(){
   const s=getSession(),g=generation;if(!s||busy||!safe(s,g))return;current=s;panel.hidden=true;labels();busy=true;accessAvailable=false;e('manage').hidden=true;e('refresh').disabled=true;closeForm();e('membership').hidden=true;e('member').hidden=false;
   try{
    await verify(s);const eligibility=await rpc(s,g,'biomedapp_research_eligibility_list_v1',{op:'mine_list'});if(!safe(s,g)||!validMembershipList(eligibility,s))return;
    panel.hidden=false;e('manage').hidden=false;e('status').textContent=tr('جارٍ تحقق الخادم من الإتاحة…','Checking availability on the server…');
    const c=await call(s,g,{op:'compatibility'});if(!safe(s,g))return;
    accessAvailable=availability(c);if(!accessAvailable){stage='closed';e('status').textContent=tr('رفع الأبحاث للمستخدمين غير مفتوح حالياً.','Research uploads are currently closed.');}
    await loadMembership(s,g,eligibility);if(safe(s,g))e('manage').hidden=true;
   }catch{if(safe(s,g)){accessAvailable=false;closeForm();e('membership').hidden=true;e('manage').hidden=true;e('status').textContent=tr('تعذّر تأكيد إتاحة الرفع من الخادم؛ لا تحاول رفع الملف قبل تأكيد الحالة.','Upload availability could not be confirmed; do not submit a file until status is confirmed.');}}
   finally{if(safe(s,g)){busy=false;e('refresh').disabled=false;}}
  }
  async function readStatus(s,g,id){const v=await call(s,g,{op:'status',job:id});if(!safe(s,g)||!v||v.job!==id||!hash(v.sha)||!Number.isSafeInteger(v.bytes)||v.release!=='blocked'||!window.biomedDeferredScanStates?.[v.state])throw Error('unconfirmed');e('check').hidden=false;
   stage=v.state;e('status').textContent=tr(...window.biomedDeferredScanStates[v.state]);}
  async function providerAction(op){
   const s=getSession(),g=generation,m=e('member').value;if(!s||!safe(s,g)||busy||!members.some(x=>x.id===m))return;
   if(op==='consent'&&(!accessAvailable||stage!=='consent_required'||!e('provider-box').checked))return;
   if(op==='withdraw'&&!uuid(providerId))return;
   busy=true;e('provider-accept').disabled=e('provider-withdraw').disabled=e('refresh').disabled=e('member').disabled=true;
   try{const cmd=op==='consent'?{op:'consent',membership:m,provider:PROVIDER,purpose:PURPOSE,consent:true}:{op:'withdraw',id:providerId};
    const result=await ask(s,g,cmd);if(!safe(s,g)||!result||result.state!==(op==='consent'?'consented':'withdrawn')||!uuid(result.id))throw Error('unconfirmed');
    await providerStatus(s,g);
   }catch{if(safe(s,g)){closeForm();e('status').textContent=tr('لم يؤكد الخادم تغيير الموافقة. تحقق من الإتاحة مرة أخرى.','The server did not confirm the consent change. Check availability again.');}}
   finally{if(safe(s,g)){busy=false;e('provider-accept').disabled=e('provider-withdraw').disabled=e('refresh').disabled=e('member').disabled=false;}}
  }
  e('manage').addEventListener('click',async()=>{const s=getSession(),g=generation;if(!s||!safe(s,g)||busy)return;busy=true;e('manage').disabled=true;try{await loadMembership(s,g);if(safe(s,g))e('manage').hidden=true;}catch{if(safe(s,g)){closeForm();e('status').textContent=tr('تعذّر تأكيد حالة الموافقة.','Consent state could not be confirmed.');}}finally{if(safe(s,g)){busy=false;e('manage').disabled=false;}}});
  e('provider-accept').addEventListener('click',()=>providerAction('consent'));
  e('provider-withdraw').addEventListener('click',()=>providerAction('withdraw'));
  e('member').addEventListener('change',async()=>{const s=getSession(),g=generation;if(!s||!safe(s,g)||busy)return;busy=true;e('member').disabled=true;try{await providerStatus(s,g);}catch{if(safe(s,g)){closeForm();e('status').textContent=tr('تعذّر تأكيد حالة الموافقة.','Consent state could not be confirmed.');}}finally{if(safe(s,g)){busy=false;e('member').disabled=false;}}});
  e('form').addEventListener('submit',async ev=>{
   ev.preventDefault();const s=getSession(),g=generation;if(!s||!safe(s,g)||busy||stage!=='ready'||!uuid(providerId)||!members.some(m=>m.id===e('member').value))return;
   const f=e('file').files?.[0];if(!f||f.size<5||f.size>50000000||!f.name.toLowerCase().endsWith('.pdf')){e('status').textContent=tr('اختر ملف PDF لا يتجاوز 50 MB.','Choose a PDF up to 50 MB.');return;}
   busy=true;e('submit').disabled=e('refresh').disabled=e('member').disabled=e('provider-withdraw').disabled=true;e('meter').hidden=false;e('meter').max=f.size;e('meter').value=0;
   try{
    const consent=await ask(s,g,{op:'mine',membership:e('member').value});if(!safe(s,g)||consent?.state!=='consented'||consent.id!==providerId||consent.provider!==PROVIDER||consent.purpose!==PURPOSE){closeForm();throw Error('consent changed');}
    if(new TextDecoder().decode(await f.slice(0,5).arrayBuffer())!=='%PDF-')throw Error('pdf');
    const {makeNeutralUpload}=await import('./account-research-transport.mjs?v=361upload');
    const actor=s.id;const server={compatibility:()=>call(s,g,{op:'compatibility'}),reserve:r=>call(s,g,{op:'reserve',...r}),inspect:(j,i,observedId)=>call(s,g,{op:'inspect',job:j,index:i,observedId}),finalize:j=>call(s,g,{op:'finalize',job:j})};
    const client={auth:{getUser:async()=>{await verify(s);return {error:null,data:{user:safe(s,g)?{id:actor}:null}}}},storage:{from:b=>({upload:async(path,body,opts)=>{
      if(b!==BUCKET||!safe(s,g)||!new RegExp('^'+actor+'/[0-9a-f-]{36}/[0-9]{1,2}\\.bin$').test(path)||!(body instanceof ArrayBuffer)||body.byteLength>524288||opts.upsert!==false)throw Error('scope');
      await verify(s);const a=await s.client.auth.getSession();if(a.error||a.data?.session?.user?.id!==actor||!safe(s,g)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))throw Error('session');
      const r=await fetch(host+'/storage/v1/object/'+BUCKET+'/'+path,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+a.data.session.access_token,'content-type':'application/octet-stream','x-upsert':'false','cache-control':'no-store'},body,redirect:'error',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('upload');if(r.body)await r.body.cancel();return null;
    }})}};
    const run=makeNeutralUpload({client,server,progress:(n,total)=>{if(safe(s,g)){e('meter').max=total;e('meter').value=n;e('status').textContent=tr('أجزاء مؤكدة: ','Confirmed bytes: ')+n+' / '+total;}}});
    const out=await run(f,e('member').value,crypto.randomUUID());if(!safe(s,g))return;if(uuid(out.job)){job=out.job;e('form').hidden=true;await readStatus(s,g,job);}else {stage='closed';e('status').textContent=tr('لم يؤكد الخادم الحجز؛ راجع الأهلية والسعة المخصصة أو السعة التجريبية المشتركة قبل المحاولة.','Reservation not confirmed; check eligibility and individual or shared pilot capacity before retrying.');}
   }catch{if(safe(s,g))e('status').textContent=tr('لم تُؤكّد العملية. لم تُنشر أي ملفات.','The operation was not confirmed. No files were published.');}
   finally{if(safe(s,g)){e('file').value='';busy=false;e('submit').disabled=e('refresh').disabled=e('member').disabled=e('provider-withdraw').disabled=false;}}
  });
  e('check').addEventListener('click',async()=>{const s=getSession(),g=generation;if(!s||busy||!job||!safe(s,g))return;busy=true;try{await readStatus(s,g,job);}catch{if(safe(s,g))e('status').textContent=tr('تعذّر تأكيد الحالة.','Status could not be confirmed.');}finally{if(safe(s,g))busy=false;}});
  e('refresh').addEventListener('click',()=>void load());if(typeof MutationObserver==='function')new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});clear();return{clear,load};
 };
})();
