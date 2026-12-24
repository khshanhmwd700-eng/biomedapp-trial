// Neutral model codec; no deployment or identity configuration.
const ACCOUNT_ID=/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/;
const exact=(o,keys)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join('|')===keys.slice().sort().join('|');
const int=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
const near=(x,y,p=6)=>Number.isFinite(x)&&Math.abs(x-y)<=0.5*Math.pow(10,-p)+1e-11&&Math.abs(x*Math.pow(10,p)-Math.round(x*Math.pow(10,p)))<1e-5;
const flat=(o,w,p=6)=>exact(o,Object.keys(w))&&Object.entries(w).every(([k,x])=>typeof x==='number'?near(o[k],x,p):o[k]===x);
export const EXTRA=Object.freeze({
 quantizer:Object.freeze({rpc:'biomedapp_training_quantizer_v1',keys:['input_tenths','bits'],valid:i=>exact(i,['input_tenths','bits'])&&int(i.input_tenths,-25,25)&&int(i.bits,2,5),calc:i=>Object.fromEntries([['narrow',1],['wide',2]].map(([k,s])=>{const l=2**i.bits,c=Math.max(-10*s,Math.min(10*s,i.input_tenths)),j=Math.floor(((c+10*s)*(l-1)+10*s)/(20*s)),o=-s+j*2*s/(l-1);return [k,{levels:l,index:j,output:o,clipError:(c-i.input_tenths)/10,roundError:o-c/10,total:o-i.input_tenths/10}]})),check:(r,w)=>exact(r,['narrow','wide'])&&flat(r.narrow,w.narrow)&&flat(r.wide,w.wide)}),
 sampling:Object.freeze({rpc:'biomedapp_training_sampling_v1',keys:['f1','f2','rate_a','rate_b'],valid:i=>exact(i,['f1','f2','rate_a','rate_b'])&&int(i.f1,1,24)&&int(i.f2,1,24)&&[8,12,16,24].includes(i.rate_a)&&[8,12,16,24].includes(i.rate_b),calc:i=>Object.fromEntries([['a',i.rate_a],['b',i.rate_b]].map(([k,r])=>{const alias=f=>Math.min(f%r,r-f%r),a=alias(i.f1),b=alias(i.f2);return [k,{alias1:a,alias2:b,sampleCount:r+1,same:a===b,maxDifference:Math.max(...Array.from({length:r+1},(_,j)=>Math.abs(Math.cos(2*Math.PI*i.f1*(j/r))-Math.cos(2*Math.PI*i.f2*(j/r)))))}]})),check:(r,w)=>exact(r,['a','b'])&&flat(r.a,w.a,9)&&flat(r.b,w.b,9)}),
 calibration:Object.freeze({rpc:'biomedapp_training_calibration_v1',keys:['curve'],valid:i=>exact(i,['curve'])&&['linear','curved'].includes(i.curve),calc:i=>{const samples=[0,20,50,80,100].map(v=>{const raw=8+1.16*v+(i.curve==='curved'?12:0)*v*(100-v)/2500,c=100*(raw-8)/116;return {reference:v,raw,corrected:c,error:c-v}});return {samples,maxHoldoutError:Math.max(...samples.slice(1,4).map(x=>Math.abs(x.error))) }},check:(r,w)=>exact(r,['samples','maxHoldoutError'])&&Array.isArray(r.samples)&&r.samples.length===5&&r.samples.every((s,i)=>flat(s,w.samples[i]))&&near(r.maxHoldoutError,w.maxHoldoutError)}),
 city_angle:Object.freeze({rpc:'biomedapp_training_city_angle_v1',keys:['angle','reference'],valid:i=>exact(i,['angle','reference'])&&int(i.angle,-45,45)&&int(i.reference,-45,45)&&i.angle%5===0&&i.reference%5===0,calc:i=>({differenceDegrees:Math.abs(i.angle-i.reference)}),check:(r,w)=>exact(r,['differenceDegrees'])&&r.differenceDegrees===w.differenceDegrees}),
 fixture_assembly:Object.freeze({rpc:'biomedapp_training_fixture_assembly_v1',keys:['link','pin','cover'],valid:i=>exact(i,['link','pin','cover'])&&['link','pin','cover'].every(k=>typeof i[k]==='boolean')&&(!i.pin||i.link)&&(!i.cover||i.pin),calc:i=>({linkPresent:i.link,linkRetained:i.link&&i.pin,coverPresent:i.cover,complete:i.link&&i.pin&&i.cover}),check:(r,w)=>flat(r,w)}),
 common_mode:Object.freeze({rpc:'biomedapp_training_common_mode_v1',keys:['noise','mismatch'],valid:i=>exact(i,['noise','mismatch'])&&int(i.noise,0,100)&&int(i.mismatch,0,40),calc:i=>({commonAmplitude:i.noise/100,residualAmplitude:i.noise*i.mismatch/10000,usefulPercent:100-i.mismatch/2}),check:(r,w)=>flat(r,w)})
});
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])])):v;
const same=(a,b,k)=>exact(a,k)&&exact(b,k)&&k.every(x=>a[x]===b[x]);
export function checkedExtra(m,r){const d=Object.hasOwn(EXTRA,m)?EXTRA[m]:null;if(!d||!exact(r,['revision','inputs','readings'])||!int(r.revision,0,2147483647))return false;if(r.revision===0)return r.inputs===null&&r.readings===null;return d.valid(r.inputs)&&d.check(r.readings,d.calc(r.inputs));}
export function allowedExtra(m,cmd,revision){const d=Object.hasOwn(EXTRA,m)?EXTRA[m]:null;if(!d)return false;if(exact(cmd,['op'])&&cmd.op==='read')return true;if(!exact(cmd,['op','expected_revision',...d.keys])||cmd.op!=='write'||!int(revision,0,2147483646)||cmd.expected_revision!==revision)return false;return d.valid(Object.fromEntries(d.keys.map(k=>[k,cmd[k]])));}
function makeExtraRecord({model,enabled=false,actorId,verifyActor,isCurrent,transport}={}){
 const d=Object.hasOwn(EXTRA,model)?EXTRA[model]:null;let generation=0,record=null,pending=null,busy=false,state='locked',notice=null,closed=false;
 const active=()=>!closed&&enabled===true&&d&&typeof actorId==='string'&&ACCOUNT_ID.test(actorId)&&typeof verifyActor==='function'&&typeof transport==='function'&&isCurrent?.()===true;
 const invalidate=()=>{if(!closed){closed=true;generation++;record=pending=null;busy=false;state='locked';notice=null;}};
 const view=()=>{if(!active())invalidate();return {state,busy,notice,record:record?JSON.parse(JSON.stringify(record)):null,canWrite:!!record&&!pending&&!busy&&state==='ready',pending:!!pending};};
 const close=()=>{invalidate();return view();};
 const check=async g=>{if(g!==generation)throw Error('stale');if(!active()){invalidate();throw Error('scope');}const observed=await verifyActor();if(g!==generation)throw Error('stale');if(observed!==actorId||!active()){invalidate();throw Error('scope');}};
 async function read(){if(!active()||busy)return view();const g=generation;busy=true;record=null;notice=null;
  try{await check(g);const v=await transport(d.rpc,{op:'read'});await check(g);if(!checkedExtra(model,v))throw Error();record=v;notice=pending?(v.revision===pending.revision&&same(v.inputs,pending.inputs,d.keys)?'verified_previous':'different_previous'):(v.revision?'loaded':'empty');pending=null;state='ready';}
  catch{if(g===generation){record=null;state='unconfirmed';}}finally{if(g===generation)busy=false;}return view();}
 async function save(inputs){if(!active()||!view().canWrite||!d.valid(inputs)||!int(record.revision,0,2147483646))return view();
  const g=generation,r=record.revision,clean=Object.fromEntries(d.keys.map(k=>[k,inputs[k]]));pending={revision:r+1,inputs:clean};record=null;busy=true;notice=null;
  try{await check(g);const cmd={op:'write',expected_revision:r,...clean};if(!allowedExtra(model,cmd,r))throw Error();const w=await transport(d.rpc,cmd);await check(g);if(!checkedExtra(model,w)||w.revision!==r+1||!same(w.inputs,clean,d.keys))throw Error();
   const v=await transport(d.rpc,{op:'read'});await check(g);if(!checkedExtra(model,v)||v.revision!==r+1||!same(v.inputs,clean,d.keys)||JSON.stringify(stable(v.readings))!==JSON.stringify(stable(w.readings)))throw Error();record=v;pending=null;state='ready';notice='saved';
  }catch{if(g===generation){record=null;state='unconfirmed';}}finally{if(g===generation)busy=false;}return view();}
 return Object.freeze({view,read,save,close});
}

const httpsOrigin=value=>{
 if(typeof value!=='string')return null;
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&u.pathname==='/'&&u.origin===value.replace(/\/$/,'')?u.origin:null;}catch{return null;}
};
export function makeNeutralTrainingRecord({model,policy,actorId,isCurrent,client}={}){
 const route=Object.hasOwn(EXTRA,model)?EXTRA[model].rpc:null;
 const page=httpsOrigin(policy?.appOrigin),api=httpsOrigin(policy?.apiOrigin);
 const configured=policy?.environment==='ordinary'&&policy?.enabled===true&&page!==null&&api!==null&&
  page===httpsOrigin(globalThis.location?.origin)&&api===httpsOrigin(client?.supabaseUrl)&&
  typeof client?.rpc==='function'&&typeof client?.auth?.getUser==='function'&&typeof isCurrent==='function';
 const verifyActor=async()=>{
  const {data,error}=await client.auth.getUser();
  const u=data?.user;
  return !error&&u?.role==='authenticated'&&typeof u.id==='string'?u.id:null;
 };
 const transport=async(name,cmd)=>{
  if(!configured||name!==route||!route||isCurrent()!==true||page!==httpsOrigin(globalThis.location?.origin)||api!==httpsOrigin(client.supabaseUrl))throw Error('Unavailable');
  const {data,error}=await client.rpc(route,{cmd});
  if(error)throw Error('Unavailable');
  return data;
 };
 return makeExtraRecord({model,enabled:configured,actorId,isCurrent,verifyActor,transport});
}
