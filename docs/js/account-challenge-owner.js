(() => {
 'use strict';
 const times=['reg_start','reg_end','submit_end','judge_start','judge_end','publish_after'];
 const id=x=>typeof x==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x);
 const text=(x,m)=>typeof x==='string'&&x.trim().length>0&&x.length<=m;
 const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)&&/(?:Z|[+-]\d\d:\d\d)$/.test(x)&&Number.isFinite(Date.parse(x));
 const shape=(x,keys)=>x&&typeof x==='object'&&Object.keys(x).sort().join()===keys.split(',').sort().join();
 const list=(a,test,key=x=>x.id,max=100)=>Array.isArray(a)&&a.length<=max&&a.every(test)&&new Set(a.map(key)).size===a.length;
 const season=s=>shape(s,'id,title,starts_at,registration_ends_at,ends_at')&&id(s.id)&&text(s.title,120)&&
  [s.starts_at,s.registration_ends_at,s.ends_at].every(date)&&Date.parse(s.starts_at)<Date.parse(s.registration_ends_at)&&Date.parse(s.registration_ends_at)<Date.parse(s.ends_at);
 const configured=c=>shape(c,'id,season,title,'+times.join(','))&&id(c.id)&&id(c.season)&&text(c.title,120)&&times.every(k=>date(c[k]));
 const challenge=c=>shape(c,'id,title,judge_start')&&id(c.id)&&text(c.title,120)&&date(c.judge_start);
 const judge=j=>shape(j,'id,label')&&id(j.id)&&text(j.label,120);
 const pair=a=>shape(a,'challenge_id,member_id')&&id(a.challenge_id)&&id(a.member_id);
 const setup=v=>shape(v,'owner,seasons,challenges,judges,assignments')&&v.owner===true&&list(v.seasons,season)&&
  list(v.challenges,challenge)&&list(v.judges,judge)&&list(v.assignments,pair,x=>x.challenge_id+':'+x.member_id,500);
 const local=v=>{
  if(typeof v!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(v))return NaN;
  const d=new Date(v);if(!Number.isFinite(d.getTime()))return NaN;
  const w=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  return w===v?d.getTime():NaN;
 };
 window.createBiomedChallengeOwner=({getSession,isCurrent,verify})=>{
  const e=k=>document.getElementById('aco-'+k);
  if(!e('panel'))return null;
  const draft=window.createBiomedChallengeDraft?.({getSession,isCurrent,verify});
  let revision=0,busy=false,data=null;
  const status=t=>{e('status').textContent=t};
  function options(k,rows,label){const el=e(k),prior=el.value;el.replaceChildren();for(const r of rows){
   const o=document.createElement('option');o.value=r.id;o.textContent=label(r);el.append(o);
  }el.value=rows.some(r=>r.id===prior)?prior:rows[0]?.id||'';}
  function seasonWindow(){const s=data?.seasons.find(x=>x.id===e('season').value);
   if(!s){e('window').textContent='';return;}
   const en=document.documentElement?.lang==='en', fmt=v=>new Date(v).toLocaleString(en?'en-GB':'ar-IQ');
   const start=fmt(s.starts_at),end=fmt(s.ends_at),deadline=fmt(s.registration_ends_at);
   e('window').textContent=en?`Season: ${start} to ${end}. Registration closes: ${deadline}`:`الموسم من ${start} إلى ${end}. آخر تسجيل: ${deadline}`;
  }
  function judgeOptions(){
   const c=e('challenge').value,j=data?.judges.filter(y=>!data.assignments.some(a=>a.challenge_id===c&&a.member_id===y.id))||[];
   options('judge',j,x=>x.label);e('assign').hidden=!c||!(data?.judges.length);
   e('assign').querySelector('button').disabled=!j.length;
  }
  function paint(v){data=v;const s=v?.seasons.filter(x=>Date.parse(x.registration_ends_at)>Date.now())||[];
   const c=v?.challenges.filter(x=>Date.parse(x.judge_start)>Date.now())||[];options('season',s,x=>x.title);options('challenge',c,x=>x.title);
   seasonWindow();judgeOptions();e('create').hidden=!s.length;e('tools').hidden=!v;if(v)e('panel').hidden=false;
  }
  function clear(){draft?.clear();revision++;busy=false;paint(null);e('panel').hidden=true;e('name').value='';times.forEach(k=>{e(k).value=''});
   e('refresh').disabled=false;status('أدوات الإعداد تتطلب تحقق الخادم من حساب المالك.');
  }
  async function rpc(s,g,cmd){await verify(s);if(!isCurrent(s)||g!==revision)throw Error();
   const r=await s.client.rpc('biomedapp_university_challenge',{cmd});if(!isCurrent(s)||g!==revision||r.error)throw Error();return r.data;
  }
  async function read(s,g){const v=await rpc(s,g,{op:'owner_setup'});if(!setup(v))throw Error();return v;}
  async function working(fn,update=false){
   const s=getSession();if(!s||busy)return;busy=true;const g=++revision;e('tools').hidden=true;e('refresh').disabled=true;status('جارٍ التحقق من خادم التحديات…');
   try{await fn(s,g);}catch{if(g===revision&&isCurrent(s)){draft?.clear();paint(null);status(update?
    'لم يتأكد الحفظ من الخادم. حدّث الحالة أولاً قبل إعادة المحاولة.':
    'إدارة التحديات غير متاحة لهذا الحساب أو لم تُفعَّل خدمة الإعداد بعد.');}}
   finally{if(g===revision&&isCurrent(s)){busy=false;e('refresh').disabled=false;}}
  }
  const load=()=>working(async(s,g)=>{e('panel').hidden=true;const v=await read(s,g);paint(v);status('تحقّق الخادم من صلاحية المالك.');});
  const matches=(c,cmd)=>c.season===cmd.season_id&&c.title===cmd.title&&times.every(k=>Date.parse(c[k])===Date.parse(cmd[k]));
  e('refresh').addEventListener('click',load);e('season').addEventListener('change',seasonWindow);e('challenge').addEventListener('change',judgeOptions);
  e('create').addEventListener('submit',ev=>{
   ev.preventDefault();if(!data||busy)return;
   const seasonId=e('season').value,title=e('name').value.trim(),d=times.map(k=>local(e(k).value));
   if(!data.seasons.some(x=>x.id===seasonId)||title.length<2||title.length>120||/[\u0000-\u001f\u007f]/.test(title)||
    !d.every(Number.isFinite)||!(d[0]<d[1]&&d[1]<d[2]&&d[2]<=d[3]&&d[3]<d[4]&&d[4]<=d[5])){
    status('تحقق من الاسم ورتّب التسجيل والتسليم والتحكيم وموعد الإعلان.');return;
   }
   const cmd={op:'configure',season_id:seasonId,title,...Object.fromEntries(times.map((k,i)=>[k,new Date(d[i]).toISOString()]))};
   return working(async(s,g)=>{
    const v=await read(s,g),season=v.seasons.find(x=>x.id===seasonId);
    if(!season)throw Error();
    if(d[0]<Math.max(Date.now(),Date.parse(season.starts_at))||d[1]>Date.parse(season.registration_ends_at)||d[5]>Date.parse(season.ends_at)){
     paint(v);status('حدّد تواريخ ضمن حدود الموسم الحالية وبداية تسجيل مستقبلية.');return;}
    if(v.challenges.some(c=>c.title===cmd.title&&Date.parse(c.judge_start)===d[3])){paint(v);status('يوجد تحدٍّ بالاسم نفسه وبداية التحكيم نفسها في سجل الخادم. لم يُرسل طلب جديد.');return;}
    const r=await rpc(s,g,cmd);if(!configured(r)||!matches(r,cmd))throw Error();
    const after=await read(s,g);if(!after.challenges.some(c=>c.id===r.id&&c.title===r.title&&Date.parse(c.judge_start)===Date.parse(r.judge_start)))throw Error();
    paint(after);e('name').value='';times.forEach(k=>{e(k).value=''});status('تأكد حفظ إعداد التحدّي من الخادم.');
   },true);
  });
  e('assign').addEventListener('submit',ev=>{
   ev.preventDefault();if(!data||busy)return;
   const challenge_id=e('challenge').value,member_id=e('judge').value;
   if(!data.challenges.some(x=>x.id===challenge_id)||!data.judges.some(x=>x.id===member_id))return;
   const assigned=v=>v.assignments.some(p=>p.challenge_id===challenge_id&&p.member_id===member_id);
   return working(async(s,g)=>{
    const v=await read(s,g);
    if(!v.challenges.some(x=>x.id===challenge_id&&Date.parse(x.judge_start)>Date.now())||!v.judges.some(x=>x.id===member_id))throw Error();
    const readReceipt=async()=>{const p=await rpc(s,g,{op:'owner_judge_receipt',challenge_id,member_id});
     if(p!==null&&(!pair(p)||p.challenge_id!==challenge_id||p.member_id!==member_id))throw Error();return p;};
    if(assigned(v)||await readReceipt()){paint(v);status('هذا المحكّم معيّن بالفعل. لم يُرسل طلب جديد.');return;}
    const r=await rpc(s,g,{op:'assign_judge',challenge_id,member_id});if(!shape(r,'assigned')||r.assigned!==true)throw Error();
    if(!await readReceipt())throw Error();const after=await read(s,g);
    if(!assigned(after))after.assignments.push({challenge_id,member_id});
    paint(after);status('تأكد تعيين المحكّم من الخادم.');
   },true);
  });
  window.addEventListener?.('biomed:account-language',seasonWindow);
  clear();return {clear,load};
 };
})();
