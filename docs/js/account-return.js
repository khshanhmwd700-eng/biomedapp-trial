(() => {
 'use strict';
 const back=document.getElementById('oa-back');
 if(!back)return;
 const university=new Set(['#ambassador','#university-season','#university-challenge','#university-team','#university-entry','#university-rank-entry','#asa-panel','#amb-panel','#atm-panel','#oa-tabpanel-university','#auc-tools']);
 const update=()=>{
  const shouldReturn=university.has(window.location.hash);
  const study=window.location.hash==='#oas-panel';
  back.setAttribute('href',study?'./index.html#section=5':shouldReturn?'./index.html#section=6':'./index.html');
  back.dataset.destination=study?'study':shouldReturn?'university':'home';
  const label=study?'العودة إلى حقيبة الطالب':shouldReturn?'العودة إلى قسم الجامعات':'العودة إلى الموسوعة';
  back.setAttribute('aria-label',label);
  const text=back.querySelector('[data-account-back-label]');if(text)text.textContent=label;
  back.dispatchEvent(new Event('biomed:account-return'));
 };
 update();
 window.addEventListener('hashchange',update);
})();
