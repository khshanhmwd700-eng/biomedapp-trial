(()=>{
 'use strict';
 window.createBiomedUniversitySeason=({getSession,isCurrent,verify})=>{
  const e=id=>document.getElementById('aus-'+id);
  if(!e('panel'))return null;
  let epoch=0,busy=false,cached=null;
  const say=text=>{e('status').textContent=text};
  const guard=(s,g)=>g===epoch&&isCurrent(s);
  function node(parent,tag,text){const x=document.createElement(tag);if(text)x.textContent=text;parent.append(x);return x;}
  const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
  const title=(x,n)=>typeof x==='string'&&[...x].length>=2&&[...x].length<=n;
  const date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
  const season=x=>id(x?.id)&&title(x.title,120)&&date(x.starts_at)&&date(x.registration_ends_at)&&date(x.ends_at)&&Date.parse(x.starts_at)<Date.parse(x.registration_ends_at)&&Date.parse(x.registration_ends_at)<Date.parse(x.ends_at);
  const team=x=>id(x?.id)&&id(x.season)&&id(x.university)&&title(x.title,100)&&['draft','approved','frozen'].includes(x.state);
  const rows=(r,validate)=>Array.isArray(r)&&r.length<=100&&r.every(validate)&&new Set(r.map(x=>x.id)).size===r.length;
  const label={draft:'مسودة بحاجة لمراجعة',approved:'معتمد',frozen:'مجمّد'};
  const when=x=>new Date(x).toLocaleString('ar-IQ');
  function clear(){
   epoch++;busy=false;cached=null;e('owner').hidden=true;e('candidate').hidden=true;
   for(const selector of ['seasons','teams','queue','season-select'])e(selector).replaceChildren();
   for(const selector of ['title-input','team-title','starts','cutoff'])e(selector).value='';
   e('reload').disabled=false;say('عرض المواسم والفرق يتطلب حساباً مؤكداً.');
  }
  async function rpc(s,g,cmd){
   await verify(s);if(!guard(s,g))throw Error();
   const r=await s.client.rpc('biomedapp_university_season',{cmd});
   if(!guard(s,g)||r.error)throw Error();
   return r.data;
  }
  function paint(s,g,dt){
   const {seasons,teams,owner,queue,eligible,openIds}=dt;
   e('seasons').replaceChildren();e('teams').replaceChildren();e('queue').replaceChildren();e('season-select').replaceChildren();
   const everyName=new Map(seasons.map(x=>[x.id,x.title]));
   if(!seasons.length)node(e('seasons'),'li','لا توجد مواسم متاحة أكدها الخادم.');
   if(!teams.length)node(e('teams'),'li','لا توجد فرق مرتبطة بحسابك أكدها الخادم.');
   if(owner&&!queue.length)node(e('queue'),'li','لا توجد فرق بحاجة إلى قرار أو إدارة في القائمة الحالية.');
   for(const x of seasons)node(e('seasons'),'li',x.title+' · بداية '+when(x.starts_at)+' · نهاية التسجيل '+when(x.registration_ends_at));
   for(const x of teams)node(e('teams'),'li',x.title+' · '+(everyName.get(x.season)||'موسم سابق')+' · '+label[x.state]);
   for(const x of seasons.filter(x=>openIds.includes(x.id)))node(e('season-select'),'option',x.title).value=x.id;
   e('owner').hidden=!owner;
   e('candidate').hidden=!eligible||!e('season-select').options.length;
   for(const x of queue){
    const li=node(e('queue'),'li',x.title+' · '+(everyName.get(x.season)||'موسم سابق')+' · '+label[x.state]);
    const op=x.state==='draft'?'team_approve':x.state==='approved'?'team_freeze':x.state==='frozen'?'team_reactivate':null;
    if(op){
     const b=node(li,'button',op==='team_approve'?'اعتماد الفريق':op==='team_freeze'?'تجميد الفريق':'إعادة تفعيل الفريق');b.type='button';
     b.onclick=()=>{if(guard(s,g)&&window.confirm(op==='team_approve'?'تأكيد اعتماد الفريق؟':op==='team_freeze'?'تأكيد تجميد الفريق؟':'تأكيد إعادة تفعيل الفريق؟'))void act({op,team_id:x.id});};
    }
   }
  }
  async function read(s,g){
   const [sl,tm,caps,oq]=await Promise.allSettled(['season_list','my_teams','capabilities','team_queue'].map(op=>rpc(s,g,{op})));
   if(sl.status!=='fulfilled'||tm.status!=='fulfilled'||!rows(sl.value,season)||!rows(tm.value,team))throw Error();
   const c=caps.status==='fulfilled'?caps.value:null;
   const owner=oq.status==='fulfilled'&&rows(oq.value,team);
   const eligible=c?.ambassador_can_draft===true&&Array.isArray(c.open_season_ids)&&c.open_season_ids.length<=100&&c.open_season_ids.every(id);
   return {seasons:sl.value,teams:tm.value,owner,queue:owner?oq.value:[],eligible,openIds:eligible?c.open_season_ids:[]};
  }
  async function act(cmd=null){
   const s=getSession(),g=epoch;if(!s||!guard(s,g)||busy)return;
   if(cmd&&(!cached||(cmd.op==='team_draft'?!cached.eligible||!cached.openIds.includes(cmd.season_id):!cached.owner)))return;
   busy=true;e('reload').disabled=true;say('جاري التحقق من خادم الحساب…');
   if(cmd){e('candidate').hidden=true;e('owner').hidden=true;}
   try{
    let response=null;
    if(cmd)try{response=await rpc(s,g,cmd)}catch{}
    const dt=await read(s,g);if(!guard(s,g))return;
    cached=dt;paint(s,g,dt);
    if(!cmd){say(!dt.seasons.length?'لا توجد مواسم متاحة حالياً؛ ينشئ المالك الموسم قبل فتح الفرق والتحديات.':!dt.teams.length?'قُرئت المواسم؛ لا توجد فرق مرتبطة بحسابك بعد.':'قُرئت المواسم والفرق من الخادم.');return;}
    const valid=cmd.op==='season_create'?season(response)&&dt.seasons.some(x=>x.id===response.id&&x.title===cmd.title):
     team(response)&&(cmd.op==='team_draft'?dt.teams.some(x=>x.id===response.id&&x.state==='draft'):dt.queue.some(x=>x.id===cmd.team_id&&x.state===(cmd.op==='team_freeze'?'frozen':'approved')));
    say(valid?'تأكّد التغيير من سجل الخادم.':'لم يتأكد التغيير من قراءة السجل. راجع القائمة قبل إعادة المحاولة.');
   }catch{
    if(guard(s,g)){cached=null;e('owner').hidden=true;e('candidate').hidden=true;for(const k of ['seasons','teams','queue','season-select'])e(k).replaceChildren();say('خدمة المواسم غير متاحة أو لم يؤكد الخادم هذه العملية. لا يوجد حفظ محلي.');}
   }finally{if(guard(s,g)){busy=false;e('reload').disabled=false}}
  }
  // Draft suggestion only; creation remains a separate owner-confirmed form submit.
  const localInput=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,16)};
  if(e('propose'))e('propose').onclick=()=>{
   const s=getSession();if(!s||busy||!cached?.owner||!guard(s,epoch))return;
   const now=new Date(),latest=Math.max(now.getTime(),...cached.seasons.map(x=>Date.parse(x.ends_at)));
   const ref=new Date(latest),start=new Date(Date.UTC(ref.getUTCFullYear(),ref.getUTCMonth()+1,1));
   const cutoff=new Date(start.getTime()+14*86400000);
   e('title-input').value='موسم BIOMEDAPP '+(start.getUTCMonth()+1)+' / '+start.getUTCFullYear();
   e('starts').value=localInput(start);e('cutoff').value=localInput(cutoff);
   say('مواعيد مقترحة محلياً فقط. راجعها ثم اضغط إنشاء الموسم.');
  };
  e('reload').onclick=()=>void act();
  e('make-season').onsubmit=ev=>{
   ev.preventDefault();const name=e('title-input').value.trim(),a=e('starts').value,b=e('cutoff').value;
   if(!title(name,120)||!a||!b||!Number.isFinite(Date.parse(a))||!Number.isFinite(Date.parse(b))||Date.parse(a)>=Date.parse(b)){say('تحقّق من العنوان وموعدي البداية والإغلاق.');return;}
   void act({op:'season_create',title:name,starts_at:new Date(a).toISOString(),registration_ends_at:new Date(b).toISOString()});
  };
  e('make-team').onsubmit=ev=>{ev.preventDefault();const name=e('team-title').value.trim(),season_id=e('season-select').value;if(title(name,100)&&id(season_id))void act({op:'team_draft',season_id,title:name});};
  return {clear,load:()=>act()};
 };
})();
