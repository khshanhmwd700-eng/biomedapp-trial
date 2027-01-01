/* Run with Playwright Chromium installed. Pass the exact v382.1 docs folder.
 * This test uses real service workers and independent browser contexts. No live
 * deployment, account, external network requests or user data are required. */
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const candidate=path.resolve(__dirname,'../docs'),baseline=path.resolve(process.argv[2]||'');
assert(process.argv[2]&&fs.existsSync(path.join(baseline,'sw.js')),'Pass a v382.1 docs folder');
assert.match(fs.readFileSync(path.join(baseline,'sw.js'),'utf8'),/v382r1-public-education/);
const MIME={'.html':'text/html','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'};
const modulePath='js/beam-bending-core.mjs',beam='beam-bending-lab.html',reader='offline-education.html';
let root=baseline,failedPath=null,failedAll=false,requests=0;
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');const rel=decodeURIComponent(u.pathname).replace(/^\//,'')||'index.html';
 if(failedAll){req.socket.destroy();return;}
 if(rel===failedPath){requests++;res.writeHead(503,{'cache-control':'no-store'});res.end('injected temporary failure');return;}
 const full=path.resolve(root,rel);if(!full.startsWith(root+path.sep)||!fs.existsSync(full)||!fs.statSync(full).isFile()){res.writeHead(404);res.end();return;}
 res.writeHead(200,{'cache-control':'public,max-age=0','content-type':MIME[path.extname(full)]||'application/octet-stream'});fs.createReadStream(full).pipe(res);
});
async function waitSaved(page,n){await page.waitForFunction(n=>document.querySelector('#offline-status')?.textContent.includes(`${n}/10`),n,{timeout:240000});}
async function labWorks(context,origin){failedAll=true;await context.setOffline(true);const page=await context.newPage();try{await page.goto(origin+'/'+beam+'?bioLang=ar');await page.waitForFunction(()=>Boolean(document.querySelector('#deflection')?.textContent),null,{timeout:30000});const before=await page.locator('#reaction').textContent();await page.locator('#force').fill('150');await page.waitForFunction(before=>document.querySelector('#reaction')?.textContent!==before,before);assert.notEqual(await page.locator('#reaction').textContent(),before);}finally{await page.close();await context.setOffline(false);failedAll=false;}}
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const origin=`http://127.0.0.1:${server.address().port}`;let browser;
 try{
  browser=await chromium.launch({headless:true});
  // Returning visitor: install actual old worker, then interrupt an update.
  const returning=await browser.newContext();const home=await returning.newPage();await home.goto(origin+'/');await home.waitForFunction(()=>Boolean(navigator.serviceWorker.controller),null,{timeout:240000});
  const old=await returning.newPage();await old.goto(origin+'/'+reader);await waitSaved(old,10);await labWorks(returning,origin);
  root=candidate;failedPath=modulePath;requests=0;await old.reload();await old.waitForFunction(()=>document.querySelector('#retry-download')&&!document.querySelector('#retry-download').hidden,null,{timeout:240000});
  await old.locator('#retry-download').click();await old.waitForFunction(()=>document.querySelector('#retry-status')?.textContent.includes('تعذّر'),null,{timeout:240000});assert(requests>0);await waitSaved(old,10);await labWorks(returning,origin);
  failedPath=null;await old.locator('#retry-download').click();await old.waitForFunction(()=>document.querySelector('#retry-status')?.textContent.includes('اكتمل'),null,{timeout:240000});await waitSaved(old,10);await labWorks(returning,origin);await returning.close();
  // New visitor: direct reader navigation with the mandatory stylesheet failing.
  const fresh=await browser.newContext(),page=await fresh.newPage();failedPath='offline-education.css';requests=0;await page.goto(origin+'/'+reader);await page.waitForFunction(()=>document.querySelector('#retry-status')?.textContent.includes('تعذّر'),null,{timeout:240000});assert(requests>0);assert(await page.locator('#retry-download').isVisible());failedPath=null;await page.locator('#retry-download').click();await waitSaved(page,10);await labWorks(fresh,origin);await fresh.close();
  // New visitor: only one optional module failing, followed by missing-only retry.
  const optional=await browser.newContext(),opt=await optional.newPage();failedPath=modulePath;await opt.goto(origin+'/'+reader);await waitSaved(opt,9);failedPath=null;await opt.locator('#retry-download').click();await waitSaved(opt,10);await labWorks(optional,origin);await optional.close();
  console.log('PASS: actual Chromium service-worker upgrade, first install, optional retry and offline lab control.');
 }finally{await browser?.close();server.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
