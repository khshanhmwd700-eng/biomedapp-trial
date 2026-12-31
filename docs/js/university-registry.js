/* Canonical owner registry: fresh server authority for every list/register/verify. */
(()=>{
'use strict';
if(window.top!==window.self)return;
const e=id=>document.getElementById('ur-'+id),root=document.getElementById('registry');if(!root)return;
const cfg=window.biomedReleaseConfig,host=cfg?.apiOrigin||'',key=cfg?.publishableKey||'';
const T={title:['إدارة دليل الجامعات','University registry'],refresh:['تحديث الحالة من الخادم','Refresh server status'],notice:['سجّل فقط جامعة حقيقية بنطاق بريد جامعي رسمي. التسجيل هنا لا يمنح الطلاب أي عضوية أو رتبة. تفعيل التحقق من الجامعة إجراء مستقل بعد مراجعة الدليل الرسمي.','Register only real universities with an official institutional email domain. Registration grants no student membership or rank. Verification is separate and requires official evidence.'],register:['تسجيل جامعة جديدة (غير موثقة)','Register a new unverified university'],nameAr:['اسم الجامعة بالعربية','Arabic university name'],nameEn:['اسم الجامعة بالإنجليزية','English university name'],country:['الدولة بالعربية','Country in Arabic'],governorate:['المحافظة أو المنطقة بالعربية','Governorate or region in Arabic'],domain:['نطاق البريد الجامعي الرسمي (بدون @ أو مسار)','Official university email domain (no @ or path)'],registerButton:['سجّل الجامعة غير الموثقة','Register unverified university'],registered:['الجامعات الحقيقية المسجّلة','Registered real universities'],onlyReal:['لا تظهر السجلات المحذوفة أو سجلات الاختبار. التحقق لا يغيّر أي عضوية أو تفويض سابق.','Deleted and fixture records are excluded. Verification changes no existing membership or assignment.'],more:['تحميل المزيد من الجامعات','Load more universities'],verifyHeading:['توثيق الجامعة المحددة','Verify selected university'],evidence:['رابط HTTPS عام لدليل رسمي على الجامعة ونطاق بريدها (من نطاق الجامعة أو نطاق مؤسسي مرتبط)','Public HTTPS evidence of the university and email domain (on a related institutional domain)'],evidenceNotice:['ضع صفحة عامة رسمية فقط. لا تضع مستنداً خاصاً، أو بيانات طالب، أو رمز دخول، أو رابطاً يحوي معاملات أو مفاتيح.','Use a public official page only. Do not include private documents, student data, credentials or URLs with query parameters or keys.'],attest:['أؤكد أنني راجعت الدليل الرسمي المذكور بنفسي، وأن هذه الجامعة ونطاق بريدها صحيحان. أفهم أن التحقق لا يقبل أي طالب تلقائياً.','I personally reviewed the official evidence and confirm this university and email domain. Verification does not grant student membership.'],verify:['اعتماد توثيق الجامعة','Confirm university verification'],cancel:['إلغاء','Cancel']};
let lang=0,gen=0,busy=false,actor=null,rows=[],next=null,selected=null;
const tr=(a,b)=>lang?b:a, say=(a,b)=>{e('state').textContent=tr(a,b);};
const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
const text=(x,max)=>typeof x==='string'&&x.length<=max;
const keys=(o,k)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join()===k.slice().sort().join();
const rowOK=x=>keys(x,['id','email_domain','name_ar','name_en','country_ar','governorate_ar','is_verified','updated_at'])&&id(x.id)&&text(x.email_domain,253)&&text(x.name_ar,200)&&(x.name_en===null||text(x.name_en,200))&&text(x.country_ar,160)&&text(x.governorate_ar,160)&&typeof x.is_verified==='boolean'&&typeof x.updated_at==='string'&&Number.isFinite(Date.parse(x.updated_at));
const node=(tag,value='')=>{const n=document.createElement(tag);n.textContent=value;return n};
function language(){document.documentElement.lang=lang?'en':'ar';document.documentElement.dir=lang?'ltr':'rtl';for(const n of root.querySelectorAll('[data-ur]'))n.textContent=T[n.dataset.ur][lang];for(const option of e('country').options||[])option.textContent=lang?option.dataset.countryEn:(option.value||'اختر الدولة');e('lang').textContent=lang?'العربية':'English';}
function wipe(){gen++;busy=false;actor=null;rows=[];next=null;selected=null;e('rows').replaceChildren();e('secure').hidden=true;e('verification').hidden=true;e('more').hidden=true;e('selected').textContent='';e('register').reset();e('verify').reset();e('refresh').disabled=false;}
function closeVerify(){selected=null;e('verify').reset();e('selected').textContent='';e('verification').hidden=true;}
function controls(){e('refresh').disabled=busy;e('more').disabled=busy;e('register-submit').disabled=busy;e('verify-submit').disabled=busy||!selected||!e('attest').checked;for(const b of e('rows').querySelectorAll('button'))b.disabled=busy;}
function showRows(){
 e('rows').replaceChildren();
 for(const r of rows){
  const card=node('article'),title=node('h3',lang?(r.name_en||r.name_ar):r.name_ar),state=node('p',r.is_verified?tr('موثّقة','Verified'):tr('مسجلة • غير موثّقة','Registered • unverified'));
  card.append(title,node('p',r.country_ar+' · '+r.governorate_ar),node('p',r.email_domain),state);
  if(!r.is_verified){const b=node('button',tr('فتح مراجعة التوثيق','Open verification review'));b.type='button';b.onclick=()=>{if(busy||!actor||!rows.includes(r))return;selected=r;e('selected').textContent=r.name_ar+' · '+r.email_domain;e('verify').reset();e('verification').hidden=false;controls();e('verification').scrollIntoView?.({block:'start'});};card.append(b);}
  e('rows').append(card);
 }
 const verifiedCount=rows.filter(r=>r.is_verified).length;
 e('rows').prepend(node('p',tr('السجلات المعروضة: ','Shown records: ')+rows.length+tr(' • موثقة: ',' • verified: ')+verifiedCount+tr(' • غير موثقة: ',' • unverified: ')+(rows.length-verifiedCount)+(next?tr(' (بقية السجلات متاحة بالتحميل).',' (More records available.)'):'.')));
 if(!rows.length)e('rows').append(node('p',tr('لا جامعات مسجّلة في الدليل. ابدأ بتسجيل جامعة حقيقية ثم راجع دليلها الرسمي للتوثيق.','No universities in the registry. Register a real institution, then review its official evidence for verification.')));
 else if(!verifiedCount)e('rows').append(node('p',tr('لا جامعة موثقة ضمن السجلات المعروضة. افتح مراجعة التوثيق بعد قراءة الدليل الرسمي.','No verified university among the shown records. Open verification review after checking official evidence.')));
 e('more').hidden=!next;controls();
}
if(!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(host)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key)||typeof window.supabase?.createClient!=='function'){say('خدمة الدليل غير مهيأة.','Registry service not configured.');return;}
function transport(input,options){
 let u;try{u=new URL(typeof input==='string'?input:input.href);}catch{return Promise.reject(Error('URL'));}
 const m=options?.method||'GET';
 if(u.origin!==host||u.username||u.password||u.hash)return Promise.reject(Error('Restricted'));
 if(m==='GET'&&u.pathname==='/auth/v1/user'&&!u.search||m==='POST'&&u.pathname==='/auth/v1/token'&&u.search==='?grant_type=refresh_token')return fetch(u.href,{...options,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
 if(m!=='POST'||u.search||u.pathname!=='/rest/v1/rpc/biomedapp_university_registry_v1')return Promise.reject(Error('Restricted'));
 let body,cmd;try{body=JSON.parse(options.body);cmd=body.cmd;}catch{return Promise.reject(Error('Restricted'));}
 if(!keys(body,['cmd'])||!(
 cmd?.op==='list'&&(keys(cmd,['op'])||keys(cmd,['op','after_id'])&&id(cmd.after_id))
 ||cmd?.op==='register'&&keys(cmd,['op','email_domain','name_ar','name_en','country_ar','governorate_ar'])
 ||cmd?.op==='verify'&&keys(cmd,['op','university_id','expected_updated_at','evidence_url','attestation'])&&id(cmd.university_id)&&cmd.attestation===true
 ))return Promise.reject(Error('Restricted'));
 return fetch(u.href,{...options,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
}
const client=window.supabase.createClient(host,key,{auth:{storageKey:'biomedapp-student-trial-v12-auth',persistSession:true,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:transport}});
async function who(g){
 const r=await client.auth.getUser(),u=r.data?.user;
 if(g!==gen||r.error||!id(u?.id)||u.role!=='authenticated'||u.is_anonymous===true||!u.email_confirmed_at)throw Error('session');
 return u.id;
}
async function rpc(cmd,g){
 const u=await who(g);if(actor&&actor!==u)throw Error('session changed');
 const r=await client.rpc('biomedapp_university_registry_v1',{cmd});
 if(g!==gen||r.error||!r.data||r.data.actor!==u||await who(g)!==u)throw Error('authority not confirmed');
 return r.data;
}
function validatePage(x,after){
 if(!keys(x,['actor','rows','more','next_cursor'])||!Array.isArray(x.rows)||x.rows.length>200||x.rows.some(r=>!rowOK(r))||typeof x.more!=='boolean'||(x.more?!id(x.next_cursor)||x.next_cursor!==x.rows.at(-1)?.id:x.next_cursor!==null))throw Error('readback');
 let previous=after||'';for(const r of x.rows){if(r.id<=previous)throw Error('ordering');previous=r.id;}
 return x;
}
async function listPage(g,after=null){
 const page=validatePage(await rpc(after?{op:'list',after_id:after}:{op:'list'},g),after);
 if(g!==gen)throw Error('session changed');actor=page.actor;return page;
}
async function refresh(){
 if(busy)return;wipe();const g=gen;busy=true;controls();say('جارٍ تأكيد التفويض الخاص بالمالك…','Confirming canonical owner authority…');
 try{const x=await listPage(g);if(g!==gen)return;rows=x.rows;next=x.next_cursor;e('secure').hidden=false;showRows();say('تأكد الوصول من الخادم.','Server authority confirmed.');}
 catch{if(g===gen){wipe();say('يتطلب هذا الدليل جلسة المالك الأصلية مع تحقق ثنائي نشط. افتح حساب المالك ثم ارجع.','This registry requires the canonical owner and a live two-factor session. Open the owner account, then return.');}}
 finally{if(g===gen){busy=false;controls();}}
}
async function more(){
 if(busy||!actor||!next)return;const g=gen,after=next;busy=true;controls();
 try{const x=await listPage(g,after);if(g!==gen)return;rows=[...rows,...x.rows];next=x.next_cursor;showRows();}
 catch{if(g===gen){wipe();say('تعذّر تأكيد حالة الدليل. حدّث الحالة.','Could not confirm registry access. Refresh status.');}}
 finally{if(g===gen){busy=false;controls();}}
}
// Read back the specific record through the normal paginated owner list; never retry a write.
async function confirmRow(g,target){
 let after=null;for(let i=0;i<100;i++){const x=await listPage(g,after),found=x.rows.find(r=>r.id===target.id);if(found){if(Object.keys(target).some(k=>found[k]!==target[k]))throw Error('row changed');return;}if(!x.more)throw Error('missing');after=x.next_cursor;}
 throw Error('pagination');
}
const errors={unsupported_country:['الدولة في السجل الحالي غير مدعومة في دليل الدول العربية. راجع الإدارة لتصحيح السجل دون تغييره تلقائياً.','The existing country is not supported by the Arab-country directory. Request an explicit correction; no automatic change is made.'],name_exists:['توجد جامعة بهذا الاسم في الدولة نفسها. لا تُسجّلها مرة ثانية بنطاق آخر؛ راجع السجل الموجود.','A university with this name exists in the same country. Review the existing record instead of registering another domain.'],unrelated_evidence:['يجب أن يكون رابط الدليل الرسمي تابعاً لنطاق الجامعة أو نطاقاً مؤسسياً أباً له.','The official evidence must use the university email domain or a related institutional domain.'],domain_exists:['النطاق مسجل من قبل أو محجوز بسجل سابق.','The domain already exists or is reserved by a prior record.'],invalid_fields:['تحقق من الاسم والدولة والمحافظة والنطاق الرسمي.','Check the names, country, region and official domain.'],invalid_evidence:['الرابط ليس مرجع HTTPS عاماً صالحاً.','The link is not a valid public HTTPS reference.'],invalid_domain:['نطاق الجامعة الحالي غير صالح للتوثيق.','The current university domain cannot be verified.'],stale:['تغير السجل. حدّث الحالة قبل محاولة جديدة.','The record changed. Refresh before a new attempt.'],unavailable:['السجل غير متاح للتوثيق.','The record is unavailable for verification.']};
async function act(cmd){
 if(busy||!actor)return;const g=gen;busy=true;controls();say('جارٍ تنفيذ الطلب والتحقق من قراءة السجل…','Submitting and verifying server readback…');
 let result;
 try{
  result=await rpc(cmd,g);if(g!==gen)return;
  if(keys(result,['actor','error'])&&Object.hasOwn(errors,result.error)){const [ar,en]=errors[result.error];say(ar,en);return;}
  if(!keys(result,['actor','row'])||!rowOK(result.row))throw Error('unconfirmed');
  const r=result.row;
  if(cmd.op==='verify'&&(r.id!==cmd.university_id||!r.is_verified)||cmd.op==='register'&&(r.is_verified||r.email_domain!==cmd.email_domain.trim().toLowerCase()))throw Error('unconfirmed');
  await confirmRow(g,r);if(g!==gen)return;
  if(cmd.op==='register')e('register').reset();closeVerify();
  const x=await listPage(g);if(g!==gen)return;rows=x.rows;next=x.next_cursor;showRows();say(cmd.op==='verify'?'تأكد توثيق الجامعة من الخادم.':'تأكد تسجيل الجامعة غير الموثقة من الخادم.',cmd.op==='verify'?'University verification confirmed by the server.':'Unverified university registration confirmed by the server.');
 }catch{if(g===gen){wipe();say('لم يؤكد الخادم النتيجة. حدّث الحالة، ولا تكرر الطلب قبل قراءة السجل.','The result could not be confirmed. Refresh and read the record before retrying.');}}
 finally{if(g===gen){busy=false;controls();}}
}
e('register').addEventListener('submit',ev=>{ev.preventDefault();if(busy||!actor)return;void act({op:'register',email_domain:e('domain').value,name_ar:e('name-ar').value,name_en:e('name-en').value,country_ar:e('country').value,governorate_ar:e('governorate').value});});
e('verify').addEventListener('submit',ev=>{ev.preventDefault();if(busy||!actor||!selected||!e('attest').checked||selected.is_verified)return;void act({op:'verify',university_id:selected.id,expected_updated_at:selected.updated_at,attestation:true,evidence_url:e('evidence').value});});
e('attest').addEventListener('change',controls);e('cancel').addEventListener('click',()=>{if(!busy)closeVerify();});e('refresh').addEventListener('click',refresh);e('more').addEventListener('click',more);e('lang').addEventListener('click',()=>{lang=1-lang;language();showRows();});
client.auth.onAuthStateChange((event,nextSession)=>{if(event==='SIGNED_OUT'||actor&&nextSession?.user?.id!==actor){wipe();say('انتهت الجلسة. حدّث الحالة بعد تسجيل الدخول.','Session ended. Refresh after signing in.');}});
window.addEventListener('pagehide',wipe);window.addEventListener('pageshow',ev=>{if(ev.persisted)void refresh();});
language();void refresh();
})();
