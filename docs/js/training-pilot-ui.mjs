import {saveThenVerify,checkedTrainingRead} from './training-pilot-readback.mjs';
const rpcName='biomedapp_pilot_training_result_v1';
const beam='beam-bending-v1',balance='prosthetic-load-balance-v1';
const beamLabels={spanMm:'طول العارضة (ملم)',widthMm:'عرض العارضة (ملم)',youngsModulusMPa:'معامل المرونة (ميغاباسكال)',secondMomentMm4:'عزم المساحة الثاني (ملم⁴)',midspanDeflectionMm:'انحناء المنتصف (ملم)',supportReactionPerSideN:'رد فعل كل دعامة (نيوتن)',maxBendingStressMPa:'أقصى إجهاد انحناء (ميغاباسكال)'};
export function attachPilotTraining({root,client,seat,isCurrent,verifyActor,enabled,actorId}){
 const body=root.querySelector('#pilot-training');
 if(!body)return ()=>{};
 if(enabled!==true||seat?.kind!=='member'||!['team-a','team-b'].includes(seat.university)||typeof actorId!=='string'||!isCurrent())return ()=>{};
 const el=k=>body.querySelector('#pilot-training-'+k);
 const form=el('form'),model=el('model'),save=el('write'),read=el('read'),status=el('status'),output=el('result'),list=el('readings');
 let revision=null,busy=false,closed=false,epoch=0;
 const active=()=>!closed&&isCurrent();
 const editable=()=>active()&&!busy&&revision!==null&&revision<2147483647;
 const toggle=()=>{if(closed)return;save.disabled=!editable();read.disabled=!active()||busy;model.disabled=busy;};
 const clearResults=()=>{list.replaceChildren();output.hidden=true;};
 const switchModel=()=>{epoch++;revision=null;clearResults();const isBeam=model.value===beam;el('beam').hidden=el('beam').disabled=!isBeam;el('balance').hidden=el('balance').disabled=isBeam;status.textContent='اقرأ نسخة هذا النموذج من الخادم أولاً.';toggle();};
 const confirmActor=async()=>active()&&await verifyActor()===actorId&&active()?actorId:null;
 const rpc=async cmd=>{
  if(!active())throw Error();
  const {data,error}=await client.rpc(rpcName,{cmd});
  if(error||!active())throw Error();
  return data;
 };
 function render(result){
  clearResults();
  if(result.revision===0)return;
  const doc=body.ownerDocument, n=x=>new Intl.NumberFormat('ar-IQ',{maximumFractionDigits:6}).format(x);
  const savedInputs=result.model===beam?[
   ['القوة المحفوظة (نيوتن)',result.inputs.forceN],
   ['السُّمك المحفوظ (ملم)',result.inputs.thicknessMm],
   ['المادة المحفوظة',result.inputs.material==='steel'?'فولاذ':'ألمنيوم']
  ]:[['موقع أ المحفوظ (٪ من اليسار)',result.inputs.settingA],['موقع ب المحفوظ (٪ من اليسار)',result.inputs.settingB]];
  for(const [title,val] of [['رقم الإصدار',result.revision],...savedInputs,...(result.model===beam?
    Object.entries(beamLabels).map(([k,t])=>[t,result.readings[k]]):
    ['settingA','settingB'].flatMap((k,i)=>[['يسار · '+(i?'ب':'أ'),result.readings[k].leftPct],['يمين · '+(i?'ب':'أ'),result.readings[k].rightPct],['المجموع · '+(i?'ب':'أ'),result.readings[k].totalPct]]))]){
   const dt=doc.createElement('dt'),dd=doc.createElement('dd');
   dt.textContent=title;dd.textContent=typeof val==='string'?val:n(val)+(result.model===balance&&title!=='رقم الإصدار'&&!title.includes('المحفوظ')?'٪':'');list.append(dt,dd);
  }
  output.hidden=false;
 }
 const readClick=async()=>{
  if(!active()||busy)return;
  const g=++epoch,m=model.value;
  busy=true;revision=null;clearResults();toggle();
  status.textContent='جارٍ تأكيد القراءة من الخادم…';
  try{
   if(!await confirmActor())throw Error();
   const record=await rpc({op:'read',model:m});
   if(!await confirmActor()||!checkedTrainingRead(record,m))throw Error();
   if(active()&&epoch===g&&model.value===m){
    revision=record.revision;render(record);
    status.textContent=revision?'قُرئت النتيجة ومدخلاتها المحفوظة من الخادم. حقول التجربة الحالية لم تتغير.':'لا توجد نتيجة محفوظة لهذا النموذج في حساب الاختبار.';
   }
  }catch{if(active()&&epoch===g)status.textContent='تعذّر تأكيد القراءة من الخادم.';}
  finally{busy=false;toggle();}
 };
 const submit=async e=>{
  e.preventDefault();if(!editable()||!form.reportValidity())return;
  const g=++epoch,m=model.value,previous=revision;
  const inputs=m===beam?{forceN:el('force').valueAsNumber,thicknessMm:el('thickness').valueAsNumber,material:el('material').value}:{settingA:el('a').valueAsNumber,settingB:el('b').valueAsNumber};
  revision=null;busy=true;clearResults();toggle();status.textContent='جارٍ الحساب والتحقق من الحفظ…';
  try{
   const response=await saveThenVerify({rpc,verifiedActor:confirmActor,model:m,revision:previous,inputs});
   if(!active()||epoch!==g||model.value!==m)return;
   if(response.status!=='verified'||!checkedTrainingRead(response.result,m))throw Error();
   revision=response.result.revision;render(response.result);status.textContent='تأكد الحفظ والقراءات من سجل الخادم.';
  }catch{if(active()&&epoch===g)status.textContent='لم يتأكد الحفظ. اقرأ أحدث نتيجة من الخادم قبل أي محاولة أخرى؛ لم نُعد الإرسال.';}
  finally{busy=false;toggle();}
 };
 body.hidden=false;switchModel();
 model.addEventListener('change',switchModel);
 read.addEventListener('click',readClick);
 form.addEventListener('submit',submit);
 return ()=>{closed=true;epoch++;revision=null;clearResults();status.textContent='';form.reset();body.hidden=true;model.removeEventListener('change',switchModel);read.removeEventListener('click',readClick);form.removeEventListener('submit',submit);};
}
