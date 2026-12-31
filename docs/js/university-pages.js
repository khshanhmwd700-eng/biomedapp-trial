(() => {
'use strict';
if(window.top!==window.self)return;
const e=x=>document.getElementById(x),root=e('university-directory');
if(!root)return;
const cfg=window.biomedReleaseConfig,origin=cfg?.apiOrigin||'',key=cfg?.publishableKey||'';
let lang='ar',epoch=0,catalog=[],chosen=null,actor=null;
const t=(a,b)=>lang==='ar'?a:b;
const id=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
const str=(x,n=240)=>typeof x==='string'&&x.length<=n;
const el=(tag,txt)=>{const node=document.createElement(tag);if(txt!=null)node.textContent=String(txt);return node};
const say=x=>{e('up-status').textContent=x};
function card(parent,title){const c=el('section');c.className='up-card';c.append(el('h2',title));parent.append(c);return c;}
function safeFetch(input,options){
 let url;try{url=new URL(typeof input==='string'?input:input.href)}catch{return Promise.reject(Error('URL'))}
 if(url.origin!==origin||url.hash||url.username||url.password)return Promise.reject(Error('Read-only'));
 const method=options?.method||'GET';
 const authRead=method==='GET'&&url.pathname==='/auth/v1/user'&&!url.search;
 const refresh=method==='POST'&&url.pathname==='/auth/v1/token'&&url.search==='?grant_type=refresh_token';
 if(!authRead&&!refresh){
  if(url.search||method!=='POST'||url.pathname!=='/rest/v1/rpc/biomedapp_university_pages_v1')return Promise.reject(Error('Read-only'));
  let c;try{c=JSON.parse(options.body).cmd}catch{return Promise.reject(Error('Invalid request'))}
  if(!c||!['catalog','read'].includes(c.op)||(c.op==='read'&&!id(c.university_id)))return Promise.reject(Error('Read-only'));
 }
 return fetch(url.href,{...options,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
}
if(!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(origin)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key)||typeof window.supabase?.createClient!=='function'){say(t('خدمة الجامعات غير مهيأة.','University service not configured.'));return}
const client=window.supabase.createClient(origin,key,{auth:{storageKey:"biomedapp-student-trial-v12-auth",persistSession:true,autoRefreshToken:false,detectSessionInUrl:false},global:{fetch:safeFetch}});
async function rpc(name,cmd,g){const u=await client.auth.getUser();if(g!==epoch||u.error||!id(u.data?.user?.id)||u.data.user.role!=='authenticated'||u.data.user.is_anonymous===true||!u.data.user.email_confirmed_at||actor&&actor!==u.data.user.id)throw Error('Sign in');actor=u.data.user.id;const r=await client.rpc(name,{cmd});if(g!==epoch||r.error||!r.data)throw Error('Server');const after=await client.auth.getUser();if(g!==epoch||after.error||after.data?.user?.id!==u.data.user.id)throw Error('Session');return r.data}
const name=x=>lang==='en'&&str(x.name_en)&&x.name_en?x.name_en:x.name_ar;
function language(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';e('up-heading').textContent=t('شبكة الجامعات العربية','Arab Universities Network');e('up-label').textContent=t('الجامعة المسجّلة','Registered university');e('up-refresh').textContent=t('تحديث','Refresh');e('up-lang').textContent=lang==='ar'?'English':'العربية';}
function paintCatalog(){const select=e('up-university');select.replaceChildren();for(const row of catalog){const o=el('option',name(row));o.value=row.id;select.append(o)}if(chosen&&catalog.some(x=>x.id===chosen))select.value=chosen;chosen=select.value||null;select.disabled=!catalog.length;}
function image(parent,x,kind){if(!x||!str(x.path)||!str(x.attribution))return;const pattern=kind==='logo'?/^\/university-logos\/[a-z0-9][a-z0-9-]{0,88}\.(webp|jpg|jpeg|png)$/:/^\/university-photos\/[a-z0-9][a-z0-9-]{0,88}\.(webp|jpg|jpeg|png)$/;if(!pattern.test(x.path))return;
 const f=el('figure'),im=el('img');im.className='university-'+kind;im.alt=kind==='logo'?t('شعار معتمد','Approved logo'):t('صورة مبنى معتمدة','Approved building photo');im.src=location.pathname.replace(/\/[^/]*$/,'')+x.path;im.addEventListener('error',()=>f.remove(),{once:true});f.append(im,el('figcaption',x.attribution));parent.append(f)}
function item(parent,label,value){const p=el('p');p.append(el('strong',label+': '),document.createTextNode(value));parent.append(p)}
const office=x=>x?.appointed?(str(x.name,80)&&x.name?x.name:t('مكلّف؛ الاسم غير منشور بموافقة','Appointed; name not publicly consented')):t('لا تكليف مثبت','No current appointment');
function archive(parent){const c=card(parent,t('نتائج الدوري وأرشيف المواسم','League results and archive'));const a=el('a',t('عرض النتائج الرسمية وأرشيف المواسم','View official results and season archive'));a.href='./university-results.html?from=directory';c.append(a);}
async function read(u){const g=++epoch,p=e('up-detail');p.replaceChildren();if(!id(u))return;say(t('جارٍ قراءة صفحة الجامعة…','Loading university page…'));try{
 const x=await rpc('biomedapp_university_pages_v1',{op:'read',university_id:u},g);
 if(x.id!==u||!str(x.name_ar)||!Array.isArray(x.programs)||!Array.isArray(x.projects)||!Array.isArray(x.news)||!Number.isInteger(x.member_count)||!Number.isInteger(x.project_count))throw Error();
 const head=card(p,name(x));image(head,x.logo,'logo');image(head,x.photo,'photo');
 item(head,t('البلد والمحافظة','Country and governorate'),String(x.country_ar)+' · '+String(x.governorate_ar));item(head,t('السفير','Ambassador'),office(x.ambassador));item(head,t('الرئيس','Team president'),office(x.president));item(head,t('الأعضاء المقبولون حالياً','Current approved members'),String(x.member_count));item(head,t('المشاريع المنشورة','Published projects'),String(x.project_count));
 const pr=card(p,t('البرامج الأكاديمية','Academic programs'));for(const q of x.programs){if(str(q,120))pr.append(el('p',q))}if(!x.programs.length)pr.append(el('p',t('لم تُوثق برامج بعد.','Programs not yet verified.')));
 const joining=card(p,t('الانضمام والتواصل','Join and contact'));joining.append(el('p',x.join_open?t('التسجيل متاح للطلبة المؤهلين من هذه الجامعة.','Registration is open to eligible students of this university.'):t('لا تسجيل مفتوح مؤكّد الآن.','No confirmed open registration now.')));
 const href=(anchor)=>'./account.html?university='+encodeURIComponent(u)+'#'+anchor;
 for(const [ar,en,anchor] of [['ابدأ توثيق انتسابك','Start affiliation verification','university-entry'],['كن سفير جامعتك • طلب الترشيح','Become your university ambassador • nomination','university-rank-entry']]){
  const row=el('p'),a=el('a',t(ar,en));a.href=href(anchor);row.append(a);joining.append(row);
 }
 if(str(x.contact_url)&&/^https:\/\/[a-z0-9][a-z0-9.-]*(\/[a-zA-Z0-9/_.-]*)?$/.test(x.contact_url)){const link=el('a',t('الموقع الجامعي الموثق','Verified university website'));link.href=x.contact_url;link.rel='noopener noreferrer';const row=el('p');row.append(link);joining.append(row);}
 const projects=card(p,t('المشاريع المنشورة','Published projects'));for(const row of x.projects)if(str(row.title,400))projects.append(el('p',row.title));if(!x.projects.length)projects.append(el('p',t('لا مشاريع منشورة مرتبطة بالجامعة.','No linked published projects.')));
 const news=card(p,t('الأخبار المعتمدة','Approved news'));for(const row of x.news)if(str(row.title,140)&&str(row.detail,1000)){news.append(el('h3',row.title),el('p',row.detail))}if(!x.news.length)news.append(el('p',t('لا أخبار منشورة.','No published news.')));
 say(t('قُرئت بيانات الجامعة من الخادم.','University data read from server.'));archive(p);
 }catch{if(g===epoch){p.replaceChildren();say(t('تعذّر قراءة صفحة الجامعة أو لم تعد مسجلة.','Page unavailable or university no longer registered.'))}}}
async function load(){const g=++epoch;const prior=chosen;catalog=[];chosen=null;actor=null;e('up-detail').replaceChildren();e('up-university').replaceChildren();e('up-university').disabled=true;say(t('جارٍ جلب الجامعات المسجلة…','Loading registered universities…'));try{const r=await rpc('biomedapp_university_pages_v1',{op:'catalog'},g);if(!Array.isArray(r.universities)||r.universities.length>500||r.universities.some(x=>!id(x.id)||!str(x.name_ar)))throw Error();catalog=r.universities;chosen=prior;paintCatalog();if(chosen)await read(chosen);else say(t('لا توجد صفحات جامعات مؤهلة للعرض حالياً. قد توجد سجلات في دليل المالك؛ يلزم استكمال الانتساب والإتاحة قبل ظهور الصفحة.','No university pages are currently eligible to be shown. Owner registry records may exist; affiliation and availability must be established before a page appears.'))}catch{if(g===epoch){catalog=[];chosen=null;actor=null;paintCatalog();say(t('تعذّر تأكيد القائمة. سجّل الدخول بحساب مؤكد أو أعد التحديث.','The catalog could not be confirmed. Sign in with a confirmed account or refresh.'));}}}
function clearSession(){epoch++;catalog=[];chosen=null;actor=null;paintCatalog();e('up-detail').replaceChildren();say(t('تغيّرت الجلسة. حدّث القائمة بعد تسجيل الدخول.','Session changed. Sign in, then refresh the catalog.'));}
client.auth.onAuthStateChange?.((event,s)=>{if(event==='SIGNED_OUT'||actor&&s?.user?.id!==actor)clearSession()});
window.addEventListener('storage',ev=>{if(ev.key==='biomedapp-student-trial-v12-auth')clearSession()});
e('up-refresh').addEventListener('click',load);e('up-university').addEventListener('change',()=>{chosen=e('up-university').value;void read(chosen)});e('up-lang').addEventListener('click',()=>{lang=lang==='ar'?'en':'ar';language();paintCatalog();if(chosen)void read(chosen);else void load();});language();void load();
})();
