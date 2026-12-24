(() => {
 'use strict';
 const profile=document.getElementById('oa-profile'), list=document.getElementById('oa-tabs');
 if(!profile||!list)return;
 const keys=['profile','study','university','challenges']; // Scoped university functions; research files stay closed.
 const tabs=keys.map(k=>document.getElementById('oa-tab-'+k));
 const panels=keys.map(k=>document.getElementById('oa-tabpanel-'+k));
 if([...tabs,...panels].some(x=>!x||!profile.contains(x)))return;
 function select(index,focus=false){
  tabs.forEach((tab,i)=>{
   const active=i===index;
   tab.setAttribute('aria-selected',String(active));
   tab.tabIndex=active?0:-1;
   panels[i].hidden=!active;
  });
  if(focus)tabs[index].focus();
 }
 function followHash(){
  // Deep links choose a tab only; they do not change authentication or inner permission gates.
  let id;
  try{id=decodeURIComponent(location.hash.slice(1));}catch{return false;}
  const node=id&&document.getElementById(id);
  const index=node?panels.findIndex(p=>p.contains(node)):-1;
  if(index<0)return false;
  select(index);
  return true;
 }
 tabs.forEach((tab,i)=>{
  panels[i].setAttribute('role','tabpanel');
  panels[i].setAttribute('aria-labelledby',tab.id);
  panels[i].tabIndex=0;
  tab.addEventListener('click',()=>select(i));
  tab.addEventListener('keydown',event=>{
   const backwards=getComputedStyle(list).direction==='rtl'?'ArrowRight':'ArrowLeft';
   const forwards=backwards==='ArrowRight'?'ArrowLeft':'ArrowRight';
   const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:event.key===backwards?(i+tabs.length-1)%tabs.length:event.key===forwards?(i+1)%tabs.length:-1;
   if(next<0)return;
   event.preventDefault();
   select(next,true);
  });
 });
 if(!followHash())select(0);
 list.hidden=false;
 window.addEventListener('hashchange',followHash);
})();
