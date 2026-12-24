import {buildRightsDraft} from './publication-rights-contract.mjs';
const id=s=>document.getElementById(s);
const selected=new URLSearchParams(location.search).get('section');
if(['library','project','innovation'].includes(selected))id('rights-section').value=selected;
id('rights-save').disabled=false;
const keys=['section','title','credit','contributors','basis','proof','scope'];
for(const name of keys)id('rights-'+name).addEventListener('input',()=>{id('rights-consent').checked=false;});
id('rights-form').addEventListener('submit',e=>{
 e.preventDefault();
 const status=id('rights-result');status.hidden=false;
 try{
  const args=Object.fromEntries(keys.map(k=>[k,id('rights-'+k).value]));args.consent=id('rights-consent').checked;
  const draft=buildRightsDraft(args);
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)+'\n'],{type:'application/json'}));
  try{a.href=url;a.download='BIOMEDAPP-rights-draft-'+draft.section+'.json';a.click();}
  finally{setTimeout(()=>URL.revokeObjectURL(url),4000);}
  status.dataset.error='false';status.textContent='جُهّزت المسودة للتنزيل على جهازك. لم تُرسل ولم تُنشر.';
 }catch(error){status.dataset.error='true';status.textContent=error.message;}
});
window.addEventListener('pagehide',()=>id('rights-form').reset());
