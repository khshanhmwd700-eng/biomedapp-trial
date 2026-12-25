(() => {
 'use strict';
 function openRecovery(){
  const routes={'#account-recovery':'recover','#account-registration':'register','#account-registration-personal':'personal','#account-registration-university':'university'};
  if(!Object.hasOwn(routes,location.hash)||typeof openAccountModal!=='function')return;
  const kind=routes[location.hash];
  if(kind==='recover'){openAccountModal('recover');return;}
  openAccountModal('register');
  if(kind!=='register')window.BiomedSignup?.choose(kind);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openRecovery,{once:true});else openRecovery();
 window.addEventListener('hashchange',openRecovery);
})();
