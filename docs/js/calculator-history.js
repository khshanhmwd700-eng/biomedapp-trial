/* Temporary calculation values only, stored on this browser after explicit save. */
(function(root){
 'use strict';
 const prefix='biomedapp.calc.v1.';
 const scopePattern=/^(?:guest|preview-owner|[0-9a-f-]{36})$/;
 function key(scope,id){
  if(!scopePattern.test(scope)||typeof id!=='string'||id.length<1||id.length>240)return null;
  return prefix+scope+'.'+encodeURIComponent(id);
 }
 function valid(n,min,max){return Number.isFinite(n)&&Number.isInteger(n)&&n>=min&&n<=max}
 function read(storage,scope,id,min,max){
  try{
   const k=key(scope,id);if(!k)return null;
   const row=JSON.parse(storage.getItem(k)??'null');
   return row&&row.v===1&&valid(row.input,min,max)?row.input:null;
  }catch{return null}
 }
 function save(storage,scope,id,input,min,max){
  try{
   const k=key(scope,id);if(!k||!valid(input,min,max))return false;
   storage.setItem(k,JSON.stringify({v:1,input}));
   return read(storage,scope,id,min,max)===input;
  }catch{return false}
 }
 function clear(storage,scope,id){
  try{
   const k=key(scope,id);if(!k)return false;storage.removeItem(k);return storage.getItem(k)===null;
  }catch{return false}
 }
 root.BIOMEDAPP_CALC_HISTORY=Object.freeze({read,save,clear});
})(window);
