(()=>{'use strict';
window.createBiomedAffiliationOwnerAB=({getSession,isCurrent,verify})=>{
const root=document.getElementById('afo-panel');if(!root)return null;
const id=x=>typeof x==='string'&&/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(x);
const el=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n},t=(a,b)=>document.documentElement.lang?.startsWith('en')?b:a;
let g=0,busy=false,allowed=false,queue=[];
const title=el('h2',t('مراجعة طلبات الانتساب للمالك','Owner affiliation review')),status=el('p');status.setAttribute('role','status');const refresh=el('button',t('تحديث الطلبات','Refresh requests'));refresh.type='button';const list=el('div');
root.append(title,status,refresh,list);const say=x=>{status.textContent=x};
function clear(){g++;busy=false;allowed=false;queue=[];root.hidden=true;list.replaceChildren();say('');}
async function rpc(s,k,cmd){await verify(s);if(k!==g||!isCurrent(s))throw Error('session');const r=await s.client.rpc('biomedapp_university_affiliation_v1',{cmd});if(k!==g||!isCurrent(s)||r.error||r.data===null)throw Error('unconfirmed');return r.data}
function valid(rows){return Array.isArray(rows)&&rows.length<=50&&new Set(rows.map(x=>x?.id)).size===rows.length&&rows.every(x=>id(x.id)&&id(x.university_id)&&Object.keys(x).sort().join()==='id,university_id')}
function control(parent,label,fn){const b=el('button',label);b.type='button';b.onclick=()=>void fn();parent.append(b);return b}
function field(parent,label,kind='text'){const w=el('label',label+' '),input=el('input');input.type=kind;w.append(input);parent.append(w);return input}
function paint(s,k){list.replaceChildren();if(!queue.length)list.append(el('p',t('لا طلبات انتساب معلّقة مؤكدة.','No confirmed pending affiliation requests.')));
for(const row of queue){const p=el('section');p.append(el('p',t('معرّف طلب الانتساب: ','Affiliation request ID: ')+row.id),el('p',t('الجامعة: ','University ID: ')+row.university_id));const evidence=field(p,t('مرجع تحقق غير شخصي (12–80 حرفاً)','Non-personal verification reference (12–80 characters)'));evidence.maxLength=80;const check=field(p,t('تحققت من هذا الانتساب خارج الموسوعة','I verified this exact affiliation outside BIOMEDAPP'),'checkbox');control(p,t('توثيق الطلب','Verify this request'),async()=>{const ref=evidence.value.trim();if(!check.checked||!/^[-A-Za-z0-9_]{12,80}$/.test(ref)){say(t('أكّد التحقق واكتب المرجع الصحيح.','Confirm verification and enter a valid reference.'));return;}await mutate(s,k,{op:'verify',request_id:row.id,evidence_ref:ref},row.university_id)});list.append(p);}
const r=el('section');r.append(el('h3',t('سحب انتساب موثق بمعرّفه وإصداره','Revoke a verified affiliation using exact ID and version')),el('p',t('يوقف سحب الانتساب عضوية الفريق والتكليفات المرتبطة مع حفظ السجلات. استخدم فقط المعرّف والإصدار المتحقق منهما.','Revocation closes related team membership and assignments while preserving records. Use only a verified ID and version.')));
const request=field(r,t('معرّف الطلب الموثق','Verified request ID'));request.maxLength=36;const version=field(r,t('الإصدار الخادمي الكامل (وقت ISO)','Exact server version (ISO timestamp)'));version.maxLength=50;const check=field(r,t('أؤكد سحب هذا الانتساب بالضبط','I confirm revocation of this exact affiliation'),'checkbox');
control(r,t('سحب الانتساب','Revoke affiliation'),async()=>{const rid=request.value.trim(),v=version.value.trim();if(!check.checked||!id(rid)||!Number.isFinite(Date.parse(v))||!/T.+(?:Z|[+-]\d\d:\d\d)$/.test(v)){say(t('معرّف وإصدار مؤكدان مطلوبان.','Verified ID and version required.'));return}await mutate(s,k,{op:'revoke',request_id:rid,version:v},null)});list.append(r);
}
async function mutate(s,k,cmd,expected){if(busy||!allowed||k!==g||!isCurrent(s))return;busy=true;say(t('جارٍ تأكيد الإجراء…','Verifying action…'));try{
const before=await rpc(s,k,{op:'review_queue'});if(!valid(before)||cmd.op==='verify'&&!before.some(x=>x.id===cmd.request_id&&x.university_id===expected))throw Error('queue changed');
let receipt=null;try{receipt=await rpc(s,k,cmd)}catch{}const after=await rpc(s,k,{op:'review_queue'});if(!valid(after))throw Error('queue');queue=after;if(k!==g)return;paint(s,k);
const ok=receipt?.id===cmd.request_id&&id(receipt.university_id)&&Number.isFinite(Date.parse(receipt.version))&&(cmd.op==='verify'?receipt.university_id===expected&&receipt.state==='approved'&&!queue.some(x=>x.id===cmd.request_id):receipt.state==='revoked'&&Date.parse(receipt.version)===Date.parse(cmd.version));
say(ok?t('أكّد الخادم الإجراء. الإصدار الخادمي: ','Server confirmed action. Exact version: ')+receipt.version:t('لم يتأكد الإجراء. اقرأ السجل قبل إعادة المحاولة.','Not confirmed. Read the current record before retrying.'));
}catch{if(k===g&&isCurrent(s)){allowed=false;root.hidden=true;list.replaceChildren()}}finally{if(k===g)busy=false}}
async function load(){const s=getSession();if(!s||!isCurrent(s)){clear();return}const k=++g;busy=true;allowed=false;root.hidden=true;list.replaceChildren();try{const q=await rpc(s,k,{op:'review_queue'});if(!valid(q))throw Error();queue=q;allowed=true;root.hidden=false;paint(s,k);say(t('قائمة خاصة بالمالك بتأكيد الخادم.','Server-confirmed owner-only review.'));}catch{if(k===g){root.hidden=true;list.replaceChildren()}}finally{if(k===g)busy=false}};
refresh.onclick=()=>void load();clear();return {clear,load};
};})();
