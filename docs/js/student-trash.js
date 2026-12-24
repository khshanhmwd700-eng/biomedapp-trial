/* One local, scoped storage key per list. The live list and its trash commit together. */
(() => {
 "use strict";
 const MAX_TRASH=80, bad=(r)=>!r||typeof r!=="object"||Array.isArray(r)||r.id===undefined||r.id===null;
 function read(key){
   const value=JSON.parse(localStorage.getItem(key)??"[]");
   if(Array.isArray(value)&&value.every(x=>!bad(x)))return {v:1,live:value,trash:[]};
   if(value?.v!==1||!Array.isArray(value.live)||value.live.some(bad)||!Array.isArray(value.trash)||
      value.trash.some(x=>!x||bad(x.record)||typeof x.token!=="string"||!x.token||!Number.isSafeInteger(x.at)||x.at<0||
        !Number.isSafeInteger(x.index)||x.index<0)||new Set(value.trash.map(x=>x.token)).size!==value.trash.length)
     throw Error("storage");
   return value;
 }
 function commit(key,changed){
   localStorage.setItem(key,JSON.stringify(changed));
   return {ok:true};
 }
 function work(fn){try{return fn()}catch{return {ok:false,reason:"storage"}}}
 const no=(reason)=>({ok:false,reason});
 function replace(key,live){
   return work(()=>Array.isArray(live)&&live.every(x=>!bad(x))?commit(key,{...read(key),live}):no("storage"));
 }
 function remove(key,id){
   return work(()=>{
     const state=read(key), index=state.live.findIndex(x=>String(x.id)===String(id));
     if(index<0)return no("missing");
     if(state.trash.length>=MAX_TRASH)return no("full");
     const [record]=state.live.splice(index,1), token=globalThis.crypto.randomUUID(), at=Date.now();
     state.trash.unshift({record,token,index,at});
     return {...commit(key,state),token};
   });
 }
 function restore(key,token,limit=Infinity){
   return work(()=>{
     const state=read(key), index=state.trash.findIndex(x=>x.token===token);
     if(index<0)return no("missing");
     const entry=state.trash[index];
     if(state.live.some(x=>String(x.id)===String(entry.record.id)))return no("duplicate");
     if(state.live.length>=limit)return no("limit");
     state.live.splice(Math.min(entry.index,state.live.length),0,entry.record);
     state.trash.splice(index,1);
     return commit(key,state);
   });
 }
 globalThis.BiomedStudentTrash=Object.freeze({
   live:key=>work(()=>({ok:true,rows:read(key).live})),
   deleted:key=>work(()=>({ok:true,rows:read(key).trash})),
   replace,remove,restore
 });
})();
