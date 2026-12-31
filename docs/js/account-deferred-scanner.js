(()=>{
 'use strict';
 const states=Object.freeze({
  upload_pending:['لم يكتمل رفع الملف','Upload not confirmed'],
  awaiting_assembly:['الملف في الحجر الخاص بانتظار تشغيل الفاحص والتحقق من البصمة','Private quarantine: awaiting scanner and exact-file verification'],
  queued_held:['الملف محجوز بانتظار فحص الأصل','Original held, awaiting malware scan'],
  scanning:['تجري المعالجة المعزولة حالياً','Isolated processing in progress'],
  awaiting_sanitization:['نجح فحص الأصل، بانتظار التنقية. الملف محجوز','Original scan passed; sanitization pending. Held.'],
  awaiting_rescan:['التنقية مؤكدة؛ بانتظار إعادة الفحص. الملف محجوز','Confirmed sanitization; rescanning pending. Held.'],
  scan_complete_held:['اكتمل الفحص والتنقية وإعادة الفحص بإثبات الخادم. الملف محجوز بانتظار المراجعة','Server-verified scan, sanitization and rescan complete. Still held for review.'],
  infected_held:['رصد الفاحص تهديداً؛ الملف مرفوض ويبقى في الحجر','Scanner found a threat; rejected and quarantined'],
  unsafe_pdf_held:['تعذر قبول بنية PDF بأمان؛ الملف مرفوض ويبقى في الحجر','Unsafe PDF structure; rejected and quarantined'],
  scan_retry_exhausted:['انتهت محاولات الفحص دون نتيجة مؤكدة؛ الملف معزول، راجع الإدارة قبل إعادة الإرسال','Scan retries exhausted without confirmed result. Held; contact administration before resubmission.'],
  expired:['انتهت فترة الانتظار؛ الملف غير معتمد، والسجل محفوظ. تواصل مع الإدارة قبل إعادة الإرسال','Waiting period expired; file not approved, record retained. Contact administration before resubmitting.'],
  consent_or_eligibility_closed:['الموافقة أو الأهلية غير سارية؛ المعالجة متوقفة','Consent or eligibility no longer active; processing stopped'],
  evidence_unavailable:['لم يعد الخادم يؤكد الأدلة؛ الملف محجوز','Evidence is no longer confirmed; file held'],
  scan_held:['فُحص الأصل، الملف محجوز ولم يُنشر','Original scanned and held, not published']
 });
 window.biomedDeferredScanStates=states;
 window.createBiomedDeferredScanner=({getSession,isCurrent,verify})=>{
  const panel=document.getElementById('ads-panel');if(!panel)return null;
  const title=document.getElementById('ads-title'),notice=document.getElementById('ads-notice'),refresh=document.getElementById('ads-refresh'),list=document.getElementById('ads-list');
  const tr=(ar,en)=>document.documentElement.lang?.toLowerCase().startsWith('en')?en:ar;
  const u=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(x);
  const mk=(tag,content)=>{const n=document.createElement(tag);n.textContent=content;return n};
  let generation=0,busy=false,timer=null;
  const safe=(s,g)=>generation===g&&isCurrent(s);
  async function call(s,g,cmd){
   await verify(s);if(!safe(s,g))throw Error('session');const r=await s.client.rpc('biomedapp_deferred_scan_v1',{cmd});if(r.error||!safe(s,g))throw Error('rpc');return r.data;
  }
  async function load(){
   const s=getSession(),g=generation;if(!s||busy||!safe(s,g))return;
   busy=true;let relevant=false;refresh.disabled=true;list.replaceChildren();notice.textContent=tr('جارٍ قراءة حالة الفحص من الخادم…','Reading scan status from the server…');refresh.textContent=tr('تحديث الحالة','Refresh status');
   try{
    await verify(s);const rank=await s.client.rpc('bio_rank');
    if(!safe(s,g))return;if(rank.error||!['student','contributor','reviewer','editor','content_manager','owner'].includes(rank.data)){panel.hidden=true;return;}
    const owner=await s.client.rpc('biomedapp_is_current_user_owner');
    if(!safe(s,g)||owner.error||typeof owner.data!=='boolean'||owner.data!==(rank.data==='owner'))throw Error('owner');
    relevant=true;title.textContent=owner.data?tr('طابور الفحص الخاص للمالك','Owner private scan queue'):tr('حالات الفحص وإشعاراتي','My scan status and notifications');const d=await call(s,g,{op:owner.data?'owner_queue':'mine'});if(!safe(s,g))return;if(!owner.data&&d===null){panel.hidden=true;return;}
    panel.hidden=false;
    title.textContent=owner.data?tr('طابور الفحص الخاص للمالك','Owner private scan queue'):tr('حالات الفحص وإشعاراتي','My scan status and notifications');
    list.replaceChildren();
    if(!d||!Array.isArray(d.jobs)||d.jobs.length>100||owner.data&&(typeof d.scannerOnline!=='boolean'||typeof d.intakeOpen!=='boolean')){notice.textContent=owner.data?tr('تعذر تأكيد لوحة المالك. تحقق من جلسة المالك والمصادقة الثنائية.','Owner queue not confirmed. Check owner session and MFA.'):tr('لم يؤكد الخادم إتاحة سجل الفحص.','Server has not confirmed scan history.');return;}
    for(const x of d.jobs){if(!u(x.job)||!Number.isInteger(x.bytes)||x.bytes<5||x.bytes>50000000||x.release!=='blocked'||!Object.hasOwn(states,x.state))throw Error('result');}
    const unread=d.jobs.filter(x=>x.unread===true).length;
    notice.textContent=owner.data?tr((d.scannerOnline?'عامل متصل بتأهيل مؤكد':'الفاحص غير متصل')+' • '+(d.intakeOpen?'الحجر مفتوح':'الرفع مغلق'),(d.scannerOnline?'Authenticated worker online':'Scanner offline')+' • '+(d.intakeOpen?'Quarantine intake open':'Uploads closed')):tr('إشعارات نتائج غير مقروءة: '+unread,'Unread scan notices: '+unread);
    if(owner.data){list.append(mk('p',d.scannerOnline?tr('الفاحص مؤهل ومتصل حسب الخادم؛ النتيجة تبقى محجوزة حتى المراجعة ولا تُنشر تلقائياً.','Scanner is server-confirmed online and qualified; results remain held for review, never automatically published.'):tr('شغّل الحاسبة المخصصة وسجّل الدخول وشغّل Docker والفاحص المعتمد، ثم حدّث الحالة. إذا بقي الفاحص غير متصل، راجع تأهيل الجهاز؛ لا تتجاوز الحجر.','Start the designated PC, sign in, start Docker and the approved scanner, then refresh status. If still offline, verify device qualification; do not bypass quarantine.')));}
    if(!d.jobs.length){list.append(mk('p',owner.data?tr('لا توجد ملفات في طابور الفحص الحالي.','No files in the current scan queue.'):tr('لا توجد ملفات مرفوعة أو إشعارات فحص لهذا الحساب.','No uploaded files or scan notices for this account.')));return;}
    for(const x of d.jobs){const item=mk('article','');item.append(mk('h3',tr('الملف ','File ')+x.job.slice(0,8)),mk('p',tr(...states[x.state])),mk('p',Math.round(x.bytes/1024)+' KiB'));
     if(x.pendingUntil){const dt=new Date(x.pendingUntil);if(Number.isFinite(dt.valueOf()))item.append(mk('p',tr('حد انتظار المعالجة: ','Processing deadline: ')+dt.toLocaleString()));}
     if(!owner.data&&x.unread===true&&typeof x.event==='string'&&x.event.length<=150){const b=mk('button',tr('تمت قراءة الإشعار','Mark notice as read'));b.type='button';b.addEventListener('click',async()=>{if(!safe(s,g))return;b.disabled=true;try{const r=await call(s,g,{op:'ack',job:x.job,event:x.event});if(r?.ok!==true)throw Error('ack');if(safe(s,g))void load();}catch{if(safe(s,g)){b.disabled=false;notice.textContent=tr('لم يؤكد الخادم قراءة الإشعار.','Server did not confirm acknowledgement.');}}});item.append(b);}
     list.append(item);
    }
   }catch{if(safe(s,g)){list.replaceChildren();panel.hidden=!relevant;notice.textContent=tr('تعذّر تأكيد سجل الفحص؛ لا يعني هذا أن الطابور فارغ أو أن الملفات فُحصت.','Scan records could not be confirmed; this does not mean the queue is empty or files have been scanned.');}}
   finally{if(safe(s,g)){busy=false;refresh.disabled=false;}}
  }
  function clear(){generation++;busy=false;if(timer){clearInterval(timer);timer=null;}list.replaceChildren();notice.textContent='';panel.hidden=true;}
  refresh.addEventListener('click',()=>void load());
  return {clear,load(){if(!timer)timer=setInterval(()=>{if(!document.hidden)void load()},60000);return load();}};
 };
})();
