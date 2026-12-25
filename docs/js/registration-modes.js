/* Registration choices are presentation only. Neither choice grants a role or affiliation. */
(() => {
 'use strict';
 let selected='',busy=false;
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
  const form=byId('regAccountFields');if(form)form.hidden=!selected;
  const choices=root.querySelectorAll('[data-signup-mode]');
  for(const node of choices){node.setAttribute('aria-pressed',String(node.dataset.signupMode===selected));node.disabled=busy}
  const entry=translations[selected];
  if(entry){
   byId('regSelectedHeading').textContent=tx(entry.heading);
   byId('regEmailLabel').textContent=tx(entry.email);
   byId('regUsernameInput').placeholder=tx(entry.placeholder);
   byId('regModeHelp').textContent=tx(entry.help);
  }
  const submit=byId('regSubmitAccountBtn');if(submit)submit.disabled=!selected||busy;
 }
 function choose(kind){if(busy)return;if(kind!==''&&!Object.hasOwn(translations,kind))return;selected=kind;feedback('','');render();}
 function feedback(ar,en){const out=byId('regSignupStatus');if(out){out.dataset.regAr=ar;out.dataset.regEn=en;out.textContent=tx([ar,en]);}}
 function validate(email){
  if(!selected){feedback('اختر نوع الحساب أولاً.','Choose an account type first.');return false;}
  const domain=String(email).trim().toLowerCase().split('@').pop();
  if(selected==='university'&&personalDomains.has(domain)){feedback('هذا بريد شخصي؛ اختر حساب المشاركة أو أدخل بريد الجامعة الرسمي.','This is a personal email. Choose an encyclopedia account or enter your official university email.');return false;}
  return true;
 }
 function begin(){if(busy||!selected)return false;busy=true;render();return true;}
 function end(){busy=false;render();}
 function init(){
  const root=byId('accTabRegister');if(!root)return;
  for(const node of root.querySelectorAll('[data-signup-mode]'))node.addEventListener('click',()=>choose(node.dataset.signupMode));
  render();
 }
 window.BiomedSignup=Object.freeze({choose,selected:()=>selected,validate,feedback,begin,end});
 window.addEventListener('biomed-language-change',render);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
