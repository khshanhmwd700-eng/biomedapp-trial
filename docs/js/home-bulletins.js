/* Independent owner bulletins: never touches the scrolling ticker or its revisions. */
window.BiomedHomeBulletins=(()=>{
 'use strict';
 const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(x);
 const valid=x=>x&&uuid(x.id)&&Number.isSafeInteger(x.revision)&&x.revision>0&&typeof x.title==='string'&&[...x.title].length<=140&&typeof x.body==='string'&&[...x.body].length<=2000&&typeof x.published_public==='boolean'&&typeof x.updated_at==='string'&&Number.isFinite(Date.parse(x.updated_at));
 const tr=(a,b)=>document.documentElement.lang?.startsWith('en')?b:a;
 function create({client,host,editorHost,manageHost=host,addButton,feed,closeTicker}){
  const rpc=(name,args)=>client.rpc(name,args);
  const add=(p,t,txt)=>{const n=document.createElement(t);if(txt!==undefined)n.textContent=txt;p.append(n);return n};
  function btn(p,t,fn){const b=add(p,'button',t);b.type='button';b.addEventListener('click',fn);return b}
  const form=add(editorHost,'form');form.className='bioNewsTickerEditor bioBulletinEditor';form.hidden=true;
  const heading=add(form,'h3'),titleLabel=add(form,'label');add(titleLabel,'span',tr('عنوان الخبر','Headline'));const title=add(titleLabel,'input');title.maxLength=140;title.required=true;
  const bodyLabel=add(form,'label');add(bodyLabel,'span',tr('تفاصيل الخبر','News details'));const body=add(bodyLabel,'textarea');body.maxLength=2000;body.required=true;body.rows=4;
  const visibilityLabel=add(form,'label');visibilityLabel.className='bioBulletinAudience';const visibility=add(visibilityLabel,'input');visibility.type='checkbox';add(visibilityLabel,'span',tr('نشر الخبر للزوار أيضاً (بالإضافة للأعضاء)','Also publish the news for visitors'));
  const save=add(form,'button',tr('نشر الخبر','Publish news'));save.type='submit';
  const retry=btn(form,tr('تحقق من الحفظ','Check save'),()=>void readback());retry.hidden=true;
  const cancel=btn(form,tr('إلغاء','Cancel'),()=>{if(!busy&&!pending)close()});
  const feedback=add(editorHost,'p');feedback.className='bioNewsTickerFeedback';feedback.setAttribute('role','status');feedback.hidden=true;
  let generation=0,rows=[],actor=null,owner=false,busy=false,pending=null,draft=null,openRequested=new URLSearchParams(location.search).get("ownerNews")==="1";
  const speak=t=>{feedback.textContent=t;feedback.hidden=!t};
  const sync=()=>{save.disabled=busy||!!pending;title.readOnly=body.readOnly=busy||!!pending;visibility.disabled=cancel.disabled=busy||!!pending;retry.hidden=!pending;retry.disabled=busy};
  const close=()=>{if(busy||pending)return;form.hidden=true;draft=null;speak('')};
  const wipe=()=>{generation++;rows=[];actor=null;owner=false;busy=false;pending=null;draft=null;form.hidden=true;title.value=body.value='';visibility.checked=false;speak('');addButton.hidden=true;host.replaceChildren();if(manageHost!==host)manageHost.replaceChildren();sync()};
  async function user(){try{const t=await client.auth.getUser();return !t.error&&uuid(t.data?.user?.id)?t.data.user.id:null}catch{return null}}
  async function getFeed(id){const x=await rpc(id?'biomedapp_home_bulletins_v1':'biomedapp_public_home_bulletins_v1',id?{cmd:{op:'read'}}:undefined);if(x.error||!Array.isArray(x.data?.items)||x.data.items.length>30||!x.data.items.every(valid))throw Error();return x.data.items;}
  async function getOwner(id){if(!id)return false;try{const x=await rpc('biomedapp_home_bulletins_v1',{cmd:{op:'owner'}});return !x.error&&x.data?.owner===true}catch{return false}}
  function render(){
   host.replaceChildren();if(manageHost!==host)manageHost.replaceChildren();addButton.hidden=!owner;
   if(!rows.length){add(host,'p',tr('لا توجد أخبار منشورة حالياً.','No news has been published yet.'));return}
   for(const x of rows){
    const article=add(host,'article');article.className='bioHomeNewsItem';const date=add(article,'time',new Intl.DateTimeFormat(document.documentElement.lang?.startsWith('en')?'en':'ar-IQ',{dateStyle:'medium',timeZone:'Asia/Baghdad'}).format(new Date(x.updated_at)));date.dateTime=new Date(x.updated_at).toISOString();
    const h=add(article,'h4',x.title);h.setAttribute('data-no-ui-translation','');
    const b=add(article,'p',x.body);b.setAttribute('data-no-ui-translation','');b.className='bioBulletinText';
    if(owner){const actionRoot=manageHost===host?article:add(manageHost,'section');if(manageHost!==host){actionRoot.className='bioAcademicNewsRecord';add(actionRoot,'h4',x.title).setAttribute('data-no-ui-translation','');}const tools=add(actionRoot,'div');tools.className='bioHomeNewsActions';btn(tools,tr('تعديل الخبر','Edit news'),()=>void open(x));btn(tools,tr('إخفاء الخبر','Hide news'),()=>void hide(x));}
   }
  }
  async function load(){
   if(busy||pending)return false;
   const g=++generation;owner=false;addButton.hidden=true;if(manageHost!==host)manageHost.replaceChildren();
   const id=await user();if(g!==generation)return false;
   if(actor!==id){actor=id;rows=[];form.hidden=true;draft=null;speak('');host.replaceChildren()}
   try{
    const [list,allowed]=await Promise.all([getFeed(id),getOwner(id)]);
    if(g!==generation||await user()!==id||g!==generation)return false;
    rows=list;owner=allowed;render();if(!owner){form.hidden=true;draft=null}else if(openRequested){openRequested=false;const url=new URL(location.href);url.searchParams.delete("ownerNews");try{history.replaceState(null,"",url.pathname+url.search+url.hash)}catch{};void open(null,true)}
    return true;
   }catch{if(g===generation){rows=[];owner=false;addButton.hidden=true;host.replaceChildren();add(host,'p',tr('تعذّر تحميل الأخبار الآن.','Could not load news.'));form.hidden=true;}return false}
  }
  async function open(item=null,alreadyLoaded=false){
   if(busy||pending)return;
   if((!alreadyLoaded&&!await load())||!owner)return;
   if(item){item=rows.find(x=>x.id===item.id&&x.revision===item.revision);if(!item){speak(tr('تغيّر الخبر؛ افتحه مرة ثانية.','The news changed. Open it again.'));return}}
   closeTicker?.();
   draft={id:item?.id||crypto.randomUUID(),expected_revision:item?.revision||0};
   title.value=item?.title||'';body.value=item?.body||'';visibility.checked=item?item.published_public:true;heading.textContent=item?tr('تعديل خبر مستقل','Edit independent news'):tr('إضافة خبر مستقل','Add independent news');
   speak('');form.hidden=false;feed.open=true;sync();title.focus();
  }
  async function verifyOwner(id){return id&&await user()===id&&await getOwner(id)&&await user()===id}
  async function write(cmd){
   if(busy||pending||!owner)return;
   const id=actor,g=generation;
   busy=true;pending={cmd,id,g};sync();speak(tr('جارٍ حفظ الخبر…','Saving news…'));
   try{
    if(!await verifyOwner(id)||g!==generation){if(g===generation)wipe();return;}
    const response=await rpc('biomedapp_home_bulletins_v1',{cmd});
    if(g!==generation)return;
    if(response?.error?.code==='42501'){wipe();return}
    pending.ack=Boolean(!response.error&&response.data?.id===cmd.id&&response.data?.revision===cmd.expected_revision+1&&response.data?.active===(cmd.op==='publish'));
   }catch{/* A lost response is not permission to repeat a write. Read the server instead. */}
   finally{if(g===generation){busy=false;sync()}}
   if(g===generation&&pending)await readback();
  }
  async function readback(){
   const attempt=pending;if(!attempt||busy)return;busy=true;sync();
   const {cmd,id,g}=attempt;
   try{
    if(!await verifyOwner(id)||g!==generation){if(g===generation)wipe();return}
    const list=await getFeed(id);if(g!==generation||await user()!==id||g!==generation)return;
    rows=list;owner=true;render();
    const found=rows.find(r=>r.id===cmd.id);
    const matches=cmd.op==='publish'&&found?.revision===cmd.expected_revision+1&&found.title===cmd.title&&found.body===cmd.body&&found.published_public===cmd.published_public;
    const hidden=cmd.op==='hide'&&attempt.ack===true&&!found; // receipt and readback both confirm.
    if(matches||hidden){pending=null;draft=null;form.hidden=true;speak(tr('تأكد تحديث قائمة الأخبار من الخادم. الشريط لم يتغير.','News list confirmed by the server. The ticker was not changed.'))}
    else if(found&&(found.revision>cmd.expected_revision)){pending=null;draft=null;form.hidden=true;speak(tr('ظهر تعديل آخر. افتح الخبر من جديد.','Another revision exists. Open the news again.'))}
    else if(cmd.op==='hide'&&!found&&!attempt.ack){speak(tr('لم يتأكد إخفاء الخبر. راجع القائمة قبل أي إجراء جديد.','Hiding was not confirmed. Review the list before a new action.'));pending=null;form.hidden=true;draft=null;}
    else {pending=null;if(cmd.op==='publish'&&!found&&cmd.expected_revision>0){draft=null;form.hidden=true;}speak(tr('لم يظهر الحفظ على الخادم. راجع الخبر قبل إعادة المحاولة.','The save did not appear on the server. Review before retrying.'))}
   }catch{if(g===generation){speak(tr('تعذّر تأكيد الحفظ. تحقّق مرة أخرى دون إعادة النشر.','Unable to confirm. Check again without republishing.'));form.hidden=false}}
   finally{if(g===generation){busy=false;sync()}}
  }
  form.addEventListener('submit',ev=>{
   ev.preventDefault();if(!draft||busy||pending||!owner)return;
   const t=title.value.trim(),b=body.value.trim();if(!t||[...t].length>140||!b||[...b].length>2000||/[\r\n]/.test(t)){speak(tr('أدخل عنواناً وتفاصيل صحيحة.','Enter a valid headline and details.'));return}
   if(!confirm(visibility.checked?tr('ينشر هذا الخبر للزوار والأعضاء فقط في قائمة الأخبار. تأكيد؟','Publish this item for visitors and members in the news list?'):tr('ينشر الخبر للأعضاء فقط. تأكيد؟','Publish this item for members only?')))return;
   void write({op:'publish',...draft,title:t,body:b,published_public:visibility.checked});
  });
  async function hide(item){
   if(busy||pending||!owner)return;
   if(!await load()||!owner||!rows.some(x=>x.id===item.id&&x.revision===item.revision))return;
   if(!confirm(tr('إخفاء هذا الخبر فقط؟ يبقى محفوظاً في السجل.','Hide only this news item? Its revision history is kept.')))return;
   void write({op:'hide',id:item.id,expected_revision:item.revision});
  }
  addButton.hidden=true;addButton.addEventListener('click',()=>void open());
  sync();
  return {load,open,close,wipe};
 }
 return {create};
})();
