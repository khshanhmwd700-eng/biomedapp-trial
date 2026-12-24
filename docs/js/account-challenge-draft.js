(() => {
 'use strict';
 const id=x=>typeof x==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x);
 const shape=(v,k)=>v&&typeof v==='object'&&Object.keys(v).sort().join()===k.split(',').sort().join();
 const text=(x,max)=>typeof x==='string'&&x.trim()&&x.length<=max;
 const unique=(rows,max,valid,key)=>Array.isArray(rows)&&rows.length<=max&&rows.every(valid)&&new Set(rows.map(key)).size===rows.length;
 const catalog=v=>shape(v,'owner,challenges')&&v.owner===true&&unique(v.challenges,100,c=>shape(c,'id,title,judge_end')&&id(c.id)&&text(c.title,120)&&typeof c.judge_end==='string'&&Number.isFinite(Date.parse(c.judge_end)),c=>c.id);
 const rubric=[['innovation','الابتكار',25],['accuracy','الدقة',25],['engineering','التنفيذ الهندسي',20],['references','المراجع',15],['presentation','العرض',10],['deadline','الالتزام بالموعد',5]];
 const num=(v,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=max;
 const row=r=>shape(r,'entry_id,team_id,team_title,university_id,score_count,mean,criterion_means,draft_rank,eligibility')&&
  [r.entry_id,r.team_id,r.university_id].every(id)&&text(r.team_title,100)&&Number.isSafeInteger(r.score_count)&&r.score_count>=0&&
  (r.score_count===0?r.mean===null&&r.criterion_means===null:num(r.mean,100)&&shape(r.criterion_means,rubric.map(([k])=>k).join())&&rubric.every(([k,,m])=>num(r.criterion_means[k],m)))&&
  (r.eligibility==='draft_ranked'?r.score_count>=2&&Number.isInteger(r.draft_rank)&&r.draft_rank>=1&&r.draft_rank<=250:
   r.draft_rank===null&&(r.eligibility==='team_ineligible'||r.eligibility==='insufficient_scores'&&r.score_count<2));
 function consistentStandings(entries){
  let previous=Infinity,ranked=0,rank=0,closedRanks=false;
  const teams=new Set();
  for(const entry of entries){
   if(teams.has(entry.team_id))return false;
   teams.add(entry.team_id);
   if(entry.draft_rank===null){closedRanks=true;continue;}
   if(closedRanks||entry.mean>previous)return false;
   ranked++;
   if(entry.mean!==previous)rank=ranked;
   if(entry.draft_rank!==rank)return false;
   previous=entry.mean;
  }
  return true;
 }
 const draft=(v,key)=>shape(v,'challenge_id,status,minimum_scores,published,entries')&&v.challenge_id===key&&v.minimum_scores===2&&v.published===false&&
  unique(v.entries,250,row,r=>r.entry_id)&&consistentStandings(v.entries)&&(v.status==='draft_only'||v.status==='judging_open'&&!v.entries.length);
 const n=new Intl.NumberFormat('ar-IQ',{maximumFractionDigits:2});
 window.createBiomedChallengeDraft=({getSession,isCurrent,verify})=>{
  const e=k=>document.getElementById('acd-'+k);
  if(!e('panel'))return null;
  let rounds=[],rev=0,busy=false,official=null;
  const controls=document.createElement('div');controls.hidden=true;
  const previewButton=document.createElement('button');previewButton.type='button';previewButton.textContent='معاينة النشر الرسمي / Preview publication';
  const publishButton=document.createElement('button');publishButton.type='button';publishButton.textContent='نشر النتائج رسمياً / Publish official results';publishButton.disabled=true;
  const officialList=document.createElement('ol');controls.append(previewButton,publishButton,officialList);e('result').after(controls);
  function resetOfficial(){official=null;controls.hidden=true;publishButton.disabled=true;officialList.replaceChildren();}
  const resultRows=r=>window.BiomedOfficialResultsValidators?.standings(r)===true;
  function validOfficial(v,key,published){return shape(v,'published,challenge_id,sha256,results')&&v.published===published&&v.challenge_id===key&&typeof v.sha256==='string'&&/^[a-f0-9]{64}$/.test(v.sha256)&&resultRows(v.results);}
  function showOfficial(v){officialList.replaceChildren();for(const r of v.results){const line=el('li','',officialList);el('strong',r.team_title+' · '+r.university_name,line);el('p','عربياً / Arab #'+r.arab_rank+(r.iraq_rank!==null?' · عراقياً / Iraq #'+r.iraq_rank:'')+' · '+r.mean+' / 100',line);}}
  const status=t=>{e('status').textContent=t};
  function clear(){resetOfficial();rev++;busy=false;rounds=[];e('pick').replaceChildren();e('result').replaceChildren();e('refresh').disabled=false;e('form').hidden=true;status('');}
  async function rpc(s,g,name,args){await verify(s);if(g!==rev||!isCurrent(s))throw Error();
   const r=await s.client.rpc(name,args);if(g!==rev||!isCurrent(s)||r.error)throw Error();return r.data;
  }
  async function work(fn){
   const s=getSession();if(!s||busy)return;busy=true;const g=++rev;e('refresh').disabled=true;e('form').hidden=true;e('result').replaceChildren();status('جارٍ التحقق من خادم التحديات…');
   try{await fn(s,g);}catch{if(g===rev&&isCurrent(s)){clear();status('مراجعة المسوّدة غير متاحة لهذا الحساب أو لم تُفعَّل بعد.');}}
   finally{if(g===rev&&isCurrent(s)){busy=false;e('refresh').disabled=false;e('form').hidden=!rounds.length;}}
  }
  function el(tag,value,parent){const x=document.createElement(tag);x.textContent=value;parent.append(x);return x;}
  previewButton.addEventListener('click',()=>{const key=e('pick').value;if(!rounds.some(c=>c.id===key))return;official=null;publishButton.disabled=true;work(async(s,g)=>{const v=await rpc(s,g,'biomedapp_university_results',{cmd:{op:'preview',challenge_id:key}});if(!validOfficial(v,key,false))throw Error();official=v;showOfficial(v);controls.hidden=false;publishButton.disabled=false;status('معاينة رسمية غير منشورة — راجع الترتيب ثم اعتمده / Unpublished official preview');});});
  publishButton.addEventListener('click',()=>{const v=official,key=e('pick').value;if(!v||v.challenge_id!==key||!window.confirm('نشر هذه النتائج رسمياً للحسابات المؤكدة؟ لن تُعدّل اللقطة المنشورة. / Publish these results permanently for verified accounts?'))return;publishButton.disabled=true;work(async(s,g)=>{const r=await rpc(s,g,'biomedapp_university_results',{cmd:{op:'publish',challenge_id:key,expected_sha256:v.sha256}});if(!validOfficial(r,key,true)||r.sha256!==v.sha256)throw Error();official=null;showOfficial(r);controls.hidden=false;previewButton.disabled=true;status('نُشرت النتائج الرسمية من الخادم / Official results published.');});});
  e('refresh').addEventListener('click',()=>work(async(s,g)=>{resetOfficial();previewButton.disabled=false;
   const v=await rpc(s,g,'biomedapp_challenge_draft_catalog');if(!catalog(v))throw Error();rounds=v.challenges;
   e('pick').replaceChildren();for(const c of rounds){const o=el('option',c.title,e('pick'));o.value=c.id;}e('pick').value=rounds[0]?.id||'';
   status(rounds.length?'اختر تحدّياً انتهى تحكيمه.':'لا توجد تحديات انتهى تحكيمها في قائمة الخادم.');
  }));
  e('pick').addEventListener('change',()=>{resetOfficial();previewButton.disabled=false;e('result').replaceChildren();status('اختر عرض المسوّدة لتحميل نتائج التحدي المحدّد.');});
  e('form').addEventListener('submit',ev=>{
   ev.preventDefault();const key=e('pick').value;if(!rounds.some(c=>c.id===key))return;
   return work(async(s,g)=>{
    resetOfficial();previewButton.disabled=false;const v=await rpc(s,g,'biomedapp_challenge_draft_review',{p_challenge:key});if(!draft(v,key))throw Error();
    if(v.status==='judging_open'){status('التحكيم لم ينتهِ بعد.');return;}
    controls.hidden=!v.entries.length;status(v.entries.length?'مسوّدة خاصة غير منشورة. التأهل للترتيب يتطلب درجتين مستقلتين على الأقل.':'لم تُسجّل مشاركات لهذا التحدي.');
    const ranks=new Map();for(const r of v.entries)if(r.draft_rank!==null)ranks.set(r.draft_rank,(ranks.get(r.draft_rank)||0)+1);
    for(const r of v.entries){
     const entry=el('li','',e('result'));el('strong',r.team_title,entry);
     const label=r.eligibility==='draft_ranked'?'المرتبة الأولية '+n.format(r.draft_rank)+(ranks.get(r.draft_rank)>1?' (تعادل)':''):
      r.eligibility==='team_ineligible'?'الفريق غير مؤهّل للترتيب':'عدد الدرجات أقل من الحد المطلوب';
     el('p',label+' · عدد الدرجات: '+n.format(r.score_count)+(r.mean===null?'':' · المتوسط: '+n.format(r.mean)+' / '+n.format(100)),entry);
     if(r.criterion_means){const details=el('details','',entry);el('summary','متوسط الدرجات حسب المعيار',details);
      const list=el('ul','',details);for(const [k,name,max] of rubric)el('li',name+': '+n.format(r.criterion_means[k])+' / '+n.format(max),list);}
    }
   });
  });
  clear();return {clear};
 };
})();
