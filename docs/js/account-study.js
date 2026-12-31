(() => {
 'use strict';
 const items=Object.freeze({
  'biomedical-sections':'أقسام الطب الحياتي','device-encyclopedia':'موسوعة الأجهزة الطبية',
  'scientific-library':'المكتبة العلمية','engineering-labs':'المختبرات الهندسية',
  'medical-city':'المدينة الطبية','prosthetics-factory':'مصنع الأطراف الصناعية',
  'projects-and-innovations':'المشاريع والابتكارات','arab-universities':'شبكة الجامعات العربية',
 });
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),same=(a,b)=>!!a&&!!b&&a.revision===b.revision&&JSON.stringify(a.notes)===JSON.stringify(b.notes)&&JSON.stringify(a.favorites)===JSON.stringify(b.favorites);
 const normalize=x=>{
  if(!x||Object.keys(x).sort().join()!=='favorites,notes,revision'||!Number.isSafeInteger(x.revision)||x.revision<0||x.revision>2147483647||!Array.isArray(x.notes)||!Array.isArray(x.favorites))throw Error();
  if(x.notes.length>80||x.favorites.length>200)throw Error();
  const ids=new Set();
  const notes=x.notes.map(n=>{
   if(!n||Object.keys(n).sort().join()!=='id,text'||typeof n.id!=='string'||!/^[a-zA-Z0-9._:-]{1,120}$/.test(n.id)||ids.has(n.id)||typeof n.text!=='string'||!n.text.trim()||[...n.text].length>2000)throw Error();
   ids.add(n.id);return {id:n.id,text:n.text};
  });
  const favorites=x.favorites.map(id=>{if(typeof id!=='string'||!/^[a-zA-Z0-9._:-]{1,120}$/.test(id))throw Error();return id;});
  if(new Set(favorites).size!==favorites.length)throw Error();
  return {revision:x.revision,notes,favorites};
 };
 window.createBiomedAccountStudy=({getSession,isCurrent,verify})=>{
  const e=id=>document.getElementById('oas-'+id);
  if(!e('panel'))return null;
  let generation=0,base=null,draft=null,pending=null,busy=false,conflict=false;
  const say=value=>{e('status').textContent=value;};
  const guard=(s,g)=>g===generation&&isCurrent(s);
  function node(tag,text){const el=document.createElement(tag);if(text)el.textContent=text;return el;}
  const label=id=>{
   if(own(items,id))return items[id];
   const identity=window.BiomedFavoriteIdentity;
   if(!identity?.typed(id))return id;
   const s=getSession();
   // Only read the initiating account's private browser list; never shared keys.
   if(s&&isCurrent(s)&&s.id)try{
    const saved=JSON.parse(localStorage.getItem("biomed_favorites_v25:per-account-v1:account:"+encodeURIComponent(s.id))||"[]");
    const rows=Array.isArray(saved)?saved:saved?.v===1?saved.live:[];
    const found=Array.isArray(rows)&&rows.find(x=>identity.canonical(x)===id);
    if(typeof found?.title==="string"&&found.title)return found.title.slice(0,400);
   }catch{}
   return identity.label(id,document.documentElement?.lang==="en")+" • "+id;
  };
  function enable(){
   e('open').disabled=busy||!!pending||conflict||!!draft&&!same(base,draft);e('tools').hidden=!draft;
   e('edit').disabled=busy||!draft||!!pending||conflict;
   e('save').disabled=busy||!draft||!!pending||conflict||same(base,draft);
   e('recheck').hidden=!pending;
   e('recheck').disabled=busy;
   e('refresh').hidden=!conflict;
   e('refresh').disabled=busy;
  }
  function draw(){
   e('notes').replaceChildren();e('favorites').replaceChildren();
   if(draft) {
    for(const n of draft.notes){
     const li=node('li'),wrap=node('label','ملاحظة'),field=node('textarea');
     field.maxLength=2000;field.rows=2;field.value=n.text;wrap.append(field);
     field.addEventListener('input',()=>{n.text=field.value;enable();});
     const remove=node('button','احذف الملاحظة من المسودة');remove.type='button';
     remove.addEventListener('click',()=>{draft.notes=draft.notes.filter(x=>x.id!==n.id);draw();});
     li.append(wrap,remove);e('notes').append(li);
    }
    for(const id of draft.favorites){
     const li=node('li'),remove=node('button','أزل '+label(id));remove.type='button';
     const href=window.BiomedFavoriteIdentity?.href(id);
     if(href){const link=node('a',label(id));link.href=href;link.target="_blank";link.rel="noopener";li.append(link,document.createTextNode(" "));}
     remove.addEventListener('click',()=>{draft.favorites=draft.favorites.filter(x=>x!==id);draw();});
     li.append(remove);e('favorites').append(li);
    }
   }
   enable();
  }
  function clear(){
   generation++;base=draft=pending=null;busy=conflict=false;e('panel').hidden=true;e('new-note').value='';e('pick').selectedIndex=0;
   say('ملاحظات ومفضّلات خاصة بحسابك. المحتوى المحفوظ على هذا الجهاز ما ينتقل تلقائياً.');draw();
  }
  function accept(value){
   base=normalize(value);draft=normalize(value);pending=null;conflict=false;draw();
  }
  const remote=async (s,cmd)=>{
   // Keep the exact account token and identity for this API request. Even if
   // another account signs in before fetch resolves, its credentials are not used.
   const cache=await s.client.auth.getSession();
   const bearer=cache.data?.session?.access_token;
   if(!isCurrent(s)||cache.error||!bearer||cache.data?.session?.user?.id!==s.id)throw Error();
   const user=await s.client.auth.getUser(bearer);
   if(!isCurrent(s)||user.error||user.data?.user?.id!==s.id)throw Error();
   const host=window.biomedReleaseConfig?.apiOrigin,key=window.biomedReleaseConfig?.publishableKey;
   if(!/^https:\/\/[a-z0-9]{20}\.supabase\.co$/.test(host)||!/^sb_publishable_[A-Za-z0-9_-]{8,200}$/.test(key))throw Error();
   const response=await fetch(host+'/rest/v1/rpc/biomedapp_study_snapshot_v2',{method:'POST',cache:'no-store',
    headers:{'content-type':'application/json',apikey:key,Authorization:'Bearer '+bearer},body:JSON.stringify({cmd})});
   if(!isCurrent(s))throw Error();
   if(!response.ok){const error=await response.json().catch(()=>null);throw Object.assign(Error(),{conflict:error?.code==='40001'});}
   return normalize(await response.json());
  };
  async function load(discard=false){
   const s=getSession(),g=generation;
   if(!s||busy||pending||(!discard&&draft&&!same(base,draft)))return;
   busy=true;enable();
   try{await verify(s);if(!guard(s,g))return;e('panel').hidden=false;
    const r=await remote(s,{op:'read'});if(!guard(s,g))return;
    accept(r);say('قُرئت حقيبة حسابك من الخادم.');
   }catch{if(guard(s,g))say('ما قدرنا نفتح الحقيبة من الخادم. المحتوى المحلي ما تغيّر.');}
   finally{if(guard(s,g)){busy=false;enable();}}
  }
  for(const [id,title] of Object.entries(items)){const option=node('option',title);option.value=id;e('pick').append(option);}
  e('open').addEventListener('click',()=>load(false));
  e('refresh').addEventListener('click',()=>load(true));
  e('add-note').addEventListener('click',()=>{
   const value=e('new-note').value.trim();
   if(busy||pending||conflict||!draft||!value||[...value].length>2000||draft.notes.length>=80){say('أدخل نص الملاحظة، بحد أقصى ٨٠ ملاحظة.');return;}
   draft.notes.push({id:crypto.randomUUID(),text:value});e('new-note').value='';draw();
  });
  e('add-favorite').addEventListener('click',()=>{
   const id=e('pick').value;if(busy||pending||conflict||!draft||!own(items,id)||draft.favorites.includes(id)||draft.favorites.length>=200)return;
   draft.favorites.push(id);draw();
  });
  e('save').addEventListener('click',async()=>{
   const s=getSession(),g=generation;
   if(!s||busy||conflict||pending||!draft||same(base,draft))return;
   let expected;
   try{expected=normalize({...draft,revision:base.revision+1});if(new TextEncoder().encode(JSON.stringify(expected)).length>63000)throw Error();}catch{say('تحقّق من طول الملاحظات واحذف الملاحظات الفارغة قبل الحفظ.');return;}
   busy=true;enable();
   try{
    await verify(s);if(!guard(s,g))return;
    pending=expected;
    const written=await remote(s,{op:'write',expected_revision:base.revision,notes:expected.notes,favorites:expected.favorites});
    if(!guard(s,g))return;
    if(!same(written,expected))throw Error();
    const readback=await remote(s,{op:'read'});
    if(!guard(s,g))return;
    if(!same(readback,expected))throw Error();
    accept(readback);say('تحقّق حفظ الحقيبة بقراءتها من الخادم.');
   }catch(error){if(guard(s,g)){
    if(error.conflict){pending=null;conflict=true;say('انحفظت نسخة أحدث على جهاز آخر. انسخ تعديلاتك قبل تحميل النسخة الأحدث.');}
    else if(pending)say('ما تأكد الحفظ. افحص آخر نسخة من الخادم بدون إعادة إرسال التعديلات.');
    else say('تعذّر تأكيد الجلسة؛ ما أرسلنا تعديلاتك.');
   }}finally{if(guard(s,g)){busy=false;enable();}}
  });
  e('recheck').addEventListener('click',async()=>{
   const s=getSession(),g=generation,expected=pending;
   if(!s||busy||!expected)return;
   busy=true;enable();
   try{
    await verify(s);if(!guard(s,g))return;
    const readback=await remote(s,{op:'read'});
    if(!guard(s,g))return;
    if(same(readback,expected)){accept(readback);say('تأكد الحفظ من الخادم من دون إعادة إرسال التعديلات.');}
    else if(same(readback,base)){pending=null;say('التعديلات مو موجودة على الخادم. تقدر تحاول الحفظ مرة ثانية.');}
    else {pending=null;conflict=true;say('الخادم عليه نسخة مختلفة. انسخ تعديلاتك قبل تحميل النسخة الأحدث.');}
   }catch{if(guard(s,g))say('ما أمكن تأكيد النسخة الحالية من الخادم.');}
   finally{if(guard(s,g)){busy=false;enable();}}
  });
  clear();return {clear,load:()=>load(false)};
 };
})();
