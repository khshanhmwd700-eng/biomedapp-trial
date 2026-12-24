(() => {
 'use strict';
 const e=id=>document.getElementById('uav-'+id),validUUID=s=>typeof s==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s);
 const labels={ambassador:['تكليف سفير الجامعة','University ambassador appointment'],participant:['مشاركة فريق الجامعة','University team participation'],winner_arab:['الفريق الفائز عربياً','Arab universities winning team'],winner_iraq:['الفريق الفائز عراقياً','Iraqi universities winning team']};
 let en=false,request=0,record=null,status='',proofStatus='',fields=[];
 try{en=localStorage.getItem('biomedapp-interface-language-v1')==='en';}catch{}
 const tr=(a,b)=>en?b:a;
 function render(){
  document.documentElement.lang=en?'en':'ar-IQ';document.documentElement.dir=en?'ltr':'rtl';e('lang').textContent=en?'عربي':'English';
  e('title').textContent=tr('التحقق من شهادة شبكة الجامعات','University network certificate verification');
  e('note').textContent=tr('التحقق من السريان ونوع الشهادة فقط. لا تُعرض أسماء الطلاب أو الجامعات أو الفرق من الخادم. لفحص البيانات الأخرى قارن ملف التحقق الخاص الذي يقدمه حامل الشهادة اختيارياً. هذه الشهادات تقديرية تعليمية وليست اعتماداً رسمياً.','Check award status and kind only. The server does not reveal students, universities or teams. Compare the private proof file voluntarily provided by the holder to verify details. These are educational awards, not official accreditation.');
  e('label').textContent=tr('الرقم التسلسلي','Serial');e('check').textContent=tr('تحقق','Verify');e('status').textContent=status;e('proof').hidden=!record||record.status!=='active';
  e('proof-title').textContent=tr('فحص بيانات الشهادة محلياً','Check certificate fields locally');e('proof-note').textContent=tr('اختر ملف JSON الخاص بحامل الشهادة. لا يُرسل الملف أو الاسم إلى أي خادم. البيانات التي تظهر بعد مطابقة البصمة هي بيانات السجل المثبتة؛ قارنها مع الشهادة الظاهرة.','Select the holder’s JSON proof file. The file and names are not sent to the server. After the fingerprint matches, compare these verified fields with the visible certificate.');
  e('file-label').textContent=tr('ملف التحقق الخاص','Private proof file');e('proof-status').textContent=proofStatus;e('fields').replaceChildren();
  const names=[tr('الرقم','Serial'),tr('نوع الشهادة','Type'),tr('صاحب الشهادة','Holder'),tr('الجامعة','University'),tr('الجامعة (English)','University (English)'),tr('المناسبة','Event'),tr('الفريق','Team'),tr('المرتبة','Rank'),tr('التاريخ UTC','Date UTC')];
  fields.forEach((v,i)=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=names[i];dd.textContent=String(v??'—');e('fields').append(dt,dd);});
 }
 function reset(){record=null;fields=[];proofStatus='';e('file').value='';}
 async function check(id){const g=++request;reset();status=tr('جارٍ التحقق…','Verifying…');render();try{
   const cfg=window.biomedReleaseConfig,host=cfg?.apiOrigin,key=cfg?.publishableKey;
   if(!validUUID(id)||!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(host||'')||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key||''))throw Error();
   const x=await window.BiomedUniversityReadAuth.request('biomedapp_verify_university_award',{p_serial:id.toLowerCase()});if(g!==request)return;
   if(x?.status==='not_found'&&Object.keys(x).length===1){status=tr('لم يُعثر على الرقم.','Serial not found.');}
   else if(x&&Object.keys(x).sort().join()==='fingerprint,kind,serial,status'&&x.serial===id.toLowerCase()&&Object.hasOwn(labels,x.kind)&&/^[0-9a-f]{64}$/.test(x.fingerprint)&&['active','revoked'].includes(x.status)){record=x;status=(x.status==='active'?tr('شهادة سارية: ','Active certificate: '):tr('شهادة ملغاة: ','Revoked certificate: '))+labels[x.kind][en?1:0];}
   else throw Error();
 }catch{if(g===request)status=tr('تعذّر الاتصال أو التحقق من الرقم. لا يمكن اعتبار الشهادة سارية.','Unable to verify. Certificate status is unconfirmed.');}
 if(g===request)render();}
 e('form').addEventListener('submit',ev=>{ev.preventDefault();void check(e('serial').value.trim());});
 e('serial').addEventListener('input',()=>{request++;reset();status='';render();});
 e('lang').addEventListener('click',()=>{en=!en;try{localStorage.setItem('biomedapp-interface-language-v1',en?'en':'ar');}catch{}render();});
 e('file').addEventListener('change',async()=>{const file=e('file').files?.[0],g=request;fields=[];proofStatus='';render();if(!file||!record||record.status!=='active')return;
  try{if(file.size>4096)throw Error();const d=JSON.parse(await file.text());if(Object.keys(d).sort().join()!=='proof_text'||typeof d.proof_text!=='string'||d.proof_text.length>3000)throw Error();
   const data=JSON.parse(d.proof_text);if(!Array.isArray(data)||data.length!==10||data[0]!=='BIOMEDAPP-UNIVERSITY-AWARD-V1'||data[1]!==record.serial||data[2]!==record.kind||!data.slice(1).every(x=>x===null||typeof x==='string'||typeof x==='number'))throw Error();
   const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(d.proof_text))),x=>x.toString(16).padStart(2,'0')).join('');if(g!==request)return;if(hash!==record.fingerprint)throw Error();
   fields=data.slice(1);fields[1]=labels[data[2]][en?1:0];proofStatus=tr('طابقت البيانات بصمة السجل، ولم تُرسل البيانات الخاصة.','Fields match the server fingerprint. No private fields were transmitted.');
  }catch{if(g===request){fields=[];proofStatus=tr('ملف التحقق لا يطابق بصمة الرقم الساري.','Proof file does not match the active serial fingerprint.');}}
  if(g===request)render();
 });
 window.addEventListener('pagehide',()=>{request++;reset();status='';});
 render();const hash=window.location.hash.slice(1);if(validUUID(hash)){e('serial').value=hash;void check(hash);}
})();
