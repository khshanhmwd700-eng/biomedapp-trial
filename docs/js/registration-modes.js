/* Registration choices are presentation only. Neither choice grants a role or affiliation. */
(() => {
 'use strict';
 let selected='',busy=false,pending=false;
 const guard=window.BiomedMailGuard;
 const byId=id=>document.getElementById(id);
 const translations={
  personal:{heading:['حساب المشاركة بالموسوعة','Encyclopedia participation account'],email:['البريد الإلكتروني الشخصي أو المتاح لك *','Your email address *'],placeholder:['example@gmail.com','example@gmail.com'],help:['تقدر تتصفح وتشارك بالمحتوى وفق الصلاحيات، ولا تحتاج بريداً جامعياً. بعد تأكيد بريدك سجّل الدخول إلى حسابك.','Browse and contribute within your permissions. No university email is required. Confirm your email, then sign in.']},
  university:{heading:['حساب جامعي للمشاركة بالفريق','University account for team participation'],email:['بريدك الإلكتروني الجامعي الرسمي *','Your official university email *'],placeholder:['name@your-university.edu','name@your-university.edu'],help:['أكّد البريد الجامعي ثم افتح «جامعتي وفريقي» وقدّم طلب توثيق انتسابك. المشاركة في الفريق والرتب الجامعية تحتاج تحققاً ومراجعةً من الإدارة؛ اختيار هذا الحساب وحده لا يمنح الصلاحيات.','Confirm your university email, then open My university and team to request affiliation verification. Team membership and university roles require administrative verification; choosing this account type does not grant permissions.']}
 };
 const english=()=>document.documentElement.lang?.startsWith('en');
 const tx=pair=>pair[english()?1:0];
 // Match the existing university-linking personal-provider rejection; unknown
 // domains are not certified here, and affiliation remains server-reviewed.
 const personalDomains=new Set(['gmail.com','yahoo.com','hotmail.com','outlook.com','icloud.com','live.com','me.com','aol.com']);
 function render(){
  const root=byId('accTabRegister');if(!root)return;
  for(const node of root.querySelectorAll('[data-reg-ar][data-reg-en]'))node.textContent=english()?node.dataset.regEn:node.dataset.regAr;
  for(const node of root.querySelectorAll('[data-reg-placeholder-ar][data-reg-placeholder-en]'))node.placeholder=english()?node.dataset.regPlaceholderEn:node.dataset.regPlaceholderAr;
  const form=byId('regAccountFields');if(form)form.hidden=!selected||pending;
  const wait=guard?.remaining('confirmation')||0;
  const panel=byId('regPendingConfirmation');if(panel)panel.hidden=!pending;
  const cooldown=byId('regSignupCooldown');if(cooldown)cooldown.hidden=!wait;
  const choices=root.querySelectorAll('[data-signup-mode]');
  for(const node of choices){node.setAttribute('aria-pressed',String(node.dataset.signupMode===selected));node.disabled=busy||pending}
  const entry=translations[selected];
  if(entry){
   byId('regSelectedHeading').textContent=tx(entry.heading);
   byId('regEmailLabel').textContent=tx(entry.email);
   byId('regUsernameInput').placeholder=tx(entry.placeholder);
   byId('regModeHelp').textContent=tx(entry.help);
  }
  const submit=byId('regSubmitAccountBtn');if(submit)submit.disabled=!selected||busy||pending||wait>0||!guard;
 }
 function choose(kind){if(busy||pending)return;if(kind!==''&&!Object.hasOwn(translations,kind))return;selected=kind;feedback('','');render();}
 function feedback(ar,en){const out=byId('regSignupStatus');if(out){out.dataset.regAr=ar;out.dataset.regEn=en;out.textContent=tx([ar,en]);}}
 function validate(email){
  if(!selected){feedback('اختر نوع الحساب أولاً.','Choose an account type first.');return false;}
  const domain=String(email).trim().toLowerCase().split('@').pop();
  if(selected==='university'&&personalDomains.has(domain)){feedback('هذا بريد شخصي؛ اختر حساب المشاركة أو أدخل بريد الجامعة الرسمي.','This is a personal email. Choose an encyclopedia account or enter your official university email.');return false;}
  return true;
 }
 function begin(){if(busy||!selected||pending)return false;if(!guard||guard.remaining('confirmation')>0){feedback('انتظر قبل طلب تسجيل جديد.','Wait before requesting registration again.');render();return false;}busy=true;render();return true;}
 function reserve(){return guard?.begin('confirmation')===true;}
 function markPending(){pending=true;render();}
 function end(){busy=false;render();}
 function init(){
  const root=byId('accTabRegister');if(!root)return;
  for(const node of root.querySelectorAll('[data-signup-mode]'))node.addEventListener('click',()=>choose(node.dataset.signupMode));
  byId('regDifferentEmail')?.addEventListener('click',()=>{if(busy)return;pending=false;const email=byId('regUsernameInput');if(email)email.value='';const pw=byId('regPasswordInput');if(pw)pw.value='';feedback('','');render();email?.focus();});
  guard?.subscribe(render);
  render();
 }
 // User-editable metadata is a navigation preference only; Account revalidates the
 // session and all affiliation/team operations on the server. No university ID or rank is trusting it.
 function routeConfirmedUniversity(user){
  if(!user?.id||user.is_anonymous===true||user.role!=='authenticated'||!user.email_confirmed_at||user.user_metadata?.biomed_onboarding!=='university-v1'||!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(user.id))return false;
  if(location.hash&&!/^#account-registration(?:-university)?$/.test(location.hash))return false;
  try{const k='biomed-university-entry-seen-v1:'+user.id;if(localStorage.getItem(k)==='1')return false;localStorage.setItem(k,'1');}catch{return false;}
  location.assign('./account.html#university-entry');return true;
 }
 window.BiomedSignup=Object.freeze({choose,selected:()=>selected,validate,feedback,begin,reserve,markPending,end,routeConfirmedUniversity});
 window.addEventListener('biomed-language-change',render);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
