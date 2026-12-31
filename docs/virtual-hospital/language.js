/* City controls and status localization only. Never translates user-entered or searchable stored names.
 * The per-mutation observer avoids rescanning a full 3D HUD on every rendered signal update. */
(()=>{
 'use strict';
 const pairs=window.BiomedCityLanguagePairs;
 if(!Array.isArray(pairs))return;
 const HOST='[data-city-language-controls]';
 const SKIP='script,style,noscript,textarea,[data-no-city-translation],[data-city-language-switch]';
 const attrs=['aria-label','aria-valuetext','title','placeholder','alt'];
 const key='biomedapp-interface-language-v1';
 const norm=s=>s.trim().replace(/\s+/gu,' ');
 const quote=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const exact=new Map(),patterns=[];
 for(const [a,b] of pairs){
  const ar=norm(a);
  if(!/\$\d+/u.test(ar)){exact.set(ar,b);continue;}
  const indexes=[...ar.matchAll(/\$(\d+)/gu)].map(m=>m[1]);
  if(new Set(indexes).size!==indexes.length)continue;
  // These runtime templates are intended only for numbers derived by the simulation.
  const rx=new RegExp('^'+ar.split(/\$\d+/gu).map(quote).join('([0-9٠-٩۰-۹]+(?:[.,٫][0-9٠-٩۰-۹]+)?)')+'$','u');
  patterns.push({rx,indexes,b});
 }
 const latin=s=>s.replace(/[٠-٩۰-۹]/gu,x=>String(x.charCodeAt(0)-(x>='۰'?0x6f0:0x660)));
 const translate=raw=>{
  const value=norm(raw);
  let result=exact.get(value);
  if(result===undefined)for(const {rx,indexes,b} of patterns){
   const m=value.match(rx);if(m){result=b.replace(/\$(\d+)/gu,(x,n)=>indexes.includes(n)?latin(m[indexes.indexOf(n)+1]):x);break;}
  }
  return result===undefined?raw:raw.match(/^\s*/u)[0]+result+raw.match(/\s*$/u)[0];
 };
 const host=document.querySelector(HOST);if(!host)return;
 const root=document.documentElement,textState=new WeakMap(),attrState=new WeakMap();
 let english=false,queued=false;
 const changed=new Set();
 const button=document.createElement('button');button.type='button';button.className='biomed-lab-language';button.setAttribute('data-city-language-switch','');
 host.append(button);
 const excluded=el=>!!el?.closest?.(SKIP);
 function desired(raw,old){
  const source=old?.shown===raw?old.source:raw;
  return {source,shown:english?translate(source):source};
 }
 function text(node){
  if(!node.parentElement||excluded(node.parentElement))return;
  const state=desired(node.data,textState.get(node));textState.set(node,state);
  if(node.data!==state.shown)node.data=state.shown;
 }
 function fields(el){
  if(excluded(el))return;
  let map=attrState.get(el);if(!map){map=new Map();attrState.set(el,map);}
  for(const attr of attrs){
   const raw=el.getAttribute(attr);if(raw===null){map.delete(attr);continue;}
   const state=desired(raw,map.get(attr));map.set(attr,state);if(raw!==state.shown)el.setAttribute(attr,state.shown);
  }
 }
 function subtree(node){
  if(node.nodeType===3){text(node);return;}
  if(node.nodeType!==1||excluded(node))return;
  fields(node);
  for(const el of node.querySelectorAll('[aria-label],[aria-valuetext],[title],[placeholder],[alt]'))fields(el);
  const writer=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  for(let child=writer.nextNode();child;child=writer.nextNode())text(child);
 }
 function flush(){
  queued=false;const batch=[...changed];changed.clear();
  for(const node of batch)if(node.isConnected)subtree(node);
 }
 function schedule(node){if(!node||excluded(node.nodeType===3?node.parentElement:node))return;changed.add(node);if(!queued){queued=true;requestAnimationFrame(flush);}}
 function apply(){
  root.lang=english?'en':'ar';root.dir=english?'ltr':'rtl';
  button.textContent=english?'عربي':'English';button.lang=english?'ar':'en';
  button.setAttribute('aria-label',english?'Switch to Arabic':'التبديل إلى الإنجليزية');
  subtree(root);
  if(typeof window.dispatchEvent==="function")window.dispatchEvent(new Event("biomed-city-languagechange"));
 }
 try{english=localStorage.getItem(key)==='en';}catch{}
 const initial=new URLSearchParams(location.search).get('bioLang');
 if(initial==='ar'||initial==='en')english=initial==='en';
 try{localStorage.setItem(key,english?'en':'ar')}catch{}
 apply();
 button.addEventListener('click',()=>{english=!english;try{localStorage.setItem(key,english?'en':'ar');const u=new URL(location.href);if(u.searchParams.has('bioLang')){u.searchParams.set('bioLang',english?'en':'ar');history.replaceState(history.state,'',u.href);}}catch{}apply();});
 window.addEventListener('pageshow',()=>{try{const saved=localStorage.getItem(key)==='en';if(saved!==english){english=saved;apply();}}catch{}});
 new MutationObserver(records=>{
  for(const m of records){
   if(m.type==='attributes'||m.type==='characterData')schedule(m.target);
   else for(const node of m.addedNodes)schedule(node);
  }
 }).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
})();
