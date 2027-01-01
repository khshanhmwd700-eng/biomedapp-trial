/* Presentation-only semantic icons and descriptions: no permission, data or route decisions. */
(function(root){'use strict';
 const paths={
  pulse:'M2 12h4l3-7 4 14 3-7h6',scope:'M3 4h18v13H3zM6 11h3l2-4 3 8 2-4h3M8 21h8',wave:'M2 12c3-10 5 10 8 0s5 10 8 0 2-4 4-4',sample:'M3 18h18M5 18V8m4 10V4m4 14V11m4 7V6m4 12V9',stairs:'M3 19h4v-5h5v-5h5V4h4',sensor:'M12 3v6m-4 4a4 4 0 1 1 8 0c0 3-4 6-4 8-1-2-4-5-4-8ZM3 12h3m12 0h3',beam:'M3 15q9 7 18 0M3 15l-2 5h4zm18 0-2 5h4zM12 4v8m-3-3 3 3 3-3',resistor:'M2 12h3l2-5 4 10 3-10 4 10 2-5h2',filter:'M3 4h18l-7 8v7l-4 2v-9z',ultrasound:'M4 5l5 4-3 4-5-4zm5 8 9 6m-6-10q6 1 8 8m-4-13q5 1 7 6',cube:'m12 3 9 5v8l-9 5-9-5V8zm0 0v9m-9-4 9 4 9-4m-9 4v9',joint:'M5 3v6l7 4m7 8v-6l-7-2M9 13a3 3 0 1 0 6 0 3 3 0 0 0-6 0',balance:'M12 3v17M5 21h14M3 7l9-2 9 2M4 8l-3 7h6zm16 0-3 7h6z',wrench:'M4 20l9-9a5 5 0 0 0 6-6l-4 4-3-3 4-4a5 5 0 0 0-6 6L1 17z',book:'M12 5Q7 2 3 4v15q4-2 9 1 5-3 9-1V4q-4-2-9 1zm0 0v15',papers:'M6 3h10l4 4v14H6zM15 3v5h5M9 12h8m-8 4h8',dictionary:'M3 3h14v18H3zM7 16l3-9 3 9m-5-3h4M17 7h4m-4 5h4m-4 5h4',bookmark:'M6 3h12v18l-6-5-6 5z',note:'M5 3h12v18H5zM8 8h6m-6 4h6m-6 4h4m8-9 2-2',quiz:'M9 3h6v4H9zM5 5h4m6 0h4v16H5V5m3 8 2 2 4-4',trophy:'M6 3h12v7a6 6 0 0 1-12 0zm0 2H2v3a5 5 0 0 0 4 5m12-8h4v3a5 5 0 0 1-4 5M12 16v5m-4 0h8',university:'m2 8 10-5 10 5zm2 3h2v8m5-8h2v8m5-8h2v8M2 21h20',certificate:'M3 3h18v15H3zM7 7h10m-10 4h6m2 4a3 3 0 1 0 6 0 3 3 0 0 0-6 0m1 3-1 4 3-2 3 2-1-4',people:'M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m8 2a3 3 0 1 0 0-6M2 21v-4a6 6 0 0 1 12 0v4m3-8a5 5 0 0 1 5 5v3',code:'m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',shield:'m12 3 8 3v6q0 6-8 9-8-3-8-9V6zm-4 9 3 3 5-6',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m0 4v6l4 2',hospital:'M4 3h16v18H4zM12 6v7m-3.5-3.5h7M9 21v-5h6v5',folder:'M3 6h7l2 2h9v12H3z',video:'M3 5h18v14H3zm7 4 5 3-5 3z',microscope:'M8 3h5v4H8zM10 7v5l-3 2m4 0h5a5 5 0 0 1-5 5H5m0 2h14',spring:'M12 2v3l-5 2 10 3-10 3 10 3-5 2v4',bolt:'M13 2 4 14h7l-1 8 10-13h-7z',caliper:'M3 4h18M5 4v15h4v-6m6-9v15h4v-6',settings:'M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-5 2v4',bag:'M4 7h16v14H4zm4 0V3h8v4M4 12h16',calendar:'M3 5h18v16H3zM7 2v6m10-6v6M3 10h18',search:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14m5 12 6 6'};
 const items=[
 [/^المختبر والمحاكاة$|^Virtual lab/i,'scope','neutral','افتح أدوات المحاكاة الأساسية','Open core simulation tools'],
 [/^مرجع المعايرة/i,'papers','teal','اقرأ مرجع المعايرة في المكتبة','Read the calibration reference'],
 [/^مرجع بيانات تخطيط القلب/i,'papers','rose','افتح مرجع بيانات ECG في المكتبة','Open the ECG dataset reference'],
 [/^مرجع NinaPro/i,'papers','violet','افتح مرجع بيانات الأطراف في المكتبة','Open the prosthetics dataset reference'],
 [/طول الموجة|wavelength/i,'wave','cyan','احسب طول الموجة من التردد','Calculate wavelength from frequency'],
 [/حجم تسجيل|recording size/i,'papers','blue','احسب حجم الإشارة الرقمية','Calculate digital recording size'],
 [/التردد الظاهري|aliasing/i,'sample','violet','احسب التردد الظاهري بعد أخذ العينات','Calculate aliased frequency'],
 [/طاقة حمل ثابت|load energy/i,'bolt','gold','احسب الطاقة خلال زمن الحمل','Calculate energy over time'],
 [/مقاومتان على التوازي|parallel resist/i,'resistor','teal','احسب المقاومة المكافئة للتوازي','Calculate equivalent parallel resistance'],
 [/التكبير البصري|magnification/i,'microscope','blue','احسب تكبير العدسات','Calculate optical magnification'],
 [/اتزان رافعة|lever/i,'balance','gold','قارن عزم القوة على ذراع الرافعة','Compare lever moments'],
 [/توأم العينات|أخذ العينات|sampling/i,'sample','cyan','قارن تمثيل الإشارة عند معدلات أخذ عينات مختلفة','Compare signal sampling rates'],
 [/متوسط والوسيط|دورية الإشارة|الإشارات العابرة|transient/i,'wave','teal','حلّل تغير الإشارة وحساباتها','Analyze signal behavior'],
 [/تكميم|قصّ|قص |المحول الرقمي|quantiz|converter/i,'stairs','violet','استكشف الدقة والمدى الرقمي','Explore resolution and range'],
 [/انحراف الحساس|معايرة|calibrat/i,'sensor','teal','قارن القياس بالقيمة المرجعية','Compare measurement to reference'],
 [/الضوضاء|تشويش|noise/i,'scope','violet','افصل تأثير الضوضاء عن الإشارة','Examine signal disturbance'],
 [/انحناء العارضة|beam/i,'beam','gold','غيّر الحمل واقرأ الإزاحة والإجهاد','Change load and read deflection'],
 [/مقسّم الجهد|قانون أوم|المقاومة|resist|ohm|voltage divider/i,'resistor','blue','احسب العلاقة بين الجهد والمقاومة والتيار','Explore voltage and resistance'],
 [/قدرة الحمل|power/i,'bolt','gold','احسب القدرة مع تغير المقاومة','Calculate load power'],
 [/المرشح|تردد القطع|filter/i,'filter','cyan','قارن استجابة التردد والمرشح','Compare frequency response'],
 [/تضخيم|amplif/i,'scope','blue','غيّر الكسب وقارن خرج الإشارة','Change gain and compare output'],
 [/تخطيط القلب|ECG|EKG|القلب|العناية المركزة|cardiac/i,'pulse','rose','استكشف الإشارة الحيوية والمراجع','Explore physiological signal and references'],
 [/التصوير|الصدى|الموجات|ultrasound|imaging|الأشعة/i,'ultrasound','blue','تعرف إلى مبدأ الصورة والإشارة','Explore imaging and signal principles'],
 [/النماذج ثلاثية|النمذجة|مجسّم|3d/i,'cube','violet','استكشف نموذجاً هندسياً تفاعلياً','Explore an interactive model'],
 [/حركة المفصل|المفصل|أجزاء الساق|المفاصل|joint|limb parts/i,'joint','teal','قارن الحركة والزوايا في النموذج','Compare model motion and angles'],
 [/توزيع الحمل|الميكانيكا الحيوية|العزم|load balance|biomech/i,'balance','gold','قارن القوى وتوزيع الحمل','Compare forces and loads'],
 [/استطالة|نابض|spring/i,'spring','gold','استكشف العلاقة بين القوة والإزاحة','Explore force and displacement'],
 [/تجميع|اختيار المكونات|التكلفة|مصنع الأطراف|fixture|assembly|prosthetic/i,'wrench','gold','استكشف التصميم والمكونات وتجميع النموذج','Explore design and assembly'],
 [/المدينة الطبية|المستشفى|غرفة|العمليات|الطوارئ|hospital/i,'hospital','blue','تصفح أقسام التدريب والأجهزة','Explore training departments'],
 [/المختبرات الطبية|المجهر|microscope|lab equipment/i,'microscope','teal','استكشف أجهزة وقياسات المختبر','Explore laboratory equipment'],
 [/الصيانة|استلام الأجهزة|ورشة|مهندس الطب|maintenance|workshop/i,'wrench','teal','تمارين الفحص والتوثيق الهندسي','Engineering checks and documentation'],
 [/بحوث ومراجع|مصادر الأجهزة|مرجع |research and scientific|reference/i,'papers','teal','افتح المصادر والمراجع العلمية','Open academic references'],
 [/القاموس|glossary|dictionary/i,'dictionary','cyan','تعلم المصطلحات ومعانيها','Explore scientific terminology'],
 [/المكتبة|القراءة|كتب|library|reading/i,'book','gold','اقرأ المحتوى والمراجع المتاحة','Explore available reading material'],
 [/مفضّل|مفضل|favorite|bookmark/i,'bookmark','gold','ارجع إلى المواد المحفوظة','Return to saved items'],
 [/ملاحظ|notes/i,'note','blue','دوّن أفكارك وراجع ملاحظاتك','Write and review your notes'],
 [/اختبار|اختبر|أسئلة|quiz|exam/i,'quiz','violet','اختبر فهمك بأسئلة تدريبية','Check understanding with practice'],
 [/دوري|نتائج الدوري|المواسم|league|standings|season/i,'trophy','gold','اطّلع على النتائج والمواسم المتاحة','View available seasons and results'],
 [/شهاد|certificate|award/i,'certificate','gold','اعرض أو تحقق من السجل الجامعي','View or verify certificate records'],
 [/جامعتي|دليل وصفحات الجامعات|جامعة|university/i,'university','blue','تابع مسارك الجامعي والخدمات المتاحة','Explore university pathways'],
 [/الفريق|المساهم|الرتب|رتبة|سفير|team|rank/i,'people','teal','تابع المشاركة والصلاحيات الممنوحة','Explore participation and assigned access'],
 [/برمجية|مشاريع برمجية|coding/i,'code','violet','تمارين ومشاريع برمجية','Explore programming exercises'],
 [/أدلة المشروع|حقوق|التوثيق|privacy|rights/i,'shield','gold','راجع الأدلة والحقوق والإقرارات','Review evidence and rights'],
 [/المشاريع|الابتكار|project/i,'folder','teal','تصفح المشاريع والتمارين العلمية','Explore projects and exercises'],
 [/تقرير|report/i,'papers','blue','دوّن النتائج أو راجع تقريرك','Review or record experiment results'],
 [/فيديو|video/i,'video','cyan','شاهد محاكاة تعليمية متحركة','Watch educational simulations'],
 [/دليل الاستخدام|guide/i,'book','gold','اقرأ شرح طريقة الاستخدام','Read how to use the encyclopedia'],
 [/تدريب ميداني|توظيف|career/i,'bag','blue','تابع قائمة الاستعداد والمهارات','Review career and training checklist'],
 [/المركز المهني|academic|أكاديمية/i,'book','teal','استكشف أدوات التعلّم والمهارات','Explore learning resources']
 ];
 const fallback={1:'hospital',2:'scope',3:'book',4:'quiz',5:'bag',6:'university',7:'folder',8:'bag',9:'people',11:'calendar',12:'pulse',13:'joint',14:'book'};
 function profile(label,view){const m=items.find(r=>r[0].test(String(label||'')));return m?{icon:m[1],tone:m[2],ar:m[3],en:m[4]}:{icon:fallback[view]||'folder',tone:'neutral',ar:'',en:''};}
 function icon(key){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+(paths[key]||paths.folder)+'"/></svg>';}
 // The owner-configured order is never overwritten. Only the canonical default gets the new 3-row presentation.
 function homeGrid(layout,canonical){
  const source=Array.isArray(layout)?layout:canonical;
  if(JSON.stringify(source)===JSON.stringify(canonical))return [['knowledge',['14','12','1','2']],['practice',['13','lab3d','3','11']],['community',['6','league','7','5']]];
  return source.map(([key,ids])=>[key,ids.flatMap(id=>String(id)==='6'?[id,'league']:[id])]);
 }
 const decorated=new Set();
 function apply(button,label,view){const p=profile(label,view);button.dataset.toolVisual=p.icon;button.dataset.toolTone=p.tone;button.classList.add('bioSemanticTool');
  if(p.ar&&Number(view)!==1){const small=document.createElement('small');small.className='bioSemanticHint';small.setAttribute('data-no-ui-translation','');small.setAttribute('aria-hidden','true');small.textContent=document.documentElement.lang.startsWith('en')?p.en:p.ar;button.append(small);decorated.add({button,small,p});}return button;
 }
 if(typeof window!=='undefined')window.addEventListener('biomed-language-change',()=>{for(const r of decorated){if(!r.button.isConnected){decorated.delete(r);continue}r.small.textContent=document.documentElement.lang.startsWith('en')?r.p.en:r.p.ar;}});
 root.BiomedToolVisuals={profile,icon,apply,homeGrid};if(typeof module!=='undefined'&&module.exports)module.exports=root.BiomedToolVisuals;
})(typeof window!=='undefined'?window:globalThis);
