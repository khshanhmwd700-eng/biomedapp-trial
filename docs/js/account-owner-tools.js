/* Existing owner control operations exposed only after the live canonical owner/AAL2 server check. */
(()=>{'use strict';window.createBiomedOwnerTools=({getSession,isCurrent,verify,ownerFactorStatus,verifyOwnerFactor})=>{
 const e=id=>document.getElementById('owner-tools'+(id?'-'+id:'')),panel=e(''),body=e('body'),status=e('status');if(!panel||!body||!status)return null;
 let gen=0,busy=false,wantsDirectory=new URLSearchParams(location.search).get('members')==='1',openDirectory=null;const shortcut=e('shortcut');
 const tr=(ar,en)=>document.documentElement.lang?.startsWith('en')?en:ar, live=(s,g)=>isCurrent(s)&&g===gen;
 const say=(ar,en)=>status.textContent=tr(ar,en), node=(p,t,text)=>{const n=document.createElement(t);if(text!==undefined)n.textContent=text;p.append(n);return n;};
 const button=(p,ar,en,fn)=>{const b=node(p,'button',tr(ar,en));b.type='button';b.addEventListener('click',fn);return b;};
 const input=(p,ar,en,type='text')=>{const n=node(node(p,'label',tr(ar,en)),'input');n.type=type;return n;};
 const select=(p,ar,en,opts)=>{const n=node(node(p,'label',tr(ar,en)),'select');for(const [key,label] of opts){const o=node(n,'option',label);o.value=key;}return n;};
 const group=(ar,en)=>{const x=node(body,'details');node(x,'summary',tr(ar,en));return x;};
 const clear=()=>{gen++;busy=false;openDirectory=null;body.replaceChildren();status.textContent='';panel.hidden=true;if(shortcut)shortcut.hidden=true;};
 async function rpc(s,g,fn,cmd){await verify(s);if(!live(s,g))throw Error();const r=await s.client.rpc(fn,{cmd});if(r.error||!live(s,g))throw Error();await verify(s);if(!live(s,g))throw Error();return r.data;}
 const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x);
 const rankOpts=[['student','طالب'],['contributor','مساهم'],['reviewer','مراجع علمي'],['editor','محرر'],['content_manager','مدير المحتوى'],['super_admin','المدير الرئيسي']];
 const sections=['الرئيسية','المدينة الطبية','المختبرات','المكتبة','الأكاديمية','حقيبة الطالب','شبكة الجامعات','المشاريع','المسار المهني','المجتمع','الإدارة','','الأجهزة','الأطراف','أقسام التخصص'].map((v,i)=>[String(i),v]).filter(x=>x[1]);
 const permissions=[['view','عرض'],['add','إضافة'],['edit','تعديل'],['delete','حذف'],['publish','نشر'],['review','مراجعة'],['approve','اعتماد'],['manage','إدارة']];
 function validList(d){return d&&['members','roles','rules','assignments','teams','universities'].every(k=>Array.isArray(d[k]))&&d.members.every(m=>uuid(m.id)&&typeof m.name==='string'&&rankOpts.some(x=>x[0]===m.role)&&typeof m.active==='boolean')&&d.roles.every(m=>uuid(m.id)&&typeof m.label==='string')&&d.teams.every(m=>uuid(m.id)&&typeof m.name==='string')&&d.universities.every(m=>uuid(m.id)&&typeof m.name==='string');}
 async function load(){const s=getSession();if(!s||busy)return;clear();const g=gen;busy=true;
  try{const f=await ownerFactorStatus(s);if(!live(s,g)||f.owner!==true)return;panel.hidden=false;if(shortcut)shortcut.hidden=false;if(wantsDirectory){document.getElementById('oa-tab-profile')?.click();panel.scrollIntoView({block:'start'});}const a=await s.client.auth.mfa.getAuthenticatorAssuranceLevel();if(!live(s,g)||a.error)throw Error();
   if(a.data?.currentLevel!=='aal2'){
    say('المالك الأصلي مؤكّد. أدخل رمز المصادقة مرة واحدة لهذه الجلسة المحفوظة.','Canonical owner verified. Enter your authenticator code once for this saved session.');
    if(!f.verified.length){node(body,'p',tr('أكمل إعداد التحقق الثنائي في قسم ملكية المشاريع ثم حدّث الصلاحيات.','Set up two-factor authentication in Project ownership, then refresh.'));return;}
    const fac=select(body,'عامل التحقق','Authenticator',f.verified.map((id,i)=>[id,tr('تطبيق التحقق ','Authenticator ')+(i+1)]));
    const code=input(body,'رمز تطبيق المصادقة (٦ أرقام)','Six-digit authenticator code','password');code.inputMode='numeric';code.autocomplete='one-time-code';code.maxLength=6;
    button(body,'تحقق وافتح الإدارة','Verify and open administration',async()=>{if(busy||!live(s,g)||!f.verified.includes(fac.value)||!/^\d{6}$/.test(code.value))return;const v=code.value;code.value='';busy=true;try{if(!await verifyOwnerFactor(s,fac.value,v)||!live(s,g))throw Error();busy=false;await load();}catch{if(live(s,g))say('لم يتأكد الرمز. حاول بالرمز الحالي.','Code not confirmed. Try the current code.');}finally{if(live(s,g))busy=false;}});return;
   }
   const d=await rpc(s,g,'bio_control',{op:'list'});if(!validList(d))throw Error();if(!live(s,g))return;render(s,g,d);say('جلسة المالك مؤكدة. لا تحتاج رمزاً جديداً ما دامت هذه الجلسة محفوظة.','Owner session verified. No new code is needed while this session is retained.');
  }catch{if(live(s,g)){body.replaceChildren();if(!panel.hidden)say('تعذر تأكيد صلاحيات الإدارة. لم تُفتح أي أداة.','Administration access not confirmed. No tools opened.');}}
  finally{if(live(s,g))busy=false;}
 }
 function render(s,g,d){body.replaceChildren();
  const change=async cmd=>{if(busy||!live(s,g)||!window.confirm(tr('تأكيد حفظ التغيير الإداري المحدد؟','Confirm this administration change?')))return;busy=true;
   try{const r=await rpc(s,g,'bio_control',cmd);if(r?.ok!==true)throw Error();const fresh=await rpc(s,g,'bio_control',{op:'list'});if(!validList(fresh))throw Error();if(!live(s,g))return;render(s,g,fresh);say('حُفظ القرار وتأكدت القائمة من الخادم.','Change saved and confirmed by the server.');}
   catch{if(live(s,g))say('لم يتأكد التغيير. حدّث الصلاحيات قبل تكراره.','Change not confirmed. Refresh before retrying.');}finally{if(live(s,g))busy=false;}
  };
  const directory=group('جميع المسجلين في الموسوعة','All registered accounts');directory.open=true;directory.id='owner-member-directory';
  node(directory,'p',tr('سجل خاص بالمالك فقط، يعرض بيانات الحساب الأساسية؛ لا يعرض كلمات المرور أو محتويات الأعضاء الخاصة.','Owner-only directory of basic account information; no passwords or private member content.'));
  const search=input(directory,'ابحث بالاسم أو البريد','Search by name or email');search.maxLength=100;search.autocomplete='off';
  const directoryStatus=node(directory,'p','');directoryStatus.setAttribute('role','status');
  const results=node(directory,'div');results.className='owner-member-directory';let dirBusy=false,offset=0,query='',total=0;
  const rankLabels=Object.fromEntries([...rankOpts,['owner','المالك الأصلي']]);
  const states={active:['مفعّل','Active'],suspended:['موقوف','Suspended'],pending_confirmation:['بانتظار تأكيد البريد','Email pending'],profile_pending:['الملف لم يكتمل','Profile pending']};
  const pageSize=25;
  async function fetchDirectory(off,q){
   if(dirBusy||!live(s,g)||!directory.isConnected)return;dirBusy=true;results.replaceChildren();directoryStatus.textContent=tr('جارٍ قراءة الحسابات من الخادم…','Reading accounts from server…');
   prev.disabled=next.disabled=show.disabled=true;
   try{const r=await rpc(s,g,'biomedapp_owner_member_directory_v1',{op:'list',offset:off,limit:pageSize,query:q});
    if(!live(s,g)||!directory.isConnected)return;
    const valid=r&&Number.isInteger(r.total)&&r.total>=0&&Number.isInteger(r.filtered)&&r.filtered>=0&&r.filtered<=r.total&&r.offset===off&&Array.isArray(r.members)&&r.members.length<=pageSize&&r.members.every(m=>Object.keys(m).sort().join()==='confirmed,email,joined,name,role,state'&&typeof m.name==='string'&&typeof m.email==='string'&&typeof m.role==='string'&&typeof m.confirmed==='boolean'&&Object.hasOwn(states,m.state)&&(m.joined===null||typeof m.joined==='string'));
    if(!valid)throw Error();offset=off;query=q;total=r.filtered;directoryStatus.textContent=tr('إجمالي المسجلين: ','Total registered: ')+r.total+tr(' • نتائج البحث: ',' • Matching: ')+r.filtered;
    for(const m of r.members){const card=node(results,'article');card.className='owner-member-card';node(card,'h4',m.name||tr('الملف غير مكتمل','Profile incomplete'));const mail=node(card,'p',m.email||tr('لا بريد مسجل','No email'));mail.dir='ltr';mail.className='member-directory-mail';
     node(card,'p',tr('الرتبة: ','Rank: ')+(document.documentElement.lang?.startsWith('en')?(m.role||'Unassigned'):(rankLabels[m.role]||'غير محددة')));
     node(card,'p',tr('الحالة: ','Status: ')+tr(...states[m.state])+' • '+(m.confirmed?tr('البريد مؤكد','Email confirmed'):tr('البريد غير مؤكد','Email not confirmed')));
     const date=m.joined&&new Date(m.joined);node(card,'p',tr('تاريخ التسجيل: ','Registered: ')+(date&&Number.isFinite(date.getTime())?date.toLocaleDateString(document.documentElement.lang?.startsWith('en')?'en-GB':'ar-IQ'):'—'));
    }
    if(!r.members.length)node(results,'p',tr('لا توجد نتائج مطابقة.','No matching results.'));
   }catch{if(live(s,g)&&directory.isConnected){results.replaceChildren();offset=0;total=0;directoryStatus.textContent=tr('تعذر تأكيد سجل الحسابات. تحقق من جلسة المالك ثم حدّث.','Account directory could not be verified. Check owner session and refresh.');}}
   finally{if(live(s,g)&&directory.isConnected){dirBusy=false;show.disabled=false;prev.disabled=offset===0;next.disabled=offset+pageSize>=total;}}
  }
  const show=button(directory,'عرض الحسابات / بحث','Show accounts / search',()=>fetchDirectory(0,search.value.trim()));
  const prev=button(directory,'السابق','Previous',()=>fetchDirectory(Math.max(0,offset-pageSize),query));prev.disabled=true;
  const next=button(directory,'التالي','Next',()=>fetchDirectory(offset+pageSize,query));next.disabled=true;
  search.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();void fetchDirectory(0,search.value.trim());}});
  openDirectory=()=>{if(!live(s,g))return;document.getElementById('oa-tab-profile')?.click();directory.open=true;directory.scrollIntoView({block:'start'});void fetchDirectory(0,search.value.trim());};
  if(wantsDirectory){wantsDirectory=false;openDirectory();}
  const members=d.members.map(x=>[x.id,x.name+' • '+x.role]),roles=d.roles.map(x=>[x.id,x.label]);
  const account=group('حالة الحساب والرتبة الأساسية','Account status and rank');account.id='owner-tools-account';
  if(members.length){const target=select(account,'العضو','Member',members),rank=select(account,'الرتبة','Rank',rankOpts),active=input(account,'الحساب مفعّل','Account active','checkbox');
   const update=()=>{const x=d.members.find(m=>m.id===target.value);if(x){rank.value=x.role;active.checked=x.active;}};target.addEventListener('change',update);update();
   button(account,'حفظ حالة الحساب','Save account status',()=>change({op:'account',target:target.value,role:rank.value,active:active.checked}));}
  const custom=group('الرتب المخصصة','Custom ranks'),label=input(custom,'اسم الرتبة','Rank name');custom.id='owner-tools-custom';label.maxLength=64;
  button(custom,'إنشاء رتبة','Create rank',()=>change({op:'create',label:label.value.trim()}));
  if(roles.length){const rank=select(custom,'الرتبة','Rank',roles);button(custom,'تغيير الاسم','Rename',()=>change({op:'rename',role_id:rank.value,label:label.value.trim()}));button(custom,'حذف الرتبة','Remove rank',()=>change({op:'drop',role_id:rank.value}));
   if(members.length){const m=select(custom,'العضو','Member',members);button(custom,'إسناد الرتبة','Assign rank',()=>change({op:'assign',target:m.value,role_id:rank.value}));button(custom,'سحب الرتبة','Withdraw rank',()=>change({op:'unassign',target:m.value,role_id:rank.value}));}}
  const access=group('صلاحيات المحتوى حسب القسم','Section permissions'),scope=select(access,'تطبيق على','Apply to',[['member','عضو'],['role','رتبة'],['team','فريق'],['university','جامعة']]),pane=node(access,'div');access.id='owner-tools-access';
  const configure=()=>{pane.replaceChildren();const opts={member:members,role:roles,team:d.teams.map(x=>[x.id,x.name]),university:d.universities.map(x=>[x.id,x.name])}[scope.value];if(!opts?.length){node(pane,'p',tr('لا توجد عناصر معتمدة.','No approved items.'));return;}
   const target=select(pane,'الجهة','Target',opts),section=select(pane,'القسم','Section',sections),fields={};for(const [key,label] of permissions)fields[key]=select(pane,label,key,[['','موروث'],['true','سماح'],['false','منع']]);
   const expires=input(pane,'تاريخ انتهاء الصلاحية (اختياري)','Expiry (optional)','datetime-local');const hydrate=()=>{const r=d.rules.find(x=>x.scope===scope.value&&x.subject===target.value&&x.section===section.value);for(const [key,field] of Object.entries(fields))field.value=String(r?.rights?.[key]??'');const date=r?.expires&&new Date(r.expires);expires.value=date&&Number.isFinite(date.getTime())?new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16):'';};target.addEventListener('change',hydrate);section.addEventListener('change',hydrate);hydrate();const args=()=>({scope:scope.value,target:target.value,section:section.value});
   button(pane,'تطبيق الصلاحيات','Apply permissions',()=>{const rights=Object.fromEntries(Object.entries(fields).filter(([,v])=>v.value).map(([key,v])=>[key,v.value==='true']));if(!Object.keys(rights).length)return say('حدد صلاحية واحدة أو ألغِ التخصيص.','Select a permission or clear the rule.');return change({op:'rule',...args(),rights,expires:expires.value?new Date(expires.value).toISOString():null});});button(pane,'إلغاء التخصيص','Clear custom rule',()=>change({op:'clear',...args()}));};scope.addEventListener('change',configure);configure();
  const ticker=group('آخر الأخبار والإعلانات','Latest news and announcements');ticker.id='owner-tools-ticker';void (async()=>{try{const r=await rpc(s,g,'biomedapp_home_ticker_v1',{op:'read'});if(!Number.isInteger(r?.revision)||typeof r.text!=='string'||!live(s,g)||!ticker.isConnected)return;let rev=r.revision;const text=node(node(ticker,'label',tr('النص العام','Public text')),'textarea');text.maxLength=460;text.value=r.text;button(ticker,'نشر الخبر علناً للزوار والأعضاء','Publish news publicly to visitors and members',async()=>{if(busy||!live(s,g)||!ticker.isConnected||!window.confirm(tr('سيظهر النص علناً لكل زائر، حتى بدون حساب. هل تؤكد النشر؟','This text will be public even to visitors without an account. Publish publicly?')))return;busy=true;try{const out=await rpc(s,g,'biomedapp_home_ticker_v1',{op:'publish_public',expected_revision:rev,text:text.value.trim()});const read=await rpc(s,g,'biomedapp_home_ticker_v1',{op:'read'});if(out?.revision!==rev+1||read?.revision!==out.revision||read.text!==text.value.trim())throw Error();rev=read.revision;say('نُشر الخبر وتأكدت قراءته من الخادم.','News published and confirmed from the server.');}catch{if(live(s,g))say('لم يتأكد النشر. حدّث الصلاحيات قبل المحاولة.','Publication not confirmed. Refresh before retrying.');}finally{if(live(s,g))busy=false;}});}catch{if(live(s,g)&&ticker.isConnected)node(ticker,'p',tr('الأخبار غير متاحة حالياً.','News unavailable.'));}})();
 }
 shortcut?.addEventListener('click',()=>{if(shortcut.hidden)return;document.getElementById('oa-tab-profile')?.click();if(openDirectory){openDirectory();return;}wantsDirectory=true;panel.scrollIntoView({block:'start'});if(!busy&&!body.children.length)void load();});
 e('refresh').addEventListener('click',load);clear();return {load,clear};
};})();
