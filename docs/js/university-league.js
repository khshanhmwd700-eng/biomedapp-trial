(()=>{
'use strict';
if(window.top!==window.self)return;
const e=k=>document.getElementById('ul-'+k), uuid=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x),date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x)),num=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b,str=(s,n)=>typeof s==='string'&&s.length>0&&s.length<=n,hash=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s);
const el=(tag,text,parent)=>{const n=document.createElement(tag);n.textContent=text;parent.append(n);return n};
const say=s=>{e('status').textContent=s}, cfg=window.biomedReleaseConfig,origin=cfg?.apiOrigin||'',key=cfg?.publishableKey||'';
let busy=false,rev=0,owner=false,expected=null,seasons=[],actor=null;
const toggleBusy=on=>{busy=on;e('reload').disabled=on;e('season').disabled=on||!e('season').value};
function safeFetch(input,options){let u;try{u=new URL(typeof input==='string'?input:input.href)}catch{return Promise.reject(Error())}
if(u.origin!==origin||u.hash||u.username||u.password)return Promise.reject(Error());
const m=options?.method||'GET', user=m==='GET'&&u.pathname==='/auth/v1/user'&&!u.search,refresh=m==='POST'&&u.pathname==='/auth/v1/token'&&u.search==='?grant_type=refresh_token';
if(!user&&!refresh){if(m!=='POST'||u.search||u.pathname!=='/rest/v1/rpc/biomedapp_monthly_league_v1')return Promise.reject(Error());let c;try{c=JSON.parse(options.body).cmd}catch{return Promise.reject(Error())}if(!c||!['catalog','read','configure','preview_archive','archive'].includes(c.op))return Promise.reject(Error())}
return fetch(u.href,{...options,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
}
if(!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(origin)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key)||typeof window.supabase?.createClient!=='function'){say('الخدمة غير مهيأة.');return}
const client=window.supabase.createClient(origin,key,{auth:{storageKey:'biomedapp-student-trial-v12-auth',persistSession:true,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:safeFetch}});
async function request(cmd,g){const live=async()=>{const r=await client.auth.getUser();if(g!==rev||r.error||!uuid(r.data?.user?.id)||r.data.user.role!=='authenticated'||r.data.user.is_anonymous===true||!r.data.user.email_confirmed_at||actor&&r.data.user.id!==actor)throw Error();return r.data.user.id};const id=await live();actor=id;const r=await client.rpc('biomedapp_monthly_league_v1',{cmd});if(g!==rev||r.error||!r.data||await live()!==id)throw Error();return r.data}
function valid(d){return d&&typeof d.weekly_included==='boolean'&&Array.isArray(d.monthly_slots)&&d.monthly_slots.length<=3&&new Set(d.monthly_slots.map(m=>m.month)).size===d.monthly_slots.length&&d.monthly_slots.every(m=>num(m.month,1,3)&&uuid(m.challenge_id)&&str(m.title,120)&&typeof m.published==='boolean'&&['reg_start','reg_end','submit_end','judge_start','judge_end','publish_after'].every(k=>date(m[k])))&&Array.isArray(d.standings)&&d.standings.length<=500&&new Set(d.standings.map(r=>r.university_id)).size===d.standings.length&&d.standings.every(r=>uuid(r.university_id)&&str(r.university_name,250)&&str(r.country,160)&&num(r.monthly_points,0,300)&&num(r.weekly_points,0,1400)&&r.total===r.monthly_points+r.weekly_points&&num(r.arab_rank,1,500)&&(r.country==='العراق'?num(r.iraq_rank,1,500):r.iraq_rank===null))&&ranked(d.standings,'arab_rank')&&ranked(d.standings.filter(r=>r.country==='العراق'),'iraq_rank')}
function ranked(rows,k){let prev=Infinity,rank=0;return rows.every((r,i)=>{if(r.total>prev)return false;if(r.total!==prev)rank=i+1;prev=r.total;return r[k]===rank})}
function drawRank(p,rows,k){p.replaceChildren();if(!rows.length){el('p','لا توجد نقاط مؤكدة لهذا الترتيب بعد؛ لا يوجد ترتيب تنافسي يمكن عرضه.',p);return}for(const r of rows){const line=el('div','',p);line.className='rank';el('b',r[k]+' · '+r.university_name+' · '+r.country,line);el('span','شهري: '+r.monthly_points+' | أسبوعي: '+r.weekly_points+' | المجموع: '+r.total,line)}}
function draw(v){if(typeof v.archived!=='boolean'||!valid(v.data)||(v.archived&&(!hash(v.sha256)||!date(v.published_at))))throw Error();const d=v.data;e('state').textContent=v.archived?'أرشيف الموسم المعتمد':'ترتيب تراكمي مؤقت · ليس ترتيباً نهائياً';
e('weekly').textContent=d.weekly_included?'سجل الاختبارات الأسبوعية المؤكدة مشمول.':'سجل الاختبارات الأسبوعية غير متاح؛ النقاط الشهرية فقط.';
const p=e('months');p.replaceChildren();for(let i=1;i<=3;i++){const m=d.monthly_slots.find(x=>x.month===i),div=el('div','',p);div.className='month';el('strong','الشهر '+i+' · '+(m?m.title:'لم يُعلن تحدٍ بعد'),div);if(m){el('p','التسجيل: '+new Date(m.reg_start).toLocaleString('ar-IQ')+' إلى '+new Date(m.reg_end).toLocaleString('ar-IQ'),div);el('p','التسليم حتى '+new Date(m.submit_end).toLocaleString('ar-IQ')+' · '+(m.published?'نتيجة منشورة':'النتيجة غير منشورة'),div);if(m.published){const a=el('a','النتيجة الرسمية',div);a.href='./university-results.html?challenge='+encodeURIComponent(m.challenge_id)}}}
drawRank(e('arab'),d.standings,'arab_rank');drawRank(e('iraq'),d.standings.filter(r=>r.country==='العراق'),'iraq_rank');e('details').hidden=false}
function reset(){expected=null;e('archive').disabled=true;e('review').hidden=true;e('review').replaceChildren()}
function clearSession(){++rev;actor=null;owner=false;seasons=[];reset();e('season').replaceChildren();e('details').hidden=e('owner').hidden=true;for(const k of ['state','weekly','months','arab','iraq'])e(k).replaceChildren();toggleBusy(false);say('تغيّرت جلسة الحساب. سجّل الدخول ثم حدّث الدوري.');}
client.auth.onAuthStateChange?.((event,s)=>{if(event==='SIGNED_OUT'||actor&&s?.user?.id!==actor)clearSession()});
window.addEventListener('storage',ev=>{if(ev.key==='biomedapp-student-trial-v12-auth')clearSession()});
async function run(kind){if(busy)return;toggleBusy(true);const g=++rev;const prior=e('season').value;let key=prior;reset();try{say('جارٍ التحقق من الخادم…');if(kind==='list'){e('details').hidden=true;e('owner').hidden=true;owner=false;const r=await request({op:'catalog'},g);if(typeof r.owner!=='boolean'||!Array.isArray(r.seasons)||r.seasons.length>100||r.seasons.some(s=>!uuid(s.id)||!str(s.title,120)||!date(s.starts_at)||!date(s.ends_at)||typeof s.archived!=='boolean'))throw Error();owner=r.owner;seasons=r.seasons;e('season').replaceChildren();for(const s of r.seasons){const o=el('option',s.title+(s.archived?' · مؤرشف':''),e('season'));o.value=s.id}if(r.seasons.some(s=>s.id===prior))e('season').value=prior;key=e('season').value;if(!key){e('owner').hidden=!owner;e('form').hidden=true;e('preview').hidden=e('archive').hidden=true;say('لا يوجد موسم جامعي معلن حالياً.');return}}
if(!uuid(key))throw Error();const v=await request({op:'read',season_id:key},g);draw(v);e('owner').hidden=!owner;e('form').hidden=e('preview').hidden=e('archive').hidden=v.archived;say('قُرئت بيانات الموسم من الخادم.');
}catch{if(g===rev){actor=null;owner=false;seasons=[];e('season').replaceChildren();reset();e('details').hidden=e('owner').hidden=true;say('تعذّر تأكيد الدوري؛ لا يمكن اعتباره خالياً. سجّل الدخول بحساب مؤكد ثم حدّث الصفحة.')}}finally{if(g===rev)toggleBusy(false)}}
async function write(cmd){if(busy||!owner||!uuid(cmd.season_id))return;toggleBusy(true);const g=++rev;let refresh=false;try{say('جارٍ التحقق…');const r=await request(cmd,g);if(cmd.op==='preview_archive'){if(r.archived!==false||!hash(r.sha256)||!valid(r.data)||!r.data.weekly_included)throw Error();expected=r.sha256;e('archive').disabled=false;e('review').hidden=false;e('review').replaceChildren();el('h4','معاينة الأرشيف المراد اعتماده',e('review'));drawRank(e('review'),r.data.standings,'arab_rank');say('راجع المعاينة ثم اعتمدها.');}else if(cmd.op==='archive'){if(r.archived!==true||r.sha256!==cmd.expected_sha256||!valid(r.data))throw Error();refresh=true}else{if(r.configured!==true||!uuid(r.challenge_id)||r.month!==cmd.month)throw Error();refresh=true}}
catch{if(g===rev){reset();say('لم يؤكد الخادم العملية. حدّث الحالة وتحقق من التواريخ والصلاحية قبل إعادة الطلب.')}}finally{if(g===rev){toggleBusy(false);if(refresh)await run('list')}}}
e('reload').addEventListener('click',()=>run('list'));e('season').addEventListener('change',()=>run('read'));
// Populate only a local date proposal. No request until the owner submits.
const localInput=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
function addMonthUTC(value,n){
 const x=new Date(value),y=x.getUTCFullYear(),m=x.getUTCMonth()+n;
 const last=new Date(Date.UTC(y,m+1,0)).getUTCDate();
 return new Date(Date.UTC(y,m,Math.min(x.getUTCDate(),last),x.getUTCHours(),x.getUTCMinutes(),x.getUTCSeconds(),x.getUTCMilliseconds()));
}
e('propose')?.addEventListener('click',()=>{
 if(busy||!owner||e('form').hidden)return;
 const s=seasons.find(x=>x.id===e('season').value),month=Number(e('month').value);if(!s||s.archived||!num(month,1,3))return;
 const a=addMonthUTC(s.starts_at,month-1),b=addMonthUTC(s.starts_at,month);
 const start=Math.max(a.getTime()+14*86400000,Date.now()+86400000),offsets=[0,3,8,8,11,12];
 if(start+offsets.at(-1)*86400000>b.getTime()){say('لا توجد مدة كافية لهذا الاقتراح داخل الشهر؛ اختر مواعيد يدوياً أو شهراً تالياً.');return;}
 const ids=['reg_start','reg_end','submit_end','judge_start','judge_end','publish_after'];
 ids.forEach((k,i)=>e(k).value=localInput(new Date(start+offsets[i]*86400000)));
 if(!e('title').value.trim())e('title').value=['تحدي مفاهيم وأجهزة الطب الحياتي','تحدي حل المسائل الهندسية','تحدي مشروع وابتكار الفريق'][month-1];
 say('مواعيد مقترحة فقط. راجعها قبل إنشاء التحدي.');
});
e('form').addEventListener('submit',ev=>{ev.preventDefault();const cmd={op:'configure',season_id:e('season').value,month:Number(e('month').value),title:e('title').value.trim()};try{for(const k of ['reg_start','reg_end','submit_end','judge_start','judge_end','publish_after'])cmd[k]=new Date(e(k).value).toISOString()}catch{say('أكمل التواريخ.');return}if(confirm('إنشاء تحدٍ شهري حقيقي في هذا الموسم؟'))void write(cmd)});
e('preview').addEventListener('click',()=>{reset();void write({op:'preview_archive',season_id:e('season').value})});
e('archive').addEventListener('click',()=>{if(!expected||!confirm('اعتماد أرشيف الموسم بشكل نهائي؟'))return;const cmd={op:'archive',season_id:e('season').value,expected_sha256:expected};reset();void write(cmd)});
void run('list');
})();
