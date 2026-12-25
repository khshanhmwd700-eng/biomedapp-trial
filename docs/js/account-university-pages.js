(() => {
'use strict';
const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
const el=(tag,txt)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=String(txt);return n};
const tr=(a,b)=>document.documentElement.lang==='en'?b:a;
const kinds={announcement:['إعلان','Announcement'],meeting:['اجتماع','Meeting'],project:['تنسيق مشروع','Project coordination'],contribution:['مساهمة علمية','Scientific contribution'],report:['تقرير','Report'],complaint:['شكوى خاصة للمالك','Private complaint to owner'],advice:['توجيه أكاديمي','Academic advice']};
const states={open:['مفتوح','Open'],in_progress:['قيد العمل','In progress'],complete:['مكتمل','Complete'],cancelled:['ملغى','Cancelled']};
window.createBiomedUniversityPages=({getSession,isCurrent,verify})=>{
 const root=document.getElementById('aupage-root');if(!root)return null;
 let epoch=0,busy=false,teamId=null,uniId=null,owner=false,teams=[],universities=[],pendingPost=null,offices=new Map();
 const dashboard=el('div'),page=el('div'),status=el('p',tr('سجّل الدخول.','Sign in.'));status.setAttribute('role','status');
 const refresh=el('button',tr('تحديث صفحات الجامعات والفرق','Refresh university pages and teams'));refresh.type='button';
 const ts=el('select'),us=el('select');ts.setAttribute('aria-label',tr('الفريق','Team'));us.setAttribute('aria-label',tr('الجامعة','University'));
 const title=el('h2',tr('لوحة الفريق وصفحة الجامعة','Team dashboard and university page'));
 const shortcut=()=>document.querySelector('#role-dashboard a[data-role-target="aupage-root"]');
 function panelName(limited){const a=shortcut(),ar=limited?'دليل الجامعات العام':'لوحة الفريق وصفحة الجامعة',en=limited?'Public university directory':'Team dashboard and university page';title.textContent=tr(ar,en);if(a){a.dataset.shortcutAr=ar;a.dataset.shortcutEn=en;a.textContent=tr(ar,en);}}
 const pub=el('a',tr('دليل الجامعات العام','Public university directory'));pub.href='./universities.html';
 us.hidden=ts.hidden=true;root.append(title,pub,refresh,status,us,page,ts,dashboard);
 function clear(){root.hidden=true;epoch++;busy=false;owner=false;teams=[];universities=[];teamId=uniId=null;pendingPost=null;offices.clear();ts.replaceChildren();us.replaceChildren();ts.hidden=us.hidden=true;dashboard.replaceChildren();page.replaceChildren();status.textContent=tr('سجّل الدخول.','Sign in.');refresh.disabled=false}
 const current=(s,g)=>g===epoch&&isCurrent(s);
 async function rpc(s,g,fn,cmd){await verify(s);if(!current(s,g))throw Error();const r=await s.client.rpc(fn,{cmd});if(!current(s,g)||r.error||!r.data)throw Error();return r.data}
 const call=(s,g,c)=>rpc(s,g,'biomedapp_university_team_dashboard_v1',c);
 const pages=(s,g,c)=>rpc(s,g,'biomedapp_university_pages_v1',c);
 function say(x){status.textContent=x}
 function option(parent,value,text){const o=el('option',text);o.value=value;parent.append(o)}
 function labelled(parent,label,node){const l=el('label',label+' ');l.append(node);parent.append(l);return node}
 function action(parent,label,cb){const b=el('button',label);b.type='button';b.addEventListener('click',async()=>{if(busy)return;busy=true;b.disabled=true;try{await cb()}catch{say(tr('تعذّر تأكيد الإجراء. حدّث القراءة قبل إعادة المحاولة.','Action not confirmed; refresh before retrying.'))}finally{busy=false;b.disabled=false}});parent.append(b);return b}
 async function showPage(s,g,u){
  page.replaceChildren();if(!id(u))return;
  const row=universities.find(x=>x.id===u);if(!row)return;
  page.append(el('h3',row.name_ar));
  for(const office of offices.get(u)||[]){
   const role=office==='ambassador'?tr('سفير','Ambassador'):tr('رئيس فريق','Team president');
   action(page,tr('أوافق على نشر اسمي بصفتي ','Consent to publish my name as ')+role,async()=>{const r=await pages(s,g,{op:'name_consent',university_id:u,office,consent:true});if(r.state!=='consented')throw Error();say(tr('تأكيد الخادم لموافقة نشر اسمك: ','Server confirmed display consent: ')+r.display_name)});
   action(page,tr('سحب نشر اسمي بصفتي ','Withdraw public display as ')+role,async()=>{const r=await pages(s,g,{op:'name_withdraw',university_id:u,office});if(r.state!=='withdrawn')throw Error();say(tr('أكّد الخادم سحب الاسم.','Server confirmed withdrawal.'))});
  }
  if(!owner)return;
  const x=await pages(s,g,{op:'owner_profile',university_id:u});if(!Array.isArray(x.programs)||!Array.isArray(x.logos)||!Array.isArray(x.projects)||!Number.isInteger(x.revision))throw Error();
  const field=el('textarea');field.rows=4;field.value=x.programs.join('\n');labelled(page,tr('البرامج الموثقة، سطر لكل برنامج','Verified programs, one per line'),field);
  const contact=el('input');contact.type='url';contact.value=x.contact_url||'';labelled(page,tr('الموقع الرسمي على نطاق الجامعة','Official university website (same domain)'),contact);
  const logo=el('select');option(logo,'',tr('بدون شعار','No logo'));for(const item of x.logos)if(id(item.id))option(logo,item.id,item.attribution);logo.value=x.logo_id||'';labelled(page,tr('الشعار المرخص الموجود في سجل الخادم','Licensed logo in server registry'),logo);
  const ev=el('input');ev.maxLength=80;labelled(page,tr('مرجع توثيق البيانات والإذن','Data and permission evidence reference'),ev);
  action(page,tr('حفظ الصفحة الموثقة','Save verified page'),async()=>{const r=await pages(s,g,{op:'set_profile',university_id:u,revision:x.revision,programs:field.value.split('\n').map(v=>v.trim()).filter(Boolean),contact_url:contact.value.trim()||null,logo_id:logo.value||null,evidence_ref:ev.value.trim()});if(r.state!=='saved'||r.revision!==x.revision+1)throw Error();say(tr('أكّد الخادم حفظ الصفحة.','Server confirmed saved page.'));await showPage(s,g,u)});
  const gallery=el('details');page.append(gallery);gallery.append(el('summary',tr('إدارة معرض الصور المرخّصة (إعداد متقدم)','Manage licensed university gallery (advanced)')),el('p',tr('يجب أن تكون الصورة مدرجة مسبقاً بسجل الأصول المرخّصة. لا رفع للصور أو المستندات في هذه المرحلة.','Only already registered licensed assets can be published; no file upload in this stage.')));
  const revision=el('input');revision.type='number';revision.min='0';labelled(gallery,tr('رقم مراجعة المعرض الحالي (من سجل موثق)','Current gallery revision (from verified record)'),revision);
  const asset=el('input');asset.maxLength=36;labelled(gallery,tr('معرّف الأصل المرخّص','Licensed asset ID'),asset);
  const consent=el('input');consent.maxLength=80;labelled(gallery,tr('مرجع إذن النشر','Publication permission reference'),consent);
  const verified=el('input');verified.type='checkbox';labelled(gallery,tr('راجعت ترخيص الصورة والجامعة والمراجعة الحالية','Verified image license, university and current revision'),verified);
  for(const op of ['publish','withdraw'])action(gallery,op==='publish'?tr('نشر الصورة المسجلة','Publish registered photo'):tr('سحب الصورة المسجلة','Withdraw registered photo'),async()=>{
   const r0=Number(revision.value);if(!verified.checked||revision.value===''||!Number.isInteger(r0)||r0<0||r0>2147483646)throw Error();
   const cmd={op,university:u,revision:r0};if(op==='publish'){if(!id(asset.value.trim())||!/^[-A-Za-z0-9_]{6,80}$/.test(consent.value.trim()))throw Error();cmd.asset=asset.value.trim();cmd.consent_ref=consent.value.trim();}
   const receipt=await rpc(s,g,'biomedapp_university_gallery_v1',cmd);
   if(receipt.revision!==r0+1||receipt.state!==(op==='publish'?'published':'withdrawn'))throw Error();
   const readback=await rpc(s,g,'biomedapp_university_gallery_v1',{op:'read'});if(!Array.isArray(readback.universities))throw Error();
   revision.value=String(receipt.revision);verified.checked=false;say(tr('أكّد الخادم تحديث سجل المعرض.','Server confirmed gallery registry change.'));
  });
 }
 async function showTeam(s,g,t){
  dashboard.replaceChildren();if(!id(t))return;
  const x=await call(s,g,{op:'read',team_id:t});if(x.team_id!==t||!id(x.university_id)||!Array.isArray(x.can_post)||!Array.isArray(x.items))throw Error();
  dashboard.append(el('h3',x.title),el('p',tr('الأعضاء: ','Members: ')+x.member_count+' · '+tr('المهام المكتملة: ','Completed tasks: ')+x.tasks_completed+'/'+x.task_count));
  const currentTeam=document.getElementById('university-team');if(currentTeam&&!currentTeam.hidden){const old=el('a',tr('المهام والعضوية الحالية','Existing tasks and membership'));old.href='#university-team';dashboard.append(old);}
  dashboard.append(el('p',tr('هذه اللوحة للتنسيق فقط. رفع البحث الخاص عبر الحجر له شروط مستقلة، وربط الملفات وإقرارات الملكية والنشر لا يتم من هنا.','Coordination only. Private research uploads have separate quarantine gates; file links, ownership and publication are not performed here.')));
  const list=el('ul');for(const item of x.items){if(!id(item.id)||!Object.hasOwn(kinds,item.kind)||!Object.hasOwn(states,item.state)||typeof item.title!=='string'||typeof item.detail!=='string')continue;
   const li=el('li');li.append(el('strong',item.title+' · '+tr(...kinds[item.kind])+' · '+tr(...states[item.state])),el('p',item.detail));if(item.event_at)li.append(el('time',new Date(item.event_at).toLocaleString(document.documentElement.lang==='en'?'en':'ar-IQ')));
   if(item.can_update){const sel=el('select');for(const [k,v] of Object.entries(states))option(sel,k,tr(...v));sel.value=item.state;labelled(li,tr('الحالة التنظيمية','Coordination status'),sel);
    action(li,tr('تحديث الحالة','Update status'),async()=>{const r=await call(s,g,{op:'status',team_id:t,item_id:item.id,revision:item.revision,state:sel.value});if(r.id!==item.id||r.revision!==item.revision+1||r.state!==sel.value)throw Error();say(tr('أكّد الخادم تحديث الحالة.','Server confirmed status update.'));await showTeam(s,g,t)})}
   if(owner&&item.kind==='announcement'&&item.public_consent){const check=el('input');check.type='checkbox';labelled(li,tr('راجعت الإعلان ولا يحتوي بيانات شخصية غير مأذونة','Reviewed text; no unauthorized personal data'),check);action(li,tr('نشر الإعلان بصفحة الجامعة','Publish to university page'),async()=>{if(!check.checked)throw Error();const r=await pages(s,g,{op:'publish_news',university_id:x.university_id,item_id:item.id,reviewed_no_personal_data:true});if(r.state!=='published')throw Error();say(tr('أكّد الخادم نشر الخبر.','Server confirmed news publication.'))});action(li,tr('سحب الخبر العام','Withdraw public news'),async()=>{const r=await pages(s,g,{op:'withdraw_news',university_id:x.university_id,item_id:item.id});if(r.state!=='withdrawn')throw Error();say(tr('أكّد الخادم سحب الخبر.','Server confirmed news withdrawal.'))})}
   list.append(li);
  }dashboard.append(list);if(!x.items.length)dashboard.append(el('p',tr('لا سجلات متاحة للفريق.','No team records available.')));
  if(!x.can_post.length)return;
  const kind=el('select');for(const k of x.can_post)if(Object.hasOwn(kinds,k))option(kind,k,tr(...kinds[k]));labelled(dashboard,tr('نوع السجل','Record type'),kind);
  const input=el('input');input.maxLength=140;labelled(dashboard,tr('العنوان','Title'),input);
  const detail=el('textarea');detail.maxLength=1000;labelled(dashboard,tr('التفاصيل التنظيمية (بدون بيانات دخول أو مواد خاصة)','Coordination details (no credentials or private materials)'),detail);
  const when=el('input');when.type='datetime-local';const whenLabel=el('label',tr('موعد الاجتماع','Meeting time')+' ');whenLabel.append(when);dashboard.append(whenLabel);
  const consent=el('input');consent.type='checkbox';const consentLabel=el('label',tr('أوافق على مراجعة هذا الإعلان للنشر العام دون أسماء/بيانات خاصة','I consent to review this announcement for public publication without private details')+' ');consentLabel.append(consent);dashboard.append(consentLabel);
  const adjust=()=>{whenLabel.hidden=kind.value!=='meeting';consentLabel.hidden=kind.value!=='announcement'};kind.addEventListener('change',adjust);adjust();
  action(dashboard,tr('إضافة سجل','Add record'),async()=>{const payload={op:'post',team_id:t,kind:kind.value,title:input.value.trim(),detail:detail.value.trim(),event_at:kind.value==='meeting'&&when.value?new Date(when.value).toISOString():null,public_consent:kind.value==='announcement'&&consent.checked};
   const k=JSON.stringify(payload);if(!pendingPost||pendingPost.key!==k)pendingPost={key:k,request_id:crypto.randomUUID()};const r=await call(s,g,{...payload,request_id:pendingPost.request_id});if(!id(r.id)||r.state!=='recorded')throw Error();pendingPost=null;say(tr('أكّد الخادم تسجيله.','Server confirmed record.'));await showTeam(s,g,t)});
 }
 async function currentOffices(s,g){
  const result=new Map();try{
   const a=await rpc(s,g,'biomedapp_university_affiliation_v1',{op:'mine'});const u=a?.affiliation?.university_id;if(!id(u))return result;
   const roles=[];
   const n=await rpc(s,g,'biomedapp_university_network',{op:'mine'});if(n?.affiliation&&n.appointment?.state==='active'&&Date.parse(n.appointment.starts_at)<=Date.now()&&Date.parse(n.appointment.ends_at)>Date.now())roles.push('ambassador');
   const o=await rpc(s,g,'biomedapp_university_membership',{op:'options'});if(Array.isArray(o.mine_seasons))for(const season of o.mine_seasons.slice(0,50)){
    if(!id(season.season_id))continue;
    const m=await rpc(s,g,'biomedapp_university_membership',{op:'mine',season_id:season.season_id});if(m?.state==='member'&&m.duty==='leader'&&id(m.team_id)&&teams.some(t=>t.id===m.team_id)){
     const t=await call(s,g,{op:'read',team_id:m.team_id});if(t?.university_id===u){roles.push('leader');break;}
    }
   }
   if(current(s,g))result.set(u,roles);
  }catch{}return result;
 }
 async function load(){const s=getSession();if(!s)return;const g=++epoch;dashboard.replaceChildren();page.replaceChildren();us.hidden=ts.hidden=true;say(tr('جارٍ التحقق من الخادم…','Verifying with server…'));
 try{await verify(s);const own=await s.client.rpc('biomedapp_is_current_user_owner');if(!current(s,g))return;owner=!own.error&&own.data===true;if(owner){const aal=await s.client.auth.mfa.getAuthenticatorAssuranceLevel();if(!current(s,g))return;owner=!aal.error&&aal.data?.currentLevel==='aal2'}
 const [p,d]=await Promise.all([pages(s,g,{op:'catalog'}),call(s,g,{op:'options'})]);if(!Array.isArray(p.universities)||!Array.isArray(d.teams))throw Error();universities=p.universities;teams=d.teams;offices=await currentOffices(s,g);if(!current(s,g))return;us.replaceChildren();ts.replaceChildren();for(const row of universities)if(id(row.id)&&(owner||(offices.get(row.id)||[]).length))option(us,row.id,row.name_ar);for(const row of teams)if(id(row.id))option(ts,row.id,row.university+' · '+row.title);if(uniId&&[...us.options].some(x=>x.value===uniId))us.value=uniId;if(teamId&&[...ts.options].some(x=>x.value===teamId))ts.value=teamId;us.hidden=us.options.length===0;ts.hidden=ts.options.length===0;uniId=us.value;teamId=ts.value;await Promise.all([showPage(s,g,uniId),showTeam(s,g,teamId)]);if(current(s,g)){root.hidden=false;panelName(us.hidden&&ts.hidden);refresh.hidden=false;if(us.hidden&&ts.hidden)say(tr('يمكنك تصفح دليل الجامعات العام. لا توجد لوحة فريق أو صفحة إدارة مخوّلة لحسابك حالياً.','Browse the public university directory. No team dashboard or administrative page is authorized for your account yet.'));else if(ts.hidden)say(tr('صفحة الجامعة المخوّلة متاحة؛ لا يوجد فريق معتمد لحسابك حالياً.','Your authorized university page is available; no approved team dashboard yet.'));else say(tr('قُرئت الحالة من الخادم.','Server state read.'));}}catch{if(current(s,g)){dashboard.replaceChildren();page.replaceChildren();us.hidden=ts.hidden=true;root.hidden=false;panelName(true);refresh.hidden=false;say(tr('تعذّر تأكيد أدوات الفريق والصفحة. لا توجد صلاحيات إدارة مفتوحة؛ دليل الجامعات العام متاح.','Team/page tools could not be confirmed. No management permissions are open; the public directory is available.'))}}
 }
 clear();refresh.addEventListener('click',load);ts.addEventListener('change',()=>{teamId=ts.value;void load()});us.addEventListener('change',()=>{uniId=us.value;void load()});
 return {load,clear};
};
})();
