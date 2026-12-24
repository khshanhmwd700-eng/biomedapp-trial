/* Navigation only. Existing server-gated modules own every capability and write. */
(() => {
 'use strict';
 const nav=document.getElementById('role-dashboard'), session=document.getElementById('oa-profile');
 if(!nav||!session||typeof MutationObserver!=='function')return;
 const groups=[...nav.querySelectorAll('[data-role-group]')];
 const targets=groups.flatMap(group=>[...group.querySelectorAll('[data-role-target]')]
  .map(link=>({group,link,entry:link.closest('li'),panel:document.getElementById(link.dataset.roleTarget)})));
 const isTabPane=panel=>/^oa-tabpanel-(profile|study|university|challenges)$/.test(panel.id||'');
 function unavailable(panel){
  if(session.hidden||!panel||!session.contains(panel))return true;
  // Inactive navigation tabs are not a server permission gate.
  for(let node=panel;node&&node!==session;node=node.parentElement){
   if(node.hidden&&!isTabPane(node))return true;
  }
  return false;
 }
 for(const {link,panel} of targets)link.addEventListener('click',event=>{
  if(unavailable(panel)){event.preventDefault();return;}
  for(let parent=panel.parentElement;parent&&parent!==session;parent=parent.parentElement){
   if(isTabPane(parent)){
    // Handles reusing an identical URL hash after choosing a different tab.
    document.getElementById(parent.id.replace('oa-tabpanel-','oa-tab-'))?.click();
    break;
   }
  }
 });
 function sync(){
  for(const {entry,panel} of targets){
   if(entry)entry.hidden=unavailable(panel);
  }
  for(const group of groups)group.hidden=!targets.some(x=>x.group===group&&x.entry&&!x.entry.hidden);
  nav.hidden=session.hidden||groups.every(x=>x.hidden);
 }
 // Only monitor visibility flags from the existing modules; do not infer role.
 const observer=new MutationObserver(records=>{if(records.some(x=>!nav.contains(x.target)))sync();});
 observer.observe(session,{subtree:true,attributes:true,attributeFilter:['hidden']});
 sync();
})();
