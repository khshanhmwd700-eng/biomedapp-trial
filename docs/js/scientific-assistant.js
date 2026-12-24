(() => {
 'use strict';
 const el=i=>document.getElementById(i),min=10,max=5000;
 const fmt=(n,d=3)=>Number(n).toFixed(d),valid=n=>Number.isInteger(n)&&n>=min&&n<=max;
 let recent=null;
 const message=(id,ar,en)=>{const node=el(id),language=window.BiomedAssistantLanguage;if(language)language.set(node,ar,en);else node.textContent=ar;};
 function render(){
  const f=el('freq').valueAsNumber,fc=el('cut').valueAsNumber;
  if(!valid(f)||!valid(fc)){message('sim-result','أدخل عددين صحيحين بين 10 و5000 هرتز.');return false;}
  const ratio=f/fc,gain=1/Math.hypot(1,ratio),phase=-Math.atan(ratio);
  recent={frequency_hz:f,cutoff_hz:fc};
  const status='سعة الخروج '+fmt(100*gain,1)+'% • الكسب '+fmt(20*Math.log10(gain),2)+' dB • تأخر الطور '+fmt(-phase*180/Math.PI,1)+'°';
  const statusEn='Output amplitude '+fmt(100*gain,1)+'% • Gain '+fmt(20*Math.log10(gain),2)+' dB • Phase lag '+fmt(-phase*180/Math.PI,1)+'°';
  message('sim-result',status,statusEn);
  message('plot-desc','الإدخال متقطع والخروج متصل. '+status,'The input is dashed and the output is solid. '+statusEn);
  for(const [key,g,p] of [['input-line',1,0],['out-line',gain,phase]]){
   const points=Array.from({length:161},(_,i)=>fmt(16+608*i/160,2)+','+fmt(110-84*g*Math.sin(i/160*4*Math.PI+p),2)).join(' ');
   el(key).setAttribute('points',points);
  }
  const b=el('samples');b.replaceChildren();
  for(let i=0;i<5;i++){
   const k=i/4,tr=document.createElement('tr');
   for(const v of [1000*k/f,Math.sin(2*Math.PI*k),gain*Math.sin(2*Math.PI*k+phase)]){
    const c=document.createElement('td');c.textContent=fmt(Math.abs(v)<0.0005?0:v);tr.append(c);
   }b.append(tr);
  }

  return true;
 }
 el('sim').addEventListener('submit',e=>{e.preventDefault();render();});
 window.addEventListener('biomed-language-change',()=>{if(recent)render();});
 render();
})();
