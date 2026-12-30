(() => {
 'use strict';
 if(window.top!==window.self)return;
 const e=i=>document.getElementById(i),cfg=window.biomedReleaseConfig;
 const host=cfg?.apiOrigin||'';
 const root=e('ordinary-account'),key=cfg?.publishableKey||'';
 const status=t=>{e('status').textContent=t};
 if(!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(host)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key)||typeof window.supabase?.createClient!=='function'){status('خدمة الحساب غير مهيأة لهذا الإصدار.');return;}
 const idOK=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
 const profileOK=(r,id)=>r&&Object.keys(r).sort().join()==='bio,full_name,id'&&r.id===id&&typeof r.full_name==='string'&&[...r.full_name].length<=100&&typeof r.bio==='string'&&[...r.bio].length<=500;
 const valid=(r,id)=>{if(r.error||!profileOK(r.data,id))throw Error();return r.data};
 let epoch=0,session=null,entering=false,saving=false,pending=null;
 let resending=false;
 const mailGuard=window.BiomedMailGuard;
 const confirmRedirect=new URL('./',window.location.href).href;
 const emailOK=v=>typeof v==='string'&&v.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
 function resendState(){const b=e('oa-resend-confirmation'),note=e('oa-resend-cooldown'),wait=mailGuard?.remaining('confirmation')||0;if(b)b.disabled=entering||!!session||resending||wait>0||!mailGuard;if(note)note.hidden=!wait;}
 mailGuard?.subscribe(resendState);
 let extended=null,profileLoading=false,photoBusy=false,photoEpoch=0,avatarDraft={avatar_kind:'initials',avatar_value:''};
 // This trial has only profile, training, scoped owner controls and Atlas.
 const OPTIONAL_RESEARCH_UNIVERSITY=false; // Research uploads, deposit ownership linkage and scanner stay CLOSED.
 const UNIVERSITY_AB=true;
 const ordinaryTrainingRPCv3='biomedapp_ordinary_training_v1';
 let trainingClose=()=>{},extraTrainingClose=()=>{};
 const trainingVersion=()=>root.dataset.ordinaryTraining==='general-v1'?3:0;
 const trainingFlag=()=>trainingVersion()===3;
 const trainingEnabled=s=>trainingFlag()&&!!s&&current(s)&&s.trainingAuthorized===true;
 const presets={student:'🎓',engineer:'🛠',medical:'🩺',science:'🔬',book:'📚',gear:'⚙'};
 const roleNames={student:'طالب',contributor:'مساهم',reviewer:'مراجع علمي',editor:'محرر علمي',content_manager:'مدير المحتوى',super_admin:'المدير الرئيسي',owner:'المالك'};
 const photoOK=v=>typeof v==='string'&&v.length<=90000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(v);
 const avatarOK=(k,v)=>(k==='initials'&&v==='')||(k==='preset'&&Object.hasOwn(presets,v))||(k==='photo'&&photoOK(v));
 const extendedOK=(r,id)=>r&&Object.keys(r).sort().join()==='avatar_kind,avatar_value,bio,email,full_name,id,legacy_stage,role,specialty,stage,university'&&r.id===id&&['full_name','bio','stage','specialty','legacy_stage','email','role','university'].every(k=>typeof r[k]==='string')&&[...r.full_name].length<=100&&[...r.bio].length<=500&&[...r.stage].length<=100&&[...r.specialty].length<=100&&avatarOK(r.avatar_kind,r.avatar_value);
 const validateExtended=(r,id)=>{if(r.error||!extendedOK(r.data,id))throw Error();return r.data;};
 const sameProfile=(p,m)=>Object.keys(m).every(k=>p[k]===m[k]);
 const initials=n=>n.trim().split(/\s+/u).filter(Boolean).slice(0,2).map(x=>[...x][0]).join('')||'👤';
 function paintAvatar(img,icon,n,a){
  const hasPhoto=a.avatar_kind==='photo'&&photoOK(a.avatar_value);
  img.hidden=!hasPhoto;icon.hidden=hasPhoto;
  if(hasPhoto)img.src=a.avatar_value;else{img.removeAttribute('src');icon.textContent=a.avatar_kind==='preset'&&Object.hasOwn(presets,a.avatar_value)?presets[a.avatar_value]:initials(n);}
 }
 function paintMember(p,email=''){
  e('oa-member-card').hidden=false;e('oa-member-title').textContent=p.full_name||'حسابي';
  e('oa-member-email').textContent=p.email||email;
  const rank=roleNames[p.role];e('oa-member-rank').hidden=!rank;e('oa-member-rank').textContent=rank||'';
  e('oa-member-academic').textContent=[p.specialty,p.stage].filter(Boolean).join(' • ')||p.legacy_stage||'';
  e('oa-member-university').textContent=p.university||'';
  paintAvatar(e('oa-member-photo'),e('oa-member-icon'),p.full_name||'',p);
 }
 function paintDraft(){paintAvatar(e('oa-draft-photo'),e('oa-draft-icon'),e('oa-name').value,avatarDraft);}
 function resetExtended(){
  extended=null;profileLoading=false;photoBusy=false;photoEpoch++;avatarDraft={avatar_kind:'initials',avatar_value:''};
  e('oa-personal-extra').hidden=true;e('oa-personal-extra').disabled=true;
  for(const id of ['oa-stage','oa-specialty','oa-avatar-file'])e(id).value='';
  e('oa-avatar-choice').querySelector('option[value=photo]').hidden=true;e('oa-avatar-choice').value='initials';e('oa-avatar-note').textContent='';e('oa-legacy-stage').textContent='';e('oa-legacy-stage').hidden=true;
  e('oa-member-card').hidden=true;for(const id of ['oa-member-title','oa-member-email','oa-member-rank','oa-member-academic','oa-member-university'])e(id).textContent='';
  for(const id of ['oa-member-photo','oa-draft-photo']){e(id).removeAttribute('src');e(id).hidden=true;}
  for(const id of ['oa-member-icon','oa-draft-icon']){e(id).textContent='👤';e(id).hidden=false;}
 }
 function adoptExtended(p){
  extended=p;e('oa-stage').value=p.stage;e('oa-specialty').value=p.specialty;
  e('oa-legacy-stage').hidden=!p.legacy_stage||!!p.stage||!!p.specialty;e('oa-legacy-stage').textContent=p.legacy_stage?'البيانات الدراسية السابقة (كما سجلت سابقاً): '+p.legacy_stage:'';
  avatarDraft={avatar_kind:p.avatar_kind,avatar_value:p.avatar_value};
  e('oa-avatar-choice').querySelector('option[value=photo]').hidden=p.avatar_kind!=='photo';e('oa-avatar-choice').value=p.avatar_kind==='preset'?p.avatar_value:p.avatar_kind;
  e('oa-personal-extra').hidden=false;e('oa-personal-extra').disabled=false;
  paintMember(p);paintDraft();e('oa-avatar-note').textContent='';
 }
 async function loadExtended(s){
  profileLoading=true;saveState();
  try{const p=validateExtended(await s.client.rpc('biomedapp_read_my_profile_v2'),s.id);if(!current(s))return;adoptExtended(p);}
  catch{if(current(s)){extended=null;status('الاسم والنبذة متاحان، تعذر تحميل بقية الملف الآن.');}}
  finally{if(current(s)){profileLoading=false;saveState();}}
 }
 function currentDraft(){
  const p={full_name:e('oa-name').value.trim(),bio:e('oa-bio').value.trim()};
  return extended?{...p,stage:e('oa-stage').value.trim(),specialty:e('oa-specialty').value.trim(),...avatarDraft}:p;
 }
 function readResult(r,id,isExtended){return isExtended?validateExtended(r,id):valid(r,id);}
 e('oa-name').addEventListener('input',paintDraft);
 e('oa-avatar-choice').addEventListener('change',()=>{
  if(!extended||!session)return;photoEpoch++;photoBusy=false;
  const v=e('oa-avatar-choice').value;
  if(v==='photo'){if(extended.avatar_kind==='photo')avatarDraft={avatar_kind:'photo',avatar_value:extended.avatar_value};else{e('oa-avatar-choice').value='initials';avatarDraft={avatar_kind:'initials',avatar_value:''};}}
  else avatarDraft={avatar_kind:v==='initials'?'initials':'preset',avatar_value:v==='initials'?'':v};
  e('oa-avatar-file').value='';e('oa-avatar-note').textContent='معاينة؛ اضغط الحفظ لتثبيت التغيير.';paintDraft();saveState();
 });
 e('oa-avatar-file').addEventListener('change',async()=>{
  const s=session,file=e('oa-avatar-file').files?.[0];if(!s||!extended||!file)return;
  const ticket=++photoEpoch;photoBusy=true;saveState();
  let image;
  try{
   if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>3*1024*1024)throw Error();
   if(typeof createImageBitmap==='function'){try{image=await createImageBitmap(file);}catch{/* fallback for older browsers */}}
   if(!image)image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=String(reader.result);};reader.readAsDataURL(file);});
   if(!current(s)||ticket!==photoEpoch)return;
   if(!image.width||!image.height||image.width*image.height>40000000)throw Error();
   const c=document.createElement('canvas');c.width=c.height=256;
   const ctx=c.getContext('2d',{alpha:false}),side=Math.min(image.width,image.height);
   ctx.fillStyle='#fff';ctx.fillRect(0,0,256,256);ctx.drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,256,256);
   let url=c.toDataURL('image/jpeg',.78);
   if(!photoOK(url)||url.length>87000)url=c.toDataURL('image/jpeg',.55);
   if(!photoOK(url)||url.length>87000)throw Error();
   avatarDraft={avatar_kind:'photo',avatar_value:url};e('oa-avatar-choice').value='photo';e('oa-avatar-choice').querySelector('option[value=photo]').hidden=false;paintDraft();e('oa-avatar-note').textContent='جهزت الصورة. اضغط حفظ الملف لتثبيتها.';
  }catch{if(current(s)&&ticket===photoEpoch){e('oa-avatar-note').textContent='تعذر تجهيز الصورة. اختر JPG أو PNG أو WebP بحجم مناسب.';e('oa-avatar-file').value='';}}
  finally{image?.close?.();if(current(s)&&ticket===photoEpoch){photoBusy=false;saveState();}}
 });
 function saveState(){
  e('oa-submit').disabled=saving||pending!==null||profileLoading||photoBusy;
  e('oa-recheck').hidden=pending===null;
  e('oa-recheck').disabled=saving;
 }
 function closeTraining(s){if(s&&session!==s)return;if(s){s.trainingCapability=false;s.trainingReads?.clear();}trainingClose();extraTrainingClose();trainingClose=()=>{};extraTrainingClose=()=>{};}
 function wipe(){const old=session;closeTraining(old);epoch++;session=null;entering=saving=false;pending=null;researchUpload?.clear();researchReview?.clear();ownership?.clear();roleClarity?.clear();rankRequest?.clear();ownerUI?.clear();affiliationOwnerUI?.clear();affiliationUI?.clear();overview?.clear();study?.clear();ambassador?.clear();ambassadorOwner?.clear();universitySeason?.clear();teamMembership?.clear();myUniversityTeam?.clear();universityChallenge?.clear();challengeOwner?.clear();universityAwards?.clear();deferredScanner?.clear();universityStaff?.clear();universityPages?.clear();universityProjects?.clear();e('oa-password').value='';e('oa-email').value='';if(e('oa-restore-saved'))e('oa-restore-saved').hidden=true;if(e('oa-other-login'))e('oa-other-login').hidden=true;e('oa-name').value='';e('oa-bio').value='';e('oa-signed').textContent='';resetExtended();saveState();e('oa-enter').disabled=false;e('oa-login').hidden=false;e('oa-profile').hidden=true;resendState();if(e('oa-guest-notice'))e('oa-guest-notice').hidden=false;universityRoute();}
 const current=s=>session===s&&s.g===epoch;
 function showRestoreFailure(){
  wipe();e('oa-login').hidden=true;e('oa-restore-saved').hidden=false;e('oa-other-login').hidden=false;
  status('تعذر تأكيد الجلسة المحفوظة الآن. استعدها دون إعادة إدخال الرمز أو اختر حساباً آخر.');
 }
 async function live(s){
  if(!current(s))throw Error();
  if(s.liveCheck)return s.liveCheck;
  // Concurrent panels may verify the same current user together; never reuse a completed check.
  const check=(async()=>{
   let r;try{r=await s.client.auth.getUser();}catch(err){s.trainingAuthorized=false;closeTraining(s);if(current(s))showRestoreFailure();throw err;}
   if(!current(s)||r.error||r.data?.user?.id!==s.id){s.trainingAuthorized=false;closeTraining(s);if(current(s))showRestoreFailure();throw Error();}
   s.trainingAuthorized=r.data.user.role==='authenticated'&&r.data.user.is_anonymous!==true&&typeof r.data.user.email_confirmed_at==='string'&&!!r.data.user.email_confirmed_at;
   if(!s.trainingAuthorized)closeTraining(s);
   return r.data.user;
  })();
  s.liveCheck=check;
  try{return await check;}finally{if(s.liveCheck===check)s.liveCheck=null;}
 }
 // Pin the transport to this private preview's current Account calls. CSP is independent.
 const accountRPCs=new Set(['biomedapp_owner_university_review_metadata_v1','biomedapp_rank_request_v2','bio_rank','bio_control','biomedapp_owner_member_directory_v1','biomedapp_owner_member_directory_v2','biomedapp_owner_member_manage_v1', 'biomedapp_home_ticker_v1', 'biomedapp_read_my_profile_v1', 'biomedapp_save_my_profile_v1','biomedapp_read_my_profile_v2','biomedapp_save_my_profile_v2', 'biomedapp_study_snapshot_v2', 'biomedapp_is_current_user_owner', 'biomedapp_training_quantizer_v1', 'biomedapp_training_sampling_v1', 'biomedapp_training_calibration_v1', 'biomedapp_training_common_mode_v1', 'biomedapp_training_city_angle_v1', 'biomedapp_training_fixture_assembly_v1', 'biomedapp_student_affiliation_v1', 'biomedapp_university_affiliation_v1', 'biomedapp_university_network', 'biomedapp_university_season', 'biomedapp_university_membership', 'biomedapp_university_my_team_name', 'biomedapp_university_team_tasks', 'biomedapp_university_task_assignee_names', 'biomedapp_university_staff_v1', 'biomedapp_university_team_dashboard_v1', 'biomedapp_university_pages_v1', 'biomedapp_university_gallery_v1','biomedapp_university_challenge','biomedapp_challenge_draft_catalog','biomedapp_challenge_draft_review','biomedapp_university_results','biomedapp_university_awards','biomedapp_verify_university_award','biomedapp_university_projects_v1','biomedapp_research_eligibility_list_v1','biomedapp_research_eligibility_v1','biomedapp_ordinary_upload_v1','biomedapp_worker_consent_v1','biomedapp_deferred_scan_v1']);
 function hostedPreviewFetch(input,options){
  const unavailable=()=>Promise.reject(Error('Preview transport unavailable'));
  let url;
  try{url=new URL(typeof input==='string'?input:input instanceof URL?input.href:'');}catch{return unavailable();}
  const method=options?.method??'GET';
  const rpcPrefix='/rest/v1/rpc/';
  let trainingCall=false;
  if(method==='POST'&&!url.search&&trainingVersion()===3&&url.pathname===rpcPrefix+ordinaryTrainingRPCv3&&trainingEnabled(session)){
   try{
    const request=JSON.parse(options?.body);
    const c=request.cmd;
    trainingCall=Object.keys(request).sort().join()==='cmd'&&['read','write'].includes(c?.op)&&(trainingVersion()===3?['beam-bending-v1','prosthetic-load-balance-v1','prosthetic-joint-v1','signal-transients-v1','city-ward-evidence-v1']:['beam-bending-v1','prosthetic-load-balance-v1']).includes(c?.model)&&
      Object.keys(c).sort().join()===(c.op==='read'?'model,op':'expected_revision,inputs,model,op')&&(c.op==='read'||session.trainingCapability===true&&session.trainingCapabilityVersion===trainingVersion()&&session.trainingReads?.get(c.model)===c.expected_revision);
   }catch{}
  }
  const factorPath=url.pathname.match(/^\/auth\/v1\/factors\/([a-f0-9-]{36})\/(challenge|verify)$/i);
  const factorCall=method==='POST'&&!url.search&&factorPath&&session&&current(session)&&session.mfaFactor===factorPath[1];
  const factorRoot=method==='POST'&&!url.search&&url.pathname==='/auth/v1/factors'&&session&&current(session)&&session.mfaEnroll===true;
  const cancelPath=url.pathname.match(/^\/auth\/v1\/factors\/([a-f0-9-]{36})$/i);
  const factorCancel=method==='DELETE'&&!url.search&&cancelPath&&session&&current(session)&&session.mfaCancel===cancelPath[1];
  let resendCall=false;
  if(method==='POST'&&url.pathname==='/auth/v1/resend'&&url.searchParams.size===1&&url.searchParams.get('redirect_to')===confirmRedirect&&resending&&entering&&!session){
   try{const b=JSON.parse(options?.body);resendCall=Object.keys(b).sort().join()==='code_challenge,code_challenge_method,email,gotrue_meta_security,type'&&b.type==='signup'&&emailOK(b.email)&&b.code_challenge===null&&b.code_challenge_method===null&&b.gotrue_meta_security&&Object.keys(b.gotrue_meta_security).length===0;}catch{}
  }
  const allowed=resendCall||trainingCall||factorCall||factorRoot||factorCancel||(method==='POST'&&url.pathname==='/auth/v1/token'
    &&(url.search==='?grant_type=password'||url.search==='?grant_type=refresh_token'))
   || (method==='GET'&&url.pathname==='/auth/v1/user'&&!url.search)
   || (method==='POST'&&url.pathname==='/auth/v1/logout'&&url.search==='?scope=local')
   || (method==='POST'&&!url.search&&url.pathname.startsWith(rpcPrefix)&&accountRPCs.has(url.pathname.slice(rpcPrefix.length)));
  if(url.origin!==host||url.username||url.password||url.hash||!allowed)return unavailable();
  if(url.pathname===rpcPrefix+'biomedapp_university_pages_v1'){
   let cmd;try{cmd=JSON.parse(options?.body).cmd;}catch{return unavailable();}
   if(!['catalog','read','owner_profile','set_profile','name_consent','name_withdraw','publish_news','withdraw_news'].includes(cmd?.op))return unavailable();
  }
  if(url.pathname===rpcPrefix+'biomedapp_university_network'){
   let cmd;try{cmd=JSON.parse(options?.body).cmd;}catch{return unavailable();}
   if(!['mine','apply','review_queue','appoint','reject','renew','revoke'].includes(cmd?.op))return unavailable();
  }
  if(url.pathname===rpcPrefix+'biomedapp_university_projects_v1'){
   let cmd;try{cmd=JSON.parse(options?.body).cmd;}catch{return unavailable();}
   if(!['options','list','create','agree','withdraw'].includes(cmd?.op))return unavailable();
  }
  if(url.pathname===rpcPrefix+'biomedapp_owner_university_review_metadata_v1'){let body,cmd;try{body=JSON.parse(options?.body);cmd=body.cmd}catch{return unavailable();}if(!session||!current(session)||Object.keys(body).join()!=='cmd'||!cmd||Object.keys(cmd).join()!=='op'||!['affiliation','ambassador'].includes(cmd.op))return unavailable();}
  if(url.pathname===rpcPrefix+'biomedapp_study_snapshot_v2'){let body,cmd;try{body=JSON.parse(options?.body);cmd=body.cmd}catch{return unavailable();}if(!session||!current(session)||Object.keys(body).join()!=='cmd'||!cmd||typeof cmd!=='object'||Array.isArray(cmd))return unavailable();const fields=Object.keys(cmd).sort().join();if(cmd.op==='read'){if(fields!=='op')return unavailable()}else if(cmd.op==='write'){if(fields!=='expected_revision,favorites,notes,op'||!Number.isSafeInteger(cmd.expected_revision)||cmd.expected_revision<0||!Array.isArray(cmd.notes)||cmd.notes.length>80||!Array.isArray(cmd.favorites)||cmd.favorites.length>200)return unavailable()}else return unavailable();}
  if(url.pathname===rpcPrefix+'biomedapp_rank_request_v2'){let body,cmd;try{body=JSON.parse(options?.body);cmd=body.cmd;}catch{return unavailable();}if(!session||!current(session)||Object.keys(body).join()!=='cmd'||!cmd||typeof cmd!=='object'||Array.isArray(cmd))return unavailable();const fields=Object.keys(cmd).sort().join();if(cmd.op==='mine'||cmd.op==='queue'){if(fields!=='op')return unavailable();}else if(cmd.op==='submit'){if(fields!=='note,op,requested_role'||!['contributor','reviewer','editor','content_manager'].includes(cmd.requested_role)||typeof cmd.note!=='string'||![...cmd.note.trim()].length||[...cmd.note].length>600)return unavailable();}else if(cmd.op==='approve'||cmd.op==='reject'){if(fields!=='id,op'||!idOK(cmd.id))return unavailable();}else return unavailable();}
  if(url.pathname===rpcPrefix+'bio_rank'){
   let body;try{body=JSON.parse(options?.body||'{}')}catch{return unavailable();}
   if(!session||!current(session)||!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).length!==0)return unavailable();
  }
  if(url.pathname===rpcPrefix+'biomedapp_research_eligibility_list_v1'||url.pathname===rpcPrefix+'biomedapp_research_eligibility_v1'){
   let body,cmd;try{body=JSON.parse(options?.body);cmd=body.cmd;}catch{return unavailable();}
   if(!session||!current(session)||Object.keys(body).join()!=='cmd'||!cmd||typeof cmd!=='object'||Array.isArray(cmd))return unavailable();
   if(url.pathname===rpcPrefix+'biomedapp_research_eligibility_list_v1'){
    if(Object.keys(cmd).join()!=='op'||!['list','mine_list'].includes(cmd.op))return unavailable();
   }else if(!['mine','consent','withdraw','assign','review','approve','revoke'].includes(cmd.op))return unavailable();
  }
  if(['biomedapp_ordinary_upload_v1','biomedapp_worker_consent_v1','biomedapp_deferred_scan_v1'].includes(url.pathname.slice(rpcPrefix.length))&&url.pathname.startsWith(rpcPrefix)){
   let body,cmd;try{body=JSON.parse(options?.body);cmd=body.cmd;}catch{return unavailable();}
   if(!session||!current(session)||Object.keys(body).join()!=='cmd'||!cmd||typeof cmd!=='object'||Array.isArray(cmd))return unavailable();
   const allowedOps={
    biomedapp_ordinary_upload_v1:['compatibility','reserve','inspect','finalize','status'],
    biomedapp_worker_consent_v1:['mine','consent','withdraw'],
    biomedapp_deferred_scan_v1:['mine','owner_queue','ack']
   };
   if(!allowedOps[url.pathname.slice(rpcPrefix.length)].includes(cmd.op))return unavailable();
  }
  if(trainingCall){const cmd=JSON.parse(options.body).cmd;if(cmd.op==='write')session.trainingReads.delete(cmd.model);}
  return fetch(url.href,{...options,method,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
 }
 async function mountTraining(s){
  if(!trainingEnabled(s))return;
  const version=trainingVersion(),currentTraining=()=>trainingEnabled(s)&&trainingVersion()===version;
  try{
   const reads=new Map();s.trainingReads=reads;
   const {checkedTrainingRead}=await import('./training-pilot-readback.mjs');
   const {checkedTrainingReadV3}=await import('./training-v3-readback.mjs');
   const validate=version===3?checkedTrainingReadV3:checkedTrainingRead;
   const verifyActor=async()=>{await live(s);return currentTraining()?s.id:null;};
   const rpc=async cmd=>{
    if(!await verifyActor()||!currentTraining()||cmd.op==='write'&&(s.trainingCapability!==true||s.trainingCapabilityVersion!==version))throw Error();
    if(cmd.op==='read')reads.delete(cmd.model);
    const result=await s.client.rpc(ordinaryTrainingRPCv3,{cmd});
    if(result.error||!await verifyActor()||!currentTraining()||!validate(result.data,cmd.model))throw Error();
    if(cmd.op==='read')reads.set(cmd.model,result.data.revision);
    return result.data;
   };
   const m=await import('./account-training-general.mjs?v=306');
   if(!currentTraining())return;
   const close=await m.mountOrdinaryTraining({root:document,rpc,verifyActor,isCurrent:currentTraining,actorId:s.id,enabled:trainingFlag(),version,onCapability:()=>{if(currentTraining()){s.trainingCapability=true;s.trainingCapabilityVersion=version;}}});
   if(!currentTraining()){close();return;}
   trainingClose();trainingClose=close;
   if(!OPTIONAL_RESEARCH_UNIVERSITY)return;
   const extra=await import('./account-training-neutral-mount.mjs?v=306');
   if(!currentTraining())return;
   const extraClose=extra.mountAccountTraining(e('extra-training-panel'),{policy:{environment:'ordinary',enabled:true,appOrigin:window.location.origin,apiOrigin:host},actorId:s.id,isCurrent:currentTraining,client:s.client});
   if(!currentTraining()){extraClose();return;}extraTrainingClose();extraTrainingClose=extraClose;
  }catch{}
 }
 // Standard Supabase per-origin device session; same SDK storage key as Atlas. Never copy tokens manually.
 const sharedClient=window.supabase.createClient(host,key,{auth:{storageKey:"biomedapp-student-trial-v12-auth",persistSession:true,autoRefreshToken:true,detectSessionInUrl:false},global:{fetch:hostedPreviewFetch}});
 const client=()=>sharedClient;
 async function ownerFactorStatus(s){
  await live(s);if(!current(s))throw Error();
  const own=await s.client.rpc('biomedapp_is_current_user_owner');
  if(own.error||own.data!==true||!current(s))return {owner:false,verified:[],pending:[]};
  const factors=await s.client.auth.mfa.listFactors();
  if(factors.error||!current(s)||!Array.isArray(factors.data?.all)||!Array.isArray(factors.data?.totp))throw Error();
  return {owner:true,verified:factors.data.totp.filter(x=>idOK(x.id)&&x.status==='verified').map(x=>x.id),pending:factors.data.all.filter(x=>idOK(x.id)&&x.factor_type==='totp'&&x.status==='unverified').map(x=>x.id)};
 }
 async function verifyOwnerFactor(s,factor,code){
   await live(s);if(!current(s)||!idOK(factor)||!/^\d{6}$/.test(code)||s.mfaFactor)throw Error();
   const f=await ownerFactorStatus(s);
   if(f.owner!==true||!current(s)||!(f.verified.includes(factor)||s.newMfaFactor===factor&&f.pending.includes(factor)))throw Error();
   s.mfaFactor=factor;
   try{
    const r=await s.client.auth.mfa.challengeAndVerify({factorId:factor,code});
    if(r.error||!current(s))throw Error();
    await live(s);if(!current(s))throw Error();
    const refreshed=await ownerFactorStatus(s),aal=await s.client.auth.mfa.getAuthenticatorAssuranceLevel();
    if(!current(s)||refreshed.owner!==true||!refreshed.verified.includes(factor)||aal.error||aal.data?.currentLevel!=='aal2')throw Error();
    if(s.newMfaFactor===factor)s.newMfaFactor=null;
    // The new Auth AAL2 session must refresh previously hidden owner tools.
    // Each panel still obtains an authoritative server receipt; no client-side grant.
    if(current(s)){
     if(UNIVERSITY_AB){loadUniversityAB(s);void roleClarity?.load();}void study?.load();
    }
    return true;
   }finally{s.mfaFactor=null;}
  }
 async function enrollOwnerFactor(s){
   const f=await ownerFactorStatus(s);if(!current(s)||f.owner!==true||f.verified.length||f.pending.length||s.mfaEnroll||s.mfaFactor)throw Error();
   s.mfaEnroll=true;
   try{const r=await s.client.auth.mfa.enroll({factorType:'totp',friendlyName:'BIOMEDAPP Owner'});
    if(r.error||!current(s)||!idOK(r.data?.id)||r.data?.type!=='totp'||! /^[A-Z2-7]{16,128}={0,6}$/i.test(r.data?.totp?.secret||''))throw Error();
    s.newMfaFactor=r.data.id;const qr=typeof r.data.totp.qr_code==="string"&&r.data.totp.qr_code.length<100000&&r.data.totp.qr_code.startsWith("data:image/svg+xml")?r.data.totp.qr_code:null;return {id:r.data.id,secret:r.data.totp.secret,qr};
   }finally{s.mfaEnroll=false;}
  }
 async function cancelOwnerPending(s,factor){
   const f=await ownerFactorStatus(s);
   if(!current(s)||f.owner!==true||!f.pending.includes(factor)||f.verified.includes(factor)||s.mfaCancel||s.mfaFactor)throw Error();
   s.mfaCancel=factor;
   try{const r=await s.client.auth.mfa.unenroll({factorId:factor});if(r.error||!current(s))throw Error();const refreshed=await ownerFactorStatus(s);if(!current(s)||refreshed.pending.includes(factor)||refreshed.verified.includes(factor))throw Error();if(s.newMfaFactor===factor)s.newMfaFactor=null;return true;}finally{s.mfaCancel=null;}
  }
 const ownership=window.createBiomedOwnership?.({getSession:()=>session,isCurrent:current,verify:live,ownerFactors:async s=>(await ownerFactorStatus(s)).verified,ownerFactorStatus,enrollOwnerFactor,cancelOwnerPending,verifyOwnerFactor});
 const roleClarity=window.createBiomedRoleClarity?.({getSession:()=>session,isCurrent:current,verify:live});
 const rankRequest=window.createBiomedRankRequest?.({getSession:()=>session,isCurrent:current,verify:live});
 const ownerUI=window.createBiomedOwnerTools?.({getSession:()=>session,isCurrent:current,verify:live,ownerFactorStatus,verifyOwnerFactor,enrollOwnerFactor,cancelOwnerPending});
 const researchReview=window.createBiomedResearchReview?.({getSession:()=>session,isCurrent:current,verify:live});
 const researchUpload=window.createBiomedResearchUpload?.({getSession:()=>session,isCurrent:current,verify:live});
 const affiliationOwnerUI=window.createBiomedAffiliationOwnerAB?.({getSession:()=>session,isCurrent:current,verify:live});
 const affiliationUI=window.createBiomedStudentAffiliation?.({getSession:()=>session,isCurrent:current,verify:live});
 const overview=null;
 const study=window.createBiomedAccountStudy?.({getSession:()=>session,isCurrent:current,verify:live});
 const ambassador=window.createBiomedAmbassador?.({getSession:()=>session,isCurrent:current,verify:live});
 const ambassadorOwner=window.createBiomedAmbassadorOwner?.({getSession:()=>session,isCurrent:current,verify:live});
 const universitySeason=window.createBiomedUniversitySeason?.({getSession:()=>session,isCurrent:current,verify:live});
 const teamMembership=window.createBiomedTeamMembership?.({getSession:()=>session,isCurrent:current,verify:live});
 const universityChallenge=window.createBiomedUniversityChallenge?.({getSession:()=>session,isCurrent:current,verify:live});
 const challengeOwner=window.createBiomedChallengeOwner?.({getSession:()=>session,isCurrent:current,verify:live});
 const myUniversityTeam=window.createBiomedMyTeam?.({getSession:()=>session,isCurrent:current,verify:live});
 const universityAwards=window.createBiomedUniversityAwards?.({getSession:()=>session,isCurrent:current,verify:live});
 const deferredScanner=window.createBiomedDeferredScanner?.({getSession:()=>session,isCurrent:current,verify:live});
 const universityStaff=window.createBiomedUniversityStaff?.({getSession:()=>session,isCurrent:current,verify:live});
 const universityPages=window.createBiomedUniversityPages?.({getSession:()=>session,isCurrent:current,verify:live});
 const universityProjects=window.createBiomedUniversityProjects?.({getSession:()=>session,isCurrent:current,verify:live});
 function loadUniversityAB(s){
  if(!UNIVERSITY_AB||!current(s))return;
  researchReview?.load(); researchUpload?.load(); deferredScanner?.load();
  for(const module of [rankRequest,affiliationUI,affiliationOwnerUI,ambassador,ambassadorOwner,universitySeason,teamMembership,myUniversityTeam,universityStaff,universityPages,universityChallenge,challengeOwner,universityAwards,universityProjects])if(module?.load)void module.load();
 }
 async function logout(s){try{const r=await s?.client.auth.signOut({scope:'local'});return !r?.error;}catch{return false;}}
 function universityRoute(){
  const target=['#university-entry','#university-rank-entry'].includes(location.hash);
  const guest=e('university-entry-login');if(guest)guest.hidden=!target||!!session;
 }
 function enterUniversityOnboarding(user){
  if(user?.role!=='authenticated'||user.is_anonymous===true||!user.email_confirmed_at||user.user_metadata?.biomed_onboarding!=='university-v1'||!idOK(user.id))return;
  try{const k='biomed-university-entry-seen-v1:'+user.id;if(localStorage.getItem(k)==='1')return;localStorage.setItem(k,'1');}catch{return;}
  if(!location.hash)location.hash='university-entry';
 }
 universityRoute();window.addEventListener('hashchange',universityRoute);
 async function showSession(s,user){
   if(s.g!==epoch||!idOK(user?.id))throw Error();
   s.id=user.id;session=s;
   // Check identity and read only the matching, scoped profile in parallel; render neither from cache.
   const [verified,p0]=await Promise.all([live(s),s.client.rpc('biomedapp_read_my_profile_v1')]);
   const p=valid(p0,s.id);if(!current(s)||verified.id!==s.id)return;
   e('oa-name').value=p.full_name;e('oa-bio').value=p.bio;e('oa-signed').textContent='جلسة مؤكدة من الخادم';e('oa-login').hidden=true;e('oa-profile').hidden=false;e('oa-restore-saved').hidden=true;e('oa-other-login').hidden=true;if(e('oa-guest-notice'))e('oa-guest-notice').hidden=true;status('قُرئ ملفك من الخادم.');paintMember({...p,avatar_kind:'initials',avatar_value:''},verified.email||'');void loadExtended(s);void ownerUI?.load();
   if(UNIVERSITY_AB){enterUniversityOnboarding(verified);loadUniversityAB(s);void roleClarity?.load();}universityRoute();void study?.load();
   if(trainingEnabled(s))void mountTraining(s);
 }
 async function restoreSession(){
  if(entering||session)return;entering=true;const g=++epoch;e('oa-enter').disabled=true;e('oa-login').hidden=true;e('oa-restore-saved').hidden=true;e('oa-other-login').hidden=true;status('جارٍ فتح حسابك المحفوظ…');const s={client:client(),id:null,g};
  const slow=setTimeout(()=>{if(g===epoch&&entering&&e('oa-profile').hidden)status('الاتصال بطيء. جارٍ التحقق من جلستك، لا حاجة لإدخال البريد من جديد.');},5000);
  try{const cached=await s.client.auth.getSession();if(g!==epoch)return;if(cached.error)throw Error();if(!idOK(cached.data?.session?.user?.id)){e('oa-login').hidden=false;status('سجّل الدخول حتى تعرض ملفك.');return;}
   // The SDK session is only a hint. showSession authenticates the user once and checks the matching server row.
   await showSession(s,cached.data.session.user);
  }catch{if(g===epoch)showRestoreFailure();}
  finally{clearTimeout(slow);if(g===epoch){entering=false;e('oa-enter').disabled=false;resendState();}}
 }
 e('oa-restore-saved').addEventListener('click',()=>{if(!entering&&!session)void restoreSession();});
 e('oa-other-login').addEventListener('click',()=>{if(entering||session)return;e('oa-login').hidden=false;e('oa-other-login').hidden=true;status('سجّل الدخول حتى تعرض ملفك.');});
 e('oa-login').addEventListener('submit',async ev=>{
  ev.preventDefault();if(entering||session)return;entering=true;const g=++epoch;e('oa-enter').disabled=true;
  const email=e('oa-email').value.trim(),password=e('oa-password').value;e('oa-password').value='';const s={client:client(),id:null,g};let signedIn=false;
  let failure='';resendState();
  try{const a=await s.client.auth.signInWithPassword({email,password});if(g!==epoch)return;if(a.error){failure=a.error.code||'';throw Error();}if(!idOK(a.data?.user?.id)||!a.data?.session?.access_token)throw Error();signedIn=true;e('oa-login').hidden=true;status('جارٍ فتح حسابك المحفوظ…');await showSession(s,a.data.user);}
  catch{if(g===epoch){if(signedIn)showRestoreFailure();else{wipe();e('oa-email').value=email;status(failure==='email_not_confirmed'?'البريد لم يُؤكَّد بعد. افتح آخر رسالة تفعيل أو اضغط إعادة إرسال الرابط.':failure==='over_request_rate_limit'||failure==='over_email_send_rate_limit'?'محاولات كثيرة. انتظر قليلاً ثم جرّب مرة أخرى.':failure==='invalid_credentials'?'البريد أو كلمة المرور غير صحيحة، أو لم يُنشأ الحساب بعد. إذا لم تسجّل سابقاً، اختر إنشاء حساب.':'تعذّر تسجيل الدخول أو تأكيد ملف الحساب.');}}/* No automatic cross-tab sign-out on failed verification; old private UI is already wiped. */}
  finally{if(g===epoch){entering=false;e('oa-enter').disabled=false;resendState();}}
 });
 e('oa-resend-confirmation').addEventListener('click',async()=>{
  if(entering||session||resending||!mailGuard||mailGuard.remaining('confirmation')>0)return;
  const email=e('oa-email').value.trim();
  if(!emailOK(email)){status('أدخل بريد الحساب أولاً ثم اطلب إعادة الإرسال.');e('oa-email').focus();return;}
  if(!mailGuard.begin('confirmation')){resendState();return;}
  entering=resending=true;const g=++epoch;e('oa-enter').disabled=true;resendState();status('جارٍ طلب إعادة إرسال رابط التفعيل…');
  try{
   const a=await client().auth.resend({type:'signup',email,options:{emailRedirectTo:confirmRedirect}});
   if(g!==epoch||session)return;
   if(a.error){status(a.error.status===429||['over_email_send_rate_limit','over_request_rate_limit'].includes(a.error.code)?'بلغت حد طلبات البريد. انتظر دقيقة ونصف أو أكثر قبل المحاولة.':'تعذّر طلب إعادة الإرسال الآن. راجع البريد أو جرّب لاحقاً.');return;}
   status('استُلم طلب إعادة الإرسال. إذا كان الحساب بانتظار التأكيد، افحص أحدث رسالة في بريدك والبريد غير المرغوب فيه.');
  }catch{if(g===epoch&&!session)status('تعذّر طلب إعادة الإرسال الآن. راجع البريد أو جرّب لاحقاً.');}
  finally{resending=false;if(g===epoch){entering=false;e('oa-enter').disabled=false;}resendState();}
 });
 e('oa-save').addEventListener('submit',async ev=>{
  ev.preventDefault();const s=session;if(!s||saving||pending||profileLoading||photoBusy)return;
  const draft=currentDraft(),{full_name,bio}=draft,isExtended=!!extended;
  if([...full_name].length<2||[...full_name].length>100||[...bio].length>500||(isExtended&&([...draft.stage].length>100||[...draft.specialty].length>100||!avatarOK(draft.avatar_kind,draft.avatar_value)))){status('تحقّق من طول الاسم والنبذة.');return;}
  saving=true;saveState();status('جارٍ حفظ الملف والتحقق منه…');
  try{
   await live(s);if(!current(s))return;
   const expected=draft;pending=expected;
   const args=Object.fromEntries(Object.entries(expected).map(([k,v])=>['p_'+k,v]));
   const result=readResult(await s.client.rpc(isExtended?'biomedapp_save_my_profile_v2':'biomedapp_save_my_profile_v1',args),s.id,isExtended);
   if(!current(s))return;
   if(!sameProfile(result,expected))throw Error();
   const p=readResult(await s.client.rpc(isExtended?'biomedapp_read_my_profile_v2':'biomedapp_read_my_profile_v1'),s.id,isExtended);if(!current(s))return;
   if(!sameProfile(p,expected))throw Error();
   pending=null; if(isExtended){extended=p;paintMember(p);}else paintMember({...p,avatar_kind:'initials',avatar_value:''},e('oa-member-email').textContent); status('تأكد حفظ ملفك بقراءته من الخادم.');
  }catch{
   if(current(s))status(pending?'تعذّر تأكيد الحفظ. تحقّق من النتيجة قبل ما ترسل التعديل مرة ثانية.':'تعذّر تأكيد جلسة الحساب. لم يُرسل التعديل.');
  }finally{if(current(s)){saving=false;saveState();}}
 });
 e('oa-recheck').addEventListener('click',async()=>{
  const s=session, expected=pending;if(!s||!expected||saving)return;
  saving=true;saveState();status('جارٍ قراءة الحالة من الخادم دون إعادة الحفظ…');
  try{
   await live(s);if(!current(s)||pending!==expected)return;
   const isExtended=Object.hasOwn(expected,'stage');const p=readResult(await s.client.rpc(isExtended?'biomedapp_read_my_profile_v2':'biomedapp_read_my_profile_v1'),s.id,isExtended);
   if(!current(s)||pending!==expected)return;
   pending=null;
   if(sameProfile(p,expected)){
    if(isExtended){extended=p;paintMember(p);}else paintMember({...p,avatar_kind:'initials',avatar_value:''},e('oa-member-email').textContent);
    const stillDraft=sameProfile(currentDraft(),expected);
    status(stillDraft?'تأكد حفظ ملفك بقراءته من الخادم.':'تأكد حفظ التعديل السابق. التغييرات اللي كتبتها بعده باقية بالمسودة وما انحفظت.');
   }else{
    status('الملف المقروء من الخادم لا يطابق التعديل. مسودتك باقية؛ راجعها قبل الحفظ من جديد.');
   }
  }catch{if(current(s))status('تعذّر التحقق من الحفظ. المسودة باقية، والحفظ ما أُعيد تلقائياً.');}
  finally{if(current(s)){saving=false;saveState();}}
 });
 e('oa-close').addEventListener('click',async()=>{const s=session;wipe();const g=epoch;status('أُزيلت بيانات الجلسة من الصفحة.');const ok=await logout(s);if(g===epoch)status(ok?'تم تسجيل الخروج.':'أُزيلت الجلسة من الصفحة؛ لم يؤكد الخادم تسجيل الخروج.');});
 sharedClient.auth.onAuthStateChange((event,next)=>{
  if(event==='SIGNED_OUT'||(session&&next?.user?.id!==session.id)){wipe();status('انتهت الجلسة أو تغير الحساب. سجّل الدخول للمتابعة.');}
 });
 window.addEventListener('pagehide',()=>{wipe();e('oa-login').hidden=true;status('جارٍ فتح حسابك المحفوظ…');});
 window.addEventListener('pageshow',event=>{if(event.persisted)void restoreSession();});
 saveState();e('oa-enter').disabled=false;void restoreSession();
})();
