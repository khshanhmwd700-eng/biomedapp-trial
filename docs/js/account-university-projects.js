(() => {
 'use strict';
 const isId=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
 const text=(x,n)=>typeof x==='string'&&x.length>0&&x.length<=n;
 const stamp=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
 const validOpt=x=>x&&isId(x.id)&&text(x.title,180);
 const validList=(items,fn)=>Array.isArray(items)&&items.length<=50&&items.every(fn)&&new Set(items.map(x=>x.id)).size===items.length;
 const validRoster=x=>x&&text(x.label,100)&&typeof x.self==='boolean';
 const validTeam=x=>validOpt(x)&&validList(x.members,m=>isId(m?.id)&&validRoster(m))&&validList(x.challenges,validOpt);
 const validItem=x=>validOpt(x)&&(x.request_id===null||isId(x.request_id))&&['project','research'].includes(x.kind)&&text(x.team,180)&&stamp(x.deadline)&&stamp(x.created_at)
  &&Number.isInteger(x.participants)&&x.participants>=2&&x.participants<=50&&Number.isInteger(x.agreed)&&x.agreed>=0&&x.agreed<=x.participants
  &&Array.isArray(x.roster)&&x.roster.length===x.participants&&x.roster.every(validRoster)&&x.roster.filter(r=>r.self).length===1
  &&typeof x.withdrawn==='boolean'&&typeof x.can_link==='boolean'&&['pending','agreed','withdrawn'].includes(x.my_state)&&validList(x.group_options,validOpt)
  &&Array.isArray(x.revisions)&&x.revisions.length<=10000&&x.revisions.every((v,i)=>v.revision===i+1&&(v.proposal===null||isId(v.proposal))&&/^[a-f0-9]{64}$/.test(v.sha256)&&stamp(v.deposited_at)&&stamp(v.linked_at)&&['pending_review','verified_group_record','withdrawn','unavailable'].includes(v.state));
 const validCoord=x=>x&&Object.keys(x).sort().join()==='agreed,created_at,id,participants,request_id,state'&&isId(x.id)&&isId(x.request_id)&&stamp(x.created_at)&&Number.isInteger(x.participants)&&x.participants>=2&&x.participants<=50&&Number.isInteger(x.agreed)&&x.agreed>=0&&x.agreed<=x.participants&&['pending','consented','withdrawn','closed'].includes(x.state);
 window.createBiomedUniversityProjects=({getSession,isCurrent,verify})=>{
  const root=document.querySelector('#university-projects');if(!root)return null;
  const e=id=>root.querySelector('#up-'+id),tr=(ar,en)=>document.documentElement.lang.startsWith('en')?en:ar;
  const node=(p,tag,value)=>{const n=document.createElement(tag);if(value!==undefined)n.textContent=value;p.append(n);return n};
  const opt=(el,value,label)=>{const n=node(el,'option',label);n.value=value;return n};
  const button=(p,label,fn)=>{const n=node(p,'button',label);n.type='button';n.addEventListener('click',fn);return n};
  let busy=false,generation=0,teams=[],items=[],coordination=[],statusKey='signed-out',unconfirmed=null;
  const labels={
   'signed-out':['سجّل الدخول لعرض مشاريعك.','Sign in to view your projects.'],
   'loading':['جارٍ التحقق من خادم المشاريع…','Verifying projects with the server…'],
   'loaded':['قُرئت مشاريعك الخاصة من الخادم.','Your private projects were loaded from the server.'],
   'saved':['تأكدت العملية بقراءة سجل الخادم.','The server readback confirmed the operation.'],
   'denied':['لم تتأكد إتاحة المشروع أو صلاحية العملية. حدّث السجل.','Project availability or authorization was not confirmed. Refresh the record.'],
   'uncertain':['لم يتأكد الحفظ؛ تحقّق من السجل دون إعادة الإرسال.','Save not confirmed; verify the record without resubmitting.']
  };
  function status(k){statusKey=k;e('status').textContent=tr(...labels[k]);}
  function controls(){e('refresh').disabled=busy;e('submit').disabled=busy||!teams.length||!!unconfirmed;for(const n of e('list').querySelectorAll('button'))n.disabled=busy||!!unconfirmed;}
  function clear(){root.hidden=true;generation++;busy=false;teams=[];items=[];coordination=[];unconfirmed=null;e('form').reset();e('form').hidden=true;e('options').replaceChildren();e('team').replaceChildren();e('challenge').replaceChildren();e('list').replaceChildren();controls();status('signed-out');}
  function teamPaint(){
   const t=teams.find(x=>x.id===e('team').value);e('options').replaceChildren();e('challenge').replaceChildren();
   opt(e('challenge'),'none',tr('مشروع الموسم، دون تحدٍّ محدد','Season project, no challenge'));
   if(!t)return;
   for(const c of t.challenges)opt(e('challenge'),c.id,c.title);
   for(const m of t.members){const l=node(e('options'),'label');const cb=node(l,'input');cb.type='checkbox';cb.value=m.id;cb.checked=m.self;l.append(document.createTextNode(' '+m.label+(m.self?tr(' (أنا)',' (me)'):'')+' '));}
  }
  function createPaint(){const prev=e('team').value;e('team').replaceChildren();for(const t of teams)opt(e('team'),t.id,t.title);if(teams.some(x=>x.id===prev))e('team').value=prev;e('form').hidden=!teams.length;teamPaint();}
  const stateLabel=s=>({pending_review:tr('بانتظار المراجعة والإقرار','Awaiting review and record'),verified_group_record:tr('إقرار الإيداع الجماعي متحقق','Group deposit record verified'),withdrawn:tr('مسحوب','Withdrawn'),unavailable:tr('غير متاح','Unavailable'),pending:tr('بانتظار موافقتك','Awaiting your consent'),agreed:tr('موافق','Consented')})[s];
  function paint(){
   e('list').replaceChildren();
   if(coordination.length){
    const group=node(e('list'),'section');node(group,'h4',tr('طلبات نسّقتها دون صفة مؤلف','Invitations coordinated without authorship'));
    node(group,'p',tr('تظهر هنا حالة الموافقات فقط. لا تمنحك الإدارة الاطلاع على البحث أو بصماته أو حقوق مؤلفيه.','Only consent status is shown. Coordination does not grant access to the research, fingerprints, or author rights.'));
    const ul=node(group,'ul');for(const c of coordination)node(ul,'li',new Date(c.created_at).toLocaleString()+' · '+tr('موافقات: ','Consents: ')+c.agreed+'/'+c.participants+' · '+({pending:tr('بانتظار الموافقات','Pending'),consented:tr('اكتملت الموافقات','Consented'),withdrawn:tr('مسحوب','Withdrawn'),closed:tr('انتهى الموعد','Closed')})[c.state]);
   }
   for(const p of items){
    const section=node(e('list'),'section');node(section,'h4',p.title+' · '+(p.kind==='research'?tr('بحث','Research'):tr('مشروع','Project')));
    node(section,'p',p.team+' · '+tr('الأعضاء الموافقون: ','Consenting authors: ')+p.agreed+'/'+p.participants+' · '+tr('الحالة: ','Status: ')+(p.withdrawn?stateLabel('withdrawn'):stateLabel(p.my_state)));
    node(section,'p',tr('الموعد النهائي: ','Deadline: ')+new Date(p.deadline).toLocaleString());
    const members=node(section,'ul');for(const m of p.roster)node(members,'li',m.label+(m.self?tr(' (أنا)',' (me)'):''));
    if(p.my_state==='pending'&&!p.withdrawn){const box=node(section,'label'),c=node(box,'input');c.type='checkbox';box.append(document.createTextNode(tr(' أوافق صراحة على قائمة المشاركين وعنوان المشروع الثابتين.',' I explicitly consent to the fixed project title and participant roster.')));
     button(section,tr('تأكيد موافقتي','Confirm my consent'),()=>{if(c.checked)mutate({op:'agree',project:p.id,consent:true});});}
    if(p.my_state!=='withdrawn'){const box=node(section,'label'),c=node(box,'input');c.type='checkbox';box.append(document.createTextNode(tr(' أسحب موافقتي على المشروع وعلى إقرارات الإيداع الجماعي المرتبطة به؛ هذا لا يحذف سجلات المؤلفين.',' I withdraw project consent and linked group deposit approvals; author records are not deleted.')));
     button(section,tr('سحب موافقتي','Withdraw consent'),()=>{if(c.checked)mutate({op:'withdraw',project:p.id});});}
    if(!p.withdrawn)node(section,'p',tr('ربط الملفات والإيداعات وإقرارات الملكية متوقف مؤقتاً. سجل موافقات المشروع فقط متاح.','Files, deposits and ownership attestations are not active; project consent metadata only.'));
   }
   controls();
  }
  async function rpc(s,g,cmd){if(!['options','list','create','agree','withdraw'].includes(cmd.op))throw Error();await verify(s);if(!isCurrent(s)||g!==generation)throw Error();const r=await s.client.rpc('biomedapp_university_projects_v1',{cmd});if(!isCurrent(s)||g!==generation||r.error)throw Error();return r.data;}
  async function read(s,g){const r=await rpc(s,g,{op:'list'});if(!r||r.actor!==s.id||!validList(r.items,validItem)||!validList(r.coordination,validCoord))throw Error();coordination=r.coordination;return r.items;}
  async function load(){
   const s=getSession();if(!s||busy)return;busy=true;const g=++generation;controls();status('loading');
   try{
    const o=await rpc(s,g,{op:'options'});if(!o||o.actor!==s.id||!validList(o.teams,validTeam))throw Error();
    const list=await read(s,g);teams=o.teams;items=list;
    if(unconfirmed){const u=unconfirmed;
     if(confirmed(u.cmd,u.receipt)){unconfirmed=null;status('saved');}
     else if(!u.receipt){unconfirmed=null;status('denied');}
     else{status('uncertain');}
    }else status('loaded');
    root.hidden=!(teams.length||items.length||coordination.length);createPaint();paint();
   }catch{if(g===generation&&isCurrent(s)){teams=[];items=[];coordination=[];root.hidden=true;createPaint();paint();status(unconfirmed?'uncertain':'denied');}}
   finally{if(g===generation&&isCurrent(s)){busy=false;controls();}}
  }
  function confirmed(cmd,res){
   const p=items.find(i=>cmd.op==='create'?i.request_id===cmd.request_id:i.id===cmd.project);
   if(cmd.op==='create'&&!p){const c=coordination.find(x=>x.request_id===cmd.request_id);return !!c&&c.participants===cmd.members.length&&(!res||c.id===res.id);}
   if(!p)return false;
   if(cmd.op==='create')return p.title===cmd.title&&p.kind===cmd.kind&&p.participants===cmd.members.length;
   if(cmd.op==='agree')return p.my_state==='agreed';
   if(cmd.op==='withdraw')return p.my_state==='withdrawn'&&p.withdrawn;
   return false;
  }
  async function mutate(cmd){
   const s=getSession();if(!s||busy||unconfirmed)return;busy=true;const g=++generation;controls();status('loading');
   try{
    await verify(s);if(!isCurrent(s)||g!==generation)return;
    unconfirmed={cmd,receipt:null};const res=await rpc(s,g,cmd);
    if(!res){unconfirmed=null;throw Error();}
    if(!isId(res.id))throw Error();unconfirmed.receipt=res;
    items=await read(s,g);
    if(!confirmed(cmd,res))throw Error();unconfirmed=null;status('saved');if(cmd.op==='create')e('title').value='';paint();
   }catch{if(g===generation&&isCurrent(s))status(unconfirmed?'uncertain':'denied');}
   finally{if(g===generation&&isCurrent(s)){busy=false;controls();}}
  }
  e('form').addEventListener('submit',ev=>{ev.preventDefault();const t=teams.find(x=>x.id===e('team').value);if(!t)return;
   const members=[...e('options').querySelectorAll('input:checked')].map(x=>x.value),title=e('title').value.trim();
   if(!text(title,180)||title.length<2||members.length<2||members.length>50)return;
   if(!globalThis.crypto?.randomUUID)return;
   const cmd={op:'create',request_id:globalThis.crypto.randomUUID(),team:t.id,title,kind:e('kind').value,members};
   if(e('challenge').value!=='none')cmd.challenge=e('challenge').value;
   void mutate(cmd);
  });
  e('team').addEventListener('change',teamPaint);e('refresh').addEventListener('click',load);
  function localize(){for(const n of root.querySelectorAll('[data-up-ar]'))n.textContent=tr(n.dataset.upAr,n.dataset.upEn);status(statusKey);teamPaint();paint();}
  window.addEventListener('biomed:account-language',localize);clear();localize();return {load,clear};
 };
})();
