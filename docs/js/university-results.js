(() => {
'use strict';
const id=x=>typeof x==='string'&&/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(x);
const dt=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
const text=x=>typeof x==='string'&&x.trim().length>0&&x.length<=250;
const shape=(x,k)=>x&&typeof x==='object'&&Object.keys(x).sort().join()===k.split(',').sort().join();
const archive=v=>shape(v,'published,challenges')&&v.published===true&&Array.isArray(v.challenges)&&v.challenges.length<=100&&v.challenges.every(x=>shape(x,'challenge,season,season_title,season_ends_at,challenge_title,published_at')&&id(x.challenge)&&id(x.season)&&text(x.season_title)&&text(x.challenge_title)&&dt(x.season_ends_at)&&dt(x.published_at));
function standings(rows){return Array.isArray(rows)&&rows.length>0&&rows.length<=250&&rows.every(r=>shape(r,'team_id,team_title,university_id,university_name,university_name_en,country,mean,score_count,arab_rank,iraq_rank')&&id(r.team_id)&&id(r.university_id)&&text(r.team_title)&&text(r.university_name)&&(r.university_name_en===null||typeof r.university_name_en==='string')&&text(r.country)&&Number.isFinite(r.mean)&&r.mean>=0&&r.mean<=100&&Number.isInteger(r.score_count)&&r.score_count>=2&&Number.isInteger(r.arab_rank)&&r.arab_rank>=1&&(r.country==='العراق'?Number.isInteger(r.iraq_rank)&&r.iraq_rank>=1:r.iraq_rank===null))&&new Set(rows.map(r=>r.team_id)).size===rows.length&&ranked(rows,'arab_rank')&&ranked(rows.filter(r=>r.country==='العراق'),'iraq_rank');}
function ranked(rows,key){let prev=Infinity,rank=0;return rows.every((r,i)=>{if(r.mean>prev)return false;if(r.mean!==prev)rank=i+1;prev=r.mean;return r[key]===rank;});}
const detail=(v,k)=>shape(v,'published,challenge_id,season_id,season_title,season_ends_at,challenge_title,published_at,results')&&v.published===true&&v.challenge_id===k&&id(v.season_id)&&text(v.season_title)&&text(v.challenge_title)&&dt(v.published_at)&&dt(v.season_ends_at)&&standings(v.results);
window.BiomedOfficialResultsValidators=Object.freeze({archive,detail,standings});
if(!document.getElementById('ur-challenge'))return;
const e=k=>document.getElementById('ur-'+k),strings={
ar:{back:'← شبكة الجامعات',title:'نتائج دوري الجامعات الرسمية',intro:'النتائج المنشورة من المالك بعد التحكيم، وليست مسودات.', 'archive-label':'أرشيف المواسم والتحديات','select-label':'اختر تحدياً',retry:'تحديث النتائج',more:'تحميل المزيد','arab-label':'الترتيب العربي الشامل (يتضمن العراق)','iraq-label':'الترتيب العراقي',loading:'جارٍ الاتصال بخادم النتائج…',empty:'لا توجد نتائج رسمية منشورة بعد.',none:'لا توجد فرق عراقية مؤهلة في هذه النتيجة.',signin:'سجّل الدخول بحساب مؤكد أولاً ثم حدّث النتائج.',fail:'النتائج غير متاحة من الخادم حالياً. لم تُعرض بيانات غير مؤكدة.',published:'نُشرت',judges:'حكّام'},
en:{back:'← University network',title:'Official university league results',intro:'Owner-published results after judging, not drafts.','archive-label':'Season and challenge archive','select-label':'Choose a challenge',retry:'Refresh results',more:'Load more','arab-label':'Overall Arab rankings (including Iraq)','iraq-label':'Iraqi rankings',loading:'Connecting to results server…',empty:'No official results have been published yet.',none:'No eligible Iraqi teams in these results.',signin:'Sign in with a confirmed account, then refresh results.',fail:'Results unavailable from the server. No unverified data is displayed.',published:'Published',judges:'judges'}};
let lang='ar',catalog=[],current=null,revision=0,busy=false;
const requested=new URLSearchParams(location.search).get('challenge');
function t(k){return strings[lang][k];}
function status(k){e('status').textContent=t(k);}
function renderRanking(host,rows,key){host.replaceChildren();if(!rows.length){host.textContent=t('none');return;}
 const el=(tag,value,parent)=>{const n=document.createElement(tag);n.textContent=value;parent.append(n);return n;};
 for(const r of rows){const line=el('div','',host);line.className='row';el('strong','#'+r[key],line);const body=el('div','',line);
 el('strong',r.team_title,body);el('small',(lang==='en'&&r.university_name_en?r.university_name_en:r.university_name)+' · '+r.country,body);
 const score=el('div',new Intl.NumberFormat(lang,{maximumFractionDigits:2}).format(r.mean)+' / 100',line);score.className='score';el('small',r.score_count+' '+t('judges'),score);}
}
function draw(){for(const k of ['back','title','intro','archive-label','select-label','retry','more','arab-label','iraq-label'])e(k).textContent=t(k);
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';e('language').textContent=lang==='ar'?'English':'العربية';
 if(!current){e('result').hidden=true;return;}e('result').hidden=false;e('round').textContent=current.challenge_title+' · '+current.season_title;
 e('published').textContent=t('published')+' '+new Date(current.published_at).toLocaleString(lang);
 renderRanking(e('arab'),current.results,'arab_rank');renderRanking(e('iraq'),current.results.filter(r=>r.iraq_rank!==null),'iraq_rank');}
e('language').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';draw();});
async function request(cmd){return window.BiomedUniversityReadAuth.request('biomedapp_university_results',{cmd});}
async function load(){const key=e('challenge').value;const g=++revision;current=null;draw();status('loading');
 try{const r=await request({op:'challenge',challenge_id:key});if(g!==revision)return;if(!detail(r,key))throw Error();current=r;draw();e('status').textContent='';}catch{if(g===revision){current=null;draw();status('fail');}}}
async function list(more){if(busy)return;busy=true;if(!more){++revision;current=null;draw();e('challenge').disabled=true;e('more').hidden=true;}status('loading');try{const last=catalog.at(-1);const cmd=more&&last?{op:'archive',before:last.season_ends_at,before_id:last.challenge}:{op:'archive'};const r=await request(cmd);if(!archive(r))throw Error();
 const seen=new Set(catalog.map(x=>x.challenge));if(more&&r.challenges.some(x=>seen.has(x.challenge)))throw Error();
 catalog=more?[...catalog,...r.challenges]:r.challenges;const prior=e('challenge').value;e('challenge').replaceChildren();
 const groups=new Map();for(const x of catalog){if(!groups.has(x.season)){const g=document.createElement('optgroup');g.label=x.season_title;e('challenge').append(g);groups.set(x.season,g);}
 const o=document.createElement('option');o.value=x.challenge;o.textContent=x.challenge_title;groups.get(x.season).append(o);}
 e('challenge').disabled=!catalog.length;e('more').hidden=r.challenges.length<100;
 if(!catalog.length){status('empty');return;}e('challenge').value=catalog.some(x=>x.challenge===prior)?prior:catalog.some(x=>x.challenge===requested)?requested:catalog[0].challenge;await load();
 }catch(err){status(err?.message==='Sign in'?'signin':'fail');}finally{busy=false;}}
e('challenge').addEventListener('change',load);e('more').addEventListener('click',()=>list(true));e('retry').addEventListener('click',()=>list(false));
if(new URLSearchParams(location.search).get('from')==='directory')e('back').href='./universities.html';draw();void list(false);
})();
