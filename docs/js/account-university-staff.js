(()=>{'use strict';
window.createBiomedUniversityStaff=({getSession,isCurrent,verify})=>{
const root=document.getElementById('university-staff-v1');if(!root)return null;
const tr=(ar,en)=>document.documentElement.lang==='en'?en:ar;
const roles={network_admin:['إدارة الشبكة','Network administration'],scientific_officer:['مسؤول المحتوى العلمي','Scientific content officer'],project_officer:['مسؤول المشاريع والابتكارات','Projects and innovation officer'],media_officer:['مسؤول الإعلام والتنظيم','Media and organization officer'],academic_supervisor:['مشرف أكاديمي (استشاري)','Academic supervisor (advisory)']};
const role=x=>roles[x]?tr(...roles[x]):tr('غير معروف','Unknown');
const states={pending:['معلق','Pending'],accepted:['مقبول','Accepted'],withdrawn:['منسحب','Withdrawn'],rejected:['مرفوض','Rejected']};
const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
const arr=x=>Array.isArray(x)&&x.length<=200;
let serial=0,busy=false,model=null,scope=null,prepared=null,readCandidates=null;
function el(parent,tag,value){const x=document.createElement(tag);if(value!==undefined)x.textContent=String(value);x.setAttribute('data-account-runtime','');parent.append(x);return x}
const body=el(root,'div'),status=el(root,'p');status.setAttribute('role','status');
function button(parent,label,fn){const x=el(parent,'button',label);x.type='button';x.onclick=fn;return x}
function clear(){root.hidden=true;serial++;busy=false;model=null;scope=null;prepared=null;readCandidates=null;body.replaceChildren();status.textContent=tr('سجل الدخول ثم افتح الإدارة الجامعية.','Sign in to open university administration.')}
async function rpc(s,g,cmd){await verify(s);if(g!==serial||!isCurrent(s))throw Error('session');const r=await s.client.rpc('biomedapp_university_staff_v1',{cmd});if(r.error||g!==serial||!isCurrent(s))throw Error('request');await verify(s);if(g!==serial||!isCurrent(s))throw Error('session');return r.data}
function valid(x){return x&&typeof x.owner==='boolean'&&typeof x.network_admin==='boolean'&&typeof x.network_candidate==='boolean'&&arr(x.assignments)&&arr(x.applications)&&arr(x.teams)&&x.teams.every(t=>id(t?.id)&&typeof t.title==='string'&&typeof t.can_manage==='boolean'&&typeof t.can_apply_supervisor==='boolean')&&x.assignments.every(t=>id(t?.id)&&roles[t.role]&&typeof t.active==='boolean')&&x.applications.every(t=>id(t?.id)&&roles[t.role]&&states[t.state])}
function fail(){status.textContent=tr('تعذّر التأكيد. أعد قراءة الإدارة قبل المحاولة؛ لا يُعد الإجراء ناجحاً حتى يؤكده الخادم.','Not confirmed. Refresh before retrying; the server must confirm changes.')}
async function task(cmd){if(busy)return;const s=getSession(),g=serial;if(!s||!isCurrent(s))return;busy=true;status.textContent=tr('جارٍ تحقق الخادم…','Verifying on server…');
 try{const r=await rpc(s,g,cmd);if(!r||!id(r.id))throw Error('receipt');if(g!==serial)return;busy=false;await load();if(isCurrent(s))status.textContent=tr('أعاد الخادم سجل العملية.','Server returned the action record.');}catch{if(g===serial&&isCurrent(s))fail()}finally{if(g===serial)busy=false;}
}
const opt=(s,value,label)=>{el(s,'option',label).value=value};
function paint(m){
 const visible=m.owner||m.network_admin||m.network_candidate||m.assignments.length||m.applications.length||m.teams.some(t=>t.can_manage||t.can_apply_supervisor);root.hidden=!visible;body.replaceChildren();if(!visible)return;prepared=null;scope=null;readCandidates=null;el(body,'h3',tr('رتب إدارة الجامعات','University administration'));
 button(body,tr('تحديث البيانات','Refresh'),load);
 const assignments=el(body,'ul');for(const a of m.assignments)el(assignments,'li',role(a.role)+' · '+(a.active?tr('فعال','Active'):tr('غير فعال','Inactive')));
 for(const a of m.applications){const p=el(body,'p',role(a.role)+' · '+tr(...states[a.state]));if(a.state==='pending')button(p,tr('سحب الطلب','Withdraw application'),()=>task({op:'withdraw',application_id:a.id}));}
 if(!m.assignments.length&&!m.applications.length)el(body,'p',tr('لا يوجد تكليف إداري مؤكد لحسابك.','No confirmed staff appointment for your account.'));
 if(m.network_candidate&&!m.owner)button(body,tr('التقدم لإدارة الشبكة','Apply for network administration'),()=>{if(confirm(tr('تأكيد موافقتك على التقديم؟','Confirm your application consent?')))task({op:'apply',role:'network_admin',consent:true,request_id:crypto.randomUUID()})});
 for(const t of m.teams.filter(t=>t.can_apply_supervisor&&!m.owner))button(body,tr('طلب الإشراف الاستشاري: ','Apply for advisory supervision: ')+t.title,()=>{if(confirm(tr('موافقتك على طلب الإشراف؟ التعيين بقرار المالك ولا يعني اعتماداً أكاديمياً.','Consent to apply? Appointment needs owner approval and does not imply academic accreditation.')))task({op:'apply',role:'academic_supervisor',team_id:t.id,consent:true,request_id:crypto.randomUUID()})});
 if(m.owner||m.network_admin){const report=el(body,'div');button(body,tr('تقرير تنسيق الشبكة','Network coordination report'),async()=>{const s=getSession(),g=serial;if(!s||busy)return;report.replaceChildren();try{busy=true;const rows=await rpc(s,g,{op:'network_report'});if(!arr(rows)||rows.some(r=>typeof r.title!=='string'||![r.member_count,r.task_count,r.completed_task_count,r.challenge_submissions].every(v=>Number.isSafeInteger(Number(v))&&Number(v)>=0)))throw Error('rows');const list=el(report,'ul');for(const r of rows)el(list,'li',r.title+' · '+tr('الأعضاء ','Members ')+r.member_count+' · '+tr('المهام المكتملة ','Completed tasks ')+r.completed_task_count+'/'+r.task_count+' · '+tr('المشاركات ','Entries ')+r.challenge_submissions);if(!rows.length)el(report,'p',tr('لا توجد فرق في التقرير.','No teams in the report.'));}catch{if(g===serial){report.replaceChildren();fail()}}finally{if(g===serial)busy=false;}});}
 const managed=m.teams.filter(t=>t.can_manage);if(!m.owner&&!managed.length)return;
 const select=el(body,'select');select.setAttribute('aria-label',tr('نطاق الإدارة','Management scope'));if(m.owner)opt(select,'network',tr('الشبكة','Network'));for(const t of managed)opt(select,t.id,t.title);
 const pane=el(body,'div');
 const read=async()=>{const s=getSession(),g=serial,choice=select.value;if(!s||!choice||busy)return;scope=choice;prepared=null;pane.replaceChildren();busy=true;
 try{const team_id=choice==='network'?null:choice;const x=await rpc(s,g,{op:'candidates',...(team_id?{team_id}:{})});if(scope!==choice||select.value!==choice||!x||!arr(x.members)||!arr(x.applications)||!arr(x.assignments))throw Error('scope');prepared=x;
 const guard=()=>prepared===x&&scope===choice&&select.value===choice&&g===serial&&!busy;
 for(const a of x.assignments){if(!id(a.id)||!roles[a.role])throw Error('assignment');const p=el(pane,'p',(a.display_name||tr('عضو','Member'))+' · '+role(a.role)+' · '+(a.active?tr('فعال','Active'):tr('غير فعال','Inactive')));if(m.owner||['scientific_officer','project_officer','media_officer'].includes(a.role))button(p,tr('إلغاء التكليف','Revoke'),()=>{if(guard()&&confirm(tr('إلغاء هذا التكليف؟','Revoke this appointment?')))task({op:'revoke',assignment_id:a.id})});}
 for(const a of (m.owner?x.applications:[])){if(!id(a.id)||!['network_admin','academic_supervisor'].includes(a.role))throw Error('application');const p=el(pane,'p',(a.display_name||tr('مرشح','Candidate'))+' · '+role(a.role));
 const d=a.role==='network_admin'?el(p,'input'):null;if(d){d.type='date';d.setAttribute('aria-label',tr('نهاية التكليف','Appointment end'));}
 button(p,tr('تعيين','Appoint'),()=>{if(!guard()||d&&!d.value)return;if(!confirm(tr('اعتماد التكليف؟','Confirm appointment?')))return;task({op:'assign',role:a.role,application_id:a.id,request_id:crypto.randomUUID(),...(team_id?{team_id}:{}),...(d?{ends_at:new Date(d.value+'T23:59:00').toISOString()}:{})})});
 button(p,tr('رفض','Reject'),()=>{if(guard()&&confirm(tr('رفض الطلب؟','Reject application?')))task({op:'reject',application_id:a.id})});
 }
 if(team_id&&x.members.length){const target=el(pane,'select');target.setAttribute('aria-label',tr('عضو الفريق','Team member'));for(const a of x.members){if(!id(a.membership_id))throw Error('member');opt(target,a.membership_id,a.display_name||tr('عضو مقبول','Approved member'));}
 const duty=el(pane,'select');duty.setAttribute('aria-label',tr('المسؤولية','Duty'));for(const r of ['scientific_officer','project_officer','media_officer'])opt(duty,r,role(r));
 button(pane,tr('تكليف العضو','Appoint member'),()=>{if(guard()&&id(target.value)&&roles[duty.value]&&confirm(tr('تأكيد تكليف هذا العضو؟','Confirm this team appointment?')))task({op:'assign',team_id,role:duty.value,membership_id:target.value,request_id:crypto.randomUUID()})});}
 if(!x.assignments.length&&!x.applications.length&&!x.members.length)el(pane,'p',tr('لا توجد سجلات في هذا النطاق.','No records in this scope.'));
 }catch{pane.replaceChildren();if(g===serial)fail()}finally{if(g===serial)busy=false;}
 };
 select.addEventListener('change',()=>{prepared=null;scope=null;pane.replaceChildren();if(!busy)void read()});
 readCandidates=read;button(body,tr('عرض التكليفات والمرشحين','View appointments and candidates'),read);
}
async function load(){const s=getSession();if(!s||!isCurrent(s)){clear();return}const g=++serial;busy=true;prepared=null;scope=null;body.replaceChildren();try{const m=await rpc(s,g,{op:'mine'});if(!valid(m))throw Error('invalid');model=m;paint(m);status.textContent=tr('آخر حالة من الخادم.','Current server state.');}catch{if(g===serial){model=null;root.hidden=true;body.replaceChildren();fail()}}finally{if(g===serial){busy=false;if(root.classList.contains('quick-panel-selected')&&model&&readCandidates)void readCandidates();}}}
root.addEventListener('biomed:quick-open',()=>{if(!busy&&readCandidates)void readCandidates();else if(!busy&&!model)void load();});
window.addEventListener('biomed:account-language',()=>{if(model&&!busy)paint(model)});
clear();return{clear,load};
};})();
