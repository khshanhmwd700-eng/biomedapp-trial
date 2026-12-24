(() => {
 'use strict';
 const uuid=x=>typeof x==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x);
 const matchKeys=(x,k)=>x&&typeof x==='object'&&Object.keys(x).sort().join()===k;
 const label=x=>typeof x==='string'&&x.trim()===x&&[...x].length>=2&&[...x].length<=80&&!/[@\p{Cc}\p{Cf}]/u.test(x);
 const roster=x=>Array.isArray(x)&&x.length<=50&&new Set(x.map(y=>y?.membership_id)).size===x.length&&
  x.every(y=>matchKeys(y,'display_name,duty,membership_id')&&uuid(y.membership_id)&&[null,'leader','deputy'].includes(y.duty)&&
   (y.display_name===null||typeof y.display_name==='string'&&[...y.display_name].length<=80));
 const roles={leader:'قائد الفريق',deputy:'نائب القائد'};
 window.createBiomedTaskAssignment=({verify})=>{
  const el=k=>document.getElementById('amt-assign-'+k);
  if(!el('panel'))return null;
  let context=null;
  const en=()=>document.documentElement?.lang==='en';
  const copy={
  "إسناد المهمة": "Assign task",
  "جارٍ التحقق من قائمة أعضاء الفريق…": "Checking the team roster…",
  "تعذّر التحقق من الجلسة.": "Could not verify the session.",
  "ماكو أسماء أعضاء مؤكدة ومميّزة للإسناد.": "No verified, uniquely named members are available for assignment.",
  "اختر عضو الفريق": "Choose a team member",
  "ما تظهر الأسماء الناقصة أو المتطابقة حتى ما تنسند المهمة للشخص الخطأ.": "Missing or duplicate names are hidden to avoid assigning tasks to the wrong member.",
  "تعذّر تأكيد أسماء الأعضاء؛ إسناد مهمة جديدة غير متاح حالياً.": "Could not verify member names; new assignments are currently unavailable.",
  "لا توجد مهام مسندة لهذا الفريق.": "No tasks have been assigned to this team.",
  "اسم العضو غير متاح": "Member name unavailable",
  "مكتملة": "Completed",
  "قيد الإنجاز": "In progress",
  "جارٍ قراءة سجل المهام…": "Reading the task log…",
  "تعذّر تأكيد سجل مهام الفريق من الخادم.": "Could not verify the team task log from the server.",
  "اختر عضواً واكتب عنواناً من حرفين على الأقل وحدّد موعداً مستقبلياً.": "Choose a member, enter a title of at least two characters, and set a future deadline.",
  "جارٍ تأكيد الإسناد من الخادم…": "Confirming the assignment with the server…",
  "الخادم ما قبل الإسناد. تأكّد من العضو والموعد وصلاحية الموسم.": "The server rejected the assignment. Check the member, deadline and season eligibility.",
  "أكّد الخادم إسناد المهمة.": "The server confirmed the task assignment.",
  "الخادم أعطى رقم مهمة، لكن تعذّر تأكيده من السجل.": "The server returned a task ID, but the task log could not confirm it.",
  "ما تأكّد الإسناد. أعد التحقق بنفس الطلب حتى ما تنشأ مهمة مكررة.": "Assignment not confirmed. Retry the same request to avoid creating a duplicate.",
  "تحقّق من السجل مجدداً": "Check the task log again",
  "أعد تأكيد نفس الطلب": "Retry the same request",
  "قائد الفريق": "Team leader",
  "نائب القائد": "Deputy leader"
};
  const t=a=>en()?(copy[a]??a):a;
  const labels=Object.create(null);
  const write=(id,a)=>{labels[id]=a;el(id).textContent=t(a)};
  const status=x=>write('status',x);
  function options(c){
   const choice=el('recipient').value;el('recipient').replaceChildren();
   const blank=document.createElement('option');blank.value='';blank.textContent=t('اختر عضو الفريق');el('recipient').append(blank);
   for(const row of c.entries){
    const option=document.createElement('option');option.value=row.membership_id;
    option.textContent=row.display_name+(roles[row.duty]?' · '+t(roles[row.duty]):'');el('recipient').append(option);
   }
   el('recipient').value=c.entries.some(row=>row.membership_id===choice)?choice:'';
  }
  window.addEventListener?.('biomed:account-language',()=>{
   if(!context||!alive(context))return;
   for(const [k,a] of Object.entries(labels))el(k).textContent=t(a);
   if(!el('form').hidden)options(context);
   if(context.records)renderReview(context,context.records);
  });
  const fields=['recipient','title','due'];
  const editable=flag=>fields.forEach(k=>{el(k).disabled=!flag});
  function clear(){
   context=null;el('review').hidden=true;el('review-list').replaceChildren();write('review-status','');el('review-refresh').disabled=false;el('panel').hidden=true;el('form').hidden=true;el('recipient').replaceChildren();
   fields.forEach(k=>{el(k).value=''});editable(true);el('submit').disabled=false;write('submit','إسناد المهمة');status('');
  }
  const alive=c=>c===context&&c.current();
  async function open(session,member,current){
   clear();if(member.duty!=='leader'||!current())return;
   const c={session,member,current,entries:[],labels:new Map(),pending:null,saved:null,uncertain:false,busy:false,reload:0};context=c;
   el('panel').hidden=false;status('جارٍ التحقق من قائمة أعضاء الفريق…');
   try{await verify(session);}catch{
    if(alive(c))status('تعذّر التحقق من الجلسة.');
    return;
   }
   if(!alive(c))return;
   try{
    const {data,error}=await session.client.rpc('biomedapp_university_task_assignee_names',{p_team:member.team_id});
    if(!alive(c))return;
    if(error||!roster(data))throw Error();
    const counts=new Map();
    for(const row of data)if(row.display_name)counts.set(row.display_name,(counts.get(row.display_name)||0)+1);
    // Don't make the leader guess which of two identical names would receive a task.
    c.entries=data.filter(row=>label(row.display_name)&&counts.get(row.display_name)===1);
    c.labels=new Map(c.entries.map(row=>[row.membership_id,row.display_name]));
    el('review').hidden=false;void refreshReview(c);
    if(c.entries.length===0){status('ماكو أسماء أعضاء مؤكدة ومميّزة للإسناد.');return;}
    options(c);el('form').hidden=false;
    status(c.entries.length===data.length?'':'ما تظهر الأسماء الناقصة أو المتطابقة حتى ما تنسند المهمة للشخص الخطأ.');
   }catch{
    if(!alive(c))return;
    el('form').hidden=true;c.entries=[];c.labels.clear();
    status('تعذّر تأكيد أسماء الأعضاء؛ إسناد مهمة جديدة غير متاح حالياً.');
    el('review').hidden=false;void refreshReview(c);
   }
  }
  function taskList(records){
   return Array.isArray(records)&&records.length<=100&&new Set(records.map(x=>x?.id)).size===records.length&&
    records.every(x=>matchKeys(x,'assignee_membership_id,completed_at,created_at,due_at,id,title')&&
     uuid(x.id)&&uuid(x.assignee_membership_id)&&typeof x.title==='string'&&[...x.title].length>=2&&[...x.title].length<=140&&
     Number.isFinite(Date.parse(x.due_at))&&Number.isFinite(Date.parse(x.created_at))&&
     (x.completed_at===null||Number.isFinite(Date.parse(x.completed_at))));
  }
  function renderReview(c,records){
   c.records=records;
   const formatDue=new Intl.DateTimeFormat(en()?'en':'ar-IQ',{dateStyle:'medium',timeStyle:'short'});
   el('review-list').replaceChildren();
   write('review-status',records.length?'':'لا توجد مهام مسندة لهذا الفريق.');
   for(const row of records){
    const item=document.createElement('li');
    item.textContent=row.title+' · '+(c.labels.get(row.assignee_membership_id)||t('اسم العضو غير متاح'))+' · '+t(row.completed_at?'مكتملة':'قيد الإنجاز')+' · '+formatDue.format(new Date(row.due_at));
    el('review-list').append(item);
   }
  }
  async function refreshReview(c){
   if(!c||!alive(c)||el('review').hidden)return;
   c.records=null;const cycle=++c.reload;
   const same=()=>alive(c)&&cycle===c.reload;
   el('review-list').replaceChildren();write('review-status','جارٍ قراءة سجل المهام…');el('review-refresh').disabled=true;
   try{
    await verify(c.session);if(!same())return;
    const {data,error}=await c.session.client.rpc('biomedapp_university_team_tasks',{cmd:{op:'list',team_id:c.member.team_id}});
    if(!same())return;
    if(error||!taskList(data))throw Error();
    renderReview(c,data);
   }catch{if(same())write('review-status','تعذّر تأكيد سجل مهام الفريق من الخادم.');}
   finally{if(same())el('review-refresh').disabled=false;}
  }
  el('review-refresh').addEventListener('click',()=>refreshReview(context));
  function receipt(row,payload){
   return matchKeys(row,'assignee_membership_id,completed_at,created_at,due_at,id,title')&&uuid(row.id)&&
    row.assignee_membership_id===payload.assignee_membership_id&&row.title===payload.title&&
    Date.parse(row.due_at)===Date.parse(payload.due_at)&&Number.isFinite(Date.parse(row.created_at))&&(row.completed_at===null||Number.isFinite(Date.parse(row.completed_at)));
  }
  el('form').addEventListener('submit',async ev=>{
   ev.preventDefault();const c=context;if(!c||!alive(c)||c.busy||el('form').hidden)return;
   if(!c.pending){
    const assignee=c.entries.find(row=>row.membership_id===el('recipient').value);
    const title=el('title').value.trim(),dt=el('due').valueAsNumber;const local=parseLocal(el('due').value);
    if(!assignee||[...title].length<2||[...title].length>140||/[\p{Cc}\p{Cf}]/u.test(title)||
     !Number.isFinite(dt)||!Number.isFinite(local)||local<=Date.now()){
     status('اختر عضواً واكتب عنواناً من حرفين على الأقل وحدّد موعداً مستقبلياً.');return;
    }
    c.pending={op:'create',team_id:c.member.team_id,assignee_membership_id:assignee.membership_id,
     title,due_at:new Date(local).toISOString(),request_id:crypto.randomUUID()};
   }
   const payload=c.pending;c.busy=true;el('submit').disabled=true;editable(false);status('جارٍ تأكيد الإسناد من الخادم…');
   try{
    await verify(c.session);if(!alive(c))return;
    if(!c.saved){
     const {data,error}=await c.session.client.rpc('biomedapp_university_team_tasks',{cmd:payload});
     if(!alive(c))return;
     if(error&&!c.uncertain&&['22023','22P02','42501'].includes(error.code)){
      c.pending=null;editable(true);write('submit','إسناد المهمة');
      status('الخادم ما قبل الإسناد. تأكّد من العضو والموعد وصلاحية الموسم.');return;
     }
     if(error||!receipt(data,payload))throw Error();
     c.saved=data.id;
    }
    const {data:records,error:readError}=await c.session.client.rpc('biomedapp_university_team_tasks',{cmd:{op:'list',team_id:payload.team_id}});
    if(!alive(c))return;
    if(readError||!taskList(records))throw Error();
    const same=records.filter(row=>row?.id===c.saved);
    if(same.length!==1||!receipt(same[0],payload))throw Error();
    c.reload++;el('review-refresh').disabled=false;renderReview(c,records);
    c.pending=null;c.saved=null;c.uncertain=false;editable(true);write('submit','إسناد المهمة');el('title').value='';el('due').value='';
    status('أكّد الخادم إسناد المهمة.');
   }catch{
    if(alive(c)){
     c.uncertain=true;
     status(c.saved?'الخادم أعطى رقم مهمة، لكن تعذّر تأكيده من السجل.':'ما تأكّد الإسناد. أعد التحقق بنفس الطلب حتى ما تنشأ مهمة مكررة.');
     write('submit',c.saved?'تحقّق من السجل مجدداً':'أعد تأكيد نفس الطلب');
    }
   }finally{if(alive(c)){c.busy=false;el('submit').disabled=false;}}
  });
  // A datetime-local field has no timezone; use the leader's device timezone.
  function parseLocal(s){
   const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(s);
   if(!m)return NaN;
   const [y,month,d,h,min]=m.slice(1).map(Number);
   const local=new Date(y,month-1,d,h,min);
   return local.getFullYear()===y&&local.getMonth()===month-1&&local.getDate()===d&&
    local.getHours()===h&&local.getMinutes()===min?local.getTime():NaN;
  }
  clear();return {clear,open};
 };
})();
