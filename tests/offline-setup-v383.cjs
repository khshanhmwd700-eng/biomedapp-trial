'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.join(__dirname,'../docs'),source=fs.readFileSync(path.join(dir,'offline-education.js'),'utf8');
const worker=fs.readFileSync(path.join(dir,'sw.js'),'utf8'),manifest=JSON.parse(worker.match(/const ASSETS=(\{.*\});/)[1]),current=worker.match(/const CACHE_NAME='([^']+)'/)[1];
class Target{constructor(){this.events={}}addEventListener(n,f){(this.events[n]??=new Set()).add(f)}removeEventListener(n,f){this.events[n]?.delete(f)}emit(n){for(const f of [...this.events[n]||[]])f()}}
class Element extends Target{constructor(){super();this.value='';this.children=[];this.dataset={};this.hidden=false;this.disabled=false;}append(...n){this.children.push(...n)}replaceChildren(){this.children=[]}setAttribute(){}}
class MessageChannel{constructor(){this.port1={close(){}};this.port2={reply:data=>this.port1.onmessage({data})}}}
function create({old=false}={}){
 const nodes=new Map(),doc={documentElement:{},createElement:()=>new Element(),getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)}};
 const sw=new Target(),registration=new Target(),window=new Target();let fail=true,registers=0,messages=0,updates=0;
 const report=(version)=>({reader:true,groups:Object.fromEntries(Object.keys(manifest.groups).map(x=>[x,true])),photos:21,totalPhotos:21,version});
 const make=(version)=>Object.assign(new Target(),{state:'activated',postMessage:({type},[p])=>{messages++;queueMicrotask(()=>p.reply({type,...report(version)}))}});
 if(old){sw.controller=make(undefined);registration.active=sw.controller;}
 function start(){const candidate=make(current);candidate.state='installing';registration.installing=candidate;setImmediate(()=>{if(fail){candidate.state='redundant';registration.installing=null;candidate.emit('statechange');return;}registration.installing=null;registration.active=candidate;candidate.state='activated';sw.controller=candidate;candidate.emit('statechange');sw.emit('controllerchange');});}
 registration.update=async()=>{updates++;start();};
 sw.register=async(url,options)=>{registers++;assert.equal(url,'./sw.js');assert.equal(options.scope,'./');if(!registration.active)start();return registration;};
 const navigator={onLine:true,serviceWorker:sw};
 vm.runInNewContext(source,{document:doc,window,navigator,location:{search:''},URLSearchParams,MessageChannel,setTimeout,clearTimeout,console});
 return{nodes,window,navigator,sw,registration,fail:v=>{fail=v},counts:()=>({registers,messages,updates})};
}
const tick=()=>new Promise(resolve=>setImmediate(resolve));async function settle(){await tick();await tick();await tick();}
(async()=>{
 const fresh=create();await settle();const btn=fresh.nodes.get('retry-download');assert.equal(fresh.counts().registers,1);assert.equal(fresh.counts().messages,0);assert.equal(btn.hidden,false);assert.equal(btn.disabled,false);assert.match(btn.textContent,/تهيئة/);assert.match(fresh.nodes.get('retry-status').textContent,/تعذّر/);
 fresh.navigator.onLine=false;fresh.window.emit('offline');assert(btn.disabled);fresh.fail(false);fresh.navigator.onLine=true;fresh.window.emit('online');await settle();assert.equal(fresh.counts().registers,2);assert.equal(btn.hidden,true);assert.match(fresh.nodes.get('offline-status').textContent,/10\/10/);assert.match(fresh.nodes.get('retry-status').textContent,/اكتمل/);
 const returning=create({old:true});await settle();const oldBtn=returning.nodes.get('retry-download');const oldController=returning.sw.controller;assert.equal(oldBtn.hidden,false);assert.match(oldBtn.textContent,/تحديث/);assert.match(returning.nodes.get('offline-status').textContent,/10\/10/);oldBtn.emit('click');await settle();assert.equal(returning.sw.controller,oldController);assert.equal(oldBtn.hidden,false);assert.match(returning.nodes.get('offline-status').textContent,/10\/10/);returning.fail(false);oldBtn.emit('click');await settle();assert.notEqual(returning.sw.controller,oldController);assert.equal(oldBtn.hidden,true);assert.match(returning.nodes.get('retry-status').textContent,/اكتمل/);
 console.log('PASS: direct reader registers, initial failure exposes retry, reconnect recovers, failed upgrade retains previous status, explicit upgrade later succeeds.');
})().catch(e=>{console.error(e);process.exitCode=1});
