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
 // This trial has only profile, training, scoped owner controls and Atlas.
 const OPTIONAL_RESEARCH_UNIVERSITY=false; // Research uploads, deposit ownership linkage and scanner stay CLOSED.
 const UNIVERSITY_AB=true;
 const ordinaryTrainingRPCv3='biomedapp_ordinary_training_v1';
 let trainingClose=()=>{},extraTrainingClose=()=>{};
 const trainingVersion=()=>root.dataset.ordinaryTraining==='general-v1'?3:0;
 const trainingFlag=()=>trainingVersion()===3;
 const trainingEnabled=s=>trainingFlag()&&!!s&&current(s)&&s.trainingAuthorized===true;
 const sameProfile=(p,m)=>p.full_name===m.full_name&&p.bio===m.bio;
 function saveState(){
  e('oa-submit').disabled=saving||pending!==null;
  e('oa-recheck').hidden=pending===null;
  e('oa-recheck').disabled=saving;
 }
 function closeTraining(s){if(s&&session!==s)return;if(s){s.trainingCapability=false;s.trainingReads?.clear();}trainingClose();extraTrainingClose();trainingClose=()=>{};extraTrainingClose=()=>{};}
 function wipe(){const old=session;closeTraining(old);epoch++;session=null;entering=saving=false;pending=null;researchUpload?.clear();researchReview?.clear();ownership?.clear();roleClarity?.clear();ownerUI?.clear();affiliationOwnerUI?.clear();affiliationUI?.clear();overview?.clear();study?.clear();ambassador?.clear();ambassadorOwner?.clear();universitySeason?.clear();teamMembership?.clear();myUniversityTeam?.clear();universityChallenge?.clear();challengeOwner?.clear();universityAwards?.clear();deferredScanner?.clear();universityStaff?.clear();universityPages?.clear();universityProjects?.clear();e('oa-password').value='';e('oa-email').value='';e('oa-name').value='';e('oa-bio').value='';e('oa-signed').textContent='';saveState();e('oa-enter').disabled=false;e('oa-login').hidden=false;e('oa-profile').hidden=true;if(e('oa-guest-notice'))e('oa-guest-notice').hidden=false;}
 const current=s=>session===s&&s.g===epoch;
 async function live(s){
  let r;try{r=await s.client.auth.getUser();}catch(err){s.trainingAuthorized=false;closeTraining(s);if(current(s))wipe();throw err;}
  if(!current(s)||r.error||r.data?.user?.id!==s.id){s.trainingAuthorized=false;closeTraining(s);if(current(s))wipe();throw Error();}
  s.trainingAuthorized=r.data.user.role==='authenticated'&&r.data.user.is_anonymous!==true&&typeof r.data.user.email_confirmed_at==='string'&&!!r.data.user.email_confirmed_at;
  if(!s.trainingAuthorized)closeTraining(s);
 }
 // Pin the transport to this private preview's current Account calls. CSP is independent.
 const accountRPCs=new Set(['bio_rank','bio_control', 'biomedapp_home_ticker_v1', 'biomedapp_read_my_profile_v1', 'biomedapp_save_my_profile_v1', 'biomedapp_study_snapshot', 'biomedapp_is_current_user_owner', 'biomedapp_training_quantizer_v1', 'biomedapp_training_sampling_v1', 'biomedapp_training_calibration_v1', 'biomedapp_training_common_mode_v1', 'biomedapp_training_city_angle_v1', 'biomedapp_training_fixture_assembly_v1', 'biomedapp_student_affiliation_v1', 'biomedapp_university_affiliation_v1', 'biomedapp_university_network', 'biomedapp_university_season', 'biomedapp_university_membership', 'biomedapp_university_my_team_name', 'biomedapp_university_team_tasks', 'biomedapp_university_task_assignee_names', 'biomedapp_university_staff_v1', 'biomedapp_university_team_dashboard_v1', 'biomedapp_university_pages_v1', 'biomedapp_university_gallery_v1','biomedapp_university_challenge','biomedapp_challenge_draft_catalog','biomedapp_challenge_draft_review','biomedapp_university_results','biomedapp_university_awards','biomedapp_verify_university_award','biomedapp_university_projects_v1','biomedapp_research_eligibility_list_v1','biomedapp_research_eligibility_v1','biomedapp_ordinary_upload_v1','biomedapp_worker_consent_v1','biomedapp_deferred_scan_v1']);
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
  const allowed=trainingCall||factorCall||factorRoot||factorCancel||(method==='POST'&&url.pathname==='/auth/v1/token'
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
  if(url.pathname===rpcPrefix+'bio_rank'){
   let body;try{body=JSON.parse(options?.body||'{}')}catch{return unavailable();}
   if(!session||!current(session)||!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).length!==0)return unavailable();
  }
  if(url.pathname===rpcPrefix+'biomedapp_research_eligibility_list_v1'||url.pathname===rpcPrefix+'biomedapp_research_eligibility_v1'){
   let body,cmd;try{body=JSON.parse(options?.body);cmd=body.cmd;}catch{return unavailable();}
   if(!session||!current(session)||Object.keys(body).join()!=='cmd'||!cmd||typeof cmd!=='object'||Array.isArray(cmd))return unavailable();
   if(url.pathname===rpcPrefix+'biomedapp_research_eligibility_list_v1'){
    if(Object.keys(cmd).join()!=='op'||cmd.op!=='list')return unavailable();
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
     if(UNIVERSITY_AB){loadUniversityAB(s);void roleClarity?.load();}
    }
    return true;
   }finally{s.mfaFactor=null;}
  }
 const ownership=window.createBiomedOwnership?.({getSession:()=>session,isCurrent:current,verify:live,
  ownerFactors:async s=>(await ownerFactorStatus(s)).verified,
  ownerFactorStatus,
  enrollOwnerFactor:async s=>{
   const f=await ownerFactorStatus(s);if(!current(s)||f.owner!==true||f.verified.length||f.pending.length||s.mfaEnroll||s.mfaFactor)throw Error();
   s.mfaEnroll=true;
   try{const r=await s.client.auth.mfa.enroll({factorType:'totp',friendlyName:'BIOMEDAPP Owner'});
    if(r.error||!current(s)||!idOK(r.data?.id)||r.data?.type!=='totp'||! /^[A-Z2-7]{16,128}={0,6}$/i.test(r.data?.totp?.secret||''))throw Error();
    s.newMfaFactor=r.data.id;return {id:r.data.id,secret:r.data.totp.secret};
   }finally{s.mfaEnroll=false;}
  },
  cancelOwnerPending:async(s,factor)=>{
   const f=await ownerFactorStatus(s);
   if(!current(s)||f.owner!==true||!f.pending.includes(factor)||f.verified.includes(factor)||s.mfaCancel||s.mfaFactor)throw Error();
   s.mfaCancel=factor;
   try{const r=await s.client.auth.mfa.unenroll({factorId:factor});if(r.error||!current(s))throw Error();const refreshed=await ownerFactorStatus(s);if(!current(s)||refreshed.pending.includes(factor)||refreshed.verified.includes(factor))throw Error();if(s.newMfaFactor===factor)s.newMfaFactor=null;return true;}finally{s.mfaCancel=null;}
  },
  verifyOwnerFactor

 });
 const roleClarity=window.createBiomedRoleClarity?.({getSession:()=>session,isCurrent:current,verify:live});
 const ownerUI=window.createBiomedOwnerTools?.({getSession:()=>session,isCurrent:current,verify:live,ownerFactorStatus,verifyOwnerFactor});
 const researchReview=window.createBiomedResearchReview?.({getSession:()=>session,isCurrent:current,verify:live});
 const researchUpload=window.createBiomedResearchUpload?.({getSession:()=>session,isCurrent:current,verify:live});
 const affiliationOwnerUI=window.createBiomedAffiliationOwnerAB?.({getSession:()=>session,isCurrent:current,verify:live});
 const affiliationUI=window.createBiomedStudentAffiliation?.({getSession:()=>session,isCurrent:current,verify:live});
 const overview=null;
 const study=null;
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
  for(const module of [affiliationUI,affiliationOwnerUI,ambassador,ambassadorOwner,universitySeason,teamMembership,myUniversityTeam,universityStaff,universityPages,universityChallenge,challengeOwner,universityAwards,universityProjects])if(module?.load)void module.load();
 }
 async function logout(s){try{const r=await s?.client.auth.signOut({scope:'local'});return !r?.error;}catch{return false;}}
 async function showSession(s,user){
   if(s.g!==epoch||!idOK(user?.id))throw Error();
   s.id=user.id;session=s;await live(s);
   const p=valid(await s.client.rpc('biomedapp_read_my_profile_v1'),s.id);if(!current(s))return;
   e('oa-name').value=p.full_name;e('oa-bio').value=p.bio;e('oa-signed').textContent='جلسة مؤكدة من الخادم';e('oa-login').hidden=true;e('oa-profile').hidden=false;if(e('oa-guest-notice'))e('oa-guest-notice').hidden=true;status('قُرئ ملفك من الخادم.');void ownerUI?.load();
   if(UNIVERSITY_AB){loadUniversityAB(s);void roleClarity?.load();}
   if(trainingEnabled(s))void mountTraining(s);
 }
 async function restoreSession(){
  if(entering||session)return;entering=true;const g=++epoch;e('oa-enter').disabled=true;const s={client:client(),id:null,g};
  try{const cached=await s.client.auth.getSession();if(g!==epoch||cached.error||!idOK(cached.data?.session?.user?.id))return;
   // Cached SDK session is only a hint. Before rendering anything, read the current authenticated user and profile from the server.
   const u=await s.client.auth.getUser();if(g!==epoch||u.error||u.data?.user?.id!==cached.data.session.user.id)throw Error();
   await showSession(s,u.data.user);
  }catch{if(g===epoch){wipe();status('تعذر تأكيد الجلسة المحفوظة من الخادم. سجّل الدخول.');}}
  finally{if(g===epoch){entering=false;e('oa-enter').disabled=false;}}
 }
 e('oa-login').addEventListener('submit',async ev=>{
  ev.preventDefault();if(entering||session)return;entering=true;const g=++epoch;e('oa-enter').disabled=true;
  const email=e('oa-email').value.trim(),password=e('oa-password').value;e('oa-password').value='';const s={client:client(),id:null,g};
  try{const a=await s.client.auth.signInWithPassword({email,password});if(g!==epoch||a.error||!idOK(a.data?.user?.id)||!a.data?.session?.access_token)throw Error();await showSession(s,a.data.user);}
  catch{if(g===epoch){wipe();status('تعذّر تسجيل الدخول أو تأكيد ملف الحساب.');}/* No automatic cross-tab sign-out on failed verification; old private UI is already wiped. */}
  finally{if(g===epoch){entering=false;e('oa-enter').disabled=false;}}
 });
 e('oa-save').addEventListener('submit',async ev=>{
  ev.preventDefault();const s=session;if(!s||saving||pending)return;
  const full_name=e('oa-name').value.trim(),bio=e('oa-bio').value.trim();
  if([...full_name].length<2||[...full_name].length>100||[...bio].length>500){status('تحقّق من طول الاسم والنبذة.');return;}
  saving=true;saveState();status('جارٍ حفظ الملف والتحقق منه…');
  try{
   await live(s);if(!current(s))return;
   const expected={full_name,bio};pending=expected;
   const result=valid(await s.client.rpc('biomedapp_save_my_profile_v1',{p_full_name:full_name,p_bio:bio}),s.id);
   if(!current(s))return;
   if(!sameProfile(result,expected))throw Error();
   const p=valid(await s.client.rpc('biomedapp_read_my_profile_v1'),s.id);if(!current(s))return;
   if(!sameProfile(p,expected))throw Error();
   pending=null;status('تأكد حفظ ملفك بقراءته من الخادم.');
  }catch{
   if(current(s))status(pending?'تعذّر تأكيد الحفظ. تحقّق من النتيجة قبل ما ترسل التعديل مرة ثانية.':'تعذّر تأكيد جلسة الحساب. لم يُرسل التعديل.');
  }finally{if(current(s)){saving=false;saveState();}}
 });
 e('oa-recheck').addEventListener('click',async()=>{
  const s=session, expected=pending;if(!s||!expected||saving)return;
  saving=true;saveState();status('جارٍ قراءة الحالة من الخادم دون إعادة الحفظ…');
  try{
   await live(s);if(!current(s)||pending!==expected)return;
   const p=valid(await s.client.rpc('biomedapp_read_my_profile_v1'),s.id);
   if(!current(s)||pending!==expected)return;
   pending=null;
   if(sameProfile(p,expected)){
    const stillDraft=sameProfile({full_name:e('oa-name').value.trim(),bio:e('oa-bio').value.trim()},expected);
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
 window.addEventListener('pagehide',()=>{wipe();status('سجّل الدخول حتى تعرض ملفك.');});
 window.addEventListener('pageshow',event=>{if(event.persisted)void restoreSession();});
 saveState();e('oa-enter').disabled=false;void restoreSession();
})();
