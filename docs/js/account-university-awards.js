(() => {
 'use strict';
 const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x);
 const labels={ambassador:['شهادة تكليف سفير الجامعة','University ambassador appointment certificate'],participant:['شهادة مشاركة فريق الجامعة','University team participation certificate'],winner_arab:['شهادة الفريق الفائز عربياً','Arab universities winning-team certificate'],winner_iraq:['شهادة الفريق الفائز عراقياً','Iraqi universities winning-team certificate']};
 const en=()=>document.documentElement.lang?.startsWith('en');
 const tr=(a,b)=>en()?b:a, label=k=>labels[k]?.[en()?1:0]||'—';
 const valid=x=>x&&uuid(x.serial)&&Object.hasOwn(labels,x.kind)&&['active','revoked'].includes(x.status)&&typeof x.recipient_label==='string'&&typeof x.proof_text==='string'&&x.proof_text.length<=3000&&/^[0-9a-f]{64}$/.test(x.fingerprint||'');
 const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));
 const urlFor=serial=>new URL('./verify-university-award.html#'+serial,window.location.href).href;
 function download(name,mime,body){const href=URL.createObjectURL(new Blob([body],{type:mime})),a=document.createElement('a');a.href=href;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),500);}
 function certificate(x){
  if(!valid(x)||x.status!=='active')throw Error();
  const qr=BiomedUniversityAwardQR.matrix(urlFor(x.serial));
  const dots=[];for(let y=0;y<qr.length;y++)for(let i=0;i<qr[y].length;i++)if(qr[y][i])dots.push('M'+(i+4)+','+(y+4)+'h1v1h-1z');
  const txt=(value,y,sz,fill='#173048')=>'<text x="600" y="'+y+'" font-family="Arial, sans-serif" font-size="'+sz+'" fill="'+fill+'" text-anchor="middle" direction="rtl" unicode-bidi="plaintext">'+esc(value)+'</text>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 820" width="1200" height="820"><rect fill="#f9fafb" width="1200" height="820"/><rect x="22" y="22" width="1156" height="776" rx="14" fill="none" stroke="#173048" stroke-width="8"/><rect x="40" y="40" width="1120" height="740" rx="8" fill="none" stroke="#ac8a46" stroke-width="3"/><path d="M160 170h880" stroke="#ac8a46" stroke-width="2"/>'+txt('BIOMEDAPP | شبكة الجامعات العربية',110,40)+txt(labels[x.kind][0],220,38)+txt(labels[x.kind][1],258,25)+txt(x.recipient_label,335,34)+txt(x.university_label,382,29)+txt(x.event_label,435,26)+txt(x.team_label||'',475,24)+txt(new Date(x.issued_at).toLocaleDateString(en()?'en-GB':'ar-IQ'),525,22)+txt(x.serial,560,24)+txt('Educational recognition only | شهادة تقديرية تعليمية غير معتمدة رسمياً',735,20)+txt('Verify the serial, then compare the local proof file / تحقق من الرقم ثم قارن بيانات ملف التحقق',763,16)+'<g transform="translate(526 572) scale(3)"><rect width="49" height="49" fill="#fff"/><path fill="#000" d="'+dots.join('')+'" shape-rendering="crispEdges"/></g></svg>';
 }
 window.createBiomedUniversityAwards=({getSession,isCurrent,verify})=>{
  const root=document.getElementById('university-awards');if(!root)return;
  const E=(tag,text,into)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(into)into.append(n);return n;};
  let generation=0,canManage=false,rows=[],adminRows=[],appointments=[],challenges=[],teams=[],pickedChallenge='',busy=false,message='';
  let listAfter=null,adminAfter=null,appointmentAfter=null,challengeAfter=null;
  function clear(){generation++;canManage=false;rows=[];adminRows=[];appointments=[];challenges=[];teams=[];pickedChallenge='';busy=false;message='';listAfter=adminAfter=appointmentAfter=challengeAfter=null;render();}
  const set=(text)=>{message=text;render();};
  async function call(s,cmd,g){await verify(s);if(!isCurrent(s)||g!==generation)throw Error();const r=await s.client.rpc('biomedapp_university_awards',{cmd});if(r.error||!isCurrent(s)||g!==generation)throw Error();await verify(s);if(!isCurrent(s)||g!==generation)throw Error();return r.data;}
  async function action(fn,success){
   const s=getSession(),g=generation;if(!s||!isCurrent(s)||busy)return;busy=true;message=tr('جارٍ التحقق من الخادم…','Checking server…');render();
   try{await fn((cmd)=>call(s,cmd,g));if(isCurrent(s)&&g===generation)message=success||tr('تم التحقق من الخادم.','Confirmed by server.');}
   catch{if(isCurrent(s)&&g===generation)message=tr('لم يتأكد الطلب من الخادم. حدّث الحالة قبل إعادة المحاولة.','Server did not confirm. Refresh before retrying.');}
   finally{if(g===generation){busy=false;if(isCurrent(s))render();}}
  }
  function ensureRows(a){if(!Array.isArray(a)||a.length>50||!a.every(valid))throw Error();return a;}
  function ensureOptions(a){if(!a||!Array.isArray(a.appointments)||!Array.isArray(a.challenges)||a.appointments.length>50||a.challenges.length>50||!a.appointments.every(x=>uuid(x.appointment)&&typeof x.recipient_label==='string')||!a.challenges.every(x=>uuid(x.challenge)&&typeof x.challenge_title==='string'))throw Error();return a;}
  async function reload(rpc){const cap=await rpc({op:'ping'});canManage=cap?.can_manage===true;rows=ensureRows(await rpc({op:'list'}));listAfter=rows.length===50?rows.at(-1).serial:null;adminRows=[];appointments=[];challenges=[];teams=[];pickedChallenge='';adminAfter=appointmentAfter=challengeAfter=null;if(canManage){const a=ensureOptions(await rpc({op:'options'}));appointments=a.appointments;challenges=a.challenges;appointmentAfter=appointments.length===50?appointments.at(-1).appointment:null;challengeAfter=challenges.length===50?challenges.at(-1).challenge:null;adminRows=ensureRows(await rpc({op:'admin_list'}));adminAfter=adminRows.length===50?adminRows.at(-1).serial:null;}}
  function load(){return action(reload);}
  function button(parent,title,onClick){const b=E('button',title,parent);b.type='button';b.disabled=busy;b.addEventListener('click',onClick);return b;}
  function options(parent,title,items,id,name,onChange){const lab=E('label',title,parent),sel=E('select',undefined,lab);const opt=E('option',tr('اختر…','Choose…'),sel);opt.value='';for(const x of items){const o=E('option',name(x),sel);o.value=id(x);}sel.disabled=busy;if(onChange)sel.addEventListener('change',()=>onChange(sel.value));return sel;}
  function drawAward(parent,x,staff){
   const box=E('article',undefined,parent);E('h3',label(x.kind),box);E('p',x.recipient_label+' — '+(en()&&x.university_label_en?x.university_label_en:x.university_label),box);
   E('p',x.event_label+(x.team_label?' · '+x.team_label:''),box);E('p',(x.status==='revoked'?tr('ملغاة','Revoked'):tr('سارية','Active'))+' · '+new Date(x.issued_at).toLocaleString(en()?'en-GB':'ar-IQ'),box);const serial=E('p',x.serial,box);serial.dir='ltr';
   const link=E('a',tr('تحقق من الرقم','Verify serial'),box);link.href=urlFor(x.serial);link.rel='noreferrer';
   if(!staff&&x.status==='active'){
    button(box,tr('تنزيل الشهادة وQR (SVG)','Download certificate / QR (SVG)'),()=>action(async rpc=>{const fresh=await rpc({op:'read',serial:x.serial});if(!valid(fresh)||fresh.status!=='active'||fresh.serial!==x.serial)throw Error();download('BIOMEDAPP-'+x.serial+'.svg','image/svg+xml',certificate(fresh));}));
    button(box,tr('تنزيل ملف تحقق البيانات الخاصة (JSON)','Download private field proof (JSON)'),()=>action(async rpc=>{const fresh=await rpc({op:'read',serial:x.serial});if(!valid(fresh)||fresh.status!=='active'||fresh.serial!==x.serial)throw Error();download('BIOMEDAPP-'+x.serial+'.biomed-award.json','application/json',JSON.stringify({proof_text:fresh.proof_text}));}));
   }
   if(staff&&x.status==='active'){
    const lab=E('label',tr('سبب الإلغاء','Revocation reason'),box),input=E('input',undefined,lab);input.maxLength=250;
    button(box,tr('إلغاء الشهادة','Revoke award'),()=>{const reason=input.value.trim();if(reason.length<5){input.setCustomValidity(tr('اكتب ٥ أحرف على الأقل.','Enter at least 5 characters.'));input.reportValidity();input.setCustomValidity('');return;}if(!window.confirm(tr('تأكيد إلغاء هذه الشهادة؟','Confirm revocation of this certificate?')))return;void action(async rpc=>{const r=await rpc({op:'revoke',serial:x.serial,reason});if(!valid(r)||r.status!=='revoked'||r.serial!==x.serial)throw Error();await reload(rpc);});});
   }
  }
  function render(){
   root.replaceChildren();
   E('h2',tr('شهادات شبكة الجامعات','University network certificates'),root);
   E('p',tr('شهادات تقديرية تعليمية فقط. رمز التحقق العام لا يعرض أسماء الطلاب أو فرقهم؛ يمكن لحامل الشهادة إظهار ملف التحقق الخاص عند الحاجة.','Educational recognition only. Public verification does not expose students or teams; holders may share their private verification proof voluntarily.'),root);
   const status=E('p',message,root);status.setAttribute('role','status');
   button(root,tr('تحديث شهاداتي','Refresh my awards'),load);
   if(!rows.length&&!busy)E('p',tr('لا توجد شهادات مقروءة في هذه الجلسة بعد.','No awards have been read in this session.'),root);
   for(const x of rows)drawAward(root,x,false);
   if(listAfter)button(root,tr('المزيد من شهاداتي','More of my awards'),()=>action(async rpc=>{const a=ensureRows(await rpc({op:'list',after:listAfter}));rows.push(...a);listAfter=a.length===50?a.at(-1).serial:null;}));
   if(!canManage)return;
   const block=E('section',undefined,root);E('h3',tr('إدارة الشهادات — المالك الموثّق','Award management — verified owner'),block);
   const ap=options(block,tr('تكليف سفير موثّق','Verified ambassador appointment'),appointments,x=>x.appointment,x=>x.recipient_label+' · '+x.university_label);
   button(block,tr('إصدار شهادة تكليف السفير','Issue ambassador certificate'),()=>{if(!uuid(ap.value)||!window.confirm(tr('إصدار هذه الشهادة للسفير المحدد؟','Issue certificate to selected ambassador?')))return;const appointment=ap.value;void action(async rpc=>{const r=await rpc({op:'issue_ambassador',appointment});if(!valid(r)||r.kind!=='ambassador')throw Error();await reload(rpc);});});
   if(appointmentAfter)button(block,tr('المزيد من التكليفات','More appointments'),()=>action(async rpc=>{const a=ensureOptions(await rpc({op:'options',after:appointmentAfter})).appointments;appointments.push(...a);appointmentAfter=a.length===50?a.at(-1).appointment:null;}));
   const c=options(block,tr('تحدٍّ ذو نتائج رسمية منشورة','Officially published challenge'),challenges,x=>x.challenge,x=>x.challenge_title+' · '+x.season_title,id=>{if(!uuid(id))return;pickedChallenge=id;void action(async rpc=>{const t=await rpc({op:'teams',challenge:id});if(!Array.isArray(t)||!t.every(x=>uuid(x.team)&&Number.isSafeInteger(x.count)&&x.count>=0&&x.count<=50))throw Error();teams=t;});});c.value=pickedChallenge;
   if(challengeAfter)button(block,tr('المزيد من التحديات','More challenges'),()=>action(async rpc=>{const a=ensureOptions(await rpc({op:'options',after:challengeAfter})).challenges;challenges.push(...a);challengeAfter=a.length===50?a.at(-1).challenge:null;}));
   for(const t of teams){const card=E('article',undefined,block);E('p',t.team_label+' · '+t.university_label+' — '+t.count,card);
    for(const k of ['participant','winner_arab','winner_iraq']){if(k==='winner_arab'&&t.arab_rank!==1||k==='winner_iraq'&&t.iraq_rank!==1||t.count<1)continue;
     button(card,label(k),()=>{if(!window.confirm(tr('إصدار الشهادات لكل الأعضاء المؤهلين بالسجل الرسمي لهذا الفريق؟','Issue certificates to all eligible members in this official team snapshot?')))return;const challenge=pickedChallenge;void action(async rpc=>{const r=await rpc({op:'issue_team',challenge,team:t.team,kind:k});if(!r||r.eligible!==t.count||!Number.isSafeInteger(r.issued)||!Number.isSafeInteger(r.already_issued)||r.issued+r.already_issued!==r.eligible)throw Error();await reload(rpc);});});
    }
   }
   E('h3',tr('سجل إصدار وإلغاء الشهادات','Issued and revoked awards'),block);for(const x of adminRows)drawAward(block,x,true);
   if(adminAfter)button(block,tr('المزيد من السجل','More records'),()=>action(async rpc=>{const a=ensureRows(await rpc({op:'admin_list',after:adminAfter}));adminRows.push(...a);adminAfter=a.length===50?a.at(-1).serial:null;}));
  }
  window.addEventListener('biomed:account-language',render);render();return {load,clear};
 };
})();
