(() => {
 'use strict';
 function openRecovery(){
  if(!['#account-recovery','#account-registration'].includes(location.hash))return;
  if(typeof openAccountModal!=='function')return;
  openAccountModal(location.hash==='#account-registration'?'register':'recover');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openRecovery,{once:true});else openRecovery();
 window.addEventListener('hashchange',openRecovery);
})();
