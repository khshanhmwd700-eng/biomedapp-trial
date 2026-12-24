(() => {
 'use strict';
 const key='biomedapp-interface-language-v1', root=document.documentElement;
 const toggle=document.getElementById('assistant-language-toggle');
 if(!toggle)return;
 const items=new Map();
 const translations=new Map([["اكتب مصطلحاً أو سؤالاً علمياً لا يزيد عن ٤٠٠ حرف.","Enter a scientific term or question of up to 400 characters."],["لم يُحمّل فهرس الموسوعة. حدّث الصفحة وحاول مرة ثانية.","The encyclopedia index did not load. Refresh and try again."],["الشرح مرتبط بمحتوى الموسوعة، مو بمحادثة خارجية.","This explanation comes from the encyclopedia, not an external chat."],["ما لقيت شرحاً مطابقاً. جرّب اسم المصطلح أو الجهاز بالعربي أو بالإنجليزي.","No matching explanation. Try naming the term or device in Arabic or English."],["أدخل عددين صحيحين بين 10 و5000 هرتز.","Enter two whole numbers from 10 to 5,000 Hz."],["يُشرح آخر حساب معروض فقط.","Only the last displayed calculation can be explained."],["المحاكاة تعمل دون خدمة الشرح.","The simulation runs without the explanation service."],["اضغط احسب وارسم لتطبيق الترددين الجديدين قبل طلب الشرح.","Calculate and plot the new frequencies before requesting an explanation."],["يجري التحقق من توفر الشرح.","Checking availability."],["خدمة الشرح متاحة.","The explanation service is available."],["خدمة شرح النموذج غير متاحة؛ الحساب والرسم يظلان متاحين.","The explanation service is unavailable. The calculator and plot still work."],["طبّق الترددين الجديدين بالحساب أولاً.","Run the calculation with the new frequencies first."],["اكتب سؤالاً علمياً لا يزيد عن 650 حرفاً.","Enter a scientific question of up to 650 characters."],["احذف البريد أو الأرقام الشخصية الطويلة قبل الإرسال.","Remove email addresses or long personal numbers before sending."],["يجري طلب شرح النموذج.","Requesting an explanation."],["هذا شرح من النموذج. راجعه مع مراجعك العلمية.","This explanation is from the model. Check it against your scientific references."],["وصلت المعاينة للحد اليومي لطلبات الشرح. الحساب والرسم ما زالا متاحين.","The preview reached its daily explanation limit. The calculator and plot still work."],["ما أقدر أعرض شرحاً لهذا السؤال. اسأل عن المبدأ العلمي أو اطلب مثالاً تعليمياً عاماً.","No explanation can be shown for this question. Ask about the scientific principle or request a general educational example."],["تحقّق من المدخلات واحذف البيانات الشخصية من السؤال.","Check the inputs and remove personal information."],["خدمة شرح النموذج غير متاحة الآن.","The explanation service is unavailable right now."],["لم يصل شرح مؤكد من الخدمة. يمكنك متابعة المحاكاة.","No confirmed explanation was returned. You can continue the simulation."]]);
 function add(node, attr, ar, en){
   if(!node)return;
   let fields=items.get(node);
   if(!fields)items.set(node,fields=new Map());
   fields.set(attr,[ar,en??translations.get(ar)??ar]);
 }
 for(const node of document.querySelectorAll('[data-en]'))add(node,null,node.textContent,node.dataset.en);
 for(const attr of ['placeholder','aria-label']){
   for(const node of document.querySelectorAll('[data-en-'+attr+']'))add(node,attr,node.getAttribute(attr),node.getAttribute('data-en-'+attr));
 }
 const back=document.querySelector('a.biomedStandaloneBack');
 for(const attr of ['aria-label','title']){
   const ar=back?.getAttribute(attr);
   if(ar)add(back,attr,ar,ar==='العودة إلى القسم السابق'?'Back to the previous section':ar==='العودة إلى الموسوعة'?'Back to the encyclopedia':'Back to the labs');
 }
 let english=false;
 function applyNode(node,attr,pair){
   const value=pair[english?1:0];
   if(attr)node.setAttribute(attr,value);
   else node.textContent=value;
 }
 function apply(){
   root.lang=english?'en':'ar-IQ'; root.dir=english?'ltr':'rtl';
   for(const [node,fields] of items)for(const [attr,pair] of fields)applyNode(node,attr,pair);
   toggle.textContent=english?'عربي':'English';
   toggle.lang=english?'ar':'en';
   toggle.setAttribute('aria-label',english?'عرض المساعد بالعربية':'Show the assistant in English');
 }
 window.BiomedAssistantLanguage=Object.freeze({
   set(node,ar,en){add(node,null,ar,en);applyNode(node,null,items.get(node).get(null));},
   english:()=>english
 });
 try{english=localStorage.getItem(key)==='en';}catch{}
 apply();
 toggle.addEventListener('click',()=>{
   english=!english;apply();
   if(typeof Event==='function')window.dispatchEvent?.(new Event('biomed-language-change'));
   try{localStorage.setItem(key,english?'en':'ar');}catch{}
 });
 toggle.hidden=false;
})();
