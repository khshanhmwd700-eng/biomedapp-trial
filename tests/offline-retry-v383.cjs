'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const root=path.join(__dirname,'../docs'),scope='https://example.test/trial/';
const abs=p=>new URL(p,scope).href;
const worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const beam='beam-bending-lab.html',dependency='js/beam-bending-core.mjs';
const reader='offline-education.html';
const type=p=>p.endsWith('.html')?'text/html':p.endsWith('.css')?'text/css':p.endsWith('.js')||p.endsWith('.mjs')?'application/javascript':p.endsWith('.json')?'application/json':p.endsWith('.png')?'image/png':p.endsWith('.webp')?'image/webp':'image/jpeg';
function harness(code,stores=new Map()){
 const version=code.match(/const CACHE_NAME='([^']+)'/)[1];
 const events={},requests=[],missing=new Set([abs(dependency)]);let offline=false,privateResponse=false,skipped=0,claimed=0;
 const getStore=name=>{if(!stores.has(name))stores.set(name,new Map());return stores.get(name)};
 const data=getStore(version);
 const open=async name=>{const map=getStore(name);return {match:async url=>map.get(url),put:async(url,r)=>map.set(url,r),delete:async url=>map.delete(url)}};
 const response=url=>({status:200,type:'basic',url,redirected:false,headers:new Headers({'content-type':type(new URL(url).pathname),'cache-control':privateResponse&&url===abs(dependency)?'private':'public'})});
 const ctx={URL,URLSearchParams,Headers,Response,AbortController,setTimeout,clearTimeout,Promise,console,caches:{open,keys:async()=>[...stores.keys()],delete:async name=>stores.delete(name)},fetch:async(input,options)=>{
  const url=typeof input==='string'?input:input.url;requests.push({url,options});if(offline||missing.has(url))throw Error('network unavailable');
  const local=path.join(root,decodeURIComponent(new URL(url).pathname.slice('/trial/'.length)));assert(fs.existsSync(local),`Missing manifest asset: ${local}`);return response(url);
 },self:{registration:{scope},addEventListener:(name,fn)=>{events[name]=fn},skipWaiting:async()=>{skipped++},clients:{claim:async()=>{claimed++}}}};
 vm.runInNewContext(code,ctx);
 async function install(){let p;events.install({waitUntil:x=>p=x});await p;}
 async function message(type,source=reader,other={}){let task,reply;events.message({data:{type,...other},source:{url:abs(source)},ports:[{postMessage:r=>reply=r}],waitUntil:p=>task=p});await task;return reply;}
 async function navigate(page){let reply;events.fetch({request:{method:'GET',url:abs(page),mode:'navigate',headers:new Headers()},respondWith:p=>reply=p});return reply;}
 async function asset(file){let reply;events.fetch({request:{method:'GET',url:abs(file),mode:'script',headers:new Headers()},respondWith:p=>reply=p});return reply;}
 async function activate(){let p;events.activate({waitUntil:x=>p=x});await p;}
 return {data,requests,missing,install,activate,message,navigate,asset,counts:()=>({skipped,claimed}),offline:v=>{offline=v},privateResponse:v=>{privateResponse=v}};
}
(async()=>{
 const h=harness(worker);await h.install();let r=await h.message('PUBLIC_OFFLINE_STATUS_V1');assert(r.reader);assert.equal(r.groups[beam],false);assert.equal(Object.values(r.groups).filter(Boolean).length,9);assert.equal(r.photos,21);assert(!h.data.has(abs(beam)));
 h.offline(true);assert.equal((await h.navigate(beam)).url,abs(reader));h.offline(false);h.missing.clear();
 assert.equal((await h.navigate(beam)).status,200);assert.equal((await h.asset(dependency)).status,200);assert(!h.data.has(abs(beam)));assert(!h.data.has(abs(dependency)));
 const before=h.requests.length;assert.equal(await h.message('PUBLIC_OFFLINE_RETRY_V1','account.html'),undefined);assert.equal(h.requests.length,before);
 h.privateResponse(true);r=await h.message('PUBLIC_OFFLINE_RETRY_V1');assert.equal(r.groups[beam],false);assert(!h.data.has(abs(dependency)));assert(!h.data.has(abs(beam)));h.privateResponse(false);
 const start=h.requests.length;const [a,b]=await Promise.all([h.message('PUBLIC_OFFLINE_RETRY_V1',reader,{urls:['https://example.test/private','account.html']}),h.message('PUBLIC_OFFLINE_RETRY_V1')]);
 for(const s of [a,b]){assert(s.reader);assert(Object.values(s.groups).every(Boolean));assert.equal(s.photos,s.totalPhotos);}
 assert.deepEqual(h.requests.slice(start).map(x=>x.url),[abs(dependency),abs(beam)]);for(const x of h.requests.slice(start)){assert.equal(x.options.credentials,'omit');assert.equal(x.options.referrerPolicy,'no-referrer');}
 h.offline(true);assert.equal((await h.navigate(beam+'?bioLang=ar')).url,abs(beam));assert.equal((await h.asset(dependency)).url,abs(dependency));
 h.data.delete(abs(dependency));assert.equal((await h.navigate(beam)).url,abs(reader));
 h.offline(false);await h.message('PUBLIC_OFFLINE_RETRY_V1');const complete=h.requests.length;await h.message('PUBLIC_OFFLINE_RETRY_V1');assert.equal(h.requests.length,complete);
 const manifest=JSON.parse(worker.match(/const ASSETS=(\{.*\});/)[1]);
 const previousName='biomed-encyclopedia-v382r1-public-education';
 const old=new Map(manifest.groups[beam].map(f=>[abs(f),{url:abs(f),marker:'previous'}]));
 const stores=new Map([[previousName,old]]),upgrade=harness(worker,stores);
 await assert.rejects(upgrade.install(),/Preserving previously saved lab/);assert.equal(upgrade.counts().skipped,0);assert.equal(upgrade.counts().claimed,0);assert.equal(stores.get(previousName),old);assert(old.has(abs(dependency)));assert(!upgrade.data.has(abs(beam)));
 upgrade.missing.clear();await upgrade.install();assert.equal(upgrade.counts().skipped,1);assert.equal(upgrade.data.get(abs(dependency)).marker,undefined);assert(stores.has(previousName));await upgrade.activate();assert(!stores.has(previousName));assert.equal(upgrade.counts().claimed,1);upgrade.offline(true);assert.equal((await upgrade.navigate(beam)).url,abs(beam));
 const fresh=harness(worker);fresh.missing.clear();fresh.missing.add(abs(manifest.core[1]));await assert.rejects(fresh.install(),/Offline reader did not finish/);assert.equal(fresh.counts().skipped,0);fresh.missing.clear();await fresh.install();assert.equal(fresh.counts().skipped,1);
 console.log('PASS: versioned-cache update preserves old complete lab after failure, no mixed cached responses, later update completes and activates; mandatory initial install can retry.');
 const healthy=harness(worker);healthy.missing.clear();await healthy.install();assert(Object.values((await healthy.message('PUBLIC_OFFLINE_STATUS_V1')).groups).every(Boolean));
 console.log('PASS: interrupted install, online recovery gap, incomplete offline fallback, private response rejection, reader-only access, missing-only concurrent retry, offline lab and module, eviction fallback, healthy/no-op cache.');
 // Reproduce on the original code too (when supplied via a baseline path).
 if(process.argv[2]){const old=harness(fs.readFileSync(process.argv[2],'utf8'));await old.install();assert.equal((await old.message('PUBLIC_OFFLINE_STATUS_V1')).groups[beam],false);old.missing.clear();await old.navigate(beam);await old.asset(dependency);assert(!old.data.has(abs(dependency)));old.offline(true);assert.equal((await old.navigate(beam)).url,abs(reader));console.log('PASS: baseline on real worker code remains incomplete after network recovery.');}
})().catch(err=>{console.error(err);process.exitCode=1;});
