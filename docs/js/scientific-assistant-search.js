/* Local literal retrieval over the shipped scientific cards and educational dictionary. */
(() => {
 'use strict';
 const norm=v=>typeof v==='string'?v.normalize('NFKC').toLowerCase().replace(/\p{M}|ـ/gu,'')
  .replace(/[أإآٱ]/g,'ا').replace(/[ىي]/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ة/g,'ه')
  .replace(/[^\p{L}\p{N}]+/gu,' ').trim():'';
 const generic=new Set(norm('ما ماذا ماهو ماهي ماهية مو شنو شنية شلون شو ايش اشرح تعريف عرف كيف يعمل عمل يستخدم اريد عن لي من في هو هي هل ال هذا هذه معنى جهاز مقياس طريقة بطريقة الاستخدام شرح بالعلم العلمي شي معلومات it how when what which is a an the in on by to and or of me about work works working use explain define definition of does do can tell difference between purpose application applications example examples parts components limitations strengths question answer function functions uses explain why لماذا اجزاء مكونات مثال امثله فائده فوائد هدف استخدام تطبيقات عيوب محددات سلبيات مميزات وظيفة وظيفه اذكر').split(' '));
 const curated={
  'atlas-ohms-law':['الجهد والتيار','الجهد و التيار','فرق بين الجهد والتيار','قانون اوم','ohms law','voltage and current'],
  'bio-core-term-161':['ecg','ekg','electrocardiogram','تخطيط القلب','تخطيط القلب الكهربائي'],
  'atlas-rc-cutoff':['مرشح rc','rc filter','rc low pass filter','تردد القطع','cutoff frequency'],
  'archive-addition-biosignals-1':['ecg','ekg','electrocardiogram','تخطيط القلب','تخطيط القلب الكهربائي','اشارة القلب'],
  'archive-addition-devices-1':['spo2','pulse oximetry','oximeter','جهاز الاوكسجين الاصبعي','قياس الاكسجة','مقياس الاكسجة'],
  'archive-addition-imaging-3':['mri','الرنين المغناطيسي','تصوير بالرنين'],
  'archive-addition-imaging-4':['ultrasound','sonography','سونار','الموجات فوق الصوتية'],
  'archive-addition-biomechanics-6':['cop','center of pressure','مركز الضغط','منصة القوة'],
  'archive-addition-biomechanics-7':['impulse','الدفع الميكانيكي','منحنى القوة والزمن']
 };
 const safe=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9_.-]{0,119}$/i.test(x);
 const t=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
 const set=v=>new Set(norm(v).split(' ').filter(x=>x.length>=2&&!generic.has(x)));
 const phrase=(whole,part)=>part.length>=3&&(' '+whole+' ').includes(' '+part+' ');
 // Literal labels from the existing engineering-lab exercises in atlas.js.
 const rows=[
  {id:'atlas-ohms-law',kind:'lab',draft:false,title:'الإلكترونيات الطبية · قانون أوم',enTitle:'',definition:'الجهد هو فرق الطاقة لكل وحدة شحنة بين نقطتين، وينقاس بالفولت. التيار هو كمية الشحنة اللي تمر بنقطة خلال وحدة زمن، وينقاس بالأمبير. بمقاومة ثابتة: I = V/R. مثال تعليمي: ٥ فولت على مقاومة ١٠٠٠ أوم يعطي ٥ ملي أمبير.',principle:'',english:'',reference:'المختبرات الهندسية · تجربة قانون أوم في BIOMEDAPP',href:'./index.html#section=2&lab=ohms-law'},
  {id:'atlas-rc-cutoff',kind:'lab',draft:false,title:'الإشارات الحيوية · المرشّح',enTitle:'',definition:'مرشّح RC منخفض التمرير يمرّر الترددات الواطية أكثر من العالية. تردد القطع يساوي 1/(2πRC). عنده تنزل سعة الخرج إلى حوالي ٧٠٫٧٪ من سعة الدخل (−٣ ديسيبل). تقدر تغيّر الترددات وتشوف الرسم في المحاكاة تحت.',principle:'',english:'',reference:'المختبرات الهندسية · تجربة المرشّح في BIOMEDAPP',href:'./index.html#section=2&lab=rc-cutoff'}
 ];
 for(const [dept,items] of Object.entries(window.BIOMEDAPP_BRANCH_ENTRIES||{})){
  if(!safe(dept)||!Array.isArray(items))continue;
  for(const x of items){
   if(!x||!safe(x.id)||!x.id.startsWith('archive-addition-')||!t(x.title,140)||!t(x.description,550))continue;
   const en=window.BiomedContentEN?.archive?.[x.id];
   rows.push({id:x.id,kind:'archive',draft:true,title:t(x.title,140),enTitle:t(x.enTitle,140),definition:t(x.description,550),
    principle:t(x.physics,600),english:t(window.BiomedContentEN?.archive?.[x.id]?.description||x.enSummary,700),enPrinciple:t(window.BiomedContentEN?.archive?.[x.id]?.physics,800),purpose:t(x.purpose,650),enPurpose:t(en?.purpose,750),parts:partText(x.parts),enParts:partText(en?.parts),limits:t(x.prosCons,650),enLimits:t(en?.prosCons,750),reference:t(x.source,430),sourceUrl:t(x.sourceUrl,430),enReference:t(Object.hasOwn(window.BiomedArchiveReferencesEN||{},x.source)?window.BiomedArchiveReferencesEN[x.source]:x.source,500),
    href:'./index.html#'+new URLSearchParams({area:'biomedical-sections',branch:dept,item:x.id})});
  }
 }
 function partText(parts){
  return Array.isArray(parts)?parts.slice(0,12).map(p=>t(p?.name,120)+': '+t(p?.role,250)).filter(s=>s!==': ').join(' • ').slice(0,1500):'';
 }
 for(const x of window.BiomedLegacyContentEN?.bundled?.()||[]){
  const a=x?.original,e=x?.english;
  if(!safe(x?.id)||!safe(x?.dept)||!t(a?.title,140)||!t(a?.description,900)||!t(e?.description,1000))continue;
  rows.push({id:x.id,kind:'legacy',draft:false,title:t(a.title,140),enTitle:t(e.title,140),definition:t(a.description,900),
   principle:t(a.physics,750),english:t(e.description,1000),enPrinciple:t(e.physics,900),purpose:t(a.purpose||a.capability,800),enPurpose:t(e.purpose||e.capability,850),
   parts:partText(a.parts),enParts:partText(e.parts),limits:t(a.prosCons,800),enLimits:t(e.prosCons,850),
   reference:t(a.source,430),enReference:t(e.source,500),href:'./index.html#'+new URLSearchParams({area:'biomedical-sections',branch:x.dept,item:x.id})});
 }
 const labEnglish={
  'atlas-ohms-law':['Medical electronics: Ohm’s law','Voltage is the energy difference per unit charge between two points, measured in volts. Current is the charge passing a point per unit time, measured in amperes. For a fixed resistance, I = V/R. In this example, 5 V across 1,000 Ω gives 5 mA.'],
  'atlas-rc-cutoff':['Biosignals: RC low-pass filter','An RC low-pass filter attenuates high frequencies more than low frequencies. The cutoff is 1/(2πRC). At cutoff, the output amplitude is about 70.7% of the input (−3 dB). Try changing the frequencies in the simulation.']
 };
 for(const row of rows){const pair=labEnglish[row.id];if(pair){row.enTitle=pair[0];row.english=pair[1];row.enReference=row.id==='atlas-ohms-law'?'BIOMEDAPP engineering labs · Ohm’s law exercise':'BIOMEDAPP engineering labs · RC filter exercise';}}
 const dict=window.BIOMEDAPP_DICTIONARY_V31?.bundled?.()||window.BIOMEDAPP_DICTIONARY_V31?.merge?.([]);
 if(Array.isArray(dict))for(const x of dict){
  if(!x||!safe(x.id)||! /^(?:bio-core-term-[0-9]{3}|t[1-5])$/.test(x.id)||!t(x.def,550)||!t(x.ar||x.en,140))continue;
  rows.push({id:x.id,kind:'dictionary',draft:false,title:t(x.ar||x.en,140),enTitle:t(x.en,140),definition:t(x.def,550),
   principle:'',english:t(x.enDef,550),example:t(x.example,450),enExample:t(x.enExample,500),sourceUrl:t(x.sourceUrl,430),reference:t(x.source,430)||'قاموس المصطلحات التعليمي في BIOMEDAPP',enReference:t(x.source,430)||'BIOMEDAPP educational glossary',href:'./index.html#'+new URLSearchParams({section:'3',favorite:'term:'+x.id})});
 }
 const freq=new Map();
 for(const x of rows){
  x.phrases=[x.title,x.enTitle,...(curated[x.id]||[])].map(norm).filter(Boolean);
  x.tokens=set(x.phrases.join(' '));
  for(const tok of x.tokens)freq.set(tok,(freq.get(tok)||0)+1);
 }
 function search(query,locale){
  const q=norm(t(query,300));if(q.length<2)return [];
  const tokens=[...set(q)],method=/\b(?:how|works?|working|principle)\b|(?:^| )(?:كيف|شلون)( |$)|مبدا|اليه العمل/.test(q);
  const intent=/\b(?:parts?|components?)\b|اجزاء|مكونات/.test(q)?'parts':
   /\bexamples?\b|مثال|امثله/.test(q)?'example':
   /\b(?:limitations?|strengths?|drawbacks?)\b|عيوب|محددات|مميزات/.test(q)?'limits':
   /\b(?:purpose|applications?|uses?)\b|هدف|فائده|استخدام|تطبيقات/.test(q)?'purpose':method?'principle':'definition';
  const hits=[];
  for(const x of rows){
   const exact=x.phrases.some(p=>q===p),contained=x.phrases.some(p=>phrase(q,p));
   const matched=tokens.filter(tok=>x.tokens.has(tok)&&freq.get(tok)<=Math.max(3,Math.floor(rows.length*.13)));
   if(!exact&&!contained&&(!matched.length||matched.length<Math.ceil(tokens.length*.5)))continue;
   const lexical=matched.reduce((n,k)=>n+Math.log2(1+rows.length/(freq.get(k)||1)),0);
   const score=(exact?220:contained?100:0)+lexical+(matched.length===tokens.length&&tokens.length>1?12:0);
   const english=(locale==='en'||(locale!=='ar'&&/^[\x00-\x7f]+$/.test(q)))&&Boolean(x.english);
   const field={principle:'enPrinciple',purpose:'enPurpose',parts:'enParts',example:'enExample',limits:'enLimits',definition:'english'}[intent];
   const specific=english?x[field]:x[intent];
   const content=specific||(english?x.english:x.definition);
   const excerptKey=specific?intent:'definition';
   hits.push({score,result:{id:x.id,kind:x.kind,draft:x.draft,title:x.title,enTitle:x.enTitle,content,lang:english?'en':'ar',
    excerptKey,requested:intent,relatedOnly:!specific,excerpt:x.kind==='lab'?'شرح تعليمي من مثال المختبر':excerptKey==='principle'?'اقتباس من مبدأ العمل':'مقتطف من المحتوى العلمي',reference:english&&x.enReference?x.enReference:x.reference,sourceUrl:x.sourceUrl||'',href:x.href}});
  }
  hits.sort((a,b)=>b.score-a.score||a.result.id.localeCompare(b.result.id));
  const top=hits[0]?.score||0;
  return hits.filter(x=>x.score>=top*.33).slice(0,5).map(x=>x.result);
 }
 function render(query,output,locale){
  const english=locale==='en';
  const hits=search(query,locale);output.replaceChildren();
  const add=(parent,tag,value)=>{const el=output.ownerDocument.createElement(tag);el.textContent=value;parent.append(el);return el;};
  output.lang=english?'en':'ar'; output.dir=english?'ltr':'rtl';
  if(!hits.length){add(output,'p',typeof query==='string'&&query.trim()?(english?'No matching answer in the local scientific content. Try the term or its abbreviation.':'لم أجد جواباً مطابقاً في المحتوى العلمي المحلي. جرّب اسم المصطلح أو اختصاره.'):(english?'Enter a term or scientific question.':'اكتب اسم مصطلح أو سؤالاً علمياً.'));return hits;}
  for(const x of hits){
   const card=add(output,'article','');
   const title=add(card,'h3',english&&x.enTitle?x.enTitle:x.title);
   if(english&&!x.enTitle){title.lang='ar';title.dir='rtl';}
   const alternate=english?x.title:x.enTitle;
   if(alternate&&alternate!==title.textContent){const alt=add(card,'p',alternate);alt.lang=english?'ar':'en';alt.dir=english?'rtl':'ltr';}
   add(card,'p',english?(x.kind==='legacy'?'Bundled legacy lesson • Independent scientific review not verified':x.draft?'Archive • Pending scientific review':x.kind==='lab'?'Engineering labs':'Educational glossary'):(x.kind==='legacy'?'درس أصلي مضمّن • لم تُثبت المراجعة العلمية المستقلة':x.draft?'من الأرشيف: قيد المراجعة العلمية':x.kind==='lab'?'من المختبرات الهندسية':'من قاموس المصطلحات التعليمي'));
   const labels={definition:['Definition excerpt','مقتطف من التعريف'],principle:['Operating principle excerpt','مقتطف من مبدأ العمل'],purpose:['Purpose or applications excerpt','مقتطف من الهدف والتطبيقات'],parts:['Component excerpt','مقتطف من المكونات'],example:['Educational example','مثال تعليمي'],limits:['Limitations excerpt','مقتطف من المحددات']};
   add(card,'strong',english&&x.lang!=='en'?'Arabic source • English excerpt not available':labels[x.excerptKey]?.[english?0:1]||x.excerpt);
   if(x.relatedOnly)add(card,'p',english?'This specific detail was not found. Showing related source material, not an independently generated answer.':'لم أجد التفصيل المطلوب. هذا مقتطف ذو صلة من المصدر، وليس جواباً مؤلفاً بشكل مستقل.');
   const p=add(card,'p',x.content);p.lang=x.lang;p.dir=x.lang==='en'?'ltr':'rtl';
   if(x.reference){const source=add(card,'p',(english?'Source: ':'المصدر المذكور: ')+x.reference);source.dir='auto';if(/^https:\/\/[^\s]+$/i.test(x.sourceUrl)){source.append(' · ');const referenceLink=add(source,'a',english?'Reference link':'رابط المرجع');referenceLink.href=x.sourceUrl;referenceLink.referrerPolicy='no-referrer';}}
   const a=add(card,'a',english?((x.kind==='archive'||x.kind==='legacy')?'Open the science lesson':x.kind==='lab'?'Open engineering labs':'Open library and glossary'):((x.kind==='archive'||x.kind==='legacy')?'افتح الملف العلمي':x.kind==='lab'?'افتح المختبرات الهندسية':'افتح المكتبة والقاموس'));a.href=x.href;
  }
  return hits;
 }
 window.BIOMEDAPP_SCIENTIFIC_SEARCH=Object.freeze({search,render,coverage:()=>Object.freeze(Object.fromEntries(['archive','legacy','dictionary','lab'].map(kind=>[kind,rows.filter(x=>x.kind===kind).length])))});
})();
