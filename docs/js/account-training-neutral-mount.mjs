import {EXTRA,makeNeutralTrainingRecord} from './training-neutral-readback.mjs';
const SPEC={
 quantizer:[['التكميم','Quantizer'],[['input_tenths','الدخل (أعشار)','Input (tenths)',-25,25,1,0],['bits','البتات','Bits',2,5,1,3]]],
 sampling:[['أخذ العينات','Sampling'],[['f1','التردد ١','Frequency 1',1,24,1,5],['f2','التردد ٢','Frequency 2',1,24,1,7],['rate_a','معدل أ','Rate A',[8,12,16,24]],['rate_b','معدل ب','Rate B',[8,12,16,24]]]],
 calibration:[['معايرة المستشعر','Sensor calibration'],[['curve','المنحنى','Curve',['linear','curved']]]],
 common_mode:[['ضجيج النمط المشترك','Common-mode noise'],[['noise','الضجيج','Noise',0,100,1,0],['mismatch','عدم التطابق','Mismatch',0,40,1,0]]],
 city_angle:[['زاوية ورشة المدينة الطبية','Medical City workshop angle'],[['angle','الزاوية','Angle',-45,45,5,0],['reference','المرجع المثبّت','Captured reference',-45,45,5,0]]],
 fixture_assembly:[['التحقق من التجميع','Assembly fixture check'],[['link','الوصلة','Link',true],['pin','الدبوس','Pin',true],['cover','الغطاء','Cover',true]]]
};
const STATUS={initial:['اقرأ نتيجتك من الخادم أولاً.','Read from the server first.'],pending:['جارٍ التحقق من الخادم…','Checking the server…'],invalid:['راجع المدخلات وترتيب القطع.','Check inputs and assembly order.'],unconfirmed:['لم يُؤكَّد الحفظ أو القراءة؛ اقرأ السجل قبل المحاولة.','Save or read unconfirmed. Read before retrying.'],empty:['لا توجد نتيجة محفوظة لهذا النموذج.','No saved result for this model.'],loaded:['هذه أحدث قراءة من الخادم.','This is the latest server result.'],saved:['حُفظت النتيجة وتأكدت بمراجعة الخادم.','Saved and confirmed by server readback.'],verified_previous:['القراءة اللاحقة أكدت الحفظ السابق.','Readback confirmed the prior save.'],different_previous:['النتيجة المقروءة لا تطابق المحاولة السابقة.','Readback does not match the previous attempt.']};
export function mountAccountTraining(host,{policy,actorId,isCurrent,client}={}){
 if(!host?.ownerDocument)throw new TypeError('Training host required');
 host.hidden=true;host.replaceChildren();
 if(policy?.environment!=='ordinary'||policy?.enabled!==true||typeof isCurrent!=='function'||isCurrent()!==true||typeof actorId!=='string'||!actorId||typeof client?.auth?.getUser!=='function'||typeof client?.rpc!=='function')return ()=>{};
 const origin=s=>{try{const u=new URL(s);return typeof s==='string'&&u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&u.pathname==='/'&&u.origin===s.replace(/\/$/,'')?u.origin:null;}catch{return null;}};
 if(!origin(policy.appOrigin)||!origin(policy.apiOrigin)||origin(policy.appOrigin)!==origin(globalThis.location?.origin)||origin(policy.apiOrigin)!==origin(client.supabaseUrl))return ()=>{};
 const doc=host.ownerDocument,E=k=>doc.createElement(k),set=(e,s)=>{e.textContent=s;return e;},tr=v=>v[doc.documentElement.lang?.toLowerCase().startsWith('en')?1:0];
 const title=E('h2'), note=E('p'),form=E('form'),label=E('label'),caption=E('span'),choose=E('select'),controls=E('fieldset'),read=E('button'),save=E('button'),msg=E('p'),out=E('pre');
 const records=new Map(),drafts=new Map();let model='quantizer',fields=[],busy=false,closed=false,tag='initial',observer=null;
 const ctl=()=>records.get(model);
 for(const m of Object.keys(SPEC)){
  const o=E('option');o.value=m;choose.append(o);
  records.set(m,makeNeutralTrainingRecord({model:m,policy,actorId,isCurrent,client}));
 }
 choose.value=model;
 read.type='button';save.type='submit';msg.setAttribute('role','status');out.dir='auto';
 label.append(caption,choose);form.append(label,controls,read,save);host.append(title,note,form,msg,out);
 function shut(){
  if(closed)return;closed=true;observer?.disconnect();for(const r of records.values())r.close();
  records.clear();drafts.clear();host.hidden=true;host.replaceChildren();
 }
 function active(){if(closed)return false;if(isCurrent()!==true){shut();return false;}return true;}
 const capture=()=>Object.fromEntries(fields.map(([k,e])=>[k,e.type==='checkbox'?e.checked:e.value]));
 function inputs(){
  const raw=capture();return Object.fromEntries(SPEC[model][1].map(([k,,,shape])=>[k,shape===true||k==='curve'?raw[k]:raw[k]===''?null:Number(raw[k])]));
 }
 function drawFields(){
  controls.replaceChildren();fields=[];
  for(const [k,ar,en,shape,max,step,initial] of SPEC[model][1]){
   const lab=E('label'),s=E('span'),e=E(Array.isArray(shape)?'select':'input');
   if(Array.isArray(shape)){
    for(const v of shape){const o=E('option');o.value=String(v);set(o,String(v));e.append(o);}e.value=String(shape[0]);
   }else if(shape===true){e.type='checkbox';e.checked=false;}
   else{e.type='number';e.min=String(shape);e.max=String(max);e.step=String(step);e.required=true;e.value=String(initial);}
   const old=drafts.get(model)?.[k];
   if(old!==undefined){if(e.type==='checkbox')e.checked=old;else e.value=old;}
   lab.append(s,e);controls.append(lab);fields.push([k,e,s,[ar,en]]);
  }
 }
 function paint(){
  if(!active())return;const view=ctl().view();
  set(title,tr(['نتائج التمارين المحفوظة','Saved practice results']));
  set(note,tr(['تمارين تعليمية وليست قياسات سريرية. المسودات المحلية منفصلة.','Educational practice, not clinical measurements. Local drafts are separate.']));
  set(caption,tr(['النموذج','Model']));set(read,tr(['قراءة من الخادم','Read from server']));set(save,tr(['حساب وحفظ','Calculate and save']));
  [...choose.options].forEach((o,i)=>set(o,tr(Object.values(SPEC)[i][0])));
  for(const [k,e,label,names] of fields){
   set(label,tr(names));
   if(k==='curve'){set(e.options[0],tr(['خطي','Linear']));set(e.options[1],tr(['منحني','Curved']));}
  }
  choose.disabled=read.disabled=controls.disabled=busy;
  save.disabled=busy||!view.canWrite;
  set(msg,tr(STATUS[busy?'pending':tag]));
  out.hidden=!view.record?.revision;set(out,out.hidden?'':JSON.stringify(view.record,null,2));
 }
 async function run(action){
  if(!active()||busy)return;
  if(action==='save'&&!ctl().view().canWrite)return;
  const data=action==='save'?inputs():null;
  if(action==='save'&&(!form.reportValidity()||!EXTRA[model].valid(data))){tag='invalid';paint();return;}
  busy=true;paint();
  try{
   const v=await (action==='read'?ctl().read():ctl().save(data));
   if(!active())return;
   if(v.state==='locked'){shut();return;}
   tag=v.notice||'unconfirmed';
  }catch{tag='unconfirmed';}
  finally{busy=false;if(active())paint();}
 }
 choose.addEventListener('change',()=>{if(!active()||busy||!Object.hasOwn(SPEC,choose.value))return;drafts.set(model,capture());model=choose.value;tag=ctl().view().notice||'initial';drawFields();paint();});
 read.addEventListener('click',()=>run('read'));form.addEventListener('submit',e=>{e.preventDefault();return run('save');});
 if(typeof MutationObserver==='function'){observer=new MutationObserver(paint);observer.observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});}
 drawFields();host.hidden=false;paint();return shut;
}
