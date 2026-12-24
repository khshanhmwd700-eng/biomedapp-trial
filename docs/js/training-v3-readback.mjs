// Test-only ordinary fixture v3 numeric/choice verification. No general pilot widening.
import {checkedTrainingRead,saveThenVerify} from './training-pilot-readback.mjs';
export const NEW_MODELS=['prosthetic-joint-v1','signal-transients-v1','city-ward-evidence-v1'];
export const V3_MODELS=['beam-bending-v1','prosthetic-load-balance-v1',...NEW_MODELS];
const ids=['emergency','operating','intensive-care','imaging','laboratory','dialysis','workshop','rehab'];
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join('|')===keys.slice().sort().join('|');
const integer=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
function validInputs(m,i){
 if(m===NEW_MODELS[0])return exact(i,['lengthTenths','angleDeg','material'])&&integer(i.lengthTenths,6,18)&&integer(i.angleDeg,0,75)&&i.angleDeg%5===0&&['A','B','C'].includes(i.material);
 if(m===NEW_MODELS[1])return exact(i,['mode','width'])&&['spike','step'].includes(i.mode)&&[3,5,7].includes(i.width);
 return m===NEW_MODELS[2]&&exact(i,['scenario','choice'])&&ids.includes(i.scenario)&&[0,1].includes(i.choice);
}
const roundedExact=(reported,raw)=>Number.isFinite(reported)&&reported>=0&&Math.abs(reported-raw)<=0.000000500001&&Math.abs(reported*1e6-Math.round(reported*1e6))<1e-7;
export function checkedTrainingReadV3(v,m){
 if(!NEW_MODELS.includes(m))return checkedTrainingRead(v,m);
 if(!exact(v,['model','revision','inputs','readings'])||v.model!==m||!integer(v.revision,0,2147483647))return false;
 if(!v.revision)return v.inputs===null&&v.readings===null;
 const i=v.inputs,r=v.readings;if(!validInputs(m,i))return false;
 if(m===NEW_MODELS[0]){
  const stiffness={A:.75,B:1.5,C:3}[i.material],arm=i.lengthTenths/10*Math.sin(i.angleDeg*Math.PI/180);
  return exact(r,['arm','moment','proxy','stiffness'])&&r.stiffness===stiffness&&roundedExact(r.arm,arm)&&roundedExact(r.moment,arm)&&roundedExact(r.proxy,arm/stiffness);
 }
 if(m===NEW_MODELS[1])return i.mode==='spike'?exact(r,['peakRaw','peakMean','peakMedian'])&&r.peakRaw===14&&r.peakMedian===2&&roundedExact(r.peakMean,2+12/i.width):
  exact(r,['rawReaches','meanReaches','medianReaches'])&&r.rawReaches===8&&r.meanReaches===8+i.width-1&&r.medianReaches===8+(i.width-1)/2;
 const supported=i.choice===(ids.indexOf(i.scenario)%2===0?1:0);
 return exact(r,['supported','feedbackCode'])&&r.supported===supported&&r.feedbackCode===(supported?'supported':'retry');
}
const canon=v=>v===null||typeof v==='string'||typeof v==='boolean'||Number.isFinite(v)?v:v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canon(v[k])])):(()=>{throw Error()})();
export const sameV3=(a,b)=>{try{return JSON.stringify(canon(a))===JSON.stringify(canon(b))}catch{return false}};
export async function saveThenVerifyV3({rpc,verifiedActor,model,revision,inputs}){
 if(!NEW_MODELS.includes(model))return saveThenVerify({rpc,verifiedActor,model,revision,inputs});
 if(!integer(revision,0,2147483646)||!validInputs(model,inputs))return {status:'invalid'};
 const snapshot=canon(inputs);
 try{
  const actor=await verifiedActor();if(typeof actor!=='string'||!actor)return {status:'unavailable'};
  const valid=v=>checkedTrainingReadV3(v,model)&&v.revision===revision+1&&sameV3(v.inputs,snapshot);
  const written=await rpc({op:'write',model,expected_revision:revision,inputs:snapshot});
  if(await verifiedActor()!==actor||!valid(written))return {status:'unconfirmed'};
  const read=await rpc({op:'read',model});
  if(await verifiedActor()!==actor||!valid(read)||!sameV3(written,read))return {status:'unconfirmed'};
  return {status:'verified',result:read};
 }catch{return {status:'unconfirmed'};}
}
