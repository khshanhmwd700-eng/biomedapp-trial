(()=>{
 'use strict';
 window.createBiomedAmbassadorOwner=({getSession,isCurrent,verify})=>{
  const e=id=>document.getElementById('amo-'+id);
  if(!e('panel'))return null;
  let epoch=0,busy=false,allowed=false,queue=[];
  const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
  const guard=(s,g)=>epoch===g&&isCurrent(s);
  function node(parent,tag,text){const el=document.createElement(tag);if(text)el.textContent=text;parent.append(el);return el;}
  const say=text=>{e('status').textContent=text};
  function clear(){
   epoch++;busy=false;allowed=false;queue=[];e('panel').hidden=true;e('queue').replaceChildren();
   say('');
  }
  async function rpc(s,g,cmd,metadata=false){
   await verify(s);if(!guard(s,g))throw Error();
   const r=await s.client.rpc(metadata?'biomedapp_owner_university_review_metadata_v1':'biomedapp_university_network',{cmd});
   if(!guard(s,g)||r.error)throw Error();
   return r.data;
  }
  const queueOK=rows=>Array.isArray(rows)&&rows.length<=100&&new Set(rows.map(x=>x?.id)).size===rows.length&&rows.every(x=>x&&Object.keys(x).sort().join()==='created_at,id,member_id,member_name,university,university_name'&&id(x.id)&&id(x.member_id)&&id(x.university)&&typeof x.member_name==='string'&&x.member_name.length<=100&&typeof x.university_name==='string'&&x.university_name.length<=200&&typeof x.created_at==='string'&&Number.isFinite(Date.parse(x.created_at)));
  function deadline(value){
   const t=new Date(value),limit=new Date();
   limit.setFullYear(limit.getFullYear()+1);
   return Number.isFinite(t.getTime())&&t.getTime()>Date.now()&&t<=limit?t.toISOString():null;
  }
  function paint(value){
   queue=value;
   const list=e('queue');list.replaceChildren();
   if(!queue.length)node(list,'li','ماكو ترشيحات بانتظار المراجعة.');
   for(const row of queue){
    const li=node(list,'li');
    node(li,'p',row.member_name+' · '+row.university_name);
    const label=node(li,'label','نهاية التكليف (توقيت جهازك)');const ends=node(label,'input');ends.type='datetime-local';
    const appoint=node(li,'button','تعيين السفير');appoint.type='button';
    appoint.onclick=()=>{
     const ends_at=deadline(ends.value);
     if(!ends_at){say('حدّد نهاية التكليف بعد الآن وخلال سنة.');return;}
     if(window.confirm('تأكيد التعيين؟ لن يظهر اسم السفير للعامة.'))void run({op:'appoint',application_id:row.id,ends_at});
    };
    const reject=node(li,'button','رفض الترشيح');reject.type='button';
    reject.onclick=()=>{if(window.confirm('تأكيد رفض هذا الترشيح؟'))void run({op:'reject',application_id:row.id});};
   }
  }
  async function run(cmd=null){
   const s=getSession(),g=epoch;if(!s||!guard(s,g)||busy||cmd&&!allowed)return;
   if(cmd&&!queue.some(x=>x.id===cmd.application_id))return;
   busy=true;
   if(allowed)say('جاري التحقق…');
   try{
    // A prior successful queue read is not standing authority. Reconfirm before each mutation.
    const before=(await rpc(s,g,{op:'ambassador'},true))?.pending;
    if(!queueOK(before))throw Error();
    allowed=true;e('panel').hidden=false;
    if(!cmd){paint(before);say('هذه قائمة المراجعة الخاصة بالمالك.');return;}
    if(!before.some(x=>x.id===cmd.application_id)){paint(before);say('هذا الترشيح لم يعد بانتظار المراجعة.');return;}
    const target=before.find(x=>x.id===cmd.application_id);
    let receipt=null;
    try{receipt=await rpc(s,g,cmd)}catch{}
    const after=(await rpc(s,g,{op:'ambassador'},true))?.pending;
    if(!queueOK(after))throw Error();
    paint(after);
    const absent=!after.some(x=>x.id===cmd.application_id);
    const ok=cmd.op==='reject'?receipt?.id===cmd.application_id&&receipt.state==='rejected'&&absent:
     id(receipt?.id)&&receipt.application_id===cmd.application_id&&receipt.university===target?.university&&receipt.state==='active'&&Date.parse(receipt.ends_at)===Date.parse(cmd.ends_at)&&absent;
    say(ok?'أكّد الخادم العملية. ما اننشر أي اسم.':'لم يتأكد هذا الطلب بعينه. قد تكون العملية حُفظت؛ راجع الحالة ولا تكررها قبل التحقق.');
   }catch{
    if(guard(s,g)){allowed=false;queue=[];e('queue').replaceChildren();e('panel').hidden=true;}
   }finally{if(guard(s,g))busy=false;}
  }
  e('reload').onclick=()=>void run();
  return {clear,load:()=>run()};
 };
})();

