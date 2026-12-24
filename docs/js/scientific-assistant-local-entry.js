(() => {
 'use strict';
 const form=document.getElementById('local-question-form');
 const input=document.getElementById('local-question');
 const results=document.getElementById('local-results');
 const status=document.getElementById('local-status');
 if(!form||!input||!results||!status)return;
 const message=text=>{
  const language=window.BiomedAssistantLanguage;
  if(language)language.set(status,text);else status.textContent=text;
 };
 let lastQuestion="";
 function answer(question=input.value.trim()){
  lastQuestion=question;
  results.replaceChildren();
  if([...question].length<2||[...question].length>400){message('اكتب مصطلحاً أو سؤالاً علمياً لا يزيد عن ٤٠٠ حرف.');return;}
  if(typeof window.BIOMEDAPP_SCIENTIFIC_SEARCH?.render!=='function'){message('لم يُحمّل فهرس الموسوعة. حدّث الصفحة وحاول مرة ثانية.');return;}
  const search=window.BIOMEDAPP_SCIENTIFIC_SEARCH,language=window.BiomedAssistantLanguage;
  const hits=language?search.render(question,results,language.english()?"en":"ar"):search.render(question,results);
  message(Array.isArray(hits)&&hits.length?'الشرح مرتبط بمحتوى الموسوعة، مو بمحادثة خارجية.':'ما لقيت شرحاً مطابقاً. جرّب اسم المصطلح أو الجهاز بالعربي أو بالإنجليزي.');
 }
 form.addEventListener('submit',e=>{e.preventDefault();answer();});
 document.querySelectorAll('button[data-local-example]').forEach(button=>button.addEventListener('click',()=>{
  input.value=(window.BiomedAssistantLanguage?.english()?button.dataset.exampleEn:null)||button.dataset.localExample||'';answer();
 }));
 window.addEventListener('biomed-language-change',()=>{if(lastQuestion)answer(lastQuestion);});
 window.addEventListener('pagehide',()=>{lastQuestion='';input.value='';message('');results.replaceChildren();});
})();
