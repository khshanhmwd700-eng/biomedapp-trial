/* Weekly quizzes: all scores and eligibility from the verified server endpoint. No local answer keys. */
(()=>{
'use strict';
if(window.top!==window.self)return;
const $=id=>document.getElementById(id);
const app=$('weekly-app');if(!app)return;
const catalog=$('we-catalog'),quiz=$('we-quiz'),owner=$('we-owner');
const rpcName='biomedapp_weekly_exam_v1';
let lang='ar',epoch=0,actor=null,ownerOK=false,activeRows=[],ownerData=null,editable=null,activeQuiz=null;
const tr=(a,b)=>lang==='en'?b:a;
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x);
const iso=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
const text=(x,max=1000)=>typeof x==='string'&&x.length<=max;
const val=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const keyset=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')===keys.slice().sort().join('|');
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!==undefined&&txt!==null)n.textContent=String(txt);if(cls)n.className=cls;return n};
const card=(p,title)=>{const n=el('section',null,'card');if(title)n.append(el('h3',title));p.append(n);return n};
const button=(p,label,fn,cls)=>{const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);p.append(b);return b};
const note=(p,txt)=>p.append(el('p',txt,'note'));
const say=txt=>{$('we-status').textContent=txt};
const focus=n=>{n.tabIndex=-1;n.focus();};
const cfg=window.biomedReleaseConfig,origin=cfg?.apiOrigin||'',key=cfg?.publishableKey||'';
function safeFetch(input,options){
 let u;try{u=new URL(typeof input==='string'?input:input.href)}catch{return Promise.reject(Error('URL'))}
 if(u.origin!==origin||u.hash||u.username||u.password)return Promise.reject(Error('origin'));
 const m=options?.method||'GET';
 const authRead=m==='GET'&&u.pathname==='/auth/v1/user'&&!u.search;
 const refresh=m==='POST'&&u.pathname==='/auth/v1/token'&&u.search==='?grant_type=refresh_token';
 if(!authRead&&!refresh){
  if(u.search||m!=='POST'||u.pathname!=='/rest/v1/rpc/'+rpcName)return Promise.reject(Error('path'));
  let c;try{c=JSON.parse(options.body).cmd}catch{return Promise.reject(Error('request'))}
  if(!c||!['catalog','read','submit','owner_catalog','owner_read','save_draft','publish'].includes(c.op))return Promise.reject(Error('operation'));
 }
 return fetch(u.href,{...options,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
}
function labels(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';
 for(const [id,a,b] of [['we-back','عودة إلى شبكة الجامعات','Back to the university network'],['we-account','حسابي والتحقق','Account and verification'],['we-title','اختبر معلوماتك • التحديات والامتحانات','Test your knowledge • Challenges and exams'],['we-intro','التحدي الأسبوعي يمنح نقاطاً للجامعة حسب الإجابات الصحيحة والانتساب والفريق الموثقَين. الامتحانات التدريبية خاصة ولا تضيف نقاطاً.','Weekly challenges award university points from correct answers and verified affiliation and team membership. Practice exam results are private and do not award points.'],['we-refresh','تحديث من الخادم','Refresh from server'],['we-footer','المحتوى للتعليم والتدريب فقط؛ النتائج ليست سجلاً أكاديمياً معتمداً.','Educational only; scores are not accredited academic records.']])$(id).textContent=tr(a,b);
 $('we-lang').textContent=lang==='ar'?'English':'العربية';
}
labels();
if(!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(origin)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key)||typeof window.supabase?.createClient!=='function'){say(tr('خدمة الاختبارات غير مهيأة.','Quiz service is not configured.'));return;}
const client=window.supabase.createClient(origin,key,{auth:{storageKey:'biomedapp-student-trial-v12-auth',persistSession:true,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:safeFetch}});
function clearPrivate(){
 actor=null;ownerOK=false;activeRows=[];ownerData=null;editable=null;activeQuiz=null;
 catalog.replaceChildren();quiz.replaceChildren();quiz.hidden=true;owner.replaceChildren();owner.hidden=true;
}
function sessionLost(){epoch++;clearPrivate();say(tr('انتهت الجلسة أو تغيّر الحساب. سجّل الدخول ثم حدّث الصفحة.','Session ended or account changed. Sign in, then refresh.'));}
async function identity(g){
 const r=await client.auth.getUser();
 if(g!==epoch)throw Error('stale');
 const u=r.data?.user;
 if(r.error||!uuid(u?.id)||u.role!=='authenticated'||u.is_anonymous===true||!u.email_confirmed_at){sessionLost();throw Error('session');}
 if(actor&&actor!==u.id){sessionLost();throw Error('session');}
 return u.id;
}
async function rpc(cmd,g){
 const u=await identity(g);const r=await client.rpc(rpcName,{cmd});
 if(g!==epoch)throw Error('stale');
 const again=await identity(g);
 if(u!==again||g!==epoch||r.error||r.data===null)throw Error('unconfirmed');
 return r.data;
}
const fmt=s=>iso(s)?new Date(s).toLocaleString(lang==='ar'?'ar-IQ':'en-GB'):'';
const categories={general:['ثقافة عامة','General knowledge'],medical:['طبي','Medical'],engineering:['هندسي','Engineering'],mixed:['متنوع','Mixed']};
const kind=k=>k==='weekly'?tr('تحدي أسبوعي','Weekly challenge'):tr('امتحان تدريبي','Practice exam');
const stage=s=>s==='all'?tr('كل المراحل','All academic years'):tr('المرحلة ','Year ')+s;
const resultOK=(r,id)=>keyset(r,['id','submitted','correct','question_count','points','attributed'])&&r.id===id&&r.submitted===true&&val(r.question_count,2,40)&&val(r.correct,0,r.question_count)&&val(r.points,0,10)&&typeof r.attributed==='boolean'&&(r.attributed||r.points===0);
function paintResult(r,k){
 quiz.replaceChildren();quiz.hidden=false;
 const c=card(quiz,tr('نتيجتك الخاصة المؤكدة','Your confirmed private result'));
 c.append(el('p',r.correct+' / '+r.question_count,'score'));
 if(k==='weekly')note(c,r.attributed?tr('نقاط الجامعة من هذه المحاولة: ','University points from this attempt: ')+r.points+tr('. تُحتسب ضمن الترتيب بعد إغلاق التحدي وبحد الجامعة الأسبوعي.','. Counts in league standings after closing, subject to the university weekly cap.'):tr('لم يؤكد الخادم عضوية فريق مؤهلة وقت التسليم؛ هذه نتيجة شخصية بلا نقاط جامعية.','No eligible verified team membership at submission; this is a personal result without university points.'));
 else note(c,tr('امتحان تدريبي؛ لا يضيف نقاطاً للجامعة.','Practice exam; no university points.'));
 button(c,tr('العودة إلى قائمة التحديات','Back to challenges'),()=>void load(),'secondary');focus(c);
}
function rowOK(r){return uuid(r?.id)&&['practice','weekly'].includes(r.kind)&&text(r.title,120)&&Object.hasOwn(categories,r.category)&&['all','1','2','3','4','5','6'].includes(r.stage)&&iso(r.starts_at)&&iso(r.ends_at)&&val(r.question_count,2,40)&&typeof r.submitted==='boolean'&&typeof r.attributed==='boolean'&&(!r.submitted||(val(r.result_count,2,40)&&val(r.correct,0,r.result_count)&&val(r.points,0,10)&& (r.attributed||r.points===0)));}
function paintCatalog(){
 catalog.replaceChildren();
 const h=el('h2',tr('التحديات والامتحانات المنشورة','Published challenges and exams'));catalog.append(h);
 if(!activeRows.length){note(catalog,tr('لا توجد تحديات أو امتحانات منشورة أكدها الخادم حالياً. لا توجد محاولة أو درجة يمكن احتسابها الآن. تابع القائمة بعد النشر.','No published challenge or exam is currently confirmed by the server. No attempt or score can be counted now. Check the catalog after publication.'));return;}
 const now=Date.now();
 for(const r of activeRows){
  const c=card(catalog,r.title);c.append(el('span',kind(r.kind),'tag'));
  c.append(el('p',[tr(...categories[r.category]),stage(r.stage),r.question_count+tr(' سؤال',' questions')].join(' • '),'small'));
  c.append(el('p',tr('من ','From ')+fmt(r.starts_at)+tr(' إلى ',' to ')+fmt(r.ends_at),'small'));
  if(r.submitted){c.append(el('p',tr('النتيجة الخاصة: ','Private result: ')+r.correct+' / '+r.result_count));button(c,tr('عرض نتيجتي','View my result'),()=>void openQuiz(r),'secondary');}
  else if(now<Date.parse(r.starts_at))c.append(el('p',tr('لم يبدأ بعد.','Not started yet.')));
  else if(now>=Date.parse(r.ends_at))c.append(el('p',tr('انتهت الفترة.','The submission window has closed.')));
  else if(ownerOK)c.append(el('p',tr('معاينة النسخة المحفوظة من لوحة إدارة الاختبارات أدناه.','Preview the saved revision in exam administration below.')));
  else button(c,tr('ابدأ الاختبار','Start quiz'),()=>void openQuiz(r),'gold');
 }
}
async function openQuiz(r){
 const g=++epoch;activeQuiz=r;quiz.replaceChildren();quiz.hidden=false;note(quiz,tr('جارٍ التحقق من الاختبار…','Checking quiz…'));focus(quiz);
 try{
  const d=await rpc({op:'read',id:r.id},g);
  if(g!==epoch)return;
  if(resultOK(d,r.id)){paintResult(d,r.kind);return;}
  if(!keyset(d,['id','submitted','title','kind','stage','ends_at','questions'])||d.id!==r.id||d.submitted!==false||d.kind!==r.kind||!text(d.title,120)||!iso(d.ends_at)||!Array.isArray(d.questions)||d.questions.length!==r.question_count||!d.questions.every(x=>keyset(x,['text','choices'])&&text(x.text)&&Array.isArray(x.choices)&&x.choices.length>=2&&x.choices.length<=6&&x.choices.every(c=>text(c,500))))throw Error('shape');
  quiz.replaceChildren();const c=card(quiz,d.title);note(c,tr('اختر إجابة لكل سؤال. يوجد تسليم واحد فقط ويُصحح عبر الخادم.','Choose one answer per question. There is one submission, graded by the server.'));
  const form=el('form');form.noValidate=true;c.append(form);const answers=Array(d.questions.length).fill(null);
  d.questions.forEach((q,i)=>{
   const fs=el('fieldset');fs.append(el('legend',(i+1)+'. '+q.text));form.append(fs);
   q.choices.forEach((choice,j)=>{const label=el('label',null,'radio'),radio=el('input');radio.type='radio';radio.name='q'+i;radio.value=String(j);radio.addEventListener('change',()=>{answers[i]=j;submit.disabled=answers.some(x=>x===null);});label.append(radio,el('span',choice));fs.append(label)});
  });
  const resultStatus=el('p',null,'note');resultStatus.setAttribute('role','status');form.append(resultStatus);
  const submit=el('button',tr('تسليم نهائي وتصحيح','Final submission and grading'),'gold');submit.type='submit';submit.disabled=true;form.append(submit);
  button(c,tr('العودة دون تسليم','Back without submitting'),()=>void load(),'secondary');
  let sending=false;
  form.addEventListener('submit',async e=>{
   e.preventDefault();if(sending||g!==epoch||answers.some(x=>x===null))return;
   if(!window.confirm(tr('تأكيد التسليم النهائي؟ لا يمكن تغييره بعد التصحيح.','Confirm final submission? It cannot be changed after grading.')))return;
   sending=true;submit.disabled=true;form.querySelectorAll('input').forEach(x=>x.disabled=true);
   resultStatus.textContent=tr('جارٍ التصحيح وتأكيد النتيجة من الخادم…','Grading and confirming the result…');
   try{
    // Do not automatically resend if a network error occurs. A readback is the confirmation.
    const z=await rpc({op:'submit',id:r.id,answers},g);
    if(!resultOK(z,r.id))throw Error('shape');
    const back=await rpc({op:'read',id:r.id},g);
    if(!resultOK(back,r.id)||back.correct!==z.correct||back.points!==z.points||back.question_count!==z.question_count||back.attributed!==z.attributed)throw Error('readback');
    if(g===epoch)paintResult(back,r.kind);
   }catch{if(g===epoch){resultStatus.textContent=tr('تعذّر تأكيد التسليم. اقرأ نتيجتك من الخادم قبل أي إعادة إرسال.','Submission not confirmed. Read the result from the server before retrying.');button(c,tr('قراءة النتيجة من الخادم','Read result from server'),()=>void openQuiz(r),'secondary');}}
  });
 }catch{if(g===epoch){quiz.replaceChildren();note(quiz,tr('الاختبار غير متاح أو لم يعد ضمن الفترة. حدّث القائمة أو سجّل الدخول.','Quiz unavailable or outside its time window. Refresh or sign in.'));button(quiz,tr('تحديث القائمة','Refresh list'),()=>void load());}}
}
const localInput=x=>{if(!iso(x))return '';const d=new Date(x);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);};
function field(p,label,type,value,opts){
 const l=el('label',null,'field');l.append(el('span',label));const x=el(type==='select'?'select':type==='textarea'?'textarea':'input');
 if(type==='select'){for(const [v,t] of opts){const o=el('option',t);o.value=v;x.append(o)}}else if(type!=='textarea')x.type=type;
 x.value=value??'';l.append(x);p.append(l);return x;
}
function qOK(q){return keyset(q,['text','choices','answer'])&&text(q.text)&&q.text.trim().length>=2&&Array.isArray(q.choices)&&q.choices.length>=2&&q.choices.length<=6&&q.choices.every(x=>text(x,500)&&x.trim().length)&&new Set(q.choices.map(x=>x.trim().toLowerCase())).size===q.choices.length&&val(q.answer,0,q.choices.length-1);}
async function ownerRead(id,g){
 const d=await rpc({op:'owner_read',id},g);
 if(!uuid(d?.id)||d.id!==id||!Array.isArray(d.questions)||!d.questions.every(qOK)||!val(d.revision,1,1e9)||!['draft','published'].includes(d.state))throw Error('shape');
 return d;
}
function ownerForm(initial=null){
 if(!ownerOK||!ownerData)return;
 editable=initial;const g=epoch;
 owner.replaceChildren();owner.hidden=false;owner.append(el('h2',tr('إنشاء وإدارة الاختبارات • المالك','Create and manage exams • Owner')));
 const c=card(owner,initial?initial.title:tr('مسودة جديدة','New draft'));
 if(initial?.state==='published'){
  note(c,tr('هذا اختبار منشور غير قابل لتغيير الإجابات أو الدرجات.','This published quiz is immutable; neither answers nor scores can be changed.'));
  initial.questions.forEach((q,i)=>c.append(el('p',(i+1)+'. '+q.text+' — '+tr('الإجابة: ','Answer: ')+q.choices[q.answer],'pre')));
  button(c,tr('العودة إلى إدارة الاختبارات','Back to exam management'),()=>void loadOwner(g),'secondary');return;
 }
 const form=el('form');form.noValidate=true;c.append(form);
 const fields=el('div',null,'fields');form.append(fields);
 const title=field(fields,tr('عنوان الاختبار','Quiz title'),'text',initial?.title||'');title.maxLength=120;
 const type=field(fields,tr('النوع','Type'),'select',initial?.kind||'practice',[['practice',tr('امتحان تدريبي','Practice exam')],['weekly',tr('تحدي أسبوعي بنقاط','Weekly challenge with points')]]);
 const category=field(fields,tr('المجال','Category'),'select',initial?.category||'mixed',Object.entries(categories).map(([v,t])=>[v,tr(...t)]));
 const academic=field(fields,tr('المرحلة الدراسية','Academic year'),'select',initial?.stage||'all',['all','1','2','3','4','5','6'].map(v=>[v,stage(v)]));
 const seasons=field(fields,tr('الموسم الجامعي','University season'),'select',initial?.season||'',[['',tr('اختر الموسم','Choose season')],...ownerData.seasons.map(s=>[s.id,s.title+' • '+fmt(s.starts_at)])]);
 const start=field(fields,tr('وقت البدء المحلي','Local start time'),'datetime-local',initial?localInput(initial.starts_at):localInput(new Date().toISOString()));
 const end=field(fields,tr('وقت الإغلاق المحلي','Local closing time'),'datetime-local',initial?localInput(initial.ends_at):localInput(new Date(Date.now()+86400e3).toISOString()));
 const hints=el('p',null,'note');form.append(hints);
 const updateType=()=>{const weekly=type.value==='weekly';academic.disabled=weekly;if(weekly)academic.value='all';seasons.disabled=!weekly;hints.textContent=weekly?tr('اختبار أسبوعي واحد لكل أسبوع من بداية الموسم. اختر موعداً داخل الأسبوع نفسه. النقاط من الخادم وبحد 100 نقطة للجامعة أسبوعياً.','One published weekly challenge per season week. Stay in the same week. Server points are capped at 100 per university per week.'):tr('امتحان تدريبي لأي مرحلة؛ النتيجة الخاصة لا تضيف نقاطاً.','Practice exam for any academic year; private scores award no points.');};
 type.addEventListener('change',updateType);updateType();
 const qs=el('div');form.append(qs);const rows=[];
 function add(q={text:'',choices:['',''],answer:0}){
  if(rows.length>=40)return;
  const box=el('fieldset');qs.append(box);box.append(el('legend',tr('سؤال','Question')+' '+(rows.length+1)));
  const question=field(box,tr('نص السؤال','Question text'),'textarea',q.text);question.maxLength=1000;
  const choice=field(box,tr('الخيارات؛ كل خيار بسطر (٢–٦ خيارات)','Choices, one per line (2–6)'),'textarea',q.choices.join('\n'));choice.maxLength=3010;
  const answer=field(box,tr('رقم الإجابة الصحيحة','Correct choice number'),'select',String(q.answer),Array.from({length:6},(_,i)=>[String(i),String(i+1)]));
  const row={box,question,choice,answer};rows.push(row);
  button(box,tr('إزالة هذا السؤال','Remove this question'),()=>{const i=rows.indexOf(row);if(i>=0&&rows.length>2){rows.splice(i,1);box.remove();rows.forEach((r,j)=>r.box.querySelector('legend').textContent=tr('سؤال','Question')+' '+(j+1));}},'secondary');
 }
 (initial?.questions||[{text:'',choices:['',''],answer:0},{text:'',choices:['',''],answer:0}]).forEach(add);
 button(form,tr('إضافة سؤال','Add question'),()=>add(),'secondary');
 const imp=field(form,tr('استيراد مسودة أسئلة JSON خاصة بك (اختياري)','Import your private JSON draft (optional)'),'file','');imp.accept='.json,application/json';
 const status=el('p',null,'note');status.setAttribute('role','status');form.append(status);
 imp.addEventListener('change',async()=>{
   try{const f=imp.files?.[0];if(!f||f.size>180000)throw Error();const v=JSON.parse(await f.text());if(!Array.isArray(v)||v.length<2||v.length>40||!v.every(qOK)||g!==epoch)throw Error();
   if(!window.confirm(tr('استبدال الأسئلة الحالية بمسودة الملف؟','Replace existing questions with the file draft?')))return;
   rows.length=0;qs.replaceChildren();v.forEach(add);status.textContent=tr('استيراد محلي فقط؛ راجع الإجابات ثم احفظ المسودة.','Local import only; review answers, then save the draft.');
   }catch{if(g===epoch)status.textContent=tr('ملف المسودة غير صالح.','Invalid draft file.');}finally{imp.value='';}
 });
 const actions=el('div',null,'actions');form.append(actions);
 const submit=el('button',tr('حفظ المسودة الخاصة','Save private draft'),'gold');submit.type='submit';actions.append(submit);
 const leave=()=>void loadOwner(++epoch);
 button(actions,tr('العودة إلى القائمة','Back to list'),leave,'secondary');
 let busy=false;
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy||g!==epoch)return;
  const questions=rows.map(({question,choice,answer})=>({text:question.value.trim(),choices:choice.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),answer:Number(answer.value)}));
  if(!questions.every(qOK)||questions.length<2||title.value.trim().length<2||!start.value||!end.value||type.value==='weekly'&&!uuid(seasons.value)){status.textContent=tr('تحقق من العنوان والتوقيت والموسم والأسئلة والإجابات.','Check title, times, season, questions and answers.');return;}
  let s,t;try{s=new Date(start.value).toISOString();t=new Date(end.value).toISOString();if(s>=t)throw Error()}catch{status.textContent=tr('وقت الإغلاق يجب أن يكون بعد البدء.','Closing time must follow the start.');return;}
  busy=true;submit.disabled=true;status.textContent=tr('جارٍ الحفظ والتحقق من الخادم…','Saving and verifying on the server…');
  try{
   const cmd={op:'save_draft',id:initial?.id||null,revision:initial?.revision||null,kind:type.value,title:title.value.trim(),category:category.value,stage:academic.value,season:type.value==='weekly'?seasons.value:null,starts_at:s,ends_at:t,questions};
   const r=await rpc(cmd,g);
   if(!uuid(r?.id)||!val(r.revision,1,1e9)||r.state!=='draft')throw Error('write');
   const d=await ownerRead(r.id,g);
   if(d.revision!==r.revision||d.state!=='draft'||d.title!==cmd.title||d.kind!==cmd.kind||
      d.category!==cmd.category||d.stage!==cmd.stage||d.season!==cmd.season||
      Date.parse(d.starts_at)!==Date.parse(cmd.starts_at)||Date.parse(d.ends_at)!==Date.parse(cmd.ends_at)||
      d.questions.length!==questions.length||d.questions.some((q,i)=>q.text!==questions[i].text||q.answer!==questions[i].answer||q.choices.join('\u0000')!==questions[i].choices.join('\u0000')))throw Error('readback');
   if(g===epoch){ownerForm(d);const msg=el('p',tr('تأكد حفظ المسودة؛ لم تُنشر.','Draft saved and confirmed; not published.'),'note');owner.prepend(msg);}
  }catch{if(g===epoch)status.textContent=tr('تعذّر تأكيد الحفظ. ارجع لقائمة المسودات للتحقق قبل إعادة الحفظ.','Save not confirmed. Return to the draft list to check before trying again.');}
 });
 if(initial){
  button(c,tr('نشر هذه المسودة نهائياً','Publish this draft permanently'),async()=>{
   if(busy||g!==epoch||!window.confirm(tr('نشر النسخة المحفوظة فقط؟ لا يمكن تعديل الاختبار بعد النشر.','Publish ONLY the saved revision? Published quizzes cannot be edited.')))return;
   busy=true;status.textContent=tr('جارٍ النشر والتحقق…','Publishing and verifying…');
   try{const r=await rpc({op:'publish',id:initial.id,revision:initial.revision,confirm:true},g);
    if(r?.id!==initial.id||r.state!=='published')throw Error();
    const d=await ownerRead(initial.id,g);if(d.state!=='published'||d.revision!==r.revision)throw Error();
    if(g===epoch){ownerForm(d);owner.prepend(el('p',tr('تأكد النشر من الخادم.','Publication verified by the server.'),'note'));}
   }catch{if(g===epoch)status.textContent=tr('لم يؤكد الخادم النشر. ارجع للقائمة؛ قد يكون هناك تحدٍ آخر للأسبوع نفسه.','Publication not confirmed. Return to the list; another challenge may occupy that week.');}
  },'gold');
 }
}
async function loadOwner(g){
 if(!ownerOK||g!==epoch)return;
 owner.hidden=false;owner.replaceChildren();note(owner,tr('جارٍ التحقق من صلاحيات إدارة الاختبارات…','Checking exam administration permissions…'));
 try{
  const d=await rpc({op:'owner_catalog'},g);
  if(d.actor!==actor||!Array.isArray(d.items)||d.items.length>100||!d.items.every(x=>uuid(x.id)&&text(x.title,120)&&['draft','published'].includes(x.state)&&['weekly','practice'].includes(x.kind))||!Array.isArray(d.seasons)||!d.seasons.every(s=>uuid(s.id)&&text(s.title,200)&&iso(s.starts_at)&&iso(s.ends_at)))throw Error();
  ownerData=d;owner.replaceChildren();owner.append(el('h2',tr('إدارة الاختبارات • المالك','Exam administration • Owner')));
  button(owner,tr('إنشاء اختبار أو تحدي جديد','Create an exam or challenge'),()=>ownerForm(),'gold');
  if(!d.seasons.length){note(owner,tr('لا يوجد موسم جامعي مستقبلي/نشط مؤكد؛ يمكن إنشاء امتحان تدريبي، لكن التحدي الأسبوعي يحتاج موسماً.','No confirmed active or upcoming season; practice exams can be created, but weekly challenges require a season.'));const a=el('a',tr('إدارة المواسم الجامعية','Manage university seasons'));a.href='./account.html#university-season';owner.append(a);}
  for(const x of d.items){
   const c=card(owner,x.title);c.append(el('p',kind(x.kind)+' • '+(x.state==='draft'?tr('مسودة','Draft'):tr('منشور','Published'))));
   button(c,x.state==='draft'?tr('فتح وتعديل المسودة','Open/edit draft'):tr('عرض النسخة المنشورة','View published version'),async()=>{const k=++epoch;try{const v=await ownerRead(x.id,k);if(k===epoch)ownerForm(v);}catch{if(k===epoch)note(owner,tr('لم يؤكد الخادم النسخة.','Server did not confirm the version.'));}},'secondary');
  }
 }catch{if(g===epoch){ownerData=null;owner.replaceChildren();owner.hidden=true;say(tr('تعذّر تأكيد صلاحية إدارة الاختبارات. تحقق من حساب المالك.','Exam administration access was not confirmed. Verify the owner account.'));}}
}
async function load(){
 const g=++epoch;clearPrivate();say(tr('جارٍ التحقق من الجلسة والاختبارات…','Checking session and quizzes…'));
 try{
  actor=await identity(g);
  const d=await rpc({op:'catalog'},g);
  if(g!==epoch||d.actor!==actor||typeof d.owner!=='boolean'||!Array.isArray(d.items)||d.items.length>100||!d.items.every(rowOK))throw Error('shape');
  activeRows=d.items;ownerOK=d.owner;paintCatalog();
  say(tr('تم تأكيد القائمة من الخادم.','List verified by the server.'));
  if(ownerOK)await loadOwner(g);
 }catch{if(g===epoch){clearPrivate();say(tr('تعذّر تأكيد الحساب أو الاختبارات. سجّل الدخول بحساب مؤكد ثم حدّث.','Account or quizzes not confirmed. Sign in with a confirmed account, then refresh.'));}}
}
client.auth.onAuthStateChange?.((event,session)=>{if(event==='SIGNED_OUT'||actor&&session?.user?.id&&session.user.id!==actor)sessionLost();});
window.addEventListener('storage',e=>{if(e.key==='biomedapp-student-trial-v12-auth')sessionLost();});
$('we-refresh').addEventListener('click',()=>void load());
$('we-lang').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';labels();void load();});
void load();
})();
