(()=>{
 'use strict';
 window.createBiomedTeamMembership=({getSession,isCurrent,verify})=>{
  const e=x=>document.getElementById('atm-'+x);
  if(!e('panel'))return null;
  let generation=0,busy=false,options=null,roster=null;
  const revision={mine:0,manage:0,join:0,policy:0};
  const context=k=>({k,v:revision[k],value:e(k+'-pick').value});
  const same=c=>!c||(revision[c.k]===c.v&&e(c.k+'-pick').value===c.value);
  const scope=op=>op==='mine'?'mine':op==='join'?'join':op==='set_size'?'policy':'manage';
  const contextual=()=>say('تغيّر الاختيار. اقرأ سجل الفريق أو الموسم المحدد من جديد.');
  const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
  const title=x=>typeof x==='string'&&x.trim()&&[...x].length<=120;
  const unique=(arr,k,validator)=>Array.isArray(arr)&&arr.length<=200&&arr.every(validator)&&new Set(arr.map(x=>x[k])).size===arr.length;
  const dto=x=>id(x?.team_id)&&id(x.season_id)&&title(x.title);
  const validPolicy=x=>id(x?.season_id)&&title(x.title)&&(x.min_size===null&&x.max_size===null||Number.isInteger(x.min_size)&&Number.isInteger(x.max_size)&&x.min_size>=2&&x.max_size>=x.min_size&&x.max_size<=50);
  const validOptions=x=>x&&unique(x.available,'team_id',dto)&&unique(x.managed,'team_id',dto)&&unique(x.policy,'season_id',validPolicy)&&unique(x.mine_seasons||[],'season_id',m=>id(m?.season_id)&&title(m.title));
  const states={pending:'بانتظار الموافقة',member:'عضو مقبول',rejected:'طلب مرفوض',withdrawn:'عضوية مسحوبة'},duties={leader:'قائد الفريق',deputy:'نائب القائد'};
  const validMembership=x=>id(x?.id)&&Object.hasOwn(states,x.state)&&(x.duty===null||(x.state==='member'&&Object.hasOwn(duties,x.duty)));
  const guard=(s,g)=>generation===g&&isCurrent(s);
  function n(p,t,text){const el=document.createElement(t);if(text)el.textContent=text;p.append(el);return el;}
  const say=text=>{e('status').textContent=text};
  const tr=(a,b)=>document.documentElement.lang?.startsWith('en')?b:a;
  function clearRoster(){roster=null;e('roster').replaceChildren();e('roster-meta').textContent='';}
  function invalidate(k){revision[k]++;if(k==='manage')clearRoster();if(k==='mine')e('mine-status').textContent='';}
  function clear(){
   e('panel').hidden=true;generation++;busy=false;options=null;for(const k of Object.keys(revision))invalidate(k);
   for(const k of ['join','manage','policy','mine-panel'])e(k).hidden=true;
   for(const k of ['join-pick','mine-pick','manage-pick','policy-pick','roster'])e(k).replaceChildren();
   e('mine-status').textContent='';e('min').value='';e('max').value='';say('سجّل الدخول حتى تعرض عضويتك.');
  }
  async function rpc(s,g,cmd,c=null){
   await verify(s);if(!guard(s,g)||!same(c))throw Error();
   const r=await s.client.rpc('biomedapp_university_membership',{cmd});
   if(!guard(s,g)||r.error)throw Error();
   return r.data;
  }
  function select(k,rows,key){
   const el=e(k),old=el.value;el.replaceChildren();for(const x of rows)n(el,'option',x.title).value=x[key];
   if(rows.some(x=>x[key]===old))el.value=old;
   if(el.value!==old)invalidate(k.replace('-pick',''));
  }
  function setPolicy(){
   const p=options?.policy.find(x=>x.season_id===e('policy-pick').value);
   e('min').value=p?.min_size??'';e('max').value=p?.max_size??'';
  }
  function paint(x){
   options=x;select('join-pick',x.available,'team_id');select('manage-pick',x.managed,'team_id');select('policy-pick',x.policy,'season_id');
   const seasons=new Map(); // Only seasons with the user's own confirmed membership/request; others use Join/Manage.
   for(const t of (x.mine_seasons||[]))if(id(t.season_id)&&title(t.title))seasons.set(t.season_id,t);
   select('mine-pick',[...seasons.values()],'season_id');
   e('join').hidden=!x.available.length;e('manage').hidden=!x.managed.length;e('policy').hidden=!x.policy.length;e('mine-panel').hidden=!seasons.size;
   e('panel').hidden=!(x.available.length||x.managed.length||x.policy.length||x.mine_seasons?.length);setPolicy();
  }
  async function getOptions(s,g){const x=await rpc(s,g,{op:'options'});if(!validOptions(x))throw Error();return x}
  async function rosterRead(s,g,team_id,c){
   const choice=options?.managed.find(x=>x.team_id===team_id);if(!choice)throw Error();
   const value=await rpc(s,g,{op:'roster',team_id},c);
   if(value?.team_id!==team_id||!unique(value.members,'id',validMembership)||!Number.isInteger(value.eligible_count)||!Number.isInteger(value.min_size)||!Number.isInteger(value.max_size))throw Error();
   let ownMembershipId;try{const own=await rpc(s,g,{op:'mine',season_id:choice.season_id},c);if(own===null)ownMembershipId=null;else if(validMembership(own)&&own.team_id===team_id&&own.season_id===choice.season_id)ownMembershipId=own.id;}catch{}if(!guard(s,g)||!same(c))throw Error();
   let canMutate=false;
   try{
     const read=async op=>{await verify(s);if(!guard(s,g)||!same(c))throw Error();const r=await s.client.rpc('biomedapp_university_season',{cmd:{op}});if(r.error||!guard(s,g)||!same(c)||!Array.isArray(r.data))throw Error();return r.data};
     const [seasons,teams]=await Promise.all([read('season_list'),read('my_teams')]);
     const season=seasons.find(x=>x?.id===choice.season_id),team=teams.find(x=>x?.id===team_id&&x.season===choice.season_id);
     const a=Date.parse(season?.starts_at),b=Date.parse(season?.registration_ends_at),now=Date.now();
     canMutate=Boolean(team&&['draft','approved'].includes(team.state)&&Number.isFinite(a)&&Number.isFinite(b)&&a<=now&&now<b);
   }catch{}
   if(!guard(s,g)||!same(c))throw Error();return {...value,ownMembershipId,canMutate};
  }
  const canNominate=(value,memberId)=>value.ownMembershipId!==undefined&&value.ownMembershipId!==memberId;
  const dutyTaken=(value,duty)=>value.members.some(x=>x.duty===duty);
  function renderRoster(value){
   clearRoster();roster=value;const box=e('roster');
   e('roster-meta').textContent='الأعضاء المؤهلون: '+value.eligible_count+' · الحد الأدنى '+value.min_size+' · الحد الأقصى '+value.max_size;
   if(!value.canMutate)n(box,'li',tr('السجل للقراءة فقط؛ لم يتأكد فتح التسجيل والتكليفات الآن.','Read-only roster: open registration and appointments are not currently confirmed.'));
   for(const member of value.members){
    const row=n(box,'li',tr('عضوية رقم ','Membership ID ')+member.id.slice(0,8)+' · ');row.title=member.id;
    const label=(text)=>{const node=n(row,'span',text);node.setAttribute('data-account-runtime','');};
    label(states[member.state]);
    if(member.duty){n(row,'span',' · ');label(duties[member.duty]);}
    const control=(name,op,duty)=>{
     const b=n(row,'button',name);b.setAttribute('data-account-runtime','');b.type='button';b.onclick=()=>{if(!busy&&roster===value&&e('manage-pick').value===value.team_id&&window.confirm(document.documentElement?.lang==='en'?'Confirm the membership change?':'تأكيد تغيير العضوية؟'))return act({op,team_id:value.team_id,membership_id:member.id,...(duty?{duty}:{})});};
    };
    if(value.canMutate&&member.state==='pending'){if(value.members.filter(x=>x.state==='member').length<value.max_size)control('قبول','approve');control('رفض','reject');}
    if(value.canMutate&&member.state==='member'&&member.duty===null&&canNominate(value,member.id)){if(!dutyTaken(value,'leader'))control(tr('تعيين قائد الفريق','Appoint team leader'),'nominate','leader');if(!dutyTaken(value,'deputy'))control(tr('تعيين نائب القائد','Appoint deputy'),'nominate','deputy');}
   }
  }
  async function act(cmd=null){
   const s=getSession(),g=generation;if(!s||!guard(s,g)||busy)return;
   const c=cmd?context(scope(cmd.op)):null,mineBefore=context('mine');
   const expectedSelection=cmd&&(cmd.op==='mine'||cmd.op==='set_size'?cmd.season_id:cmd.team_id);
   if(c&&(c.value!==expectedSelection||!id(c.value)))return;
   busy=true;say('جاري التحقق من خادم الحساب…');
   if(!cmd){clearRoster();e('mine-status').textContent='';}
   if(cmd?.op==='mine')e('mine-status').textContent='';
   if(cmd?.op==='roster')clearRoster();
   try{
    if(!cmd){paint(await getOptions(s,g));say('قُرئت خيارات العضوية من الخادم.');return;}
    if(cmd.op==='mine'){
     const m=await rpc(s,g,cmd,c);if(!same(c)){contextual();return;}
     if(m!==null&&(!validMembership(m)||!id(m.team_id)||m.season_id!==cmd.season_id))throw Error();
     e('mine-status').textContent=m?states[m.state]+(m.duty?' · '+duties[m.duty]:''):'ما عندك طلب عضوية بهذا الموسم.';
     say('قُرئت حالة عضويتك من الخادم.');return;
    }
    const tx=await getOptions(s,g);
    if(!same(c)){contextual();return;}
    paint(tx);if(!same(c)){contextual();return;}
    if(cmd.op==='roster'){
     const result=await rosterRead(s,g,cmd.team_id,c);
     if(!same(c)){contextual();return;}
     renderRoster(result);say('قُرئت عضوية الفريق من الخادم.');return;
    }
    if(cmd.op==='join'){
     const choice=tx.available.find(x=>x.team_id===cmd.team_id);if(!choice)throw Error();
     try{await rpc(s,g,cmd,c);}catch{if(!guard(s,g)||!same(c))throw Error();}
     const m=await rpc(s,g,{op:'mine',season_id:choice.season_id});
     if(!validMembership(m)||m.team_id!==choice.team_id||m.season_id!==choice.season_id)throw Error();
     const refreshed=await getOptions(s,g);
     const show=same(mineBefore)&&same(c);
     paint(refreshed);
     if(show&&[...e('mine-pick').options].some(o=>o.value===choice.season_id)){
      if(e('mine-pick').value!==choice.season_id){e('mine-pick').value=choice.season_id;invalidate('mine');}
      e('mine-status').textContent=states[m.state];
     }
     say('ظهر طلب العضوية في سجلك الخاص.');return;
    }
    if(cmd.op==='set_size'){
     if(!tx.policy.some(x=>x.season_id===cmd.season_id))throw Error();
     try{await rpc(s,g,cmd,c);}catch{if(!guard(s,g)||!same(c))throw Error();}
     const updated=await getOptions(s,g);
     if(!updated.policy.some(x=>x.season_id===cmd.season_id&&x.min_size===cmd.min_size&&x.max_size===cmd.max_size))throw Error();
     if(!same(c)){contextual();return;}paint(updated);say('تأكد إعداد عدد الأعضاء من الخادم.');return;
    }
    const before=await rosterRead(s,g,cmd.team_id,c);
    if(!same(c)){contextual();return;}
    if(!before.canMutate){renderRoster(before);say(tr('السجل للقراءة فقط؛ لم يتأكد فتح التسجيل.','Read-only roster: open registration not confirmed.'));return;}
    if(!before.members.some(x=>x.id===cmd.membership_id&&(cmd.op==='nominate'?x.state==='member'&&x.duty===null:x.state==='pending')))throw Error();
    if(cmd.op==='nominate'&&!canNominate(before,cmd.membership_id)){renderRoster(before);say('لم يتأكد السماح بترشيح هذا العضو.');return;}
    if(cmd.op==='nominate'&&dutyTaken(before,cmd.duty)){renderRoster(before);say('المنصب مسجّل بالفعل في هذا الفريق.');return;}
    try{await rpc(s,g,cmd,c);}catch{if(!guard(s,g)||!same(c))throw Error();}
    const after=await rosterRead(s,g,cmd.team_id,c);
    if(!same(c)){contextual();return;}
    renderRoster(after);
    const expected=cmd.op==='approve'?'member':cmd.op==='reject'?'rejected':'member';
    if(!after.members.some(x=>x.id===cmd.membership_id&&x.state===expected&&(cmd.op!=='nominate'||x.duty===cmd.duty)))throw Error();
    say('تأكد قرار العضوية من سجل الفريق.');
   }catch{if(guard(s,g)){
    if(!same(c)){contextual();return;}
    options=null;e('panel').hidden=true;clearRoster();for(const k of ['join','manage','policy','mine-panel'])e(k).hidden=true;e('mine-status').textContent='';say('تعذّر تأكيد حالة العضوية. حدّث القائمة قبل إعادة المحاولة.');
   }}
   finally{if(guard(s,g))busy=false;}
  }
  e('reload').onclick=()=>act();
  e('read-mine').onclick=()=>act({op:'mine',season_id:e('mine-pick').value});
  e('read-roster').onclick=()=>act({op:'roster',team_id:e('manage-pick').value});
  for(const k of Object.keys(revision)) e(k+'-pick').onchange=()=>{invalidate(k);if(k==='policy')setPolicy();};
  e('join').onsubmit=ev=>{ev.preventDefault();return act({op:'join',team_id:e('join-pick').value});};
  e('policy').onsubmit=ev=>{
   ev.preventDefault();const min_size=Number(e('min').value),max_size=Number(e('max').value);
   if(!Number.isInteger(min_size)||!Number.isInteger(max_size)||min_size<2||min_size>30||max_size<min_size||max_size>50){say('الحد الأدنى من ٢ إلى ٣٠، والأعلى من الحد الأدنى إلى ٥٠.');return;}
   return act({op:'set_size',season_id:e('policy-pick').value,min_size,max_size});
  };
  clear();return {clear,load:()=>act()};
 };
})();
