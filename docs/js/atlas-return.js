(()=>{
 'use strict';
 const base=new URL('../index.html',document.currentScript.src);
 const from=new URL(location.href).searchParams.get('bioFrom');
 if(!/^(?:[0-9]|12|13|14)$/.test(from??''))return;
 const query=new URLSearchParams(location.search);
 const hash=from==='0'?'':from==='1'?'#area=hospital3d':from==='14'?'#area=biomedical-sections':'#section='+from;
 let suffix='';
 const ref=query.get('bioRef');
 if(from==='3'&&query.get('bioPanel')==='reading'){
  suffix='&panel=reading';
  if(typeof ref==='string'&&/^[A-Za-z0-9._:/() -]{1,120}$/.test(ref))suffix+='&'+new URLSearchParams({ref});
 }
 const back=document.querySelector('a.biomedStandaloneBack');
 if(!back)return;
 if(back.id==='backToAtlas'){
  const model=new URLSearchParams(location.hash.slice(1));
  if(/^(?:demo-hospital-monitor|demo-fingertip-oximeter)$/.test(model.get('model')??'')&&/^(hospital|catalog)$/.test(model.get('from')??''))return;
 }
 back.href=base.href+hash+suffix;
 back.setAttribute('aria-label','العودة إلى القسم السابق');
 back.title='العودة إلى القسم السابق';
})();
