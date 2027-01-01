(()=>{'use strict';const e=id=>document.getElementById(id),el=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);return n};let en=new URLSearchParams(location.search).get('bioLang')==='en';let offlineStatus=null,checking=false,statusRequest=0,retrying=false,retryNotice=null;const CURRENT_OFFLINE_VERSION="biomed-encyclopedia-v383r2-public-education";
const names={devices:['الأجهزة الطبية','Medical devices'],imaging:['التصوير الطبي','Medical imaging'],prosthetics:['الأطراف الصناعية والمساند','Prosthetics'],electronics:['الإلكترونيات الطبية','Medical electronics'],biosignals:['الإشارات الحيوية','Biosignals'],imgproc:['معالجة الصور','Image processing'],labequip:['معدات المختبرات','Laboratory equipment'],clinical:['الهندسة السريرية','Clinical engineering'],biomaterials:['المواد الحيوية','Biomaterials'],biomechanics:['الميكانيك الحيوي','Biomechanics'],informatics:['المعلوماتية الطبية','Medical informatics'],robotics:['الروبوتات الطبية','Medical robotics'],orthotics:['الأجهزة التقويمية','Orthotics'],rehab:['هندسة التأهيل','Rehabilitation engineering'],dictionary:['القاموس','Glossary']};
const labs=[['scientific-assistant.html','المساعد العلمي المحلي','Local scientific assistant'],['beam-bending-lab.html','انحناء العارضة','Beam bending'],['common-mode-noise-lab.html','الضوضاء المشتركة','Common-mode noise'],['prosthetics-joint-lab.html','المفصل الصناعي','Prosthetic joint'],['prosthetics-load-balance-lab.html','توزيع الحمل','Load balance'],['prosthetics-fixture-check.html','التحقق من التركيب','Fixture check'],['quantizer-range-lab.html','الكمّ والمدى','Quantization'],['sampling-twins-lab.html','أخذ العينات','Sampling'],['sensor-calibration-lab.html','معايرة الحساسات','Calibration'],['signal-transients-lab.html','الإشارات العابرة','Signal transients']];
const t=(a,b)=>en?b:a,clean=x=>typeof x==='string'?x:'',key=s=>clean(s).normalize('NFKC').toLowerCase().replace(/[ـ\u064b-\u065f]/g,'');
const rows=[];for(const [cat,items] of Object.entries(window.BIOMEDAPP_BRANCH_ENTRIES||{})){for(const x of items){if(x&&typeof x.title==='string')rows.push({cat,id:x.id,ar:x,english:window.BiomedContentEN?.archive?.[x.id],review:true});}}
for(const x of window.BiomedLegacyContentEN?.bundled?.()||[]){if(x?.original?.title)rows.push({cat:x.dept,id:x.id,ar:x.original,english:x.english,review:true})}
for(const x of window.BIOMEDAPP_DICTIONARY_V31?.bundled?.()||[]){if(x?.ar&&x?.en)rows.push({cat:'dictionary',id:x.id,ar:{title:x.ar+' — '+x.en,description:x.def,purpose:x.example},english:{title:x.en+' — '+x.ar,description:x.enDef,purpose:x.enExample},review:true});}
function photo(parent,x){let p=window.BIOMEDAPP_ARCHIVE_REVIEW_PHOTOS?.[x.id];if(!p){const q=window.BIOMEDAPP_PHOTOS?.devices?.[x.ar.photoId];if(q?.rightsStatus==='source-declaration-reviewed')p={...q,file:q.url,captionAr:q.notice,captionEn:q.noticeEn};}if(!p||typeof p.file!=='string'||!/^\.\/assets\/photos\/[A-Za-z0-9/_-]+\.(?:webp|png|jpg|jpeg)$/.test(p.file)||!p.author||!p.license)return;const f=el('figure'),im=el('img');im.src=p.file;im.alt=t('صورة تعليمية مرجعية','Reference teaching image');im.loading='lazy';im.addEventListener('error',()=>{f.hidden=true},{once:true});f.append(im,el('figcaption',[clean(en?p.captionEn:p.captionAr),clean(p.title),p.author,p.license,clean(p.licenseUrl),clean(p.source),clean(en?p.changes:p.changesAr)].filter(Boolean).join(' · ')));parent.append(f)}
function render(){const search=key(e('search').value.trim()),cat=e('category').value,out=e('rows');out.replaceChildren();const picked=rows.filter(x=>(!cat||x.cat===cat)&&(!search||key(JSON.stringify([x.ar.title,x.ar.description,x.english?.title,x.english?.description,x.ar.relatedTerms])).includes(search)));e('count').textContent=t('المواد المتاحة في النسخة المضمّنة: ','Bundled entries available: ')+picked.length+' / '+rows.length;for(const x of picked){const a=x.ar,chosen=en&&x.english?.description?{...a,...x.english}:a;const title=clean(chosen.title)||clean(en?a.enTitle:a.title),card=el('article'),d=el('details');d.append(el('summary',title),el('p',clean(chosen.description)));const badge=el('p',t('تعليمي، قيد المراجعة العلمية','Educational; pending scientific review'));badge.className='review';d.append(badge);if(en&&chosen===a)d.append(el('p','Arabic source; English explanation unavailable.'));for(const [k,ar,eng] of [['physics','مبدأ العمل','Principle'],['purpose','الهدف والمثال','Purpose or example'],['signalFlow','تدفق الإشارة','Signal flow'],['prosCons','المحددات','Limitations'],['versions','الأنواع','Variants'],['source','المصدر المسجل','Recorded source'],['sourceUrl','رابط المرجع (قد يحتاج اتصالاً)','Reference URL (may need internet)']]){if(clean(chosen[k]))d.append(el('strong',t(ar,eng)),el('p',chosen[k]));}if(Array.isArray(chosen.parts)&&chosen.parts.length){d.append(el('strong',t('المكونات','Components')));const l=el('ul');for(const p of chosen.parts)if(p?.name)l.append(el('li',clean(p.name)+' — '+clean(p.role)));d.append(l);}if(clean(chosen.quizQ)){const b=el('details');b.append(el('summary',chosen.quizQ),el('p',clean(chosen.quizA)));d.append(b);}if(x.cat!=='dictionary')d.addEventListener('toggle',()=>{if(d.open&&!d.dataset.photoChecked){d.dataset.photoChecked='1';photo(d,x);}});card.append(d);out.append(card);}}
function labels(){const previous=e('category').value;document.documentElement.lang=en?'en':'ar';document.documentElement.dir=en?'ltr':'rtl';for(const [id,a,b] of [['heading','موسوعة الطب الحياتي بلا إنترنت','BIOMEDAPP offline education'],['notice','أنت في وضع القراءة التعليمي المحلي. الحساب والمالك والطلاب والرفع والإشعارات والبيانات الحية تحتاج اتصالاً. المحتوى التعليمي المضمّن مسودة قيد المراجعة وليس دليلاً سريرياً.','Offline educational reading only. Accounts, owner/student tools, uploads, notifications and live data require internet. Bundled material is under review, not clinical advice.'],['online','العودة إلى الموسوعة المتصلة ↻','Return to online encyclopedia ↻'],['labs-title','المختبرات التعليمية وحالة الحفظ','Educational labs and download status'],['lab-note','المواد والمختبرات المحفوظة فقط تعمل دون اتصال. الملفات غير المكتملة تحتاج إلى الإنترنت.','Only saved materials and labs work offline. Incomplete downloads need internet.'],['cards-title','المواد والقاموس العلمي','Science lessons and glossary'],['search-label','بحث بالعنوان أو المصطلح','Search a lesson or term'],['category-label','القسم','Specialty']])e(id).textContent=t(a,b);e('lang').textContent=en?'العربية':'English';e('category').replaceChildren();const o=el('option',t('كل الأقسام','All specialties'));o.value='';e('category').append(o);for(const c of new Set(rows.map(x=>x.cat))){const p=el('option',names[c]?.[en?1:0]||c);p.value=c;e('category').append(p);}e('category').value=previous;renderLabStatus();render();}
function renderLabStatus(){
 const status=e('offline-status'),links=e('lab-links');links.replaceChildren();
 const groups=offlineStatus?.groups;
 const retry=e('retry-download');
 const support=typeof navigator.serviceWorker?.register==='function',controller=navigator.serviceWorker?.controller;
 const needsSetup=!controller||offlineStatus?.version!==CURRENT_OFFLINE_VERSION;
 const incomplete=needsSetup||!offlineStatus?.reader||!labs.every(([url])=>groups?.[url]===true)||offlineStatus.photos!==offlineStatus.totalPhotos;
 if(!retrying&&!checking&&retryNotice==='complete'&&incomplete)retryNotice='error';
 retry.hidden=!(retrying||(!checking&&incomplete&&(support||controller)));
 retry.disabled=retrying||checking||navigator.onLine===false;
 retry.textContent=retrying?t('جارٍ إكمال التنزيل…','Completing downloads…'):(!controller?t('تهيئة الحفظ بلا إنترنت','Set up offline downloads'):needsSetup?t('تحديث الحفظ بلا إنترنت','Update offline downloads'):t('إكمال تنزيل المختبرات','Complete lab downloads'));
 e('retry-status').textContent=retrying?t('جارٍ تجهيز الملفات التعليمية العامة. قد يحتاج ذلك بعض الوقت.','Preparing public educational files. This may take a moment.'):retryNotice==='complete'?t('اكتمل حفظ الملفات التعليمية.','Educational files are saved.'):retryNotice==='partial'?t('ما زالت بعض الملفات ناقصة. حاول مجدداً عندما يكون الاتصال أفضل.','Some files are still missing. Retry when your connection improves.'):retryNotice==='error'?t('تعذّر تأكيد إكمال التنزيل. تحقق من الاتصال ثم حاول مجدداً.','Could not confirm download completion. Check your connection and retry.'):'';
 if(checking)status.textContent=t('جارٍ التحقق من الملفات المحفوظة…','Checking downloaded files…');
 else if(!offlineStatus)status.textContent=t('لم يتأكد اكتمال الحفظ على هذا المتصفح. عند توفر الاتصال اضغط تهيئة الحفظ.','Offline storage has not been verified. When online, select Set up offline downloads.');
 else{
  const n=labs.filter(([url])=>groups[url]===true).length;
  status.textContent=(offlineStatus.reader?t('مواد القراءة الأساسية محفوظة.','Core reader files are saved.'):t('ملفات القراءة الأساسية غير مكتملة.','Core reader files are incomplete.'))+' '+t('المختبرات المحفوظة: ','Saved labs: ')+n+'/'+labs.length+' · '+t('الصور الاختيارية: ','Optional images: ')+offlineStatus.photos+'/'+offlineStatus.totalPhotos+(needsSetup?t(' · يمكنك تحديث الحفظ مع بقاء النسخة المحفوظة حتى يكتمل التحديث.',' · You can update downloads; previously saved files remain until the update completes.'):'');
 }
 for(const [url,ar,eng]of labs){
  const saved=groups?.[url]===true;
  const state=saved?t('محفوظ','Saved'):groups?t('يتطلب اتصالاً','Needs internet'):t('الحفظ غير مؤكّد','Not verified');
  const link=el('a',t(ar,eng)+' — '+state);
  const blocked=!saved&&navigator.onLine===false;
  if(!blocked)link.href='./'+url+'?bioLang='+(en?'en':'ar');
  else{link.setAttribute('aria-disabled','true');link.setAttribute('role','link');}
  links.append(link);
 }
}
function validReport(report,type){return report?.type===type&&typeof report.reader==='boolean'&&report.groups&&labs.every(([url])=>typeof report.groups[url]==='boolean')&&Number.isInteger(report.photos)&&Number.isInteger(report.totalPhotos)&&report.photos>=0&&report.photos<=report.totalPhotos;}
function workerRequest(controller,type,timeout){return new Promise((resolve,reject)=>{
 const channel=new MessageChannel(),timer=setTimeout(()=>{channel.port1.close();reject(Error('No cache reply'));},timeout);
 channel.port1.onmessage=event=>{clearTimeout(timer);channel.port1.close();resolve(event.data)};
 try{controller.postMessage({type},[channel.port2]);}catch(err){clearTimeout(timer);channel.port1.close();reject(err);}
});}
// Wait only for an activated controller, never infer readiness from registration alone.
function waitForController(previous,registration){
 const sw=navigator.serviceWorker;
 return new Promise((resolve,reject)=>{
  let watched=null;const done=(error,controller)=>{clearTimeout(timer);sw.removeEventListener('controllerchange',check);registration.removeEventListener('updatefound',check);watched?.removeEventListener('statechange',check);error?reject(error):resolve(controller)};
  function check(){
   const current=sw.controller;
   if(current&&current!==previous){done(null,current);return;}
   if(watched?.state==='redundant'){done(Error('Offline update not installed'));return;}
   const candidate=registration.installing||registration.waiting||registration.active;
   if(candidate&&candidate!==watched){watched?.removeEventListener('statechange',check);watched=candidate;watched.addEventListener('statechange',check);}
   if(watched?.state==='redundant'){done(Error('Offline update not installed'));}
  }
  const timer=setTimeout(()=>done(Error('Offline setup not confirmed')),240000);
  sw.addEventListener('controllerchange',check);registration.addEventListener('updatefound',check);check();
 });
}
async function setupOrUpdate(previous){
 const sw=navigator.serviceWorker;
 const registration=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'});
 if(sw.controller&&sw.controller!==previous)return sw.controller;
 if(previous&&!registration.installing&&!registration.waiting)await registration.update();
 else if(!previous&&!registration.active&&!registration.installing&&!registration.waiting)await registration.update();
 if(sw.controller&&sw.controller!==previous)return sw.controller;
 if(previous&&!registration.installing&&!registration.waiting&&registration.active===previous)throw Error('Offline update not installed');
 return waitForController(previous,registration);
}
async function retryDownloads(){
 let controller=navigator.serviceWorker?.controller;
 if(retrying||checking||(!controller&&typeof navigator.serviceWorker?.register!=='function')||navigator.onLine===false)return;
 retrying=true;retryNotice=null;++statusRequest;renderLabStatus();
 try{
  if(!controller||offlineStatus?.version!==CURRENT_OFFLINE_VERSION){
   controller=await setupOrUpdate(controller);
   const status=await workerRequest(controller,'PUBLIC_OFFLINE_STATUS_V1',3000);
   if(controller!==navigator.serviceWorker?.controller||!validReport(status,'PUBLIC_OFFLINE_STATUS_V1')||status.version!==CURRENT_OFFLINE_VERSION)throw Error('Offline update not verified');
   offlineStatus=status;
  }
  const report=await workerRequest(controller,'PUBLIC_OFFLINE_RETRY_V1',240000);
  if(controller!==navigator.serviceWorker?.controller||!validReport(report,'PUBLIC_OFFLINE_RETRY_V1')||report.version!==CURRENT_OFFLINE_VERSION)throw Error('Unverified download status');
  offlineStatus=report;
  retryNotice=report.reader&&labs.every(([url])=>report.groups[url])&&report.photos===report.totalPhotos?'complete':'partial';
 }catch{retryNotice='error';}
 finally{retrying=false;await checkOfflineStatus();}
}
async function checkOfflineStatus(){
 if(retrying){renderLabStatus();return;}
 const generation=++statusRequest,controller=navigator.serviceWorker?.controller;
 offlineStatus=null;checking=true;renderLabStatus();
 if(!controller){checking=false;renderLabStatus();return;}
 try{
  const report=await workerRequest(controller,'PUBLIC_OFFLINE_STATUS_V1',3000);
  if(generation!==statusRequest||controller!==navigator.serviceWorker?.controller)return;
  if(validReport(report,'PUBLIC_OFFLINE_STATUS_V1'))offlineStatus=report;
 }catch{}
 finally{if(generation===statusRequest){checking=false;renderLabStatus();}}
}
e('retry-download').addEventListener('click',retryDownloads);
e('lang').addEventListener('click',()=>{en=!en;labels()});e('search').addEventListener('input',render);e('category').addEventListener('change',render);
window.addEventListener('online',()=>{if(!navigator.serviceWorker?.controller&&!retrying)return retryDownloads();return checkOfflineStatus();});window.addEventListener('offline',renderLabStatus);navigator.serviceWorker?.addEventListener('controllerchange',checkOfflineStatus);
labels();if(!navigator.serviceWorker?.controller&&navigator.onLine!==false&&typeof navigator.serviceWorker?.register==='function')void retryDownloads();else void checkOfflineStatus();})();
