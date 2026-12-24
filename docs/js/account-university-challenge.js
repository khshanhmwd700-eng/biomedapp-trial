(() => {
 'use strict';
 const fields=[['innovation','الابتكار',25],['accuracy','الدقة',25],['engineering','التنفيذ الهندسي',20],['references','المراجع',15],['presentation','العرض',10],['deadline','الالتزام بالموعد',5]];
 const id=x=>typeof x==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x);
 const text=(x,max)=>typeof x==='string'&&x.trim().length>0&&x.length<=max;
 const shape=(obj,keys)=>obj&&typeof obj==='object'&&Object.keys(obj).sort().join()===keys;
 const bool=x=>typeof x==='boolean';
 const selectList=(items,validate)=>Array.isArray(items)&&items.length<=100&&items.every(validate)&&new Set(items.map(x=>x.id)).size===items.length;
 const team=x=>shape(x,'can_register,can_submit,id,state,title')&&id(x.id)&&text(x.title,100)&&
   ['eligible','registered','submitted'].includes(x.state)&&bool(x.can_register)&&bool(x.can_submit)&&
   (!x.can_register||x.state==='eligible')&&(!x.can_submit||x.state==='registered');
 const challenge=x=>shape(x,'can_judge,id,team,title')&&id(x.id)&&text(x.title,120)&&bool(x.can_judge)&&(x.team===null||team(x.team));
 const entry=x=>shape(x,'id,scored,submitted_at,summary')&&id(x.id)&&bool(x.scored)&&text(x.summary,2000)&&typeof x.submitted_at==='string'&&Number.isFinite(Date.parse(x.submitted_at));
 window.createBiomedUniversityChallenge=({getSession,isCurrent,verify})=>{
  const e=k=>document.getElementById('auc-'+k);
  if(!e('tools'))return null;
  let rounds=[],entries=[],run=0,busy=false,pendingScore=null,pendingSummary=null,summaryDraft=null;
  const inputs=fields.map(([key,label,max])=>{
   const l=document.createElement('label'),input=document.createElement('input');
   l.textContent=label+' (٠–'+max.toLocaleString('ar-IQ')+')';input.type='number';input.min='0';input.max=String(max);input.step='1';input.required=true;
   l.append(input);e('rubric').append(l);return [key,input,max];
  });
  const status=t=>{e('status').textContent=t};
  function options(el,items){el.replaceChildren();for(const [v,t] of items){const o=document.createElement('option');o.value=v;o.textContent=t;el.append(o);}el.value=items[0]?.[0]||'';}
  const awaitingWrite=()=>pendingScore!==null||pendingSummary!==null;
  function writeState(){
   e('score-check').hidden=!pendingScore;e('score-check').disabled=busy;
   e('summary-check').hidden=!pendingSummary;e('summary-check').disabled=busy;
   e('refresh').disabled=busy||awaitingWrite();
  }
  function clear(){run++;busy=false;pendingScore=null;pendingSummary=null;summaryDraft=null;rounds=[];entries=[];['tools','register','submit','judge','score'].forEach(k=>{e(k).hidden=true});writeState();
   e('team').textContent=e('entry-text').textContent=e('summary').value='';options(e('challenge'),[]);options(e('entry'),[]);
   inputs.forEach(([,i])=>{i.value=''});status('سجّل الدخول وتحقق من إتاحة التحديات لحسابك.');}
  const picked=()=>rounds.find(r=>r.id===e('challenge').value);
  const pickedEntry=()=>entries.find(r=>r.id===e('entry').value&&!r.scored);
  function paintEntry(){const row=pickedEntry();e('score').hidden=!row;inputs.forEach(([,i])=>{i.value=''});e('entry-text').textContent=row?.summary||'';}
  function paint(){const r=picked();entries=[];options(e('entry'),[]);paintEntry();
   e('summary').value=summaryDraft&&r?.id===summaryDraft.challengeId&&r?.team?.id===summaryDraft.teamId&&r.team.can_submit?summaryDraft.summary:'';
   e('tools').hidden=!r;e('register').hidden=!r?.team?.can_register;e('submit').hidden=!r?.team?.can_submit;e('judge').hidden=!r?.can_judge;
   const labels={eligible:'مؤهل للتسجيل عند فتح الفترة',registered:'الفريق مسجّل',submitted:'الملخص مودع'};
   e('team').textContent=r?.team?r.team.title+' · '+labels[r.team.state]:'';
  }
  async function rpc(s,g,cmd){await verify(s);if(!isCurrent(s)||g!==run)throw Error();const v=await s.client.rpc('biomedapp_university_challenge',{cmd});if(!isCurrent(s)||g!==run||v.error)throw Error();return v.data;}
  async function caps(s,g,keep){const dto=await rpc(s,g,{op:'capabilities'});if(!shape(dto,'challenges')||!selectList(dto.challenges,challenge))throw Error();
   rounds=dto.challenges;options(e('challenge'),rounds.map(r=>[r.id,r.title]));if(rounds.some(r=>r.id===keep))e('challenge').value=keep;paint();return picked();}
  async function guarded(fn,loading='جارٍ التحقق من خادم التحديات…',failure='تعذّر تأكيد حالة التحديات. حدّث الحالة قبل محاولة الإرسال مجدداً.'){
   const s=getSession();if(!s||busy)return;busy=true;const g=++run;writeState();e('tools').hidden=true;status(loading);
   try{await fn(s,g);}catch{if(g===run&&isCurrent(s)){rounds=[];paint();status(typeof failure==='function'?failure():failure);}}
   finally{if(g===run&&isCurrent(s)){busy=false;writeState();}}
  }
  const load=()=>!awaitingWrite()&&guarded(async(s,g)=>{const r=await caps(s,g,e('challenge').value);status(r?'عُرضت التحديات المتاحة لهذا الحساب من الخادم.':'لا توجد تحديات متاحة لهذا الحساب الآن.');});
  async function registerTeam(){
   const r=picked(),t=r?.team;if(awaitingWrite()||!t?.can_register)return;
   await guarded(async(s,g)=>{
    await rpc(s,g,{op:'register',challenge_id:r.id,team_id:t.id});
    const fresh=await caps(s,g,r.id);
    if(fresh?.id!==r.id||fresh.team?.id!==t.id||!['registered','submitted'].includes(fresh.team.state))throw Error();
    status('تأكد تسجيل فريقك من الخادم.');
   },'جارٍ الإرسال والتحقق من النتيجة…');
  }
  async function checkSummary(s,g){
   const pending=pendingSummary;if(!pending)return;
   const receipt=await rpc(s,g,{op:'own_submission',...pending.cmd});
   if(receipt!==null&&(!shape(receipt,'id,submitted_at,summary')||!id(receipt.id)||
     !text(receipt.summary,2000)||typeof receipt.submitted_at!=='string'||!Number.isFinite(Date.parse(receipt.submitted_at))))throw Error();
   const fresh=await caps(s,g,pending.cmd.challenge_id);
   if(fresh?.id!==pending.cmd.challenge_id||fresh.team?.id!==pending.cmd.team_id)throw Error();
   if(receipt===null){
    if(pending.id||fresh.team.state!=='registered')throw Error();
    pendingSummary=null;
    if(fresh.team.can_submit){
     e('summary').value=pending.summary;
     status('لا يوجد إيداع لهذا الفريق. رجّعنا المسودة؛ راجعها قبل إرسالها من جديد.');
    }else{
     status('لا يوجد إيداع لهذا الفريق، والتسليم غير متاح الآن. لم نعد الإرسال.');
    }
   }else{
    if(fresh.team.state!=='submitted'||(pending.id&&receipt.id!==pending.id))throw Error();
    pendingSummary=null;summaryDraft=null;
    status(receipt.summary===pending.summary?'تأكد إيداع الملخص من الخادم.':'الخادم يحمل ملخصاً مختلفاً لهذا الفريق. لم يُستبدل ولم نعد الإرسال.');
   }
   writeState();
  }
  function submitSummary(value){
   const r=picked(),t=r?.team;if(busy||awaitingWrite()||!t?.can_submit)return;
   summaryDraft={challengeId:r.id,teamId:t.id,summary:value};
   return guarded(async(s,g)=>{
    const cmd={challenge_id:r.id,team_id:t.id};
    await verify(s);if(!isCurrent(s)||g!==run)return;
    pendingSummary={cmd,summary:value,id:null};writeState();
    const result=await s.client.rpc('biomedapp_university_challenge',{cmd:{op:'submit',...cmd,summary:value}});
    if(!isCurrent(s)||g!==run||result.error||!id(result.data?.id))throw Error();
    pendingSummary.id=result.data.id;
    await checkSummary(s,g);
   },'جارٍ إيداع الملخص والتحقق منه…',()=>pendingSummary?
    'تعذّر تأكيد الإيداع. تحقّق من السجل قبل إعادة الإرسال.':'تعذّر تأكيد الجلسة. الملخص ما انرسل.');
  }
  async function queue(s,g,r){
   const rows=await rpc(s,g,{op:'judge_queue',challenge_id:r.id});if(!selectList(rows,entry))throw Error();
   entries=rows;options(e('entry'),rows.filter(x=>!x.scored).map((x,i)=>[x.id,'مشروع مؤهل '+(i+1).toLocaleString('ar-IQ')]));
   e('tools').hidden=false;paintEntry();return rows;
  }
  e('summary').addEventListener('input',()=>{const r=picked(),t=r?.team;if(!busy&&!awaitingWrite()&&t?.can_submit)summaryDraft={challengeId:r.id,teamId:t.id,summary:e('summary').value};});
  e('refresh').addEventListener('click',load);e('challenge').addEventListener('change',paint);
  e('register').addEventListener('click',registerTeam);
  e('submit').addEventListener('submit',ev=>{ev.preventDefault();const v=e('summary').value.trim();if(v.length<5||v.length>2000)return;return submitSummary(v);});
  e('queue').addEventListener('click',()=>{const r=picked();if(awaitingWrite()||!r?.can_judge)return;return guarded(async(s,g)=>{
   await queue(s,g,r);status(pickedEntry()?'عُرضت المشاريع المؤهلة للتحكيم.':'لا توجد مشاريع متبقية لك للتحكيم في القائمة.');
  });});
  e('entry').addEventListener('change',paintEntry);
  e('score').addEventListener('submit',ev=>{
   ev.preventDefault();const r=picked(),row=pickedEntry();if(awaitingWrite()||!r?.can_judge||!row)return;
   const values=inputs.map(([key,input,max])=>[key,input.value,max]);
   if(!values.every(([,value,max])=>/^\d{1,2}$/.test(value)&&Number(value)<=max)){status('أدخل عدداً صحيحاً ضمن الحد لكل معيار.');return;}
   const rubric=Object.fromEntries(values.map(([key,value])=>[key,Number(value)]));
   return guarded(async(s,g)=>{
    const cmd={challenge_id:r.id,entry_id:row.id};
    await verify(s);if(!isCurrent(s)||g!==run)return;
    pendingScore={cmd,rubric,submitted:false};writeState();
    const result=await s.client.rpc('biomedapp_university_challenge',{cmd:{op:'score',...cmd,rubric}});
    if(!isCurrent(s)||g!==run||result.error||!shape(result.data,'recorded')||result.data.recorded!==true)throw Error();
    pendingScore.submitted=true;
    await checkScore(s,g);
   },'جارٍ الإرسال والتحقق من النتيجة…',()=>pendingScore?'تعذّر تأكيد النتيجة. تحقّق من سجل التقييم قبل الإرسال مجدداً.':'تعذّر تأكيد جلسة التحكيم. لم تُرسل الدرجة؛ حدّث حالة التحديات.');
  });
  async function checkScore(s,g){
   const pending=pendingScore;if(!pending)return;
   const receipt=await rpc(s,g,{op:'own_score',...pending.cmd});
   if(shape(receipt,'recorded')&&receipt.recorded===true){
    if(picked()?.id===pending.cmd.challenge_id && entries.length){
     entries=entries.filter(x=>x.id!==pending.cmd.entry_id);
     options(e('entry'),entries.filter(x=>!x.scored).map((x,i)=>[x.id,'مشروع مؤهل '+(i+1).toLocaleString('ar-IQ')]));
     paintEntry();e('tools').hidden=false;
    }
    pendingScore=null;
    status(pending.submitted?'تأكد تسجيل درجتك من الخادم.':'سجل الخادم يحتوي تقييماً منك لهذا المشروع. هذا الفحص لا يعرض تفاصيل الدرجات.');
    writeState();return;
   }
   if(receipt!==null||pending.submitted)throw Error();
   const round=await caps(s,g,pending.cmd.challenge_id);
   if(round?.id!==pending.cmd.challenge_id||!round.can_judge)throw Error();
   const data=await queue(s,g,round);
   if(!data.some(x=>x.id===pending.cmd.entry_id&&!x.scored))throw Error();
   e('entry').value=pending.cmd.entry_id;paintEntry();
   inputs.forEach(([key,input])=>{input.value=String(pending.rubric[key]);});
   pendingScore=null;writeState();
   status('الخادم يعرض المشروع بانتظار تقييمك. راجع مسودة الدرجات قبل إرسالها؛ لم تُرسل من جديد.');
  }
  e('summary-check').addEventListener('click',()=>pendingSummary&&guarded(checkSummary,
   'جارٍ قراءة سجل الإيداع دون إعادة الإرسال…','ما تأكدت حالة الإيداع. ما أعدنا الإرسال وتقدر تتحقق مرة ثانية.'));
  // This control never calls score, even after a network failure.
  e('score-check').addEventListener('click',()=>pendingScore&&guarded(checkScore,
   'جارٍ قراءة سجل التقييم دون إعادة الإرسال…','ما تأكدت حالة التقييم. ما أعدنا الإرسال؛ تقدر تتحقق مرة ثانية.'));
  clear();return {load,clear};
 };
})();
