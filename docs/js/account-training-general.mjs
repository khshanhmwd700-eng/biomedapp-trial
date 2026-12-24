// General ordinary account training UI. No login, storage, network client or automatic write.
import {checkedTrainingRead,saveThenVerify} from './training-pilot-readback.mjs';
import {checkedTrainingReadV3,saveThenVerifyV3,sameV3,NEW_MODELS} from './training-v3-readback.mjs';
import {cityCases} from './training-v3-city-data.mjs';
const BEAM='beam-bending-v1',BALANCE='prosthetic-load-balance-v1',[JOINT,SIGNAL,CITY]=NEW_MODELS;
const text={
 joint:['حركة المفصل','Joint model'],signal:['استجابة المرشحات','Filter transients'],city:['تحليل دليل المدينة الطبية','Medical City evidence'],jointInputs:['مدخلات حركة المفصل التعليمي','Educational joint inputs'],lengthTenths:['طول الرابط (أعشار وحدة نسبية)','Link length (relative tenths)'],angleDeg:['الزاوية (درجة)','Angle (degrees)'],materialA:['أ / ألين','A / softer'],materialB:['ب / وسط','B / medium'],materialC:['ج / أصلب','C / stiffer'],openJoint:['فتح تجربة المفصل في تبويب منفصل','Open joint experiment in separate tab'],
 signalInputs:['مدخلات المرشح التعليمي','Educational filter inputs'],signalMode:['نوع الإشارة','Signal type'],spike:['نبضة منفردة','Single spike'],step:['قفزة مستمرة','Step'],width:['عدد العينات في النافذة','Window samples'],openSignal:['فتح تجربة المرشح في تبويب منفصل','Open filter experiment in separate tab'],
 cityInputs:['تحليل دليل هندسي خيالي','Fictional engineering evidence'],scenario:['الحالة','Case'],choice:['ما التحليل الأول الذي يدعمه الدليل؟','What first analysis does the evidence support?'],cityLimit:['نتيجة هذا التمرين ليست درجة أو إنجازاً ولا تمثل إجراءً طبياً.','This exercise result is not a grade or achievement and is not a medical procedure.'],openCity:['فتح المدينة الطبية في تبويب منفصل','Open Medical City in separate tab'],choose:['اختر إجابة','Choose an answer'],supported:['استنتاج مدعوم','Supported conclusion'],retry:['أعد المقارنة','Compare again'],feedbackCode:['نتيجة المقارنة','Comparison result'],
 arm:['الذراع النسبي','Relative arm'],moment:['مؤشر العزم','Moment proxy'],proxy:['مؤشر المرونة','Flexibility proxy'],stiffness:['فئة الصلابة','Stiffness class'],peakRaw:['أعلى قيمة أصلية','Raw peak'],peakMean:['أعلى متوسط','Mean peak'],peakMedian:['أعلى وسيط','Median peak'],rawReaches:['وصول الأصل','Raw reaches'],meanReaches:['وصول المتوسط','Mean reaches'],medianReaches:['وصول الوسيط','Median reaches'],
 title:['سجل التمارين الهندسية الخاص','Private training record'],
 notice:['بيانات النماذج التعليمية ليست سريرية، ولا تنتقل قياسات الجهاز المحلي تلقائياً. روابط التجارب تفتح تبويباً منفصلاً للمحافظة على المسودة.','Educational models are not clinical. Local exercise measurements are not transferred automatically. Exercise links open a separate tab to preserve your draft.'],
 model:['النموذج','Model'],beam:['انحناء العارضة','Beam bending'],balance:['اتزان الحمل','Load balance'],
 beamInputs:['مدخلات العارضة التعليمية','Educational beam inputs'],balanceInputs:['مدخلات اتزان الحمل التعليمي','Educational balance inputs'],
 force:['القوة (نيوتن)','Force (N)'],thickness:['السُّمك (ملم)','Thickness (mm)'],material:['المادة','Material'],
 steel:['فولاذ','Steel'],aluminium:['ألمنيوم','Aluminium'],settingA:['موقع أ (٪ من اليسار)','Position A (% from left)'],settingB:['موقع ب (٪ من اليسار)','Position B (% from left)'],
 openBeam:['فتح تجربة العارضة في تبويب منفصل','Open beam experiment in separate tab'],openBalance:['فتح تجربة اتزان الحمل في تبويب منفصل','Open load balance experiment in separate tab'],
 read:['اقرأ أحدث نتيجة من الخادم','Read latest result from server'],write:['احسب واحفظ على الخادم','Calculate and save to server'],
 result:['المدخلات والقراءات المحفوظة','Stored inputs and readings'],revision:['رقم الإصدار','Revision'],
 spanMm:['طول العارضة (ملم)','Beam span (mm)'],widthMm:['عرض العارضة (ملم)','Beam width (mm)'],youngsModulusMPa:['معامل المرونة (ميغاباسكال)','Young’s modulus (MPa)'],secondMomentMm4:['عزم المساحة الثاني (ملم⁴)','Second moment (mm⁴)'],midspanDeflectionMm:['انحناء المنتصف (ملم)','Midspan deflection (mm)'],supportReactionPerSideN:['رد فعل كل دعامة (نيوتن)','Support reaction per side (N)'],maxBendingStressMPa:['أقصى إجهاد انحناء (ميغاباسكال)','Maximum bending stress (MPa)'],
 leftA:['يسار أ (٪)','Left A (%)'],rightA:['يمين أ (٪)','Right A (%)'],totalA:['مجموع أ (٪)','Total A (%)'],leftB:['يسار ب (٪)','Left B (%)'],rightB:['يمين ب (٪)','Right B (%)'],totalB:['مجموع ب (٪)','Total B (%)'],
 unknown:['اقرأ نسخة هذا النموذج من الخادم أولاً.','Read this model from the server first.'],
 reading:['جارٍ تأكيد القراءة من الخادم…','Verifying server read…'],
 empty:['لا توجد نتيجة محفوظة لهذا النموذج في حساب الاختبار. مسودتك لم تتغير.','No saved result for this test account/model. Your draft is unchanged.'],
 loaded:['قُرئت النتيجة ومدخلاتها من الخادم. مسودة التجربة لم تتغير.','Result and inputs read from server. Your experiment draft is unchanged.'],
 match:['النتيجة المقروءة تطابق محاولة الحفظ السابقة. مسودتك لم تتغير.','The stored result matches the previous save attempt. Your draft is unchanged.'],
 different:['النسخة المقروءة تختلف عن المحاولة السابقة. راجعها قبل إرسال أي تعديل؛ لم نُعد الإرسال.','The stored version differs from the previous attempt. Review it before submitting changes; nothing was retried.'],
 readFail:['تعذّر تأكيد القراءة. مسودتك باقية؛ الحفظ مقفول حتى قراءة مؤكدة.','Read could not be verified. Your draft remains; saving is locked until a verified read.'],
 saving:['جارٍ الحساب والتحقق من الحفظ…','Calculating and verifying save…'],
 saved:['تأكد الحفظ والقراءات من سجل الخادم.','Saved and readings verified from server record.'],
 unconfirmed:['لم يتأكد الحفظ. اقرأ أحدث نتيجة قبل محاولة أخرى؛ لم نُعد الإرسال.','Save not confirmed. Read the latest result before another attempt; nothing was retried.'],
 invalid:['تحقق من المدخلات التعليمية؛ لم يُرسل الحفظ.','Check educational inputs; no save was sent.']
};
const blank=()=>({record:null,pending:null,message:'unknown'});
const sameInputs=(a,b,model)=>model===BEAM?a?.forceN===b.forceN&&a?.thicknessMm===b.thicknessMm&&a?.material===b.material:a?.settingA===b.settingA&&a?.settingB===b.settingB;
const noop=()=>{};
export async function mountOrdinaryTraining({root,rpc,verifyActor,isCurrent,actorId,enabled,version=2,onCapability=noop}){
 const body=root.querySelector('#oat-panel');if(!body||![2,3].includes(version)||enabled!==true||typeof actorId!=='string'||!actorId||!isCurrent())return noop;
 const extended=version===3,validate=extended?checkedTrainingReadV3:checkedTrainingRead,save=extended?saveThenVerifyV3:saveThenVerify;
 const actor=async()=>isCurrent()&&await verifyActor()===actorId&&isCurrent()?actorId:null;
 // Read-only capability gate: exact approved backend contract, no speculative write.
 let initial;
 try{if(!await actor())return noop;initial=await rpc({op:'read',model:BEAM});if(!await actor()||!validate(initial,BEAM))return noop;}
 catch{return noop;}
 if(!isCurrent())return noop;
 onCapability();
 const e=id=>body.querySelector('#oat-'+id),form=e('form'),select=e('model'),write=e('write'),read=e('read');
 const doc=body.ownerDocument,states=new Map([[BEAM,blank()],[BALANCE,blank()]]);
 if(extended)for(const m of NEW_MODELS)states.set(m,blank());
 for(const option of body.querySelectorAll('[data-oat-v3]')){option.hidden=!extended;option.disabled=!extended;}
 states.set(BEAM,{record:initial,pending:null,message:initial.revision?'loaded':'empty'});
 let closed=false,busy=false,observer,lastScenario=null;
 const active=()=>{if(closed)return false;if(!isCurrent()){close();return false;}return true;};
 const current=()=>states.get(select.value);
 const en=()=>String(doc.documentElement.lang).toLowerCase().startsWith('en');
 const t=k=>text[k]?.[en()?1:0]??k;
 const status=()=>{e('status').textContent=t(current()?.message??'unknown')};
 const editable=()=>active()&&!busy&&current()?.record!==null&&!!current()?.record&&current().record.revision<2147483647&&!current().pending;
 function toggle(){
  if(closed)return;
  write.disabled=!editable();read.disabled=!active()||busy;select.disabled=busy;
  const beam=select.value===BEAM;
  e('beam').hidden=!beam;e('beam').disabled=!beam||busy;
  e('balance').hidden=select.value!==BALANCE;e('balance').disabled=select.value!==BALANCE||busy;
  if(extended)for(const [m,k] of [[JOINT,'joint'],[SIGNAL,'signal'],[CITY,'city']]){e(k).hidden=select.value!==m;e(k).disabled=select.value!==m||busy;}
 }
 function cityDraft(){
  if(!extended)return;
  const select=e('scenario'),answer=e('choice'),current=select.value||cityCases[0].id,l=en()?1:0;
  const existing=lastScenario===current?answer.value:'';
  select.replaceChildren();
  for(const c of cityCases){const o=doc.createElement('option');o.value=c.id;o.textContent=c.title[l];select.append(o);}
  select.value=current;const c=cityCases.find(x=>x.id===current)||cityCases[0];
  e('evidence').textContent=c.evidence[l];answer.replaceChildren();
  const blank=doc.createElement('option');blank.value='';blank.textContent=t('choose');answer.append(blank);
  for(const [idx,label] of c.choices.entries()){const o=doc.createElement('option');o.value=String(idx);o.textContent=label[l];answer.append(o);}
  answer.value=existing;lastScenario=current;
 }
 function draw(){
  if(closed)return;
  for(const node of body.querySelectorAll('[data-oat-label]'))node.textContent=t(node.dataset.oatLabel);
  status();cityDraft();
  const record=current()?.record,list=e('readings');list.replaceChildren();e('result').hidden=true;
  if(!record?.revision)return;
  const i=record.inputs,r=record.readings,rows=[['revision',record.revision]];
  if(record.model===BEAM)rows.push(['force',i.forceN],['thickness',i.thicknessMm],['material',t(i.material)],...Object.entries(r));
  else if(record.model===BALANCE)rows.push(['settingA',i.settingA],['settingB',i.settingB],['leftA',r.settingA.leftPct],['rightA',r.settingA.rightPct],['totalA',100],['leftB',r.settingB.leftPct],['rightB',r.settingB.rightPct],['totalB',100]);
  else if(record.model===JOINT)rows.push(['lengthTenths',i.lengthTenths],['angleDeg',i.angleDeg],['material',t('material'+i.material)],...Object.entries(r));
  else if(record.model===SIGNAL)rows.push(['signalMode',t(i.mode)],['width',i.width],...Object.entries(r));
  else if(record.model===CITY){const c=cityCases.find(x=>x.id===i.scenario),l=en()?1:0;rows.push(['scenario',c.title[l]],['choice',c.choices[i.choice][l]],['feedbackCode',t(r.feedbackCode)]);}
  const fmt=new Intl.NumberFormat(en()?'en':'ar-IQ',{maximumFractionDigits:6});
  for(const [k,v] of rows){const dt=doc.createElement('dt'),dd=doc.createElement('dd');dt.textContent=t(k);dd.textContent=typeof v==='number'?fmt.format(v):v;list.append(dt,dd);}
  e('result').hidden=false;
 }
 const switchModel=()=>{if(!active()||busy)return;draw();toggle();};
 const confirmRead=async()=>{
  if(!active()||busy||!current())return;
  const model=select.value,s=current();busy=true;s.record=null;s.message='reading';draw();toggle();
  try{
   if(!await actor())throw Error();const record=await rpc({op:'read',model});
   if(!await actor()||!validate(record,model))throw Error();
   if(!active())return;
   s.record=record;s.message=s.pending?(record.revision===s.pending.revision&&(extended?sameV3(record.inputs,s.pending.inputs):sameInputs(record.inputs,s.pending.inputs,model))?'match':'different'):(record.revision?'loaded':'empty');s.pending=null;
  }catch{if(active())s.message='readFail';}
  finally{busy=false;if(active()){draw();toggle();}}
 };
 const submit=async event=>{
  event.preventDefault();if(!editable()||!form.reportValidity())return;
  const model=select.value,s=current(),prior=s.record,revision=prior.revision;
  const inputs=model===BEAM?{forceN:e('force').valueAsNumber,thicknessMm:e('thickness').valueAsNumber,material:e('material').value}:model===BALANCE?{settingA:e('a').valueAsNumber,settingB:e('b').valueAsNumber}:model===JOINT?{lengthTenths:e('length').valueAsNumber,angleDeg:e('angle').valueAsNumber,material:e('joint-material').value}:model===SIGNAL?{mode:e('mode').value,width:Number(e('width').value)}:{scenario:e('scenario').value,choice:e('choice').value===''?-1:Number(e('choice').value)};
  s.pending={revision:revision+1,inputs};s.record=null;s.message='saving';busy=true;draw();toggle();
  try{
   const result=await save({rpc,verifiedActor:actor,model,revision,inputs});
   if(!active())return;
   if(result.status==='verified'&&validate(result.result,model)){s.record=result.result;s.pending=null;s.message='saved';}
   else if(result.status==='invalid'){s.record=prior;s.pending=null;s.message='invalid';}
   else s.message='unconfirmed';
  }catch{if(active())s.message='unconfirmed';}
  finally{busy=false;if(active()){draw();toggle();}}
 };
 let requested='';const location=doc.defaultView?.location;if(extended&&location?.hash==='#oat-panel'){const targets=new URLSearchParams(location.search).getAll('training-model');if(targets.length===1&&[JOINT,SIGNAL,BALANCE].includes(targets[0]))requested=targets[0];}select.value=requested||BEAM;body.hidden=false;draw();toggle();
 select.addEventListener('change',switchModel);if(extended)e('scenario').addEventListener('change',cityDraft);read.addEventListener('click',confirmRead);form.addEventListener('submit',submit);
 if(typeof MutationObserver==='function'){observer=new MutationObserver(()=>{if(active())draw();});observer.observe(doc.documentElement,{attributes:true,attributeFilter:['lang']});}
 function close(){if(closed)return;closed=true;observer?.disconnect();states.clear();body.hidden=true;e('readings').replaceChildren();e('result').hidden=true;e('status').textContent='';form.reset();if(extended)e('scenario').removeEventListener('change',cityDraft);select.removeEventListener('change',switchModel);read.removeEventListener('click',confirmRead);form.removeEventListener('submit',submit);}
 return close;
}
