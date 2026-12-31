
/* Stable, typed study identities. No auth, storage or navigation side effects. */
(() => {
 'use strict';
 const part=value=>{
  const v=String(value??'');
  if(/^[A-Za-z0-9_.-]+$/.test(v)&&!v.startsWith('x_'))return v;
  return 'x_'+btoa(String.fromCharCode(...new TextEncoder().encode(v))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 };
 const id=(kind,...parts)=>[kind,...parts.map(part)].join(':');
 const typed=value=>typeof value==='string'&&/^(?:archive|term|device|reference|pdf|library):[A-Za-z0-9_.:-]+$/.test(value);
 function canonical(entry){
  if(!entry)return '';
  if(typed(entry.id))return entry.id;
  if(entry.deptKey&&entry.id!=null)return id('archive',entry.deptKey,entry.id);
  if(entry.type==='مصطلح'&&entry.id!=null)return id('term',entry.id);
  return '';
 }
 const section=value=>value.startsWith('archive:')?14:value.startsWith('term:')||value.startsWith('reference:')||value.startsWith('pdf:')||value.startsWith('library:')?3:value.startsWith('device:')?12:0;
 const href=value=>typed(value)&&section(value)?'./index.html#'+new URLSearchParams({section:String(section(value)),favorite:value}):'';
 const label=(value,en=false)=>{
  if(value.startsWith('archive:'))return en?'Science lesson':'موضوع علمي';
  if(value.startsWith('term:'))return en?'Glossary term':'مصطلح علمي';
  if(value.startsWith('device:'))return en?'Medical device':'جهاز طبي';
  if(value.startsWith('reference:'))return en?'Scientific reference':'مرجع علمي';
  if(value.startsWith('pdf:'))return en?'Teaching PDF':'ملف تعليمي PDF';
  if(value.startsWith('library:'))return en?'Library record':'مورد المكتبة';
  return en?'Saved item':'عنصر محفوظ';
 };
 const cloudOK=value=>typed(value)&&/^[A-Za-z0-9_.:-]{1,120}$/.test(value)&&!value.startsWith('library:');
 window.BiomedFavoriteIdentity=Object.freeze({id,typed,canonical,section,href,label,cloudOK});
})();
