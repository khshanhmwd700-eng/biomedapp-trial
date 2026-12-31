/* One browser-local language preference; translations never touch simulation state. */
(() => {
  'use strict';
  const key='biomedapp-interface-language-v1';
  const normalize=s=>s.trim().replace(/\s+/gu,' ');
  const escapeRegex=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const backPairs=[
    ['العودة إلى القسم السابق','Back to the previous section'],
    ['العودة إلى المختبرات الهندسية','Back to engineering labs'],
    ['العودة إلى الموسوعة','Back to the encyclopedia'],
    ['العودة إلى مصنع الأطراف الصناعية','Back to the prosthetics workshop'],
    ['العودة إلى المصنع','Back to the workshop'],
    ['رجوع','Back']
  ];
  const latinDigits=s=>s.replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)-(d>='۰'?0x06f0:0x0660))).replace(/٫/g,'.').replace(/٬/g,',');
  let mounted=false;
  function mount(pairs){
    if(mounted||!Array.isArray(pairs))return;
    const root=document.documentElement;
    const host=document.querySelector('[data-lab-language-controls]')||document.querySelector('header > div')||document.querySelector('header')||document.querySelector('main');
    if(!host||!document.body)return;
    mounted=true;
    const exact=new Map(),templates=[];
    for(const [ar,en] of [...backPairs,...pairs]){
      if(typeof ar!=='string'||typeof en!=='string'||!normalize(ar))continue;
      const source=normalize(ar);
      const fields=[...source.matchAll(/\$(\d+)/g)].map(m=>m[1]);
      if(!fields.length){exact.set(source,en);continue;}
      if(new Set(fields).size!==fields.length)continue;
      const chunks=source.split(/\$\d+/g).map(escapeRegex);
      templates.push({regex:new RegExp('^'+chunks.join('(.+?)')+'$','u'),fields,en});
    }
    const translate=raw=>{
      const s=normalize(raw);
      if(!s)return raw;
      let localized=exact.get(s);
      if(localized===undefined)for(const {regex,fields,en} of templates){
        const m=s.match(regex);
        if(m){localized=en.replace(/\$(\d+)/g,(full,n)=>fields.includes(n)?latinDigits(m[fields.indexOf(n)+1]):full);break;}
      }
      if(localized===undefined)return /^[\d٠-٩۰-۹.,٫٬%٪−+\s-]+$/u.test(s)?latinDigits(raw):raw;
      return raw.match(/^\s*/u)[0]+localized+raw.match(/\s*$/u)[0];
    };
    const texts=new WeakMap(),attrs=new WeakMap(),attrNames=['aria-label','aria-valuetext','title','placeholder','alt'];
    let english=false,queued=false;
    const button=document.createElement('button');
    button.type='button';
    button.className='biomed-lab-language';
    button.setAttribute('data-lab-language-switch','');
    if(host.tagName==='MAIN'){
      const back=host.querySelector(':scope > a.biomedStandaloneBack');
      if(back)back.after(button);
      else host.prepend(button);
    }else host.append(button);
    function show(raw,state){
      const source=state?.display===raw?state.source:raw;
      return {source,display:english?translate(source):source};
    }
    function scan(){
      queued=false;
      const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT,{
        acceptNode:n=>n.parentElement?.closest('style,script,noscript,textarea,[data-lab-language-switch],[data-no-ui-translation]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT
      });
      for(let node=walker.nextNode();node;node=walker.nextNode()){
        const state=show(node.data,texts.get(node));
        texts.set(node,state);
        if(state.display!==node.data)node.data=state.display;
      }
      for(const node of document.querySelectorAll('[aria-label],[aria-valuetext],[title],[placeholder],[alt]')){
        if(node.closest('[data-lab-language-switch],[data-no-ui-translation]'))continue;
        let known=attrs.get(node);
        if(!known){known=new Map();attrs.set(node,known);}
        for(const name of attrNames){
          const raw=node.getAttribute(name);
          if(raw===null){known.delete(name);continue;}
          const state=show(raw,known.get(name));known.set(name,state);
          if(state.display!==raw)node.setAttribute(name,state.display);
        }
      }
    }
    const queue=()=>{if(!queued){queued=true;requestAnimationFrame(scan);}};
    function apply(){
      root.lang=english?'en':'ar';
      root.dir=english?'ltr':'rtl';
      button.textContent=english?'عربي':'English';
      button.lang=english?'ar':'en';
      scan();
    }
    try{english=localStorage.getItem(key)==='en';}catch{}
    const initial=new URLSearchParams(location.search).get('bioLang');
    if(initial==='ar'||initial==='en')english=initial==='en';
    try{localStorage.setItem(key,english?'en':'ar')}catch{}
    apply();
    button.addEventListener('click',()=>{
      english=!english;
      try{localStorage.setItem(key,english?'en':'ar');const u=new URL(location.href);if(u.searchParams.has('bioLang')){u.searchParams.set('bioLang',english?'en':'ar');history.replaceState(history.state,'',u.href);}}catch{}
      apply();
    });
    window.addEventListener('pageshow',()=>{
      try{const saved=localStorage.getItem(key)==='en';if(saved!==english){english=saved;apply();}}catch{}
    });
    new MutationObserver(queue).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrNames});
  }
  window.BiomedLabLanguage=Object.freeze({mount});
})();
