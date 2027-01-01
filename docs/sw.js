/* BIOMEDAPP v354 public offline education only. No account/session/owner/private caches. */
const CACHE_NAME='biomed-encyclopedia-v383r2-public-education';
const SCOPE=new URL(self.registration.scope);
const absolute=p=>new URL(p,SCOPE).href;
const ASSETS={"core":["offline-education.html","offline-education.css?v=383-retry","offline-education.js?v=383-retry-r2","js/scientific-content-en.js?v=184","js/scientific-assistant-local.js?v=382","js/catalogue-photos.js?v=200","assets/brand/entry-app-192-v70.png","assets/brand/entry-app-512-v70.png","manifest.json"],"groups":{"scientific-assistant.html":["css/section-back.css?v=151","js/atlas-return.js?v=102","js/scientific-assistant-language.js?v=140","js/scientific-assistant-local.js?v=382","js/scientific-assistant.js?v=139","js/scientific-content-en.js?v=184","preview-records.css","scientific-assistant.html"],"beam-bending-lab.html":["beam-bending-lab.html","css/section-back.css?v=151","js/atlas-return.js?v=1","js/beam-bending-core.mjs","js/beam-bending-lab-language.js?v=142","js/beam-bending-lab.mjs?v=reset125","js/biomed-lab-language.js?v=382-audit","vendor/three/three.module.min.js"],"common-mode-noise-lab.html":["common-mode-noise-lab.html","css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/common-mode-noise-lab-language.js?v=142"],"prosthetics-joint-lab.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/prosthetics-joint-lab-language.js?v=370","prosthetics-joint-lab.html"],"prosthetics-load-balance-lab.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/prosthetics-load-balance-lab-language.js?v=370","prosthetics-load-balance-lab.html"],"prosthetics-fixture-check.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/prosthetics-fixture-check-language.js?v=145","prosthetics-fixture-check.html"],"quantizer-range-lab.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/quantizer-range-lab-language.js?v=142","quantizer-range-lab.html"],"sampling-twins-lab.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/sampling-twins-lab-language.js?v=142","sampling-twins-lab.html"],"sensor-calibration-lab.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/sensor-calibration-lab-language.js?v=142","sensor-calibration-lab.html"],"signal-transients-lab.html":["css/section-back.css?v=151","js/atlas-return.js?v=1","js/biomed-lab-language.js?v=382-audit","js/signal-transients-lab-language.js?v=370","signal-transients-lab.html"]},"photos":["assets/photos/review/ankle-foot-orthosis.jpg","assets/photos/review/audiometer.jpg","assets/photos/review/balance.jpg","assets/photos/review/infrared-thermometer.jpg","assets/photos/review/lab-incubator.jpg","assets/photos/review/ph-meter.jpg","assets/photos/review/smart-wheelchair.jpg","assets/photos/review/vernier-caliper.jpg","assets/photos/v188-device-03.webp","assets/photos/v188-device-05.webp","assets/photos/v188-device-06.webp","assets/photos/v188-device-11.webp","assets/photos/v188-device-17.webp","assets/photos/v188-device-20.webp","assets/photos/v188-device-21.webp","assets/photos/v188-device-22.webp","assets/photos/v191-device-19.webp","assets/photos/v192-device-12.webp","assets/photos/v192-device-13.webp","assets/photos/v192-device-23.webp","assets/photos/v200-device-04.webp"]};

const roots=new Set([absolute('./'),absolute('index.html')]);
const groupEntries=Object.entries(ASSETS.groups);
const pageAliases=new Map();
for(const p of ['offline-education.html',...Object.keys(ASSETS.groups)]){
 const key=absolute(p);pageAliases.set(key,key);pageAliases.set(absolute(p.replace(/\.html$/,'')),key);
}
// Allow benign navigation metadata only on the already approved public reader/simulation routes.
function publicNavigation(url){
 if(url.origin!==SCOPE.origin||url.username||url.password)return null;
 const key=new URL(url.href); key.search='';key.hash='';
 if(!roots.has(key.href)&&!pageAliases.has(key.href))return null;
 const rules={rev:/^[A-Za-z0-9._-]{1,40}$/,bioFrom:/^(?:[0-9]|12|13|14)$/,bioPanel:/^reading$/,bioLang:/^(?:ar|en)$/,bioRef:/^[A-Za-z0-9._:/() -]{1,120}$/};
 const seen=new Set();
 for(const [name,value] of url.searchParams){
  if(!Object.prototype.hasOwnProperty.call(rules,name)||seen.has(name)||!rules[name].test(value))return null;
  seen.add(name);
 }
 return key.href;
}
const staticURLs=new Set([...ASSETS.core,...ASSETS.photos,...groupEntries.flatMap(([,v])=>v)].map(absolute));
function responseValid(res,url){
 if(!res||res.status!==200||res.type!=='basic')return false;
 const final=new URL(res.url||url);
 if(final.origin!==SCOPE.origin)return false;
 if(final.href!==url&&pageAliases.get(final.href)!==url)return false;
 if(final.href===url&&res.redirected)return false;
 if(/\b(?:private|no-store)\b/i.test(res.headers.get('cache-control')||'')||/(?:^|,)\s*(?:authorization|cookie|\*)\s*(?:,|$)/i.test(res.headers.get('vary')||''))return false;
 const n=new URL(url).pathname.toLowerCase(),ct=(res.headers.get('content-type')||'').toLowerCase();
 if(n.endsWith('.html'))return ct.includes('text/html');
 if(/\.(?:mjs|js)$/.test(n))return /(?:javascript|ecmascript)/.test(ct);
 if(n.endsWith('.css'))return ct.includes('text/css');
 if(n.endsWith('.json'))return /json/.test(ct);
 if(/\.(?:png|jpg|jpeg|webp|svg)$/.test(n))return ct.startsWith('image/');
 if(n.endsWith('.glb'))return /(?:model\/gltf-binary|application\/octet-stream)/.test(ct);
 if(n.endsWith('.woff2'))return /(?:font\/woff2|application\/font-woff|application\/octet-stream)/.test(ct);
 return false;
}
async function downloadPublic(cache,url){
 if(!staticURLs.has(url))throw Error('asset not allowlisted');
 const hit=await cache.match(url);if(hit)return;
 const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),15000);
 try{
  const response=await fetch(url,{method:'GET',credentials:'omit',cache:'reload',redirect:'follow',referrerPolicy:'no-referrer',signal:abort.signal});
  if(!responseValid(response,url))throw Error('not a verified public static response');
  const safe=response.redirected?new Response(await response.blob(),{status:200,headers:response.headers}):response;
  await cache.put(url,safe);
 }finally{clearTimeout(timer);}
}
async function pool(list,fn){let i=0;const failures=[];await Promise.all(Array.from({length:Math.min(6,list.length)},async()=>{while(i<list.length){const v=list[i++];try{await fn(v);}catch{failures.push(v);}}}));return failures;}
// Cache only the fixed public manifest (never caller-provided URLs). Keep incomplete labs
// unavailable offline until every dependency is present. Reuse saved assets during retry.
async function cacheReport(cache){
 const cached=async p=>Boolean(await cache.match(absolute(p)));
 const reader=(await Promise.all(ASSETS.core.slice(0,6).map(cached))).every(Boolean);
 const groups=Object.fromEntries(await Promise.all(groupEntries.map(async([page,files])=>[page,(await Promise.all(files.map(cached))).every(Boolean)])));
 const photos=(await Promise.all(ASSETS.photos.map(cached))).filter(Boolean).length;
 return {reader,groups,photos,totalPhotos:ASSETS.photos.length,version:CACHE_NAME};
}
async function downloadOptional(cache){
 const labPages=new Set(groupEntries.map(([page])=>absolute(page)));
 const others=[...new Set([...ASSETS.core.slice(6),...ASSETS.photos,...groupEntries.flatMap(([,list])=>list)].map(absolute))].filter(url=>!labPages.has(url));
 await pool(others,url=>downloadPublic(cache,url));
 // Fetch the lab HTML only if its dependencies are already cached. Concurrent offline
 // visits must not receive an incomplete lab, even during repair or after eviction.
 await pool(groupEntries,async ([page,files])=>{
  const complete=(await Promise.all(files.filter(f=>f!==page).map(f=>cache.match(absolute(f))))).every(Boolean);
  if(complete)await downloadPublic(cache,absolute(page));
  else await cache.delete(absolute(page));
 });
 return cacheReport(cache);
}
let retryInFlight=null;
function retryDownloads(){
 if(!retryInFlight)retryInFlight=(async()=>{
  const cache=await caches.open(CACHE_NAME);
  await pool(ASSETS.core.slice(0,6).map(absolute),url=>downloadPublic(cache,url));
  return downloadOptional(cache);
 })().finally(()=>{retryInFlight=null;});
 return retryInFlight;
}
// Never replace a previously working offline lab with an incomplete revision.
// Do not copy previous responses into the new cache: even identical URLs can
// have changed bytes. Keep the old worker/cache active and let a later update
// retry the missing downloads in the new version's own cache.
async function ensureNoUpgradeRegression(cache,report){
 const previousNames=new Set(['biomed-encyclopedia-v382r1-public-education','biomed-encyclopedia-v383-public-education']);
 for(const name of await caches.keys()){
  if(!previousNames.has(name))continue;
  const previous=await caches.open(name);
  for(const [page,files] of groupEntries){
   if(report.groups[page])continue;
   if((await Promise.all(files.map(f=>previous.match(absolute(f))))).every(Boolean))throw Error('Preserving previously saved lab until update completes');
  }
  for(const photo of ASSETS.photos){
   const url=absolute(photo);if(!(await cache.match(url))&&await previous.match(url))throw Error('Preserving previously saved photo until update completes');
  }
 }
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  const mandatory=ASSETS.core.slice(0,6).map(absolute);
  if((await pool(mandatory,url=>downloadPublic(cache,url))).length)throw Error('Offline reader did not finish downloading');
  const report=await downloadOptional(cache);
  await ensureNoUpgradeRegression(cache,report);
  await self.skipWaiting();
 })());
});
self.addEventListener('message',event=>{
 if(event.data?.type==='SKIP_WAITING'){self.skipWaiting();return}
 const type=event.data?.type;
 if(!['PUBLIC_OFFLINE_STATUS_V1','PUBLIC_OFFLINE_RETRY_V1'].includes(type)||!event.ports?.[0])return;
 // Both operations accept only the public reader as their source. No arbitrary URLs,
 // account content, credentials, or private data are ever accepted or cached.
 try{if(publicNavigation(new URL(event.source?.url||''))!==absolute('offline-education.html'))return}catch{return}
 const port=event.ports[0];
 event.waitUntil((async()=>{
  const report=type==='PUBLIC_OFFLINE_RETRY_V1'?await retryDownloads():await cacheReport(await caches.open(CACHE_NAME));
  port.postMessage({type,...report});
 })().catch(()=>port.postMessage({type,error:true})));
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('biomed-encyclopedia-')&&k!==CACHE_NAME)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.headers.has('authorization')||req.headers.has('range')||req.headers.has('cookie'))return;
 const url=new URL(req.url);
 if(url.origin!==SCOPE.origin)return;
 const navigationKey=req.mode==='navigate'?publicNavigation(url):null;
 if(navigationKey){
  event.respondWith((async()=>{
   try{return await fetch(req);}catch{
    const cache=await caches.open(CACHE_NAME);
    if(pageAliases.has(navigationKey)){const page=pageAliases.get(navigationKey);const saved=await cache.match(page);const files=ASSETS.groups[new URL(page).pathname.slice(SCOPE.pathname.length)]||ASSETS.core.slice(0,6);if(saved&&(await Promise.all(files.map(f=>cache.match(absolute(f))))).every(Boolean))return saved;}
    return (await cache.match(absolute('offline-education.html')))||Response.error();
   }
  })());return;
 }
 if(!staticURLs.has(url.href)||pageAliases.has(url.href)||roots.has(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);const saved=await cache.match(url.href);if(saved)return saved;
  return fetch(req);
 })());
});

self.addEventListener("push", (event) => {
  let payload = {
    title: "موسوعة الطب الحياتي",
    body: "يوجد تحديث جديد في الموسوعة.",
    url: "./",
    tag: "biomedapp-notification"
  };
  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch (_) {
      const text = String(event.data.text() || "").trim();
      if (text) payload.body = text;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      dir: "rtl",
      lang: "ar",
      tag: payload.tag || "biomedapp-notification",
      renotify: true,
      icon: "./icon-192.png",
      badge: "./icon-192.png",
      data: { url: payload.url || "./" }
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawUrl = event.notification?.data?.url || "./";
  let targetUrl=self.registration.scope;
  try {
    const target=new URL(rawUrl,self.registration.scope);
    if(publicNavigation(target))targetUrl=target.href;
  }catch{}

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          if ("navigate" in client && client.url !== targetUrl) {
            try { client.navigate(targetUrl); } catch (_) {}
          }
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return null;
    })
  );
});
