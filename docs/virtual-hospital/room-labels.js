/* Fixed room registry presentation. Raw room IDs/names/floor indices, search state, and storage never change. */
(()=>{
 'use strict';
 const data=window.BiomedCityRoomData;if(!data||!Array.isArray(data.rooms)||!Array.isArray(data.floors))return;
 const rooms=new Map(data.rooms.map(([id,ar,en,alias])=>[id,{ar,en,alias}]));
 const registered=new WeakMap();
 const isEnglish=()=>document.documentElement.lang==='en';
 const staticLabels=Object.freeze({
  'المصعد':'Elevator','ممر الخدمات الشمالي':'North service corridor','ممر الخدمات الجنوبي':'South service corridor',
  'ممر الربط العرضي':'Cross corridor','ممر الجناح الشرقي':'East wing corridor','الممر الرئيسي':'Main corridor',
  'الجناح الشرقي':'East wing','الجناح الرئيسي':'Main wing','توجيه':'Directions',
  'لا توجد أقسام مطابقة في هذا الطابق.':'No matching departments on this floor.','لا توجد نتيجة مطابقة.':'No matching result.'
 });
 // o0() replaces exactly these three bundled room labels at runtime. Match both fixed ID and exact raw alias.
 const runtimeAliases=new Map([
  ['imaging',{ar:'مركز قراءة الصور الطبية',en:'Medical image review center',alias:'IMAGE REVIEW CENTRE'}],
  ['or-one',{ar:'غرفة العمليات العامة',en:'General surgery operating room',alias:'GENERAL SURGERY'}],
  ['or-two',{ar:'غرفة عمليات المناظير',en:'Endoscopic surgery operating room',alias:'ENDOSCOPIC SURGERY'}]
 ]);
 const roomEntry=(id,raw)=>{
  const item=rooms.get(id),runtime=runtimeAliases.get(id);
  return item?.ar===raw?item:runtime?.ar===raw?runtime:null;
 };
 const floorEntry=(index,raw)=>Number.isInteger(index)&&data.floors[index]?.[0]===raw?data.floors[index]:null;
 const roomLabel=(id,raw)=>isEnglish()?roomEntry(id,raw)?.en??raw:raw;
 const floorLabel=(index,raw)=>isEnglish()?floorEntry(index,raw)?.[1]??raw:raw;
 const fixedLabel=raw=>isEnglish()&&Object.prototype.hasOwnProperty.call(staticLabels,raw)?staticLabels[raw]:raw;
 const roomSearch=(id,raw)=>{const e=roomEntry(id,raw);if(!e)return raw;const base=rooms.get(id),runtime=runtimeAliases.get(id);return [raw,e.en,e.alias,base?.ar,base?.en,base?.alias,runtime?.ar,runtime?.en,runtime?.alias].filter(Boolean).join(' ');};
 const floorSearch=(index,raw)=>{const e=floorEntry(index,raw);return e?[raw,e[1],e[2],e[3]].join(' '):raw;};
 function render(el,fn){
  if(!el)return;
  const output=fn();
  if(typeof output==='string'){if(el.textContent!==output)el.textContent=output;}
  else{
   if(el.textContent!==output.text)el.textContent=output.text;
   if(el.title!==output.title)el.title=output.title;
  }
 }
 function bind(el,fn){
  if(!el)return;
  if(!el.hasAttribute('data-no-city-translation'))el.setAttribute('data-no-city-translation','');
  if(!el.hasAttribute('data-city-room-bound'))el.setAttribute('data-city-room-bound','');
  registered.set(el,fn);render(el,fn);
 }
 function bindRoom(el,id,raw){bind(el,()=>roomLabel(id,raw));}
 function bindFloor(el,index,raw){bind(el,()=>floorLabel(index,raw));}
 function bindShortFloor(el,index,raw,short){
  bind(el,()=>{const e=floorEntry(index,raw);return {text:isEnglish()&&e?e[3]:short,title:floorLabel(index,raw)};});
 }
 function bindFixed(el,raw){bind(el,()=>fixedLabel(raw));}
 function bindCount(el,count){bind(el,()=>isEnglish()?count+(count===1?' device or item':' devices and equipment'):count+' أجهزة وتجهيزات');}
 function bindRoomOrFixed(el,id,raw){id?bindRoom(el,id,raw):bindFixed(el,raw);}
 function bindLocation(el,id,raw,index,floor){
  bind(el,()=>((id?roomLabel(id,raw):fixedLabel(raw))+' · '+floorLabel(index,floor)));
 }
 function bindLiftDestination(el,index,raw,destination){
  bind(el,()=>destination?(isEnglish()?'Destination: ':'الوجهة: ')+floorLabel(index,raw):floorLabel(index,raw));
 }
 function update(){for(const el of document.querySelectorAll('[data-city-room-bound]')){const fn=registered.get(el);if(fn)render(el,fn);}}
 window.addEventListener('biomed-city-languagechange',update);
 window.BiomedCityRooms=Object.freeze({roomLabel,floorLabel,roomSearch,floorSearch,bindRoom,bindFloor,bindShortFloor,bindFixed,bindCount,bindRoomOrFixed,bindLocation,bindLiftDestination,update});
})();
