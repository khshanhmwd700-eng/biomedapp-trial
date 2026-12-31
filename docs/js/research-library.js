/* BIOMEDAPP bibliography: original Arabic reading notes, not full article copies. */
(() => {
 'use strict';
 const sources=Object.freeze([
  ['إشارات القلب','PTB-XL: مجموعة بيانات لتخطيط القلب','Wagner وآخرون','Scientific Data، 2020، المقال 154','10.1038/s41597-020-0495-6','يعرض البحث وصف البيانات وتقسيمات التدريب والاختبار. راقب توزيع السجلات بحسب صاحبها قبل مقارنة الطرق.'],
  ['الإشارات الحيوية','PhysioNet: بيانات وأدوات الإشارات الفسيولوجية','Goldberger وآخرون','Circulation، 2000، المجلد 101','10.1161/01.cir.101.23.e215','يعرّف البحث أرشيف الإشارات وأدوات تحليلها. فرّق بين تعريف مجموعة البيانات ووثائق الأداة قبل تطبيق طريقة منشورة.'],
  ['تنظيم صور الدماغ','BIDS: بنية لتنظيم بيانات أبحاث التصوير العصبي','Gorgolewski وآخرون','Scientific Data، 2016، المقال 160044','10.1038/sdata.2016.44','يناقش البحث توحيد أسماء الملفات والبيانات الوصفية. جرّب تنظيم ملفات وهمية بحيث يستطيع باحث آخر فهمها دون تخمين.'],
  ['الأطراف والإشارات العضلية','NinaPro: بيانات الإشارات العضلية لأبحاث الأطراف الصناعية','Atzori وآخرون','Scientific Data، 2014، المقال 140053','10.1038/sdata.2014.53','يوثّق البحث بيانات الإشارات العضلية والحركة. فرّق بين إعادة تجربة على نفس المثال واختبارها على مجموعة مستقلة.'],
  ['معالجة الصور','قياس اتفاق أقنعة تقسيم الصور ثلاثية الأبعاد','Taha وHanbury','BMC Medical Imaging، 2015، 15:29','10.1186/s12880-015-0068-x','يقارن البحث مقاييس متعددة. عند مراجعة قناعين اصطناعيين فرّق بين تداخل المنطقة ومدى قرب حدودها.'],
  ['الميكانيكا الحيوية','نمذجة قوى العضلات وعزوم الركبة انطلاقاً من إشارة EMG','Lloyd وBesier','Journal of Biomechanics، 2003، 36:765–776','10.1016/S0021-9290(03)00010-1','يعرض البحث نموذجاً يربط الإشارات المقاسة بتقدير العزم. التقدير الناتج من النموذج ليس قياساً مباشراً لقوة كل عضلة.'],
  ['الميكانيكا الحيوية','وصف تنسيق حركة الأطراف أثناء المشي','Ivanenko وآخرون','Journal of Neuroscience، 2007، 27:11149–11161','10.1523/JNEUROSCI.2644-07.2007','يقارن البحث حركة أجزاء الطرف عبر أنماط حركة مختلفة. انتبه إلى الفرق بين وصف التناسق الحركي وتفسير سببه.'],
  ['علم القياس','المفردات الدولية لعلم القياس: المعايرة والتحقق','JCGM / BIPM','الطبعة الثالثة، البندان 2.39 و2.44','JCGM 200:2012','مرجع اصطلاحي يوضح أن وصف علاقة قراءات الجهاز بالمرجع يختلف عن إثبات أن متطلباً محدداً قد تحقق.','رقم الوثيقة'],
  ['الهندسة السريرية','نظرة عامة على برامج صيانة الأجهزة الطبية','منظمة الصحة العالمية (WHO)','WHO Medical Device Technical Series، 2011','9789241501538','مرجع لإدارة المعدات يميّز بين الصيانة الوقائية والتصحيحية والفحص. اقرأه إطاراً مؤسسياً، لا تعليمات لتشغيل جهاز بعينه.','ISBN'],
 ]);
 // English reading notes preserve each reference ID and do not replace the original citation.
 const english=Object.freeze([
  ['Heart signals','PTB-XL: an electrocardiography dataset','Wagner et al.','Scientific Data, 2020, article 154','The paper describes the data and the training and test splits. Check which participants contribute records to each split before comparing methods.'],
  ['Biosignals','PhysioNet: physiological signal data and tools','Goldberger et al.','Circulation, 2000, volume 101','The paper introduces the signal archive and its analysis tools. Distinguish the dataset definition from tool documentation before applying a published method.'],
  ['Neuroimaging data','BIDS: a structure for organizing neuroimaging data','Gorgolewski et al.','Scientific Data, 2016, article 160044','The paper discusses consistent filenames and metadata. Try organizing fictional files so another researcher can understand them without guessing.'],
  ['Prosthetics and EMG','NinaPro: muscle signal data for prosthetics research','Atzori et al.','Scientific Data, 2014, article 140053','The paper documents muscle signals and movement data. Repeating an exercise on the same example is different from testing it on an independent dataset.'],
  ['Image processing','Measuring agreement between 3D image segmentation masks','Taha and Hanbury','BMC Medical Imaging, 2015, 15:29','The paper compares several metrics. For two synthetic masks, distinguish overlap from how closely the boundaries align.'],
  ['Biomechanics','Modeling muscle forces and knee moments from EMG','Lloyd and Besier','Journal of Biomechanics, 2003, 36:765–776','The paper presents a model relating measured signals to an estimate of joint moment. A model estimate is not a direct measurement of each muscle’s force.'],
  ['Biomechanics','Describing coordination of limb motion during walking','Ivanenko et al.','Journal of Neuroscience, 2007, 27:11149–11161','The paper compares limb movement across patterns of motion. Distinguish a description of coordination from an explanation of what causes it.'],
  ['Metrology','International Vocabulary of Metrology: calibration and verification','JCGM / BIPM','Third edition, clauses 2.39 and 2.44','This vocabulary distinguishes describing how a reading relates to a reference from obtaining evidence that a specified requirement was met.'],
  ['Clinical engineering','Overview of medical equipment maintenance programmes','World Health Organization (WHO)','WHO Medical Device Technical Series, 2011','This equipment-management reference distinguishes preventive maintenance, corrective maintenance and inspection. Read it as an institutional framework, not as instructions for operating a device.']
 ]);
 const phrase={
  'بحوث ومراجع علمية':'Research and scientific references', 'فهرس المراجع':'Reference index',
  'تنزيل الملفات التعليمية':'Download teaching files',
  'دراسات أصلية قصيرة مبنية على بيانات افتراضية. مواد تعليمية وليست أبحاثاً محكّمة.':'Short original studies using fictional data. These are teaching materials, not peer-reviewed research.',
  'أثر المتوسط المتحرك على الاستجابة · PDF':'Effect of a moving average on response · PDF',
  'المتوسط وحدود القراءات المتكررة · PDF':'Mean and limits of repeated readings · PDF',
  'رفع أبحاث الطلبة غير متاح':'Student research uploads unavailable',
  'لا يمكن رفع الأبحاث الحقيقية أو نشرها حالياً. يمكنك فحص حجم الملف وصيغته الأولية على جهازك دون إرساله أو حفظه في الموسوعة.':'This page does not upload or publish actual research. You can check the file size and basic format on your device without sending or storing the file in the encyclopedia.',
  'اختر ملف PDF لإجراء فحص محلي أولي (حتى 50 MB): ':'Choose a PDF for a basic local check (up to 50 MB, 50,000,000 bytes): ',
  'جارٍ فحص الصيغة والحجم على جهازك…':'Checking the format and size on your device…',
  'اجتاز الملف فحص الحجم والترويسة الأولي فقط. لا يثبت ذلك أمان المحتوى أو سلامته. لم يُرفع أي ملف.':'The file size and header pass the basic check. This does not verify safety or content integrity. No file was uploaded.',
  'لم يطابق الملف صيغة PDF الأولية. لم يُرفع أي ملف.':'The file did not match the basic PDF format. No file was uploaded.',
  'الملف فارغ أو يتجاوز حد الفحص المحلي (50 MB). لم يُرفع أي ملف.':'The file is empty or above the local check limit of 50 MB (50,000,000 bytes). No file was uploaded.',
  'تعذّرت قراءة ترويسة الملف. لم يُرفع أي ملف.':'The file header could not be read. No file was uploaded.',
  'أدوات المعاينة الخاصة: اختبار بملف تدريبي':'Private preview tools: teaching-file test',
  'يستخدم هذا الاختبار ملفاً تدريبياً ثابتاً؛ ولا يستخدم الملف الذي اخترته ولا ينشره.':'The test uses a fixed teaching file from the system, not the file you selected. It does not publish anything.',
  'افتح حساب الاختبار للملف التدريبي':'Open the test account for the teaching file',
  'فهرس ببليوغرافي وملخّصات قراءة، باللغتين. الأرقام المرجعية مكتوبة دون روابط خارجية، ولا تُعاد استضافة المقالات هنا.':'A reference index with bilingual reading notes. Reference identifiers are shown without external links; the articles are not hosted here.',
  'البحث في المراجع':'Search references','بحث بالعنوان أو المؤلف أو رقم المرجع':'Search by title, author or reference ID',
  'الموضوع':'Topic','كل المواضيع':'All topics','إزالة عوامل التصفية':'Clear filters',
  'لا توجد مراجع مطابقة. جرّب كلمات أقصر أو أزل عوامل التصفية.':'No references match. Try shorter terms or clear the filters.',
  'رقم الوثيقة':'Document number',
  'المراجع العلمية':'Scientific references','ملفات تعليمية':'Teaching files','بحوث الطلبة':'Student research',
  'أقسام المكتبة':'Library sections','ترتيب المراجع':'Sort references','الترتيب الأصلي':'Original order',
  'العنوان':'Title','المؤلف':'Author','فحص الملف على الجهاز فقط':'Check the file on this device only',
  'لا تُرسل الملفات في هذه المرحلة.':'No files are sent at this stage.',
  'حد الفحص المحلي: 50 MB (50,000,000 بايت). حد الخادم والحصة لم يُؤكّدا بعد.':'Local check limit: 50 MB (50,000,000 bytes). Server limit and quota are not yet confirmed.',
  'التقدم المعروض لفحص الترويسة الصغيرة فقط، وليس رفع الملف.':'Progress only refers to the small header check, not upload.',
  'ضبط حد الملفات من 1 إلى 50 MB للمالك فقط بعد ربط صلاحية الخادم والتحقق منها.':'Only the owner may configure the file limit from 1 to 50 MB after the server capability is connected and verified.',
  'حالة الرفع: مقفل؛ لم يتم تفعيل إيداع بحوث الطلبة من هذه الواجهة.':'Upload status: locked; student research deposits are not enabled on this interface.',
  'افتح اختبار الإيداع الخاص':'Open private deposit test',
  'اختبار خاص فقط؛ لا يفتح رفع الطلاب.':'Private test only; this does not enable student uploads.',
  'عند فقدان الاتصال لن تُحفظ الملفات ولن يُستأنف رفعها تلقائياً.':'When offline, files are not retained or automatically uploaded when connection returns.',
  'لا يمكن المعاينة أو الفتح أو التنزيل حتى اكتمال الفحص والمراجعة وتفعيل الصلاحيات.':'Preview, opening and download remain unavailable until scanning, review and permissions are verified.',
  'رفع PDF غير مفعّل':'PDF upload disabled','فحص الترويسة':'Header check',
  'أُزيلت نتيجة الفحص؛ لم يُرسل أو يُحفظ شيء.':'Check result cleared; nothing was sent or stored.'

 };
 const useEnglish=()=>document.documentElement?.lang==='en';
 const t=(text,en=useEnglish())=>en&&(phrase[text]||false)||text;
 const catalogs=new WeakMap(),intakeFlush=new WeakMap();
 function flushIntake(){if(typeof document!=='undefined')for(const panel of document.querySelectorAll?.('[data-research-library]')||[])intakeFlush.get(panel)?.();}
 window.addEventListener?.('pagehide',flushIntake);
 window.addEventListener?.('biomed:session-cleared',flushIntake);
 if(typeof document!=='undefined')document.addEventListener?.('click',event=>{if(event.target?.closest?.('[onclick="logoutCurrentUser()"], #oa-close'))flushIntake();},true);
 let panelCounter=0;
 window.addEventListener?.('biomed-language-change',()=>{
  for(const panel of document.querySelectorAll('[data-research-library]'))catalogs.get(panel)?.();
 });
 function el(p,n,t){const x=document.createElement(n);if(t)x.textContent=t;p.append(x);return x;}
 const clean=value=>String(value??'').normalize('NFC').trim().replace(/\s+/gu,' ');
 function referenceKey(value){
  const key=clean(value).toLowerCase().replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'').replace(/^doi\s*:\s*/,'');
  if(/^10\.\d{4,9}\/\S+$/.test(key))return key;
  const isbn=key.replace(/^isbn(?:-1[03])?\s*:?\s*/,'').replace(/[\s-]/g,'');
  return /^(\d{13}|\d{9}[\dx])$/.test(isbn)?isbn:key;
 }
 const lookup=key=>sources.find(r=>referenceKey(r[4])===referenceKey(key));
 const teachingFiles=Object.freeze([['أثر المتوسط المتحرك على الاستجابة','moving-average.pdf'],['المتوسط وحدود القراءات المتكررة','repeat-measurement.pdf']]);
 function favoriteItems(){
  const ids=window.BiomedFavoriteIdentity;if(!ids)return [];
  return [...sources.map((record,i)=>({id:ids.id('reference',referenceKey(record[4])),title:record[1],titleEn:english[i][1],body:[...record,...english[i]].join(' '),reference:record[4],type:'مرجع علمي'})),
   ...teachingFiles.map(([title,pdf])=>({id:ids.id('pdf',pdf),title,titleEn:phrase[title+' · PDF']||title,body:pdf,pdf,type:'ملف تعليمي PDF'}))];
 }
 function resolveFavorite(id){return favoriteItems().find(x=>x.id===id)||null;}
 function distinctLegacy(rows){
  const seen=new Set();
  return (Array.isArray(rows)?rows:[]).filter(row=>{
   if(!row||typeof row!=='object')return false;
   // Same title alone is not enough: preserve editions, annotations and chapter links.
   const url=clean(row.url);
   const canonical=/^https?:\/\/(?:dx\.)?doi\.org\//i.test(url)?referenceKey(url):url;
   const key=JSON.stringify([clean(row.title),clean(row.cat),clean(row.desc),canonical]);
   if(seen.has(key))return false;
   seen.add(key);return true;
  });
 }
 // Deferred research intake contract. 50 MB means exactly 50,000,000 bytes.
 // The supplied adapter is ONLY for isolated tests; no live adapter is wired.
 const PDF_LIMIT=50000000,MB=1000000;
 const states=Object.freeze(['idle','offline_queued','uploading','scanning','pending_review','failed','quota_exceeded']);
 const validLimit=bytes=>Number.isSafeInteger(bytes)&&bytes>=MB&&bytes<=PDF_LIMIT&&bytes%MB===0;
 const integer=bytes=>Number.isSafeInteger(bytes)&&bytes>=0;
 async function preflight(file,limit=PDF_LIMIT){
  if(!validLimit(limit))return 'size';
  if(!file||typeof file.name!=='string'||!/\.pdf$/i.test(file.name)||file.type!=='application/pdf')return 'type';
  if(!integer(file.size)||file.size<8||file.size>limit)return 'size';
  try{
   const bytes=new Uint8Array(await file.slice(0,8).arrayBuffer());
   return bytes.length===8&&/^%PDF-[0-9]\.[0-9]$/.test(String.fromCharCode(...bytes))?'format':'type';
  }catch{return 'unreadable';}
 }
 // All supplied snapshots are schema-checked; even a positive simulated scan
 // cannot grant preview, download, upload or publication. No file, filename,
 // receipt token, private URL or payload is passed to the adapter or stored.
 function createIntakeRehearsal(adapter){
  let epoch=0,principal=null,snapshot=null,pending=false,uncertain=false,error='unverified';
  const lock=()=>{epoch++;principal=null;snapshot=null;pending=false;uncertain=false;error='unverified';};
  const identity=v=>v?.verified===true&&v.scope==='research-intake-mock-v1'&&v.mock_only===true&&v.upload_enabled===false&&v.publication_enabled===false&&
   typeof v.subject==='string'&&/^mock-[a-z0-9-]{4,48}$/.test(v.subject)&&['owner','student'].includes(v.role);
  const row=(v,p)=>v&&v.mock_only===true&&v.subject===p.subject&&v.upload_enabled===false&&v.publication_enabled===false&&
   v.preview_enabled===false&&v.download_enabled===false&&validLimit(v.limitBytes)&&integer(v.quotaBytes)&&integer(v.usedBytes)&&v.usedBytes<=v.quotaBytes&&
   integer(v.revision)&&states.includes(v.state)&&integer(v.totalBytes)&&v.totalBytes<=v.limitBytes&&integer(v.transferredBytes)&&v.transferredBytes<=v.totalBytes&&
   (!['scanning','pending_review'].includes(v.state)||(v.totalBytes>=8&&v.transferredBytes===v.totalBytes))&&
   (!['uploading','offline_queued'].includes(v.state)||v.totalBytes>=8);
  function publicView(){
   return Object.freeze({mockOnly:true,verified:!!principal&&!!snapshot,owner:principal?.role==='owner'&&!!snapshot,
    limitBytes:snapshot?.limitBytes??null,quotaBytes:snapshot?.quotaBytes??null,usedBytes:snapshot?.usedBytes??null,
    state:snapshot?.state??'unverified',transferredBytes:snapshot?.transferredBytes??0,totalBytes:snapshot?.totalBytes??0,
    percent:snapshot?.totalBytes?Math.floor(100*snapshot.transferredBytes/snapshot.totalBytes):0,
    pending,uncertain,error,canChangeLimit:principal?.role==='owner'&&!!snapshot&&!pending&&!uncertain,
    canResume:false,canUpload:false,canOpen:false,canPreview:false,canDownload:false,canPublish:false});
  }
  async function authorize(generation){
   const v=await adapter?.authorize?.();
   if(generation!==epoch)return null;
   if(!identity(v)||principal&&(v.subject!==principal.subject||v.role!==principal.role)){lock();return null;}
   principal={subject:v.subject,role:v.role};return principal;
  }
  async function readConfirmed(generation){
   const p=await authorize(generation);if(!p)return null;
   const r=await adapter.readStatus();if(generation!==epoch)return null;
   if(!row(r,p)){lock();return null;}
   // Discard unexpected fields rather than retaining arbitrary data.
   return {limitBytes:r.limitBytes,quotaBytes:r.quotaBytes,usedBytes:r.usedBytes,revision:r.revision,
    state:r.state,totalBytes:r.totalBytes,transferredBytes:r.transferredBytes};
  }
  async function refresh(){
   if(pending)return publicView();
   const g=++epoch;pending=true;
   try{const r=await readConfirmed(g);if(g!==epoch||!r)return publicView();
    if(snapshot&&r.revision<snapshot.revision){lock();return publicView();}
    snapshot=r;uncertain=false;error=null;
   }catch{if(g===epoch){snapshot=null;principal=null;uncertain=true;error='read_not_confirmed';}}
   finally{if(g===epoch)pending=false;}
   return publicView();
  }
  async function setLimitMB(value){
   const bytes=Number.isSafeInteger(value)?value*MB:NaN;
   if(!validLimit(bytes)||!principal||principal.role!=='owner'||!snapshot||pending||uncertain)return publicView();
   const g=++epoch,revision=snapshot.revision;pending=true;error=null;
   try{
    const p=await authorize(g);if(g!==epoch||p?.role!=='owner')return publicView();
    const ack=await adapter.updateLimit({limitBytes:bytes,expectedRevision:revision});
    if(g!==epoch)return publicView();
    // Re-read under fresh authorization; mutation acknowledgment alone is never enough.
    const r=await readConfirmed(g);if(g!==epoch||!r)return publicView();
    snapshot=r;
    if(ack?.mock_only!==true||ack?.confirmed!==true||ack?.subject!==p.subject||
      r.limitBytes!==bytes||r.revision!==revision+1){uncertain=true;error='write_not_confirmed';}
   }catch{if(g===epoch){snapshot=null;principal=null;uncertain=true;error='write_not_confirmed';}}
   finally{if(g===epoch)pending=false;}
   return publicView();
  }
  return Object.freeze({view:publicView,refresh,setLimitMB,logout:lock});
 }
 // Isolated UI rehearsal entry point only. The normal render() never invokes
 // this function or constructs a mock adapter. No file input or upload URL.
 function renderIntakeRehearsal(panel,adapter){
  intakeFlush.get(panel)?.();panel.setAttribute('data-research-library','');panel.setAttribute('data-no-ui-translation','');
  const controller=createIntakeRehearsal(adapter);
  const label=(ar,en)=>useEnglish()?en:ar;
  const textStates={idle:['بانتظار الإرسال','Awaiting submission'],offline_queued:['انتظار الاتصال (محاكاة)','Offline queue (simulation)'],
   uploading:['رفع افتراضي','Simulated upload'],scanning:['فحص افتراضي','Simulated scanning'],pending_review:['بانتظار المراجعة','Pending review'],
   failed:['تعذر الإكمال','Failed'],quota_exceeded:['تجاوز الحصة','Quota exceeded'],unverified:['الحالة غير موثقة','Status unverified']};
  const formatBytes=n=>n===null?label('غير مؤكدة','Unconfirmed'):(n/MB).toLocaleString(useEnglish()?'en':'ar',{maximumFractionDigits:6})+' MB';
  let disposed=false;
  function draw(){
   if(disposed)return;panel.replaceChildren();
   el(panel,'h3',label('محاكاة عقد رفع البحوث (لا ملفات حقيقية)','Mock research-intake contract (no actual files)'));
   const v=controller.view(),status=el(panel,'p',label(...textStates[v.state]));status.setAttribute('role','status');
   el(panel,'p',label('حد الملف المؤكد في المحاكاة: ','Mock confirmed file limit: ')+formatBytes(v.limitBytes));
   el(panel,'p',label('الحصة المستخدمة / الإجمالية في المحاكاة: ','Mock quota used / total: ')+formatBytes(v.usedBytes)+' / '+formatBytes(v.quotaBytes));
   const progress=el(panel,'progress');progress.max=100;progress.value=v.percent;progress.setAttribute('aria-label',label('تقدم افتراضي فقط','Simulated progress only'));
   if(v.pending)el(panel,'p',label('جارٍ التحقق من الحالة…','Checking status…'));
   if(v.uncertain||v.error)el(panel,'p',label('لا يوجد تأكيد صالح. أعد التحقق من الحالة قبل أي محاولة أخرى.','No valid confirmation. Recheck state before any further attempt.'));
   const refresh=el(panel,'button',label('تحقق من الحالة مجدداً','Recheck status'));refresh.type='button';refresh.disabled=v.pending;
   refresh.addEventListener('click',async()=>{const p=controller.refresh();draw();await p;draw();});
   if(v.owner){
    const input=el(panel,'input');input.type='number';input.min='1';input.max='50';input.step='1';input.value=String(v.limitBytes/MB);input.setAttribute('aria-label',label('حد الملف (MB)','File limit (MB)'));
    const save=el(panel,'button',label('اعتماد الحد في المحاكاة','Confirm mock file limit'));save.type='button';save.disabled=!v.canChangeLimit;
    save.addEventListener('click',async()=>{const p=controller.setLimitMB(Number(input.value));draw();await p;draw();});
   }
   for(const names of [['استئناف الرفع غير مفعّل','Resume disabled'],['المعاينة غير مفعلة','Preview disabled'],['التنزيل غير مفعّل','Download disabled']]){const b=el(panel,'button',label(...names));b.type='button';b.disabled=true;}
  }
  const clear=()=>{controller.logout();draw();};intakeFlush.set(panel,clear);
  catalogs.set(panel,draw);draw();
  return Object.freeze({refresh:async()=>{const p=controller.refresh();draw();await p;draw();},logout:clear,dispose:()=>{disposed=true;controller.logout();panel.replaceChildren();intakeFlush.delete(panel);catalogs.delete(panel);}});
 }
 function render(panel,options={}){

  intakeFlush.get(panel)?.();
  panel.replaceChildren();
  panel.setAttribute('data-research-library','');
  panel.setAttribute('data-no-ui-translation','');
  const staticLabels=[],attributes=[];
  const ui=(p,n,text)=>{
   const element=el(p,n,t(text));staticLabels.push([element,text]);return element
  };
  const uiAttr=(element,name,text)=>{
   element.setAttribute(name,t(text));attributes.push([element,name,text]);
  };
  ui(panel,'h3','بحوث ومراجع علمية');
  const tabs=el(panel,'div');
  tabs.setAttribute('role','tablist');uiAttr(tabs,'aria-label','أقسام المكتبة');
  tabs.style.cssText='display:flex;flex-wrap:wrap;gap:.5rem;margin-block:.5rem 1rem;align-items:stretch';
  const bibliography=el(panel,'section');
  ui(bibliography,'h4','فهرس المراجع');
  const uploads=el(panel,'section');uploads.className='info-box';
  ui(uploads,'h4','تنزيل الملفات التعليمية');
  ui(uploads,'p','دراسات أصلية قصيرة مبنية على بيانات افتراضية. مواد تعليمية وليست أبحاثاً محكّمة.');
  for(const [title,file] of teachingFiles){
    const line=el(uploads,'div');line.style.cssText='display:flex;flex-wrap:wrap;align-items:center;gap:4px';
    const a=ui(line,'a',title+' · PDF');a.href='./assets/research/'+file;a.download=file;a.className='themed-btn';a.style.margin='4px';a.dataset.biomedPdf=file;
    if(typeof window.makeFavoriteButton==='function')window.makeFavoriteButton(line,{id:window.BiomedFavoriteIdentity?.id('pdf',file),title,type:'ملف تعليمي PDF'});
  }
  const intake=el(panel,'section');intake.className='info-box';
  ui(intake,'h4','رفع أبحاث الطلبة غير متاح');
  ui(intake,'p','لا يمكن رفع الأبحاث الحقيقية أو نشرها حالياً. يمكنك فحص حجم الملف وصيغته الأولية على جهازك دون إرساله أو حفظه في الموسوعة.');
  ui(intake,'p','حد الفحص المحلي: 50 MB (50,000,000 بايت). حد الخادم والحصة لم يُؤكّدا بعد.');
  ui(intake,'p','ضبط حد الملفات من 1 إلى 50 MB للمالك فقط بعد ربط صلاحية الخادم والتحقق منها.');
  ui(intake,'p','حالة الرفع: مقفل؛ لم يتم تفعيل إيداع بحوث الطلبة من هذه الواجهة.');
  ui(intake,'p','عند فقدان الاتصال لن تُحفظ الملفات ولن يُستأنف رفعها تلقائياً.');
  ui(intake,'p','لا يمكن المعاينة أو الفتح أو التنزيل حتى اكتمال الفحص والمراجعة وتفعيل الصلاحيات.');
  const lockedUpload=ui(intake,'button','رفع PDF غير مفعّل');lockedUpload.type='button';lockedUpload.disabled=true;lockedUpload.className='themed-btn';
  const localCheck=el(intake,'details');
  ui(localCheck,'summary','فحص الملف على الجهاز فقط');
  ui(localCheck,'p','لا تُرسل الملفات في هذه المرحلة.');
  const label=el(localCheck,'label');
  ui(label,'span','اختر ملف PDF لإجراء فحص محلي أولي (حتى 50 MB): ');
  const pick=el(label,'input');pick.type='file';pick.accept='.pdf,application/pdf';
  pick.style.cssText='display:block;width:100%;max-width:100%;margin-block:.5rem';
  ui(localCheck,'p','التقدم المعروض لفحص الترويسة الصغيرة فقط، وليس رفع الملف.');
  const progress=el(localCheck,'progress');progress.max=100;progress.value=0;uiAttr(progress,'aria-label','فحص الترويسة');
  const check=el(localCheck,'p');check.setAttribute('role','status');
  let checkId=0,checkMessage='';
  const setCheck=text=>{checkMessage=text;check.textContent=t(text);};
  let privateClose=null;const closePrivate=()=>{privateClose?.();privateClose=null;};
  intakeFlush.set(panel,()=>{closePrivate();checkId++;pick.value='';progress.value=0;setCheck('أُزيلت نتيجة الفحص؛ لم يُرسل أو يُحفظ شيء.');});
  pick.addEventListener('change',async()=>{
   const id=++checkId, file=pick.files?.[0];pick.value='';
   progress.value=0;
   if(!file){setCheck('');return;}
   setCheck('جارٍ فحص الصيغة والحجم على جهازك…');
   const result=await preflight(file);
   if(id!==checkId||!check.isConnected)return;
   progress.value=result==='format'?100:0;
   setCheck({
    format:'اجتاز الملف فحص الحجم والترويسة الأولي فقط. لا يثبت ذلك أمان المحتوى أو سلامته. لم يُرفع أي ملف.',
    type:'لم يطابق الملف صيغة PDF الأولية. لم يُرفع أي ملف.',
    size:'الملف فارغ أو يتجاوز حد الفحص المحلي (50 MB). لم يُرفع أي ملف.',
    unreadable:'تعذّرت قراءة ترويسة الملف. لم يُرفع أي ملف.'
   }[result]);
  });
  const account=ui(intake,'a','الذهاب إلى حساب الطالب لفحص إتاحة رفع البحوث');account.href='./account.html';account.className='themed-btn';
  const views=[bibliography,uploads,intake],labels=['المراجع العلمية','ملفات تعليمية','بحوث الطلبة'];
  const prefix='biomedResearch'+(++panelCounter);
  const tabButtons=views.map((view,i)=>{
   const button=ui(tabs,'button',labels[i]);
   button.type='button';button.className='themed-btn';
   button.style.cssText='min-height:44px;flex:1 1 9rem;white-space:normal;overflow-wrap:anywhere';
   button.id=prefix+'Tab'+i;view.id=prefix+'Panel'+i;
   button.setAttribute('role','tab');button.setAttribute('aria-controls',view.id);
   view.setAttribute('role','tabpanel');view.setAttribute('aria-labelledby',button.id);view.tabIndex=0;
   button.addEventListener('click',()=>chooseTab(i));
   button.addEventListener('keydown',event=>{
    const rtl=!useEnglish();let next;
    if(event.key==='Home')next=0;
    else if(event.key==='End')next=views.length-1;
    else if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
     const delta=(event.key==='ArrowRight'?1:-1)*(rtl?-1:1);
     next=(i+delta+views.length)%views.length;
    }else return;
    event.preventDefault();chooseTab(next);tabButtons[next].focus();
   });
   return button;
  });
  function chooseTab(index){
   if(index!==2)closePrivate();
   for(const [i,view] of views.entries()){
    const active=i===index,button=tabButtons[i];view.hidden=!active;
    button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
    button.className='themed-btn'+(active?' active-sort':'');
    button.style.borderColor=active?'#087e76':'';
    button.style.borderWidth=active?'2px':'';
    button.style.fontWeight=active?'750':'';
    button.style.background=active?'#096d6c':'';
    button.style.color=active?'#fff':'';
   }
  }
  chooseTab(0);
  ui(bibliography,'p','فهرس ببليوغرافي وملخّصات قراءة، باللغتين. الأرقام المرجعية مكتوبة دون روابط خارجية، ولا تُعاد استضافة المقالات هنا.');
  const filter=el(bibliography,'div');filter.className='info-box';
  filter.setAttribute('role','group');uiAttr(filter,'aria-label','البحث في المراجع');
  const row=el(filter,'div');row.style.cssText='display:flex;flex-wrap:wrap;gap:.65rem;align-items:end';
  const searchLabel=el(row,'label');searchLabel.style.cssText='display:grid;gap:.3rem;min-width:0;flex:1 1 13rem';
  ui(searchLabel,'span','بحث بالعنوان أو المؤلف أو رقم المرجع');
  const search=el(searchLabel,'input');search.type='search';search.dir='auto';search.maxLength=200;search.autocomplete='off';search.style.cssText='width:100%;min-width:0';
  const topicLabel=el(row,'label');topicLabel.style.cssText='display:grid;gap:.3rem;min-width:0;flex:1 1 10rem';
  ui(topicLabel,'span','الموضوع');
  const topics=el(topicLabel,'select');topics.style.cssText='width:100%;min-width:0';
  const all=ui(topics,'option','كل المواضيع');all.value='';
  const topicOptions=[];
  for(const [i,record] of sources.entries()){const topic=record[0];if(topicOptions.some(([x])=>x.value===topic))continue;const option=el(topics,'option',topic);option.value=topic;topicOptions.push([option,topic,english[i][0]]);}
  const orderLabel=el(row,'label');orderLabel.style.cssText='display:grid;gap:.3rem;min-width:0;flex:1 1 10rem';
  ui(orderLabel,'span','ترتيب المراجع');
  const order=el(orderLabel,'select');order.style.cssText='width:100%;min-width:0';
  for(const [value,text] of [['','الترتيب الأصلي'],['title','العنوان'],['author','المؤلف']])ui(order,'option',text).value=value;
  const reset=ui(row,'button','إزالة عوامل التصفية');reset.type='button';reset.className='themed-btn';
  const status=el(filter,'p');status.setAttribute('role','status');status.setAttribute('aria-atomic','true');
  const results=el(bibliography,'div');
  const normalize=value=>String(value??'').normalize('NFKC').toLowerCase()
   .replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي')
   .replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6F0));
  const searchable=sources.map((record,i)=>({record,translated:english[i],text:normalize([...record,...english[i],record[6]||'DOI'].join(' '))}));
  function update(){
   const en=useEnglish(),raw=search.value.trim();
   const exact=raw?lookup(normalize(raw)):undefined;
   const cleaned=normalize(raw).replace(/^https?:\/\/(?:dx\.)?doi\.org\//,'').replace(/^doi\s*:\s*/,'');
   const words=cleaned.trim().split(/\s+/).filter(Boolean);
   const matched=searchable.filter(x=>(!topics.value||x.record[0]===topics.value)&&(exact?x.record===exact:words.every(w=>x.text.includes(w))));
   if(order.value==='title'||order.value==='author'){
    const index=order.value==='title'?1:2;
    const collator=new Intl.Collator(en?'en':'ar');
    matched.sort((a,b)=>collator.compare((en?a.translated:a.record)[index],(en?b.translated:b.record)[index]));
   }
   results.replaceChildren();
   status.textContent=matched.length?(en?'Showing '+matched.length+' of '+sources.length+' references':'المراجع المعروضة: '+matched.length+' من '+sources.length):t('لا توجد مراجع مطابقة. جرّب كلمات أقصر أو أزل عوامل التصفية.',en);
   for(const {record,translated} of matched){
    const [tag,title,author,venue,identifier,note,identifierType='DOI']=record;
    const item=el(results,'article');item.className='info-box';
    el(item,'span',en?translated[0]:tag).className='clinical-tag';el(item,'h4',en?translated[1]:title);
    el(item,'p',en?translated[2]+' • '+translated[3]:author+' • '+venue);el(item,'p',en?translated[4]:note);
    const code=el(item,'code',identifier);code.dir='ltr';code.style.overflowWrap='anywhere';code.setAttribute('aria-label',t(identifierType,en)+': '+identifier);
    if(typeof window.makeFavoriteButton==='function')window.makeFavoriteButton(item,{id:window.BiomedFavoriteIdentity?.id('reference',referenceKey(identifier)),title,type:'مرجع علمي'});
   }
  }
  function applyLanguage(){
   const en=useEnglish();
   for(const [node,text] of staticLabels)node.textContent=t(text,en);
   for(const [node,name,text] of attributes)node.setAttribute(name,t(text,en));
   for(const [node,ar,englishText] of topicOptions)node.textContent=en?englishText:ar;
   setCheck(checkMessage);update();
  }
  catalogs.set(panel,applyLanguage);
  search.addEventListener('input',update);topics.addEventListener('change',update);order.addEventListener('change',update);
  reset.addEventListener('click',()=>{search.value='';topics.value='';order.value='';update();search.focus()});
  const chosen=lookup(options.reference);
  if(chosen)search.value=chosen[4];
  applyLanguage();
  const chosenPdf=teachingFiles.find(([,file])=>file===options.pdf);
  if(chosenPdf){chooseTab(1);const link=[...uploads.querySelectorAll('[data-biomed-pdf]')].find(a=>a.dataset.biomedPdf===chosenPdf[1]);if(options.focus&&link){link.focus({preventScroll:true});link.scrollIntoView({block:'nearest'});}}
  else if(options.focus&&results.querySelector('h4')){
   const h=results.querySelector('h4');h.tabIndex=-1;
   h.focus({preventScroll:true});
   filter.scrollIntoView({block:'nearest'});
  }
 }
 window.BIOMEDAPP_RESEARCH_LIBRARY=Object.freeze({render,distinctLegacy,favoriteItems,resolveFavorite,knows:key=>Boolean(lookup(key)),flushIntake,createIntakeRehearsal,renderIntakeRehearsal,preflight,preparedLimitBytes:PDF_LIMIT});
})();
