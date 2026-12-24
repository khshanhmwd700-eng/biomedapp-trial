// Test-only client contract; no network, storage, UI or session ownership assumed here.
import {beamBending} from "./beam-bending-core.mjs";
// rpc must invoke the exact local RPC and reject errors. verifiedActor must verify current Auth user remotely.
const models=new Set(['beam-bending-v1','prosthetic-load-balance-v1']);
function canonical(v){
 if(v===null||typeof v==='string'||typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v))) return v;
 if(v&&typeof v==='object'&&!Array.isArray(v)) return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));
 throw new Error('Invalid result data');
}
const same=(a,b)=>JSON.stringify(canonical(a))===JSON.stringify(canonical(b));
const expectedBeamKeys=['spanMm','widthMm','youngsModulusMPa','secondMomentMm4','midspanDeflectionMm','supportReactionPerSideN','maxBendingStressMPa'];
const exactKeys=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join('|')===[...keys].sort().join('|');
const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max;
const validBeamInputs=i=>exactKeys(i,['forceN','thicknessMm','material'])&&integer(i.forceN,0,200)&&i.forceN%5===0&&integer(i.thicknessMm,10,35)&&['steel','aluminium'].includes(i.material);
const validBalanceInputs=i=>exactKeys(i,['settingA','settingB'])&&integer(i.settingA,0,100)&&integer(i.settingB,0,100);
// SQL rounds two readings to six decimal places. Compare against the original
// non-clinical model, accepting only the SQL rounding error and six-digit precision.
const roundedExact=(reported,raw)=>Number.isFinite(reported)&&reported>=0&&
 Math.abs(reported-raw)<=0.000000500001&&Math.abs(reported*1e6-Math.round(reported*1e6))<1e-7;
function beamReadingsOK(r,i){
 if(!validBeamInputs(i)||!exactKeys(r,expectedBeamKeys))return false;
 const m=beamBending({force:i.forceN,thickness:i.thicknessMm,material:i.material});
 return r.spanMm===m.length&&r.widthMm===m.width&&r.youngsModulusMPa===m.E&&r.secondMomentMm4===m.I&&
 r.supportReactionPerSideN===m.reaction&&roundedExact(r.midspanDeflectionMm,m.maxDeflection)&&roundedExact(r.maxBendingStressMPa,m.stress);
}
function balanceReadingsOK(r,i){
 return validBalanceInputs(i)&&exactKeys(r,['settingA','settingB'])&&['settingA','settingB'].every(k=>
 exactKeys(r[k],['leftPct','rightPct','totalPct'])&&r[k].leftPct===100-i[k]&&r[k].rightPct===i[k]&&r[k].totalPct===100);
}
export function checkedTrainingRead(value,model){
 if(!models.has(model)||!exactKeys(value,['model','revision','inputs','readings'])||value.model!==model||!integer(value.revision,0,2147483647))return false;
 if(value.revision===0)return value.inputs===null&&value.readings===null;
 return model==='beam-bending-v1'?beamReadingsOK(value.readings,value.inputs):balanceReadingsOK(value.readings,value.inputs);
}
function receipt(value,model,rev,inputs){
 return checkedTrainingRead(value,model)&&value.revision===rev&&same(value.inputs,inputs);
}
export async function saveThenVerify({rpc,verifiedActor,model,revision,inputs}){
 if(!models.has(model)||!Number.isInteger(revision)||revision<0||revision>=2147483647) return {status:'invalid'};
 // Snapshot once: later slider movement cannot change the request.
 let snapshot;try{snapshot=canonical(inputs);}catch{return {status:'invalid'};}
 if(model==='beam-bending-v1'?!validBeamInputs(snapshot):!validBalanceInputs(snapshot))return {status:'invalid'};
 try{
  const actor=await verifiedActor();
  if(typeof actor!=='string'||!actor) return {status:'unavailable'};
  let returned;
  try{returned=await rpc({op:'write',model,expected_revision:revision,inputs:snapshot});}
  catch{return {status:'unconfirmed'};} // Never claim commit after transport failure; do not automatically retry.
  if(await verifiedActor()!==actor) return {status:'unconfirmed'};
  if(!receipt(returned,model,revision+1,snapshot))return {status:'unconfirmed'};
  const readback=await rpc({op:'read',model});
  if(await verifiedActor()!==actor||!receipt(readback,model,revision+1,snapshot)||!same(returned,readback))return {status:'unconfirmed'};
  return {status:'verified',result:readback};
 }catch{return {status:'unconfirmed'};}
}
