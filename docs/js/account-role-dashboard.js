/* Navigation only. Server-gated visibility is independent of the selected shortcut. */
(() => {
 'use strict';
 const nav=document.getElementById('role-dashboard'), session=document.getElementById('oa-profile'), back=document.getElementById('quick-back');
 if(!nav||!session||!back||typeof MutationObserver!=='function')return;
 const groups=[...nav.querySelectorAll('[data-role-group]')], focusPanels=[...session.querySelectorAll('[data-quick-panel]')];
 const targets=groups.flatMap(group=>[...group.querySelectorAll('[data-role-target]')].map(link=>({group,link,entry:link.closest('li'),id:link.dataset.roleTarget})));
 const isTabPane=panel=>/^oa-tabpanel-(profile|study|university|challenges)$/.test(panel.id||'');
 let selected='';
 const hashTarget=()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return '';}};
 function unavailable(panel){
  if(session.hidden||!panel||!session.contains(panel))return true;
  for(let node=panel;node&&node!==session;node=node.parentElement){if(node.hidden&&!isTabPane(node))return true;}
  return false;
 }
 function focus(){
  const target=document.getElementById(selected);
  const available=!unavailable(target);
  let showing=false;
  for(const pane of focusPanels){
   const show=available&&(pane===target||pane.contains(target));
   pane.classList.toggle('quick-panel-selected',show);showing=showing||show;
  }
  if(back.hidden===showing)back.hidden=!showing;
 }
 function setHash(id){try{history.replaceState(null,'',location.pathname+location.search+(id?'#'+id:''));}catch{}}
 function open(id,{scroll=true,hash=true,notify=true}={}){
  const panel=document.getElementById(id);if(unavailable(panel))return false;
  selected=id;focus();
  for(let parent=panel;parent&&parent!==session;parent=parent.parentElement){
   if(parent.tagName==='DETAILS')parent.open=true;
   if(isTabPane(parent)){document.getElementById(parent.id.replace('oa-tabpanel-','oa-tab-'))?.click();break;}
  }
  if(hash)setHash(id);
  if(notify){for(const pane of focusPanels)if(pane===panel||pane.contains(panel))pane.dispatchEvent(new Event('biomed:quick-open'));}
  if(scroll)panel.scrollIntoView({block:'start'});
  return true;
 }
 for(const {link,id} of targets)link.addEventListener('click',event=>{event.preventDefault();open(id);});
 const memberBtn=document.getElementById('owner-tools-shortcut');
 memberBtn?.addEventListener('click',()=>{open('owner-tools',{scroll:false,notify:false});},true);
 back.addEventListener('click',()=>{selected='';setHash('');focus();nav.scrollIntoView({block:'start'});});
 function sync(){
  for(const {entry,id} of targets){if(entry){const hide=unavailable(document.getElementById(id));if(entry.hidden!==hide)entry.hidden=hide;}}
  for(const group of groups){const hide=!targets.some(x=>x.group===group&&x.entry&&!x.entry.hidden);if(group.hidden!==hide)group.hidden=hide;}
  const hide=session.hidden||groups.every(x=>x.hidden);if(nav.hidden!==hide)nav.hidden=hide;
  if(session.hidden){focus();return;}
  if(!selected){const id=hashTarget();if(id&&targets.some(x=>x.id===id))selected=id;}
  focus();
 }
 function labels(){const en=document.documentElement.lang?.startsWith('en');for(const item of nav.querySelectorAll('[data-shortcut-ar]'))item.textContent=en?item.dataset.shortcutEn:item.dataset.shortcutAr;back.textContent=en?'Back to shortcuts ↑':'الرجوع للاختصارات ↑';}
 const observer=new MutationObserver(records=>{if(records.some(x=>!nav.contains(x.target)))sync();});
 observer.observe(session,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',()=>{const id=hashTarget();selected='';if(!open(id,{hash:false}))sync();});
 window.addEventListener('biomed:account-language',labels);labels();sync();
})();