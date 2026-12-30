/* Browser-side mail UX guard only; server rate limits remain authoritative. */
(() => {
 'use strict';
 const scopes=['confirmation','recovery'], prefix='biomed-auth-mail-cooldown-v1:', wait=90000;
 const memory=new Map(),listeners=new Set();let timer=null;
 function remaining(scope){
  if(!scopes.includes(scope))throw Error('Unknown mail operation');
  const now=Date.now();let persisted=0;
  try{const v=Number(localStorage.getItem(prefix+scope));if(Number.isFinite(v)&&v>=now&&v<=now+wait)persisted=v;}catch{}
  const local=memory.get(scope)||0;
  return Math.max(0,Math.max(local<=now+wait?local:0,persisted)-now);
 }
 function notify(){
  clearTimeout(timer);timer=null;
  for(const callback of listeners)try{callback();}catch{}
  const active=scopes.map(remaining).filter(x=>x>0);
  if(active.length)timer=setTimeout(notify,Math.min(...active)+25);
 }
 function begin(scope){
  if(remaining(scope)>0)return false;
  const until=Date.now()+wait;memory.set(scope,until);
  try{localStorage.setItem(prefix+scope,String(until));}catch{}
  notify();return true;
 }
 function subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn);}
 window.addEventListener('storage',event=>{if(event.key===null||scopes.some(s=>prefix+s===event.key))notify();});
 window.addEventListener('pageshow',notify);
 window.BiomedMailGuard=Object.freeze({begin,remaining,subscribe});
 notify();
})();
