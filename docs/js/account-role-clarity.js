(()=>{'use strict';
window.createBiomedRoleClarity=({getSession,isCurrent,verify})=>{
const root=document.getElementById('my-role-clarity');if(!root)return null;
const tr=(a,b)=>document.documentElement.lang?.startsWith('en')?b:a;
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x);
const text=(x,n=160)=>typeof x==='string'&&x.trim().length>0&&x.length<=n;
const el=(tag,value)=>{const e=document.createElement(tag);if(value!==undefined)e.textContent=value;return e};
const h=el('h2',tr('دوري وصلاحياتي','My role and permissions')),status=el('p'),list=el('ul'),refresh=el('button',tr('تحديث صلاحياتي','Refresh my permissions'));refresh.type='button';status.setAttribute('role','status');root.append(h,status,list,refresh);
let gen=0,busy=false;
const roles={
network_admin:['إدارة الشبكة: تقارير ومتابعة عامة للشبكة، لا صلاحيات مالك أو نشر نتائج.','Network admin: network reports and coordination, not owner rights or results publication.'],
scientific_officer:['مسؤول المحتوى العلمي: تنظيم السجلات العلمية داخل الفريق المكلف فقط.','Scientific officer: organize scientific records for assigned team only.'],
project_officer:['مسؤول المشاريع: تنسيق بيانات المشاريع بالفريق فقط، بلا وصول للملفات أو ملكية المؤلفين.','Project officer: coordinate team project metadata only, no files or author ownership.'],
media_officer:['مسؤول الإعلام والتنظيم: تنظيم اجتماعات وإعلانات الفريق المكلف.','Media officer: organize assigned-team meetings and announcements.'],
academic_supervisor:['مشرف أكاديمي استشاري: تقديم توصيات للفريق المكلف، لا يمنح اعتماداً أو يحكم مشروع جامعته.','Academic supervisor: advise assigned team, no accreditation or judging own university.']
};
const base=[
['حساب مؤكد؛ القراءة والتدريب، وتعديل الملف الشخصي. الرتبة العامة للموسوعة منفصلة عن التكليفات الجامعية.','Confirmed account: browse, train and edit your own profile. Encyclopedia rank is separate from university appointments.'],
['تقديم البحث للحجر يتطلب أهلية وموافقة مستقلتين. تحقّق منهما في مسار البحث؛ الرتبة العامة لا تمنح الأهلية الجامعية تلقائياً.','Private quarantine requires independent eligibility and consent. Check the research workflow; a general rank does not automatically grant university eligibility.']
];
function clear(){gen++;busy=false;root.hidden=true;list.replaceChildren();status.textContent='';refresh.disabled=false}
async function request(s,g,fn,cmd){await verify(s);if(g!==gen||!isCurrent(s))throw Error();const r=await s.client.rpc(fn,cmd===undefined?undefined:{cmd});await verify(s);if(g!==gen||!isCurrent(s)||r.error)throw Error();return r.data}
function add(lines,a,b){lines.push(tr(a,b))}
async function load(){const s=getSession();if(!s||!isCurrent(s)){clear();return}const g=++gen;busy=true;list.replaceChildren();root.hidden=false;refresh.disabled=true;status.textContent=tr('جارٍ تأكيد الصلاحيات من الخادم…','Checking current permissions with the server…');let lines=base.map(x=>tr(...x)),failed=false;
const read=async(fn,cmd)=>{try{return {ok:true,value:await request(s,g,fn,cmd)}}catch{failed=true;return {ok:false}}};
const [staff,network,opts,challenge,owner,global]=await Promise.all([
read('biomedapp_university_staff_v1',{op:'mine'}),read('biomedapp_university_network',{op:'mine'}),read('biomedapp_university_membership',{op:'options'}),read('biomedapp_university_challenge',{op:'capabilities'}),read('biomedapp_is_current_user_owner'),read('bio_rank')]);
if(g!==gen||!isCurrent(s))return;
const ranks={student:['طالب','Student'],contributor:['مساهم','Contributor'],reviewer:['مراجع علمي','Scientific reviewer'],editor:['محرر علمي','Scientific editor'],content_manager:['مدير المحتوى','Content manager'],super_admin:['المدير الرئيسي','Senior administrator'],owner:['المالك','Owner']};
if(global.ok&&typeof global.value==='string'&&Object.hasOwn(ranks,global.value))lines.unshift(tr('رتبة الموسوعة الحالية: '+ranks[global.value][0],'Current encyclopedia rank: '+ranks[global.value][1]));
else {failed=true;lines.unshift(tr('الرتبة العامة لم تُؤكد حالياً؛ تحقّق من الجلسة.','Encyclopedia rank is not confirmed; check your session.'));}
if(owner.ok&&owner.value===true){
 if(staff.ok&&staff.value?.owner===true)add(lines,'المالك الأصلي: إدارة الجامعة والمواسم والتحديات ونشر النتائج وإصدار الشهادات بعد التحقق الثنائي.','Canonical owner: manage universities/seasons/challenges and publish results or awards after MFA.');
 else add(lines,'المالك الأصلي: الإدارة الحساسة تنتظر إثبات التحقق الثنائي.','Canonical owner: privileged controls require confirmed MFA.');
}
if(staff.ok){const v=staff.value;if(!v||typeof v.network_admin!=='boolean'||!Array.isArray(v.assignments)||v.assignments.length>100){failed=true}else{if(v.network_admin)add(lines,...roles.network_admin);for(const a of v.assignments){if(a?.active===true&&Object.hasOwn(roles,a.role)&&a.role!=='network_admin'&&uuid(a.team_id))add(lines,...roles[a.role])}}}
if(network.ok){const v=network.value;if(v?.affiliation&&text(v.affiliation.university)){add(lines,'الانتساب الجامعي الموثق: '+v.affiliation.university,'Verified university affiliation: '+v.affiliation.university);
 const a=v.appointment;if(a?.state==='active'&&Number.isFinite(Date.parse(a.starts_at))&&Date.parse(a.starts_at)<=Date.now()&&Date.parse(a.ends_at)>Date.now())add(lines,'تكليف ساري: سفير الجامعة؛ إدارة عضوية فريق جامعته وتعيين القائد والنائب وفق الموسم.','Active appointment: university ambassador; manage own-university membership and team leader/deputy appointment within the active season.');}else if(v?.affiliation===null)add(lines,'لا يوجد انتساب جامعي موثق حالياً.','No confirmed university affiliation yet.');else failed=true}
if(opts.ok){const seasons=opts.value?.mine_seasons;if(!Array.isArray(seasons)||seasons.length>50){failed=true}else for(const season of seasons.slice(0,10)){
 if(g!==gen||!isCurrent(s))return;if(!uuid(season?.season_id)||!text(season.title,180)){failed=true;continue}
 const m=await read('biomedapp_university_membership',{op:'mine',season_id:season.season_id});if(!m.ok)continue;const x=m.value;
 if(x===null)continue;if(x?.season_id!==season.season_id||!uuid(x.team_id)||!['member','pending','rejected','withdrawn'].includes(x.state)){failed=true;continue}
 if(x.state==='member'){
 const names=x.duty==='leader'?['رئيس الفريق (تنظيم مهام الفريق وتسجيل التحديات والمشاريع حسب الصلاحية)','Team leader (team tasks, challenge and project coordination as authorized)']:x.duty==='deputy'?['نائب الرئيس (الدور داخل الفريق وفق الصلاحيات)','Deputy (team-scoped duties as authorized)']:x.duty===null?['عضو الفريق (المهام والمشاركات الشخصية)','Team member (own tasks and contributions)']:null;
 if(names)add(lines,season.title+' — '+names[0],season.title+' — '+names[1]);else failed=true
 }
 }if(Array.isArray(seasons)&&seasons.length>10)add(lines,'للقائمة الكاملة افتح «فريقي الجامعي».','Open My university team for the full list.')}
if(challenge.ok){const x=challenge.value;if(!Array.isArray(x?.challenges)||x.challenges.length>100){failed=true}else if(x.challenges.some(c=>c?.can_judge===true&&uuid(c.id)))add(lines,'محكّم للتحديات المعينة فقط؛ لا تحكيم لمشروعات جامعتك.','Judge assigned challenges only; no judging your own university.')}
if(g!==gen||!isCurrent(s))return;
for(const x of [...new Set(lines)])list.append(el('li',x));status.textContent=failed?tr('تأكدت الصلاحيات المعروضة فقط. توجد حالة لم يمكن تأكيدها؛ حدّث قبل أي إجراء.','Only listed rights were confirmed. Some status could not be checked; refresh before acting.'):tr('قُرئت الصلاحيات من الخادم؛ الإذن النهائي لكل إجراء يثبته الخادم.','Server-read roles; each action is independently authorized by the server.');busy=false;refresh.disabled=false;
}
refresh.onclick=()=>{if(!busy)void load()};
window.addEventListener('biomed:account-language',()=>{h.textContent=tr('دوري وصلاحياتي','My role and permissions');refresh.textContent=tr('تحديث صلاحياتي','Refresh my permissions');if(!root.hidden&&!busy)void load()});clear();return{clear,load};
};
})();
