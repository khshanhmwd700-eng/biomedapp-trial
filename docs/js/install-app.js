(() => {
  'use strict';
  const by=id=>document.getElementById(id);
  const root=document.documentElement, button=by('install-now'), status=by('install-status'), steps=by('install-steps');
  const langKey='biomedapp-interface-language-v1', themeKey='biomedapp_theme_mode_v1';
  const copy={
    ar:{title:'ثبّت موسوعة الطب الحياتي',head:'تثبيت الموسوعة | BIOMEDAPP',
      lede:'افتح الموسوعة من أيقونتها بنافذة مستقلة عندما يدعم المتصفح ذلك.',
      old:'إذا بعدك تشوف الشعار القديم على أندرويد، ممكن كروم بعده ما حدّث نسخة التطبيق المثبّتة. لا تمسح بيانات كروم.',
      privacy:'التصفح والحسابات يعتمد توفرها على نوع الاتصال. تحتاج الوظائف المحمية إلى تسجيل الدخول واتصال بالإنترنت. هذا تطبيق ويب قابل للتثبيت على المتصفحات الداعمة، ولا يحتاج تنزيلاً من متجر التطبيقات.',
      button:'تثبيت الموسوعة',steps:'طريقة التثبيت',back:'الرجوع إلى الموسوعة',
      launched:'أنت الآن فاتح الموسوعة بنافذة التطبيق المستقلة.',
      installed:'تم التثبيت. افتح «الطب الحياتي» من الأيقونة حتى تستخدم النافذة المستقلة.',
      accepted:'قبلت التثبيت. تقدر تفتح الموسوعة من أيقونتها بعد ما يكمّل المتصفح.',
      dismissed:'ما تثبّتت الموسوعة. تقدر تكمل استخدامها أو تثبّتها لاحقاً من القائمة.',
      failed:'المتصفح ما فتح نافذة التثبيت. استخدم الخطوات أدناه.'},
    en:{title:'Install the Biomedical Engineering Encyclopedia',head:'Install BIOMEDAPP',
      lede:'Open the encyclopedia from its icon in a standalone window when your browser supports this.',
      old:'If Android still shows the old icon, Chrome may not have refreshed the installed app. Do not clear your Chrome data.',
      privacy:'Account and protected functions require sign-in and an Internet connection. It is a web app that can be installed in supported browsers without an app store download.',
      button:'Install BIOMEDAPP',steps:'Installation instructions',back:'Back to the encyclopedia',
      launched:'BIOMEDAPP is now open in a standalone app window.',
      installed:'Installation completed. Open the BIOMEDAPP icon to use its standalone window.',
      accepted:'You accepted the installation. Open the app icon when your browser finishes.',
      dismissed:'Installation was cancelled. You can keep browsing or install later from the menu.',
      failed:'Your browser did not open the installation prompt. Follow the instructions below.'}
  };
  let language='ar', state=null, pending=null;
  function get(key){try{return localStorage.getItem(key);}catch{return null;}}
  function paintMessage(){status.hidden=!state;status.textContent=state?copy[language][state]:'';}
  function choose(next,save=false){
    language=next==='en'?'en':'ar';if(save)try{localStorage.setItem(langKey,language);}catch{}
    const c=copy[language];root.lang=language==='ar'?'ar-IQ':'en';root.dir=language==='ar'?'rtl':'ltr';
    root.setAttribute('data-theme',get(themeKey)==='dark'?'dark':'light');
    document.title=c.head;
    by('install-title').textContent=c.title;by('install-lede').textContent=c.lede;
    by('install-old-icon').textContent=c.old;by('install-privacy').textContent=c.privacy;
    button.textContent=c.button;steps.setAttribute('aria-label',c.steps);
    const back=document.querySelector('.biomedStandaloneBack');
    if(back){const scoped=(()=>{try{const u=new URL(back.href,location.href);return u.pathname.endsWith('/index.html')&&Boolean(u.hash);}catch{return false;}})();const label=scoped?(language==='en'?'Back to the previous section':'العودة إلى القسم السابق'):c.back;back.setAttribute('title',label);back.setAttribute('aria-label',label);}
    for(const lang of ['ar','en']){by('install-steps-'+lang).hidden=lang!==language;by('install-'+lang).setAttribute('aria-pressed',String(lang===language));}
    paintMessage();
  }
  const tell=next=>{state=next;paintMessage();};
  by('install-ar').addEventListener('click',()=>choose('ar',true));
  by('install-en').addEventListener('click',()=>choose('en',true));
  addEventListener('storage',event=>{if(event.key===langKey||event.key===themeKey)choose(get(langKey));});
  choose(get(langKey));
  const launched=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(launched()){button.hidden=true;steps.hidden=true;tell('launched');return;}
  addEventListener('beforeinstallprompt',event=>{
    if(!event.isTrusted||typeof event.prompt!=='function')return;
    event.preventDefault();pending=event;button.hidden=false;
  });
  addEventListener('appinstalled',event=>{
    if(!event.isTrusted)return;
    pending=null;button.hidden=true;tell('installed');
  });
  button.addEventListener('click',async()=>{
    const event=pending;if(!event)return;
    pending=null;button.hidden=true;
    try{
      await event.prompt();const choice=await event.userChoice;
      if(choice?.outcome==='accepted'&&state!=='installed')tell('accepted');
      else if(choice?.outcome==='dismissed'&&state!=='installed')tell('dismissed');
    }catch{if(state!=='installed')tell('failed');}
  });
})();
