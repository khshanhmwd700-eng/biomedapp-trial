(function(){
'use strict';
const key='biomedapp.ecg-training.practice.v1';
const components=[
 ['EL','الأقطاب — Electrodes','تلتقط فروق الجهد الكهربائية الصغيرة عند واجهة القياس. الحركة وضعف التلامس قد يشوشان التسجيل.'],
 ['AFE','الواجهة التناظرية — AFE','تستقبل الإشارة الصغيرة وتكيّفها؛ تضخيم الإشارة ورفض التداخل المشترك مهمان قبل التحويل الرقمي.'],
 ['ADC','محول تناظري رقمي — ADC','يحوّل عينات الجهد إلى قيم رقمية ليتمكن المعالج من تخزينها وتحليلها.'],
 ['DSP','معالجة الإشارة — DSP','تطبّق مرشحات للمساعدة على تقليل مكونات الضوضاء؛ قد يغيّر الترشيح شكل الموجة.'],
 ['LCD','العرض والتسجيل — Display','يعرض تغير الإشارة مع الزمن، ولا يحوّل قراءة منفردة إلى تشخيص تلقائياً.']
];
const cases=[
 {kind:'lead',clue:'المولد الافتراضي يعمل، لكن الشاشة تعرض فقدان الاتصال وإشارة غير متاحة.',choices:['تغيير لون الشاشة','انقطاع وصلة إشارة في النموذج','تغيير معدل الموجة'],correct:1,explanation:'انقطاع الاتصال يمنع تسجيل إشارة الاختبار. أعيد ربط الوصلة الافتراضية.'},
 {kind:'noise',clue:'تكرار الموجة ظاهر لكن فوقه تداخل سريع دوري منتظم؛ مصدر الإشارة الافتراضي ثابت.',choices:['تداخل دوري مصطنع في قناة القياس','انتهاء مساحة التخزين','وجود مريض يحتاج تشخيصاً'],correct:0,explanation:'التداخل الدوري ليس تشخيصاً. في النموذج عُطّل مصدر التداخل للمقارنة.'},
 {kind:'drift',clue:'خط الأساس يرتفع وينخفض ببطء ودورة الموجة مستمرة.',choices:['تغيير شاشة العرض','رفع عدد النبضات','انحراف خط الأساس/حركة افتراضية'],correct:2,explanation:'الحركة وانحراف خط الأساس قد يشوهان الإشارة. أوقف مصدر الانحراف الافتراضي.'}
];
const questions=[
 {q:'أي عنصر يحوّل جهد الإشارة إلى عينات رقمية؟',a:['ADC','شاشة العرض','الأقطاب'],ok:0,why:'المحول التناظري الرقمي هو المسؤول عن الرقمنة.'},
 {q:'أي مرحلة تستقبل فرق الجهد الصغير قبل الرقمنة وتساعد في رفض التداخل المشترك؟',a:['الطابعة','الواجهة التناظرية AFE','ذاكرة الملفات'],ok:1,why:'الواجهة التناظرية تكيّف الإشارة قبل التحويل.'},
 {q:'الهدف من ECG هو تسجيل ماذا؟',a:['ضغط الدم مباشرة','درجة حرارة الجلد','النشاط الكهربائي للقلب'],ok:2,why:'تخطيط القلب يسجل النشاط الكهربائي.'},
 {q:'أي حالة تفسر فقد الإشارة الافتراضية تماماً في تمرين المختبر؟',a:['انقطاع أحد الوصلات اللازمة','زيادة إضاءة الشاشة','تغيير لغة الواجهة'],ok:0,why:'يلزم اتصال صالح بين مولد الإشارة والنموذج.'},
 {q:'عند تغيير معدل مولد الموجات من 60 إلى 120 دورة/دقيقة، ماذا يحدث في 6 ثوانٍ؟',a:['ينخفض العدد للنصف','يزداد عدد دورات الموجة إلى الضعف','لا يتغير العدد'],ok:1,why:'6 دورات مقابل 12 في ست ثوانٍ.'},
 {q:'إذا اختفى التشويش الدوري بعد إيقاف مصدره الافتراضي، ما الاستنتاج المناسب؟',a:['ثبت تشخيص مرض','نحتاج تبديل جميع المكونات','تحسنت الإشارة بسبب إزالة تداخل النموذج'],ok:2,why:'هذا اختبار هندسي لمصدر ضوضاء، لا تشخيص.'},
 {q:'أي جزء من الموجة يرتبط أساساً بإزالة استقطاب البطينين؟',a:['مركب QRS','موجة P','موجة T'],ok:0,why:'QRS يمثل أساساً إزالة استقطاب البطينين.'},
 {q:'ما الذي ينبغي فعله عند ملاحظة خط أساس متذبذب في تسجيل محاكاة؟',a:['اعتبار الإشارة حتماً مرضية','فحص مصادر التشويش أو الحركة الافتراضية قبل تفسير الإشارة','حذف جميع بيانات الحساب'],ok:1,why:'تُراجع جودة التسجيل قبل تفسيره، خصوصاً عند وجود أثر حركة.'}
];
const ports=['A','B','REF'];
const newState=()=>({read:[],lab:null,solved:[],exam:null});
const finite=(v,min,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
function normalize(s){
 const out=newState();if(!s||typeof s!=='object')return out;
 out.read=Array.isArray(s.read)?[...new Set(s.read.filter(x=>Number.isInteger(x)&&x>=0&&x<components.length))]:[];
 if(s.lab&&finite(s.lab.rate,45,130)&&finite(s.lab.noise,0,100)&&typeof s.lab.filtered==='boolean'&&typeof s.lab.at==='string')out.lab={rate:s.lab.rate,noise:s.lab.noise,filtered:s.lab.filtered,at:s.lab.at};
 out.solved=Array.isArray(s.solved)?[...new Set(s.solved.filter(x=>Number.isInteger(x)&&x>=0&&x<cases.length))]:[];
 if(s.exam&&Array.isArray(s.exam.answers)&&s.exam.answers.length===questions.length&&s.exam.answers.every(x=>Number.isInteger(x)&&x>=0&&x<3)&&typeof s.exam.at==='string')out.exam={answers:s.exam.answers,at:s.exam.at};
 return out;
}
function grade(answers){return questions.reduce((n,q,i)=>n+(answers[i]===q.ok?1:0),0)}
const ready=s=>s.read.length===components.length&&!!s.lab&&s.solved.length===cases.length;
const passed=s=>ready(s)&&!!s.exam&&grade(s.exam.answers)>=6;
function correctPort(plug,port){return ports.includes(plug)&&plug===port}
function sample(t,rate,noise,filtered,fault){
 const phase=(t*rate/60)%1;
 const gauss=(center,w,amp)=>amp*Math.exp(-(((phase-center)/w)**2));
 const ecg=gauss(.17,.04,.16)+gauss(.34,.018,-.12)+gauss(.39,.024,.98)+gauss(.43,.025,-.28)+gauss(.64,.082,.30);
 const mixedNoise=noise/100*(.14*Math.sin(2*Math.PI*17*t)+.06*Math.sin(2*Math.PI*23*t+.6));
 const extra=fault==='noise'?.28*Math.sin(2*Math.PI*9*t):fault==='drift'?.32*Math.sin(2*Math.PI*.42*t):0;
 return ecg+(filtered?.22:1)*(mixedNoise+extra);
}
if(typeof module==='object'&&module.exports){module.exports={components,cases,questions,ports,newState,normalize,grade,ready,passed,correctPort,sample};return}
const $=id=>document.getElementById(id);
let state=newState(),storageAvailable=true;
try{state=normalize(JSON.parse(localStorage.getItem(key)||'null'))}catch{storageAvailable=false}
let stage=1,selected=null,wired=new Set(),power=false,filtered=false,faultIndex=cases.findIndex((_,i)=>!state.solved.includes(i));if(faultIndex<0)faultIndex=0;
let solvedCurrent=state.solved.includes(faultIndex),phase=0,frame=0,lastPaint=0;
function save(){try{localStorage.setItem(key,JSON.stringify(state));$('saveState').textContent='حُفظ التقدم محلياً على هذا المتصفح.'}catch{storageAvailable=false;$('saveState').textContent='تعذّر الحفظ المحلي؛ التقدم متاح في الجلسة الحالية فقط.'}updateProgress()}
function status(id,text,error=false){const e=$(id);if(e.textContent!==text)e.textContent=text;if(e.dataset.error!==String(error))e.dataset.error=String(error)}
function el(tag,props={},text){let e=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')e.className=v;else e.setAttribute(k,v)}if(text!==undefined)e.textContent=text;return e}
function updateProgress(){
 const stages=[state.read.length===components.length,!!state.lab,state.solved.length===cases.length,passed(state)];
 const n=stages.filter(Boolean).length;$('percent').textContent=n*25+'%';$('progressBar').value=n;$('stepSummary').textContent=n+' من 4 مراحل';
 document.querySelectorAll('[data-stage]').forEach((b,i)=>b.dataset.done=String(stages[i]));
 $('goLab').disabled=!stages[0];$('goFault').disabled=!stages[0]||!stages[1];$('goExam').disabled=!ready(state);
}
function showStage(i){
 stage=i;for(let j=1;j<=4;j++)$('stage'+j).hidden=j!==i;$('monitorPanel').hidden=i===4;
 document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-current',Number(b.dataset.stage)===i?'step':'false'));
 if(i===3)renderFault();
 if(i===4)renderExam();
 draw();updateProgress();
}
function renderParts(){
 $('components').replaceChildren();components.forEach(([code,name,desc],i)=>{
  const b=el('button',{'type':'button','data-read':String(state.read.includes(i))});b.append(el('span',{class:'component-icon'},code),el('span',{},name));b.addEventListener('click',()=>{$('partDetail').replaceChildren(el('h3',{},name),el('p',{},desc));if(!state.read.includes(i)){state.read.push(i);save()}b.dataset.read='true'});$('components').append(b)
 });
}
function renderWires(){
 $('plugs').replaceChildren();
 for(const p of ports){const b=el('button',{class:'plug','type':'button','data-wired':String(wired.has(p)),'aria-pressed':String(selected===p),draggable:'true','data-plug':p},'وصلة '+p);b.addEventListener('click',()=>{selected=selected===p?null:p;renderWires()});b.addEventListener('dragstart',e=>{selected=p;e.dataTransfer.setData('text/plain',p)});$('plugs').append(b)}
 document.querySelectorAll('[data-port]').forEach(b=>{const p=b.dataset.port;b.dataset.wired=String(wired.has(p));b.textContent=(wired.has(p)?'✓ ':'○ ')+p;b.dataset.selected=String(selected===p)})
 draw();
}
function connect(p,plug){
 if(!correctPort(plug,p)){status('labFeedback','اختر وصلة مطابقة للمنفذ الافتراضي.',true);return false}
 wired.add(p);selected=null;status('labFeedback','تم ربط '+p+' · '+wired.size+'/3');renderWires();return true
}
function writeText(id,v){const e=$(id);if(e.textContent!==v)e.textContent=v}
function draw(){
 const isFault=stage===3;const faultReady=!!state.lab&&state.read.length===components.length;const active=isFault&&faultReady&&!solvedCurrent?cases[faultIndex].kind:null;
 const connected=isFault?faultReady&&active!=='lead':wired.size===3&&power;
 const rate=isFault?72:Number($('rate').value),noise=isFault?12:Number($('noise').value);
 const width=600,pts=[];
 for(let x=0;x<=width;x+=2){const t=x/width*6+phase;const y=connected?92-54*sample(t,rate,noise,isFault?false:filtered,active):92;pts.push((x?'L':'M')+x+' '+Math.max(3,Math.min(181,y)).toFixed(2))}
 $('trace').setAttribute('d',pts.join(' '));
 writeText('screenStatus',connected?'SIMULATED SIGNAL':isFault?(faultReady?'LEAD OFF':'TRAINING LOCKED'):power?'INPUT NOT READY':'STANDBY');
 writeText('screenRate',connected?rate+' BPM':'-- BPM');
 writeText('screenQuality',connected?(active?'ARTIFACT DETECTED':filtered&&!isFault?'FILTER ACTIVE':'DEMO INPUT CONNECTED'):'VIRTUAL INPUT DISCONNECTED');
 $('power').setAttribute('aria-pressed',String(power));$('filter').setAttribute('aria-pressed',String(filtered));
 $('rateVal').textContent=$('rate').value+' BPM';$('noiseVal').textContent=$('noise').value+'%';
 $('power').disabled=isFault;$('filter').disabled=isFault;
 document.querySelectorAll('[data-port]').forEach(b=>b.disabled=isFault||stage===1);
 if(isFault)status('monitorStatus',!faultReady?'أكمل المكونات وتجربة التسجيل أولاً.':solvedCurrent?'استُعيدت الإشارة الافتراضية.':'راقب حالة الإشارة لتحديد سبب المؤثر المصطنع.');
 else status('monitorStatus',connected?'إشارة اصطناعية متصلة. غيّر المدخلات وشاهد أثرها.':power?'اربط الوصلات الثلاثة لتظهر الموجة.':'الجهاز متوقف. شغّل النموذج واربط المدخلات.',power&&!connected);
}
function animate(now){if(now-lastPaint>60&&stage!==4){phase=(now/1000)%6;draw();lastPaint=now}frame=requestAnimationFrame(animate)}
function renderFault(){
 if(!state.lab||state.read.length!==components.length){$('caseNumber').textContent='أكمل المرحلتين السابقتين أولاً';$('caseClue').textContent='بعد تسجيل تجربة صحيحة، تتاح حالات الأعطال.';$('faultChoices').replaceChildren();$('solveFault').disabled=true;$('nextFault').hidden=true;return}
 $('solveFault').disabled=solvedCurrent;$('nextFault').hidden=!solvedCurrent||state.solved.length===cases.length;
 const c=cases[faultIndex];$('caseNumber').textContent='الحالة '+(faultIndex+1)+' من '+cases.length;$('caseClue').textContent=c.clue;
 $('faultChoices').replaceChildren();c.choices.forEach((v,i)=>{const label=el('label');label.append(el('input',{type:'radio',name:'fault',value:String(i),...(solvedCurrent?{disabled:''}:{})}),el('span',{},v));$('faultChoices').append(label)});
 status('faultFeedback',solvedCurrent?c.explanation:'اختر السبب ثم اختبر الحل.');
}
function renderExam(){
 const gate=ready(state);$('exam').hidden=!gate||!!state.exam;$('testGate').hidden=gate;
 $('testGate').textContent=gate?'':'أكمل المكونات وتسجيل التجربة وحل الحالات الثلاث لفتح التقييم.';
 $('result').hidden=!gate||!state.exam;
 if(!gate)return;
 if(state.exam){
  const n=grade(state.exam.answers);$('score').textContent=n+'/8 · '+Math.round(n/8*100)+'%';
  $('assessmentFeedback').textContent=passed(state)?'تم اجتياز جميع شروط التدريب التجريبي.':'لم تبلغ حد الاجتياز (6/8). راجع التصحيح وأعد التقييم.';
  $('corrections').replaceChildren(...questions.map((q,i)=>el('p',{},(state.exam.answers[i]===q.ok?'✓ ':'✗ ')+(i+1)+'. '+q.why)));
  $('certificate').hidden=!passed(state);$('certScore').textContent='النتيجة: '+n+'/8';$('certDate').textContent='التاريخ المحلي: '+new Date(state.exam.at).toLocaleString('ar-IQ');
 }else{
  $('questions').replaceChildren();questions.forEach((q,i)=>{const field=el('fieldset',{class:'quiz-item'});field.append(el('legend',{},(i+1)+'. '+q.q));const opts=el('div',{class:'choices'});q.a.forEach((v,j)=>{const label=el('label');label.append(el('input',{type:'radio',name:'q'+i,value:String(j),required:''}),el('span',{},v));opts.append(label)});field.append(opts);$('questions').append(field)})
 }
}
document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>showStage(Number(b.dataset.stage))));
document.querySelectorAll('[data-port]').forEach(b=>{b.addEventListener('click',()=>{if(stage===2)connect(b.dataset.port,selected)});b.addEventListener('dragover',e=>{if(stage===2)e.preventDefault()});b.addEventListener('drop',e=>{if(stage!==2)return;e.preventDefault();connect(b.dataset.port,e.dataTransfer.getData('text/plain'))})});
$('power').onclick=()=>{power=!power;draw()};$('filter').onclick=()=>{filtered=!filtered;draw()};$('rate').oninput=$('noise').oninput=draw;
$('goLab').onclick=()=>showStage(2);$('goFault').onclick=()=>showStage(3);$('goExam').onclick=()=>showStage(4);
$('clearWires').onclick=()=>{wired.clear();selected=null;renderWires();status('labFeedback','فُصلت الوصلات الافتراضية.')};
$('record').onclick=()=>{if(!power||wired.size!==3){status('labFeedback','لا يمكن التسجيل قبل توصيل المولد وتشغيل النموذج.',true);return}state.lab={rate:Number($('rate').value),noise:Number($('noise').value),filtered,at:new Date().toISOString()};save();status('labFeedback','سُجل اختبار اصطناعي عند '+state.lab.rate+' دورة/دقيقة. التداخل '+state.lab.noise+'%؛ المرشح '+(filtered?'مفعّل':'متوقف')+'.')};
$('solveFault').onclick=()=>{if(!state.lab||state.read.length!==components.length||solvedCurrent)return;const picked=$('faultChoices').querySelector('input:checked');if(!picked){status('faultFeedback','اختر جواباً أولاً.',true);return}if(Number(picked.value)!==cases[faultIndex].correct){status('faultFeedback','لم يحل هذا الخيار الخلل الافتراضي. راجع شكل الإشارة وحاول مرة أخرى.',true);return}solvedCurrent=true;if(!state.solved.includes(faultIndex))state.solved.push(faultIndex);save();renderFault();draw()};
$('nextFault').onclick=()=>{const next=cases.findIndex((_,i)=>!state.solved.includes(i));if(next<0)return;faultIndex=next;solvedCurrent=false;renderFault();draw()};
$('exam').addEventListener('submit',e=>{e.preventDefault();if(!ready(state))return;const fd=new FormData(e.target),answers=questions.map((_,i)=>fd.has('q'+i)?Number(fd.get('q'+i)):-1);if(answers.some(v=>!Number.isInteger(v)||v<0||v>2))return;state.exam={answers,at:new Date().toISOString()};save();renderExam()});
$('repeatExam').onclick=()=>{state.exam=null;save();renderExam()};
$('downloadReport').onclick=()=>{if(!ready(state)||!state.exam)return;const report=['BIOMEDAPP - سجل تدريب ECG تجريبي غير معتمد','التاريخ: '+state.exam.at,'المكونات: '+state.read.length+'/5','اختبار المولد: '+state.lab.rate+' BPM - noise '+state.lab.noise+'% - filter '+state.lab.filtered,'الأعطال: '+state.solved.length+'/3','النتيجة: '+grade(state.exam.answers)+'/8','حالة التدريب: '+(passed(state)?'اجتاز':'لم يجتز'),'بيانات اصطناعية وتعليمية؛ حفظ محلي؛ لا اعتماد مهني.'].join('\n');const blob=new Blob(['\ufeff',report],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a',{href:url,download:'BIOMEDAPP-ECG-training.txt'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)};
$('printCertificate').onclick=()=>{if(passed(state))window.print()};
renderParts();renderWires();updateProgress();showStage(1);if(!storageAvailable)$('saveState').textContent='الحفظ المحلي غير متاح.';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)frame=requestAnimationFrame(animate);
})();
