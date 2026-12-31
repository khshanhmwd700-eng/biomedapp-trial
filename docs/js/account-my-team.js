(() => {
 'use strict';
 const id=x=>typeof x==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x);
 const text=x=>typeof x==='string'&&x.trim()&&[...x].length<=120;
 const shape=(v,k)=>v&&typeof v==='object'&&Object.keys(v).sort().join()===k.split(',').sort().join();
 const rows=(r,validate,key,limit=50)=>Array.isArray(r)&&r.length<=limit&&r.every(validate)&&new Set(r.map(x=>x[key])).size===r.length;
 const season=x=>shape(x,'season_id,title')&&id(x.season_id)&&text(x.title);
 const team=x=>shape(x,'team_id,season_id,title')&&id(x.team_id)&&id(x.season_id)&&text(x.title);
 const options=x=>x&&rows(x.mine_seasons,season,'season_id')&&rows(x.managed,team,'team_id');
 const utc=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(x)&&Number.isFinite(Date.parse(x));
 const task=x=>shape(x,'id,title,assignee_membership_id,due_at,created_at,completed_at')&&id(x.id)&&
  id(x.assignee_membership_id)&&typeof x.title==='string'&&x.title.trim()&&[...x.title].length<=140&&
  utc(x.due_at)&&utc(x.created_at)&&(x.completed_at===null||utc(x.completed_at));
 const duties={leader:'قائد الفريق',deputy:'نائب قائد الفريق'};
 const state=x=>shape(x,'id,team_id,season_id,state,duty')&&id(x.id)&&id(x.team_id)&&id(x.season_id)&&
  ['member','pending','rejected','withdrawn'].includes(x.state)&&(x.duty===null||x.state==='member'&&Object.hasOwn(duties,x.duty));
 window.createBiomedMyTeam=({getSession,isCurrent,verify})=>{
  const e=k=>document.getElementById('amt-'+k);
  if(!e('form'))return null;const root=document.getElementById('university-team');
  const assignments=window.createBiomedTaskAssignment?.({verify});
  let revision=0,busy=false,data=null;
  const say=t=>{e('status').textContent=t};
  function hide(){assignments?.clear();e('tasks').hidden=true;e('task-status').textContent='';e('task-list').replaceChildren();for(const k of ['period','name','duty'])e(k).textContent='';e('details').hidden=true;}
  function clear(){if(root)root.hidden=true;revision++;busy=false;data=null;hide();e('season').replaceChildren();e('season').value='';e('form').hidden=true;e('refresh').disabled=false;
   say('سجّل الدخول حتى تعرض عضويتك.');}
  async function rpc(s,g,cmd){await verify(s);if(g!==revision||!isCurrent(s))throw Error();
   const r=await s.client.rpc('biomedapp_university_membership',{cmd});
   if(g!==revision||!isCurrent(s)||r.error)throw Error();return r.data;
  }
  async function work(fn){const s=getSession();if(!s||busy)return;busy=true;const g=++revision;e('form').hidden=true;e('refresh').disabled=true;hide();say('جارٍ التحقق من خادم الحساب…');
   try{await fn(s,g);}catch{if(g===revision&&isCurrent(s)){clear();if(root)root.hidden=false;say('تعذّر تأكيد سجل فريقك من الخادم. لا يمكن اعتبار ذلك عدم وجود عضوية؛ حدّث الحالة لاحقاً.');}}
   finally{if(g===revision&&isCurrent(s)){busy=false;e('refresh').disabled=false;e('form').hidden=!(data?.mine_seasons.length>1);}}
  }
  const currentTasks=(s,g)=>g===revision&&isCurrent(s)&&!e('tasks').hidden;
  let taskAction=null;
  async function markTask(s,g,member,item,button,stateLabel){
   if(taskAction?.g===g||!currentTasks(s,g))return;
   const pending={g};taskAction=pending;button.disabled=true;e('task-status').textContent='جارٍ تأكيد إكمال المهمة…';
   try{
    await verify(s);if(!currentTasks(s,g))return;
    const {data:done,error}=await s.client.rpc('biomedapp_university_team_tasks',{
     cmd:{op:'complete',team_id:member.team_id,task_id:item.id}
    });
    if(!currentTasks(s,g))return;
    if(error||!task(done)||done.id!==item.id||done.assignee_membership_id!==member.id||
     done.title!==item.title||done.due_at!==item.due_at||done.created_at!==item.created_at||!done.completed_at)throw Error();
    stateLabel.textContent='مكتملة';button.hidden=true;e('task-status').textContent='أكّد الخادم إكمال المهمة.';
   }catch{
    if(currentTasks(s,g)){
     e('task-status').textContent='تعذّر تأكيد الإكمال. حدّث الحالة أولاً حتى تتأكد من سجل المهمة.';
     button.hidden=true;
    }
   }finally{if(taskAction===pending)taskAction=null;}
  }
  async function readTasks(s,g,member){
   e('tasks').hidden=false;e('task-status').textContent='جارٍ قراءة مهامك…';
   try {
    await verify(s);if(g!==revision||!isCurrent(s))return;
    const {data:items,error}=await s.client.rpc('biomedapp_university_team_tasks',{cmd:{op:'list_mine',team_id:member.team_id}});
    if(g!==revision||!isCurrent(s)||e('tasks').hidden)return;
    if(error||!rows(items,task,'id',100)||items.some(item=>item.assignee_membership_id!==member.id))throw Error();
    for(const item of items){
     const row=document.createElement('li');
     const caption=document.createElement('span'),stateLabel=document.createElement('span');
     const due=new Intl.DateTimeFormat('ar-IQ',{dateStyle:'medium',timeStyle:'short'}).format(new Date(item.due_at));
     caption.textContent=item.title+' · ';
     const deadline=document.createElement('span'),deadlineLabel=document.createElement('span'),deadlineValue=document.createElement('span');
     deadlineLabel.textContent='الموعد:';deadlineLabel.setAttribute('data-account-runtime','');
     deadlineValue.textContent=' '+due+' · ';deadline.append(deadlineLabel,deadlineValue);
     stateLabel.textContent=item.completed_at?'مكتملة':'قيد الإنجاز';stateLabel.setAttribute('data-account-runtime','');
     row.append(caption);row.append(deadline);row.append(stateLabel);
     if(!item.completed_at){
      const button=document.createElement('button');button.type='button';button.textContent='إكمال المهمة';
      button.setAttribute('aria-label','إكمال المهمة: '+item.title);button.setAttribute('data-account-task-title',item.title);button.setAttribute('data-account-runtime','');
      button.addEventListener('click',()=>markTask(s,g,member,item,button,stateLabel));row.append(button);
     }
     e('task-list').append(row);
    }
    e('task-status').textContent=items.length?'':'لا توجد مهام مسندة إليك في هذا الفريق.';
   }catch{
    if(g===revision&&isCurrent(s)&&!e('tasks').hidden)e('task-status').textContent='تعذّر قراءة مهامك من الخادم.';
   }
  }
  async function readConfirmedName(s,g,x){
   try {
    await verify(s);
    if(g!==revision||!isCurrent(s))return;
    const {data:label,error}=await s.client.rpc('biomedapp_university_my_team_name',{p_season:x.season_id});
    if(g!==revision||!isCurrent(s)||error||e('details').hidden)return;
    if(shape(label,'team_id,team_title')&&label.team_id===x.team_id&&text(label.team_title))
     e('name').textContent=label.team_title;
   }catch{/* The label service is optional; keep the verified membership visible. */}
  }
  async function readMine(s,g,m){
   const x=await rpc(s,g,{op:'mine',season_id:m.season_id});
   if(x===null){say('لم يؤكّد الخادم وجود عضوية لهذا الموسم.');return;}
   if(!state(x)||x.season_id!==m.season_id)throw Error();
   if(x.state!=='member'){say(m.title+' · '+(x.state==='pending'?'طلب انضمامك بانتظار الموافقة.':x.state==='withdrawn'?'سُحبت عضويتك.':'طلب انضمامك مرفوض.'));return;}
   const name=data.managed.find(k=>k.team_id===x.team_id&&k.season_id===x.season_id)?.title;
   e('period').textContent=m.title;e('name').textContent=name||'اسم الفريق غير متاح في سجل العضوية الحالي';
   e('duty').textContent=x.duty===null?'عضو في الفريق':duties[x.duty];
   e('details').hidden=false;say('عضويتك مقبولة كما أكدها الخادم.');
   if(!name)void readConfirmedName(s,g,x);
   void readTasks(s,g,x);
   if(x.duty==='leader')void assignments?.open(s,x,()=>g===revision&&isCurrent(s)&&!e('details').hidden);
  }
  const load=()=>work(async(s,g)=>{
   const x=await rpc(s,g,{op:'options'});if(!options(x))throw Error();data=x;if(root)root.hidden=false;
   const previous=e('season').value;e('season').replaceChildren();for(const m of x.mine_seasons){const o=document.createElement('option');o.textContent=m.title;o.value=m.season_id;e('season').append(o);}
   e('season').value=x.mine_seasons.find(m=>m.season_id===previous)?.season_id||x.mine_seasons[0]?.season_id||'';
   const selected=x.mine_seasons.find(m=>m.season_id===e('season').value);if(selected)await readMine(s,g,selected);
   else say('لا توجد عضوية أو طلب انضمام لحسابك وفق القائمة الحالية. تحقق من الانتساب والمواسم والفرق المعتمدة أعلاه قبل طلب الانضمام.');
  });
  e('refresh').addEventListener('click',load);
  e('season').addEventListener('change',()=>{const m=data?.mine_seasons.find(p=>p.season_id===e('season').value);if(m&&!busy)void work((s,g)=>readMine(s,g,m));});
  e('form').addEventListener('submit',ev=>{
   ev.preventDefault();const m=data?.mine_seasons.find(p=>p.season_id===e('season').value);
   if(!m)return;
   return work((s,g)=>readMine(s,g,m));
  });
  clear();return {clear,load};
 };
})();
