/* Existing owner control operations exposed only after the live canonical owner/AAL2 server check. */
(()=>{'use strict';window.createBiomedOwnerTools=({getSession,isCurrent,verify,ownerFactorStatus,verifyOwnerFactor,enrollOwnerFactor,cancelOwnerPending})=>{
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
    if(!f.verified.length){
     node(body,'h3',tr('حماية حساب المالك','Owner account security'));
     node(body,'p',tr('هذه لوحة إعداد تحقق المالك. لا تُفتح أدوات الإدارة حتى يتحقق الخادم من تطبيق المصادقة.','Set up the owner authenticator here. Administrative tools remain closed until server verification.'));
     if(f.pending.length){
      node(body,'p',tr('هناك إعداد غير مكتمل. ألغِ الإعداد غير المتحقق فقط، ثم أنشئ إعداداً جديداً. لا تُحذف عوامل تحقق فعالة.','An unfinished enrollment exists. Cancel only the unverified enrollment, then start a new one. Verified factors are never removed.'));
      const pending=select(body,'الإعداد غير المكتمل','Unverified enrollment',f.pending.map((id,i)=>[id,tr('إعداد غير مكتمل ','Pending setup ')+(i+1)]));
      button(body,'إلغاء الإعداد غير المكتمل','Cancel unverified setup',async()=>{if(busy||!live(s,g)||!f.pending.includes(pending.value)||!confirm(tr('إلغاء هذا الإعداد غير المتحقق فقط؟','Cancel only this unverified setup?')))return;busy=true;try{if(!await cancelOwnerPending(s,pending.value)||!live(s,g))throw Error();busy=false;await load();}catch{if(live(s,g))say('لم يتأكد الإلغاء. حدّث حالة الحساب.','Cancellation not confirmed. Refresh account state.');}finally{if(live(s,g))busy=false;}});
     }else if(typeof enrollOwnerFactor==='function'){
      button(body,'إعداد تطبيق المصادقة','Set up authenticator',async()=>{
       if(busy||!live(s,g)||!confirm(tr('إنشاء إعداد تحقق جديد للمالك؟','Create a new owner verification setup?')))return;
       busy=true;try{
        const result=await enrollOwnerFactor(s);if(!live(s,g)||!uuid(result?.id)||!result?.secret)throw Error();
        body.replaceChildren();node(body,'h3',tr('ربط تطبيق المصادقة','Connect authenticator'));
        node(body,'p',tr('امسح QR بجهاز آخر أو انسخ المفتاح يدوياً إلى تطبيق المصادقة. لا ترسل المفتاح لأي شخص.','Scan the QR on another device or enter the key in your authenticator. Do not share the key.'));
        if(result.qr){const img=node(body,'img');img.src=result.qr;img.alt=tr('رمز ربط تطبيق المصادقة','Authenticator setup QR');img.width=172;img.height=172;}
        const key=node(body,'code',result.secret);key.dir='ltr';key.className='owner-security-key';
        const code=input(body,'رمز التطبيق (٦ أرقام)','Authenticator code (6 digits)','password');code.inputMode='numeric';code.autocomplete='one-time-code';code.maxLength=6;
        button(body,'تحقق وأغلق إعداد المفتاح','Verify and finish setup',async()=>{if(busy||!live(s,g)||!/^\d{6}$/.test(code.value))return;const v=code.value;code.value='';busy=true;try{if(!await verifyOwnerFactor(s,result.id,v)||!live(s,g))throw Error();key.textContent='';body.replaceChildren();busy=false;await load();}catch{if(live(s,g))say('لم يتأكد الرمز. أدخل الرمز الحالي.','Code not confirmed. Enter the current code.');}finally{if(live(s,g))busy=false;}});
        say('أكمل التحقق من تطبيقك لتفعيل حماية المالك.','Complete the authenticator verification to protect the owner.');
       }catch{if(live(s,g))say('تعذر إنشاء الإعداد. حدّث الحالة قبل المحاولة.','Could not create setup. Refresh state before retrying.');}finally{if(live(s,g))busy=false;}
      });
     }
     return;
    }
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
  const directory=group('جميع أعضاء الموسوعة • الإدارة المباشرة','All members • direct administration');directory.open=true;directory.id='owner-tools-account';
  node(directory,'p',tr('تظهر الحسابات مباشرة، وتستطيع تغيير رتبة أو إيقاف عضو من بطاقته. الأرشفة تحفظ الحساب والبيانات وتمنع الدخول حتى الاسترجاع.','Accounts appear directly. Change rank or suspend from each card. Archiving retains the account and data and blocks access until restored.'));
  const summary=node(directory,'div');summary.className='member-rank-summary';
  const search=input(directory,'ابحث بالاسم أو البريد','Search by name or email');search.maxLength=100;search.autocomplete='off';
  const directoryStatus=node(directory,'p','');directoryStatus.setAttribute('role','status');
  const results=node(directory,'div');results.id='owner-member-directory';results.className='owner-member-directory';let dirBusy=false,actionBusy=false,offset=0,query='',total=0,lastRows=[];
  const rankLabels=Object.fromEntries([...rankOpts,['owner','المالك الأصلي']]);
  const states={active:['مفعّل','Active'],suspended:['موقوف','Suspended'],archived:['مؤرشف – محظور الدخول','Archived – access blocked'],pending_confirmation:['بانتظار تأكيد البريد','Email pending'],profile_pending:['الملف لم يكتمل','Profile pending']};
  const actionLabels={rank:['تغيير الرتبة','Change rank'],suspend:['إيقاف الحساب','Suspend account'],resume:['إعادة تفعيل الحساب','Reactivate account'],archive:['حذف الحساب (أرشفة قابلة للاسترجاع)','Archive account (reversible)'],unarchive:['استرجاع الحساب من الأرشيف','Restore archived account']};
  const pageSize=25;
  async function manage(m,op,role=m.role){
   if(actionBusy||dirBusy||busy||!m.manageable||!live(s,g)||!directory.isConnected)return;
   const label=tr(...actionLabels[op]);const desc=op==='archive'?tr('سيمنع دخول الحساب ويحفظ كل بياناته، وتستطيع استرجاعه.','Access will be blocked and all data retained for restoration.'):op==='rank'?tr('الرتبة الجديدة: ','New rank: ')+(rankLabels[role]||role)+(m.role==='student'&&role!=='student'?tr('\nتنبيه: مسار رفع البحث قد يبقى متاحاً للطالب المرقّى إلى مساهم أو مراجع أو محرر أو مدير محتوى، بعد تحقق انتسابه وأثر ترقيته من الخادم؛ بعض أدوات ملكية المشاريع لا تزال مقيدة برتبة الطالب.','\nWarning: research eligibility may be retained for verified, auditable students promoted to contributor, reviewer, editor or content manager; some project ownership tools remain restricted to the student rank.'): ''):'';
   if(!window.confirm(label+'\n'+(m.name||m.email)+'\n'+m.email+'\n'+desc))return;
   actionBusy=true;directoryStatus.textContent=tr('جارٍ تأكيد القرار المحدد…','Confirming the selected action…');
   try{
    const expected={op,target:m.id,expected_role:m.role,expected_active:m.account_active,expected_archived:m.archived,role};
    const r=await rpc(s,g,'biomedapp_owner_member_manage_v1',expected);
    const expectedActive=op==='suspend'||op==='archive'?false:op==='resume'?true:op==='unarchive'?m.archive_was_active&&m.confirmed:m.account_active;
    const expectedArchived=op==='archive'||m.archived&&op!=='unarchive';
    if(r?.ok!==true||r.id!==m.id||r.role!==role||r.account_active!==expectedActive||r.archived!==expectedArchived)throw Error();
    if(!await fetchDirectory(offset,query))throw Error();
    const readback=lastRows.find(x=>x.id===m.id);if(!readback||readback.role!==role||readback.account_active!==expectedActive||readback.archived!==expectedArchived)throw Error();
    directoryStatus.textContent=tr('حُفظت العملية وتأكد سجل العضو من الخادم.','Saved and confirmed in the member directory.');
   }catch{if(live(s,g)&&directory.isConnected)directoryStatus.textContent=tr('لم يتأكد القرار. حدّث القائمة قبل تكراره.','Action not confirmed. Refresh the list before retrying.');}
   finally{if(live(s,g)&&directory.isConnected)actionBusy=false;}
  }
  function rankSummary(counts){
   summary.replaceChildren();node(summary,'h3',tr('جدول الرتب','Rank table'));const table=node(summary,'div');table.className='member-rank-grid';
   for(const [key,ar] of [...rankOpts,['owner','المالك الأصلي'],['','غير محددة']]){const card=node(table,'div');node(card,'span',document.documentElement.lang?.startsWith('en')?(key||'Unassigned'):ar);node(card,'strong',String(counts[key]||0));}
  }
  async function fetchDirectory(off,q){
   if(dirBusy||!live(s,g)||!directory.isConnected)return false;dirBusy=true;lastRows=[];results.replaceChildren();summary.replaceChildren();directoryStatus.textContent=tr('جارٍ قراءة الحسابات من الخادم…','Reading accounts from server…');
   prev.disabled=next.disabled=show.disabled=true;
   try{const r=await rpc(s,g,'biomedapp_owner_member_directory_v2',{op:'list',offset:off,limit:pageSize,query:q});
    if(!live(s,g)||!directory.isConnected)return false;
    const valid=r&&Number.isInteger(r.total)&&r.total>=0&&Number.isInteger(r.filtered)&&r.filtered>=0&&r.filtered<=r.total&&r.offset===off&&r.rank_counts&&typeof r.rank_counts==='object'&&!Array.isArray(r.rank_counts)&&Object.entries(r.rank_counts).every(([k,v])=>(k===''||Object.hasOwn(rankLabels,k))&&Number.isInteger(v)&&v>=0)&&Object.values(r.rank_counts).reduce((a,b)=>a+b,0)===r.total&&Array.isArray(r.members)&&r.members.length<=pageSize&&r.members.every(m=>Object.keys(m).sort().join()==='account_active,archive_was_active,archived,confirmed,email,id,joined,manageable,name,role,state'&&uuid(m.id)&&typeof m.name==='string'&&typeof m.email==='string'&&typeof m.role==='string'&&typeof m.confirmed==='boolean'&&typeof m.manageable==='boolean'&&typeof m.account_active==='boolean'&&typeof m.archived==='boolean'&&typeof m.archive_was_active==='boolean'&&Object.hasOwn(states,m.state)&&(m.joined===null||typeof m.joined==='string'));
    if(!valid)throw Error();offset=off;query=q;total=r.filtered;lastRows=r.members;rankSummary(r.rank_counts);directoryStatus.textContent=tr('إجمالي المسجلين: ','Total registered: ')+r.total+tr(' • نتائج البحث: ',' • Matching: ')+r.filtered;
    for(const m of r.members){const card=node(results,'article');card.className='owner-member-card';node(card,'h4',m.name||tr('الملف غير مكتمل','Profile incomplete'));const mail=node(card,'p',m.email||tr('لا بريد مسجل','No email'));mail.dir='ltr';mail.className='member-directory-mail';
     node(card,'p',tr('الرتبة: ','Rank: ')+(document.documentElement.lang?.startsWith('en')?(m.role||'Unassigned'):(rankLabels[m.role]||'غير محددة')));
     node(card,'p',tr('الحالة: ','Status: ')+tr(...states[m.state])+' • '+(m.confirmed?tr('البريد مؤكد','Email confirmed'):tr('البريد غير مؤكد','Email not confirmed')));
     const date=m.joined&&new Date(m.joined);node(card,'p',tr('تاريخ التسجيل: ','Registered: ')+(date&&Number.isFinite(date.getTime())?date.toLocaleDateString(document.documentElement.lang?.startsWith('en')?'en-GB':'ar-IQ'):'—'));
     if(!m.manageable){node(card,'p',m.role==='owner'?tr('حساب المالك محمي ولا يمكن تعديله أو أرشفته.','Protected owner account; no modification or archive.') :tr('إجراءات هذا الحساب غير متاحة حالياً.','Account actions are unavailable.'));continue;}
     const actions=node(card,'div');actions.className='member-card-actions';
     if(m.archived){button(actions,...actionLabels.unarchive,()=>manage(m,'unarchive'));continue;}
     if(m.confirmed){const rank=select(actions,'اختر الرتبة','Choose rank',rankOpts.map(([key,ar])=>[key,document.documentElement.lang?.startsWith('en')?key:ar]));rank.value=m.role;const apply=button(actions,'إعطاء الرتبة','Assign rank',()=>{if(rank.value!==m.role&&rankOpts.some(x=>x[0]===rank.value))void manage(m,'rank',rank.value);});apply.disabled=true;rank.addEventListener('change',()=>{apply.disabled=rank.value===m.role;});}
     if(m.account_active)button(actions,...actionLabels.suspend,()=>manage(m,'suspend'));else if(m.confirmed)button(actions,...actionLabels.resume,()=>manage(m,'resume'));
     const archive=button(actions,...actionLabels.archive,()=>manage(m,'archive'));archive.className='member-archive-action';
     if(m.confirmed&&d.roles.length){const custom=select(actions,'رتبة مخصصة','Custom rank',d.roles.map(r=>[r.id,r.label]));button(actions,'إسناد رتبة مخصصة','Assign custom rank',()=>change({op:'assign',target:m.id,role_id:custom.value}));button(actions,'سحب رتبة مخصصة','Withdraw custom rank',()=>change({op:'unassign',target:m.id,role_id:custom.value}));}
    }
    if(!r.members.length)node(results,'p',tr('لا توجد نتائج مطابقة.','No matching results.'));
    return true;
   }catch{if(live(s,g)&&directory.isConnected){lastRows=[];results.replaceChildren();summary.replaceChildren();offset=0;total=0;directoryStatus.textContent=tr('تعذر تأكيد سجل الحسابات. تحقق من جلسة المالك ثم حدّث.','Account directory could not be verified. Check owner session and refresh.');}return false;}
   finally{if(live(s,g)&&directory.isConnected){dirBusy=false;show.disabled=false;prev.disabled=offset===0;next.disabled=offset+pageSize>=total;}}
  }
  const show=button(directory,'تحديث / بحث','Refresh / search',()=>{if(!actionBusy)void fetchDirectory(0,search.value.trim());});
  const prev=button(directory,'السابق','Previous',()=>{if(!actionBusy)void fetchDirectory(Math.max(0,offset-pageSize),query);});prev.disabled=true;
  const next=button(directory,'التالي','Next',()=>{if(!actionBusy)void fetchDirectory(offset+pageSize,query);});next.disabled=true;
  search.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();if(!actionBusy)void fetchDirectory(0,search.value.trim());}});
  openDirectory=()=>{if(!live(s,g))return;document.getElementById('oa-tab-profile')?.click();directory.open=true;directory.scrollIntoView({block:'start'});if(!dirBusy&&!actionBusy&&!lastRows.length)void fetchDirectory(0,search.value.trim());};
  if(wantsDirectory){wantsDirectory=false;openDirectory();}else void fetchDirectory(0,'');
  const members=d.members.map(x=>[x.id,x.name+' • '+x.role]),roles=d.roles.map(x=>[x.id,x.label]);
  const custom=group('الرتب المخصصة','Custom ranks'),label=input(custom,'اسم الرتبة','Rank name');custom.id='owner-tools-custom';label.maxLength=64;
  button(custom,'إنشاء رتبة','Create rank',()=>change({op:'create',label:label.value.trim()}));
  if(roles.length){const rank=select(custom,'الرتبة','Rank',roles);button(custom,'تغيير الاسم','Rename',()=>change({op:'rename',role_id:rank.value,label:label.value.trim()}));button(custom,'حذف الرتبة','Remove rank',()=>change({op:'drop',role_id:rank.value}));
   node(custom,'p',tr('إسناد الرتبة المخصصة وسحبها من بطاقة العضو في قائمة الأعضاء.','Assign or withdraw custom ranks from the member card in the directory.'));}
  const access=group('صلاحيات المحتوى حسب القسم','Section permissions'),scope=select(access,'تطبيق على','Apply to',[['member','عضو'],['role','رتبة'],['team','فريق'],['university','جامعة']]),pane=node(access,'div');access.id='owner-tools-access';
  const configure=()=>{pane.replaceChildren();const opts={member:members,role:roles,team:d.teams.map(x=>[x.id,x.name]),university:d.universities.map(x=>[x.id,x.name])}[scope.value];if(!opts?.length){node(pane,'p',tr('لا توجد عناصر معتمدة.','No approved items.'));return;}
   const target=select(pane,'الجهة','Target',opts),section=select(pane,'القسم','Section',sections),fields={};for(const [key,label] of permissions)fields[key]=select(pane,label,key,[['','موروث'],['true','سماح'],['false','منع']]);
   const expires=input(pane,'تاريخ انتهاء الصلاحية (اختياري)','Expiry (optional)','datetime-local');const hydrate=()=>{const r=d.rules.find(x=>x.scope===scope.value&&x.subject===target.value&&x.section===section.value);for(const [key,field] of Object.entries(fields))field.value=String(r?.rights?.[key]??'');const date=r?.expires&&new Date(r.expires);expires.value=date&&Number.isFinite(date.getTime())?new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16):'';};target.addEventListener('change',hydrate);section.addEventListener('change',hydrate);hydrate();const args=()=>({scope:scope.value,target:target.value,section:section.value});
   button(pane,'تطبيق الصلاحيات','Apply permissions',()=>{const rights=Object.fromEntries(Object.entries(fields).filter(([,v])=>v.value).map(([key,v])=>[key,v.value==='true']));if(!Object.keys(rights).length)return say('حدد صلاحية واحدة أو ألغِ التخصيص.','Select a permission or clear the rule.');return change({op:'rule',...args(),rights,expires:expires.value?new Date(expires.value).toISOString():null});});button(pane,'إلغاء التخصيص','Clear custom rule',()=>change({op:'clear',...args()}));};scope.addEventListener('change',configure);configure();
  const ticker=group('الأخبار وشريط المستجدات • مساران مستقلان','News and ticker • separate tools');ticker.id='owner-tools-ticker';
  node(ticker,'p',tr('الخبر ينشر في القائمة مستقلاً، أما المحرر أدناه فهو للشريط المتحرك فقط.','News is published separately. The editor below changes only the scrolling ticker.'));
  const newsLink=node(ticker,'a',tr('إضافة خبر مستقل','Add independent news'));newsLink.href='./index.html?ownerNews=1';newsLink.className='themed-btn';
  void (async()=>{try{const r=await rpc(s,g,'biomedapp_home_ticker_v1',{op:'read'});if(!Number.isInteger(r?.revision)||typeof r.text!=='string'||!live(s,g)||!ticker.isConnected)return;let rev=r.revision;const text=node(node(ticker,'label',tr('نص شريط المستجدات','Ticker text')),'textarea');text.maxLength=460;text.value=r.text;button(ticker,'نشر نص الشريط للزوار والأعضاء','Publish ticker text for visitors and members',async()=>{if(busy||!live(s,g)||!ticker.isConnected||!window.confirm(tr('سيظهر النص علناً لكل زائر، حتى بدون حساب. هل تؤكد النشر؟','This text will be public even to visitors without an account. Publish publicly?')))return;busy=true;try{const out=await rpc(s,g,'biomedapp_home_ticker_v1',{op:'publish_public',expected_revision:rev,text:text.value.trim()});const read=await rpc(s,g,'biomedapp_home_ticker_v1',{op:'read'});if(out?.revision!==rev+1||read?.revision!==out.revision||read.text!==text.value.trim())throw Error();rev=read.revision;say('نُشر نص الشريط وتأكد من الخادم. لم تتغير قائمة الأخبار.','Ticker text confirmed on the server. News list unchanged.');}catch{if(live(s,g))say('لم يتأكد النشر. حدّث الصلاحيات قبل المحاولة.','Publication not confirmed. Refresh before retrying.');}finally{if(live(s,g))busy=false;}});}catch{if(live(s,g)&&ticker.isConnected)node(ticker,'p',tr('شريط المستجدات غير متاح حالياً.','Ticker unavailable.'));}})();
 }
 shortcut?.addEventListener('click',()=>{if(shortcut.hidden)return;document.getElementById('oa-tab-profile')?.click();if(openDirectory){openDirectory();return;}wantsDirectory=true;panel.scrollIntoView({block:'start'});if(!busy&&!body.children.length)void load();});
 e('refresh').addEventListener('click',load);clear();return {load,clear};
};})();
