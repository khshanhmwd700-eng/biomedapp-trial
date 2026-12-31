'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const docs=path.join(__dirname,'../docs/js');
const source=f=>fs.readFileSync(path.join(docs,f),'utf8');
const context=vm.createContext({window:{},URLSearchParams,document:{getElementById:()=>null}});
for(const f of ['scientific-content-en.js','scientific-assistant-local.js'])vm.runInContext(source(f),context);
const w=context.window,search=w.BIOMEDAPP_SCIENTIFIC_SEARCH;
let count=0;
function check(ok,description){assert.ok(ok,description);console.log('PASS '+description);count++;}
const rows=Object.values(w.BIOMEDAPP_BRANCH_ENTRIES).flat();
check(rows.length===140,'Retain all 140 scientific archive records');
check(rows.every(r=>r.workflowStatus==='pending_review'&&/^https:\/\//.test(r.sourceUrl)),'Archive remains pending review with source URLs');
check(w.BIOMEDAPP_DICTIONARY_V31.bundled().length===166,'Keep all prior dictionary terms and add ECG');
for(const [query,id,href] of [['ECG','bio-core-term-161','favorite=term%3Abio-core-term-161'],['Hysteresis Error','bio-core-term-014','favorite=term%3Abio-core-term-014'],['Ohms law','atlas-ohms-law','lab=ohms-law'],['cutoff frequency','atlas-rc-cutoff','lab=rc-cutoff']]){
 const hit=search.search(query,'en').find(x=>x.id===id);
 check(!!hit&&hit.href.includes(href),query+' exact source route');
}
check(search.search('ECG','en').find(x=>x.id==='bio-core-term-161').sourceUrl.includes('medlineplus.gov'),'ECG source is included');
check(search.search('unrelatedzzzzzzz','ar').length===0,'Unsupported query does not fabricate an answer');
console.log(count+' checks passed');
