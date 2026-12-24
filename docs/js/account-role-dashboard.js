/* Shortcuts only: never grant permissions. Visibility follows existing live-gated panels. */
(() => {
 'use strict';
 const nav=document.getElementById('role-dashboard'), session=document.getElementById('oa-profile');
 if(!nav||!session||typeof MutationObserver!=='function')return;
 const groups=[...nav.querySelectorAll('[data-role-group]')];
 const targets=groups.flatMap(group=>[...group.querySelectorAll('[data-role-target]')]
  .map(link=>({group,link,entry:link.closest('li'),id:link.dataset.roleTarget})));
 const isTabPane=panel=>/^oa-tabpanel-(profile|study|university|challenges)$/.test(panel.id||'');
 function unavailable(panel){
  if(session.hidden||!panel||!session.contains(panel))return true;
  for(let node=panel;node&&node!==session;node=node.parentElement){if(node.hidden&&!isTabPane(node))return true;}
  return false;
 }
 for(const {link,id} of targets)link.addEventListener('click',event=>{
  const panel=document.getElementById(id);
  if(unavailable(panel)){event.preventDefault();return;}
  for(let parent=panel;parent&&parent!==session;parent=parent.parentElement){
   if(parent.tagName==='DETAILS')parent.open=true;
   if(isTabPane(parent)){document.getElementById(parent.id.replace('oa-tabpanel-','oa-tab-'))?.click();break;}
  }
  // Reusing the same hash still navigates after an intervening tab switch.
  event.preventDefault();panel.scrollIntoView({block:'start'});try{history.replaceState(null,'','#'+id);}catch{}
 });
 function sync(){
  for(const {entry,id} of targets){if(entry){const hidden=unavailable(document.getElementById(id));if(entry.hidden!==hidden)entry.hidden=hidden;}}
  for(const group of groups){const hidden=!targets.some(x=>x.group===group&&x.entry&&!x.entry.hidden);if(group.hidden!==hidden)group.hidden=hidden;}
  const hidden=session.hidden||groups.every(x=>x.hidden);if(nav.hidden!==hidden)nav.hidden=hidden;
 }
 function labels(){const en=document.documentElement.lang?.startsWith('en');for(const item of nav.querySelectorAll('[data-shortcut-ar]'))item.textContent=en?item.dataset.shortcutEn:item.dataset.shortcutAr;}
 const observer=new MutationObserver(records=>{if(records.some(x=>!nav.contains(x.target)))sync();});
 observer.observe(session,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('biomed:account-language',labels);labels();sync();
})();