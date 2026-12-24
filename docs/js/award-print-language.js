(() => {
 'use strict';
 const dialog=document.getElementById('awardPrint');
 const actions=dialog?.querySelector('.training-print-actions');
 if(!actions)return;
 const labels=['#award-print-title','#award-print-error','#award-print-go','#award-print-close','.award-print-brand > div > div','.award-print-scope','.award-print-sheet dt','.training-print-disclaimer'].join(',');
 const pairs=new Map([
 ['موسوعة الطب الحياتي','Biomedical Engineering Encyclopedia'],
 ['المعاينة الخاصة · سجل الشهادات التجريبي','Private preview · Test certificate register'],
 ['شهادة اختبار','Test certificate'],['شهادة مشاركة','Participation certificate'],
 ['شهادة إنجاز','Achievement certificate'],['شهادة تقدير','Appreciation certificate'],
 ['جهة المنح','Issuer'],['رقم الشهادة','Certificate number'],
 ['صدرت في','Issued on'],['تحقّق السجل في','Register checked on'],
 ['وثيقة اختبار فقط. ليست اعتماداً جامعياً أو مهنياً. الحالة قابلة للتغيّر؛ تحقّق من الرقم في «الشهادات والإنجازات» بحساب الاختبار.','Test document only. It is not university or professional accreditation. Its status may change; check the number in Certificates and Achievements with a test account.'],
 ['طباعة أو حفظ PDF','Print or save PDF'],['إغلاق','Close'],
 ['تعذّر إعادة التحقق من الخادم. لم تُطبع الشهادة.','Could not reconfirm with the server. The certificate was not printed.'],
 ['الشهادة ملغاة أو تغيّرت بياناتها. لم تُطبع.','The certificate was revoked or its details changed. It was not printed.'],
 ['المتصفح لم يفتح نافذة الطباعة.','The browser did not open the print dialog.'],
 ['استخدم زر «طباعة أو حفظ PDF» ليعيد الموقع التحقق من حالة الشهادة أولاً.','Select Print or save PDF to verify certificate status first.']
 ]);
 const state=new WeakMap();
 let english=false;
 try {english=localStorage.getItem('biomedapp-interface-language-v1')==='en';}catch{}
 const button=document.createElement('button');
 button.type='button';button.className='biomed-lab-language';
 actions.append(button);
 function render(){
  dialog.lang=english?'en':'ar';dialog.dir=english?'ltr':'rtl';
  const choice=english?'العربية':'English';if(button.textContent!==choice)button.textContent=choice;button.lang=english?'ar':'en';
  button.setAttribute('aria-label',english?'العربية – لغة معاينة الشهادة':'English – certificate preview language');
  for(const el of dialog.querySelectorAll(labels)){
   const raw=el.textContent,previous=state.get(el);
   const ar=previous?.display===raw?previous.source:raw;
   const display=english?(pairs.get(ar.trim())??ar):ar;
   state.set(el,{source:ar,display});if(display!==raw)el.textContent=display;
  }
 }
 button.addEventListener('click',()=>{english=!english;render();});
 new MutationObserver(render).observe(dialog,{subtree:true,childList:true,characterData:true});
 render();
})();
