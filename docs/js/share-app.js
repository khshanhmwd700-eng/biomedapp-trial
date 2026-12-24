(() => {
 'use strict';
 // Release decision is controlled by reviewed source, not by URL/browser state.
 // Keep this disabled until the owner explicitly approves and the public URL is verified.
 const RELEASE = Object.freeze({ approved: true, publicUrl: 'https://khshanhmwd700-eng.github.io/biomedapp-trial/' });
 const button=document.getElementById('share-app'), status=document.getElementById('share-status'), manual=document.getElementById('share-manual'), copyButton=document.getElementById('copy-share-link');
 if(!button||!status||!manual)return;
 const words={
  ar:{label:'مشاركة الموسوعة',copy:'نسخ الرابط',locked:'تتوفر مشاركة رابط التجربة بعد اعتماد الإطلاق. المعاينة الخاصة غير قابلة للمشاركة.',ready:'شارك رابط التجربة الطلابية مع أصدقائك.',done:'تم إرسال الرابط إلى قائمة المشاركة.',copied:'تم نسخ رابط التجربة.',cancel:'أُلغي طلب المشاركة.',manual:'انسخ رابط التجربة المحدد أدناه.',url:'رابط التجربة الطلابية'},
  en:{label:'Share BIOMEDAPP',copy:'Copy link',locked:'Sharing the trial link requires launch approval. The private preview cannot be shared.',ready:'Share the student trial link with friends.',done:'The link was passed to the share menu.',copied:'The trial link was copied.',cancel:'Sharing was cancelled.',manual:'Copy the trial link selected below.',url:'Student trial link'}
 };
 const safeUrl=policy=>{
  if(policy.approved!==true||typeof policy.publicUrl!=='string')return null;
  try{
   const u=new URL(policy.publicUrl);
   if(u.protocol!=='https:'||u.username||u.password||u.port||u.search||u.hash||(u.pathname!=='/'&&!(u.hostname.endsWith('.github.io')&&/^\/[A-Za-z0-9][A-Za-z0-9_-]{0,80}\/$/.test(u.pathname)&&!/(?:preview|test|staging)/i.test(u.pathname)))||/(?:^|[.-])(preview|test|staging|local|localhost)(?:[.-]|$)/i.test(u.hostname)||/^\d+(?:\.\d+){3}$/.test(u.hostname)||u.hostname.includes(':')||u.hostname.endsWith('.supabase.co')||!u.hostname.includes('.'))return null;
   return u.href;
  }catch{return null;}
 };
 const target=safeUrl(RELEASE);
 let state=target?'ready':'locked';
 const copy=()=>words[document.documentElement.lang.toLowerCase().startsWith('en')?'en':'ar'];
 function paint(){const c=copy();button.textContent=c.label;status.textContent=c[state];manual.setAttribute('aria-label',c.url);if(copyButton)copyButton.textContent=c.copy;}
 const tell=next=>{state=next;paint();};
 new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 async function copyLink(){
   if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
    try{await navigator.clipboard.writeText(target);tell('copied');return;}catch{}
   }
   manual.value=target;manual.hidden=false;manual.focus();manual.select();tell('manual');
 }
 manual.value=target||'';manual.hidden=!target;
 if(copyButton){copyButton.hidden=!target;copyButton.addEventListener('click',async event=>{if(!event.isTrusted||!target)return;await copyLink();});}
 button.addEventListener('click',async event=>{
  if(!event.isTrusted||!target){tell('locked');return;}
  button.disabled=true;
  try{
   if(typeof navigator.share==='function'){
    try{await navigator.share({title:'BIOMEDAPP',url:target});tell('done');return;}
    catch(error){if(error?.name==='AbortError'){tell('cancel');return;}}
   }
   await copyLink();
  }finally{button.disabled=false;}
 });
 paint();
})();
