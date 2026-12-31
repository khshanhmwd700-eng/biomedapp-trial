/* Mocked DOM and server contracts only; this does not write to Supabase. Run: node tests/audit-university-classroom-v382.cjs */
const fs=require('node:fs'),path=require('node:path');
const files=Object.fromEntries(["docs/js/account-student-affiliation.js","docs/js/account-my-team.js","docs/js/account-deferred-scanner.js","docs/js/account-research-upload.js","docs/js/university-pages.js","docs/js/atlas.js"].map(p=>[p,fs.readFileSync(path.resolve(__dirname,'..',p),'utf8')]));
(async function test(files){
const results=[], check=(condition,label)=>{if(!condition)throw Error(label);results.push(label)};
const who='11111111-1111-4111-8111-111111111111', university='22222222-2222-4222-8222-222222222222', other='33333333-3333-4333-8333-333333333333', taskId='44444444-4444-4444-8444-444444444444';
class El{constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this._txt='';this.value='';this.hidden=false;this.disabled=false;this.isConnected=true;this.dataset={};this.listeners={};this.attrs={};this.options=this.children;this.classList={add(){},remove(){}};} set textContent(v){this._txt=String(v??'');this.children.length=0;} get textContent(){return this._txt+this.children.map(x=>x.textContent).join(' ')} append(...a){this.children.push(...a);if(this.tagName==='SELECT'&&!this.value&&a[0])this.value=a[0].value||'';} prepend(n){this.children.unshift(n)} replaceChildren(...a){this.children.length=0;this._txt='';this.value='';this.append(...a)} get firstChild(){return this.children[0]} setAttribute(k,v){this.attrs[k]=v} removeAttribute(k){delete this.attrs[k]} addEventListener(k,v){this.listeners[k]=v} click(){return this.listeners.click?.({preventDefault(){}})||this.onclick?.()} querySelectorAll(){return []} querySelector(){return null} scrollIntoView(){} dispatchEvent(){} reset(){} focus(){} }
function env(){const nodes={},document={documentElement:{lang:'en'},hidden:false,getElementById(id){if(!nodes[id])nodes[id]=new El(id.includes('university')||id.endsWith('season')||id.endsWith('member')?'select':'div');return nodes[id]},createElement(tag){return new El(tag)},createTextNode(s){const e=new El('#text');e.textContent=s;return e}};let events={};const window={addEventListener:(k,v)=>events[k]=v};window.top=window.self=window;return {nodes,document,window,events,el:document.getElementById.bind(document)}}
const wait=()=>new Promise(r=>setTimeout(r,0));
const location={search:'?university='+university,hash:'',pathname:'/biomedapp-trial/universities.html'};
function module(path,e,extra={}){const m={window:e.window,document:e.document,location,Event:class{},MutationObserver:undefined,confirm:()=>true,setInterval:()=>77,clearInterval(){},...extra};return new Function(...Object.keys(m),files[path])(...Object.values(m))}
{
 let e=env(), calls=[], d={actor:who,mine:{affiliation:null,request:null},universities:[],truncated:false};
 e.el('asa-steps').replaceChildren(new El(),new El(),new El());
 const s={id:who,client:{rpc:async(name,{cmd})=>{calls.push(cmd.op);return {data:cmd.op==='suggest'?{actor:who,university_id:other}:d,error:null}}}};
 module('docs/js/account-student-affiliation.js',e);
 const app=e.window.createBiomedStudentAffiliation({getSession:()=>s,isCurrent:()=>true,verify:async()=>{}});
 await app.load();
 check(e.el('asa-form').hidden&&e.el('university-entry-state').textContent.includes('No universities'),'affiliation empty server list suppresses form and explains missing university');
 check(e.el('university-entry-rank').hidden,'affiliation empty state hides rank');
 d={...d,universities:[{id:university,name_ar:'University A',country_ar:'العراق'},{id:other,name_ar:'University B',country_ar:'العراق'}]};
 await app.load();check(e.el('asa-university').value===university&&!calls.includes('suggest'),'explicit university URL not overwritten by automatic suggestion');
 d={...d,mine:{affiliation:null,request:{id:taskId,university_id:university,state:'pending',version:null}}};await app.load();check(e.el('asa-form').hidden&&e.el('university-entry-rank').hidden&&e.el('university-entry-state').textContent.includes('pending'),'pending affiliation no rank or duplicate form');
 d={...d,mine:{affiliation:{university_id:university,version:'2026-12-31T00:00:00Z'},request:null}};await app.load();check(!e.el('university-entry-rank').hidden&&!e.el('university-entry-team').hidden,'verified affiliation exposes team and rank actions');
 app.clear();check(e.el('asa-panel').hidden&&e.el('university-entry-rank').hidden,'affiliation signout clears protected actions');
}
{
 const e=env(), roster={mine_seasons:[],managed:[]};let failed=false;const s={id:who,client:{rpc:async()=>({data:roster,error:failed?{}:null})}};
 module('docs/js/account-my-team.js',e);const app=e.window.createBiomedMyTeam({getSession:()=>s,isCurrent:()=>true,verify:async()=>{}});await app.load();
 check(!e.el('university-team').hidden&&e.el('amt-status').textContent.includes('لا توجد عضوية')&&e.el('amt-details').hidden,'empty membership remains visible without management actions');
 failed=true;await app.load();check(!e.el('university-team').hidden&&e.el('amt-status').textContent.includes('تعذّر تأكيد'),'membership read failure distinct from empty');
 app.clear();check(e.el('university-team').hidden,'membership signout clears and hides section');
}
{
 const e=env();let role='owner', payload={jobs:[],scannerOnline:false,intakeOpen:true},bad=false;
 const s={id:who,client:{rpc:async(n)=>({error:bad&&n==='biomedapp_deferred_scan_v1'?{}:null,data:n==='bio_rank'?role:n==='biomedapp_is_current_user_owner'?role==='owner':payload})}};
 module('docs/js/account-deferred-scanner.js',e);
 const app=e.window.createBiomedDeferredScanner({getSession:()=>s,isCurrent:()=>true,verify:async()=>{}});
 await app.load();check(!e.el('ads-panel').hidden&&e.el('ads-notice').textContent.includes('Scanner offline')&&e.el('ads-notice').textContent.includes('Quarantine intake open'),'offline scanner and open intake shown independently');
 check(e.el('ads-list').textContent.includes('Start the designated PC')&&e.el('ads-list').textContent.includes('No files'),'owner sees actual operational guidance even with empty queue');
 payload={jobs:[],scannerOnline:null,intakeOpen:true};await app.load();check(e.el('ads-notice').textContent.includes('not confirmed'),'unknown scanner state not falsely shown offline');
 bad=true;await app.load();check(!e.el('ads-panel').hidden&&e.el('ads-notice').textContent.includes('could not be confirmed'),'scanner RPC error visible for known role');
 bad=false;role='student';payload={jobs:[{job:taskId,bytes:100,release:'blocked',state:'awaiting_assembly',unread:false}]};await app.load();check(e.el('ads-list').textContent.includes('Private quarantine')&&!e.el('ads-list').textContent.includes('Start the designated PC'),'student receives own held state, no owner action');
 app.clear();check(e.el('ads-panel').hidden&&!e.el('ads-list').textContent,'scan view clears on logout');
}
{
 const e=env();let ready=true,valid=true,members=[];let calls=[];const s={id:who,client:{rpc:async(n,{cmd})=>{calls.push(n+':'+cmd.op);return {error:null,data:n==='biomedapp_research_eligibility_list_v1'?{actor:who,mode:'student',items:members}:n==='biomedapp_ordinary_upload_v1'?{mode:'storage-binary-insert-v1',bucket:'bio-private-research-ordinary-v1',verified:valid?ready:null}:{provider:'owner_windows_docker',purpose:'pdf_malware_scan_and_sanitization',state:'consented',id:taskId}}}}};
 module('docs/js/account-research-upload.js',e);const app=e.window.createBiomedResearchUpload({getSession:()=>s,isCurrent:()=>true,verify:async()=>{}});
 await app.load();check(e.el('aru-form').hidden&&e.el('aru-status').textContent.includes('Private quarantine intake is available'),'research open intake but no eligible member is not an upload grant');
 ready=false;await app.load();check(e.el('aru-form').hidden&&e.el('aru-status').textContent.includes('Server upload intake is closed'),'research closed notice remains visible despite no eligible member');
 members=[{membership:university,team:'Team A',season:'Season A'}];ready=true;await app.load();check(!e.el('aru-form').hidden&&e.el('aru-status').textContent.includes('not publication'),'consented eligible student can use private quarantine, not publication');
 ready=false;await app.load();check(e.el('aru-form').hidden&&e.el('aru-provider-withdraw').hidden===false,'closed intake blocks upload but consent withdrawal retained');
 valid=false;await app.load();check(e.el('aru-form').hidden&&e.el('aru-status').textContent.includes('could not be confirmed'),'malformed compatibility fails closed');
 app.clear();check(e.el('aru-panel').hidden&&e.el('aru-status').textContent.includes('Sign in'),'research state clears on logout');
}
{
 const e=env(), cfg={apiOrigin:'https://aaaaaaaaaaaaaaaaaaaa.supabase.co',publishableKey:'sb_publishable_abcdefghijkl'}, authCallbacks=[];
 let catalogs=[],serverFail=false;const client={auth:{getUser:async()=>({error:null,data:{user:{id:who,role:'authenticated',email_confirmed_at:'x'}}}),onAuthStateChange:cb=>authCallbacks.push(cb)},rpc:async()=>({error:serverFail?{}:null,data:{universities:catalogs}})};
 e.window.biomedReleaseConfig=cfg;e.window.supabase={createClient:()=>client};
 module('docs/js/university-pages.js',e);await wait();await wait();check(e.el('up-university').disabled&&e.el('up-status').textContent.includes('لا توجد صفحات جامعات'),'university pages empty state is confirmed but not registry-wide');
 serverFail=true;await e.el('up-refresh').click();check(e.el('up-university').disabled&&e.el('up-status').textContent.includes('تعذّر تأكيد'),'directory failure is not falsely empty');
 authCallbacks[0]('SIGNED_OUT',null);check(!e.el('up-detail').textContent&&e.el('up-university').disabled,'directory signout removes prior page and choices');
}
{
 const src=files['docs/js/atlas.js'],start=src.indexOf(' async function classroom(){'),end=src.indexOf(' let closeUniversityGallery=',start),code=src.slice(start,end);
 function classroomEnv(uid,rank,cap,rooms,answerRows=[]){const e=env();const area=new El(),finder=new El(),calls=[];const append=(p,t,v='')=>{const n=new El(t);n.textContent=v;p.append(n);return n};const b=(p,v,cb)=>{const n=append(p,'button',v);n.onclick=cb;return n};const field=(p,v,value)=>{const n=append(p,'input',v);n.value=value||'';return n};const sbClient={rpc:async(name,{cmd})=>{calls.push(cmd.op);switch(cmd.op){case'capabilities':return {data:cap};case'list':return {data:rooms};case'tasks':return {data:answerRows};default:throw Error(cmd.op)}}};const globals={uid,rank,view:'11',area,finder,node:append,button:b,field,sbClient,backIcon:'',document:e.document,window:e.window};const run=new Function(...Object.keys(globals),code+'\nreturn classroom()')(...Object.values(globals));return {run,area,calls};}
 let t=classroomEnv(null,null,null,[]);await t.run;check(t.area.textContent.includes('سجّل الدخول')&&t.calls.length===0,'guest classroom routes to login, no RPC');
 t=classroomEnv(who,'student',{actor:who,version:1,teacher:false,owner:false},[]);await t.run;check(t.area.textContent.includes('لا توجد قاعات')&&t.area.textContent.includes('الانضمام إلى القاعة')&&!t.area.textContent.includes('إنشاء قاعة دراسية'),'student empty classroom shows join only');
 t=classroomEnv(who,'owner',{actor:who,version:1,teacher:false,owner:true},[]);await t.run;check(t.area.textContent.includes('إدارة التدريسيين')&&!t.area.textContent.includes('إنشاء قاعة دراسية'),'owner without teaching capability has staff management not teaching');
 t=classroomEnv(who,'student',{actor:who,version:1,teacher:true,owner:false},[]);await t.run;check(t.area.textContent.includes('إنشاء قاعة دراسية')&&!t.area.textContent.includes('إدارة التدريسيين'),'authorized instructor creates without administrative grant');
 const room={id:university,subject:'Course',university:'U',department:'D',stage:'1',teacher:false,invite:taskId,closed:false,teacherAvailable:true};t=classroomEnv(who,'student',{actor:who,version:1,teacher:false,owner:false},[room]);await t.run;check(t.area.textContent.includes('تعذّر تأكيد الوصول')&&!t.area.textContent.includes('Course'),'classroom rejects unauthorized invitation in response');
 const extract=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b));const helpers=extract('  const classroomUUID','  async function capabilities')+extract('  async function readTextFile','  async function textHash');
 const {validTasks,readTextFile}=new Function('who','cap',helpers+'\nreturn {validTasks,readTextFile}') (who,{teacher:false});
 const sample={id:taskId,body:'x',due:'2027-02-01',resource:'11',closed:false,answer_count:1,answers:[{id:other,task:taskId,student:other,body:'private',submitted:'2026-12-31'}]};
 let denied=false;try{validTasks([sample],{teacher:false})}catch{denied=true}check(denied,'student task payload refuses foreign answer');check(validTasks([sample],{teacher:true}).length===1,'teacher task payload permits scoped answer');
 const txt={name:'lesson.txt',size:3,arrayBuffer:async()=>new TextEncoder().encode('abc').buffer};check(await readTextFile(txt)==='abc','TXT parser accepts valid UTF-8');
 let invalid=false;try{await readTextFile({...txt,name:'lesson.pdf'})}catch{invalid=true}check(invalid,'PDF cannot enter classroom TXT reader');
 invalid=false;try{await readTextFile({...txt,size:65537})}catch{invalid=true}check(invalid,'TXT size limit enforced');
}
return results;
})(files).then(rows=>{for(const t of rows)console.log('PASS '+t);console.log(rows.length+' checks passed')}).catch(e=>{console.error(e.stack);process.exitCode=1});
