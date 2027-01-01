// BIOMEDAPP • feature/biomedapp-expansion
(() => {
 const home=document.getElementById('homeSection');
 if(!home || document.getElementById('bioAtlas')) return;
 const titles='الرئيسية|المدينة الطبية|المختبرات الهندسية|المكتبة العلمية|أكاديمية الطب الحياتي|حقيبة الطالب|شبكة الجامعات العربية|المشاريع والابتكارات|المركز المهني|المجتمع الأكاديمي|إدارة الموسوعة'.split('|');
 const devices=[
 ['الطوارئ','جهاز الشفط','يولّد فرق الضغط تدفقاً نحو خزان التجميع','مضخة، مرشح، خزان','قارن قراءة نموذج مغلق بالمرجع','يتراجع فرق الضغط عند تسريب تجريبي','وصلة الخزان','مؤقت العرض'],
 ['العمليات','مصباح العمليات','توزع عدسات متعددة الضوء لتقليل الظلال','مصابيح، عدسات، منظم تيار','ارسم خريطة الاستضاءة على سطح قياس','انخفاض إضاءة قطاع واحد','مجموعة مصابيح القطاع','مفتاح التغذية العام'],
 ['العناية المركزة','مضخة التسريب','تضغط بكرات متتابعة الأنبوب لدفع السائل','بكرات، محرك، حساس دوران','سجّل حجم سائل الاختبار مقابل الزمن','المحرك يدور والبكرات ثابتة','وصلة الحركة','لوحة الألوان'],
 ['الأشعة','كاشف الأشعة الرقمي','تحول مصفوفة الكاشف الطاقة إلى قيم رقمية','مصفوفة، دوائر قراءة، محول','حلل صورة اختبار محفوظة','خط مفقود في الموضع نفسه بكل الصور الخام','قناة قراءة الصف','حامل الشاشة'],
 ['القلب','مسجل هولتر','يخزن عينات الإشارة زمنياً للمراجعة','أقطاب، محول، ذاكرة','قارن الطوابع الزمنية بمرجع','كل القنوات سليمة لكن التوقيت ينجرف','ساعة التسجيل','الأقطاب'],
 ['المختبرات الطبية','المطياف الضوئي','يقارن شدة الضوء النافذ بشدة مرجعية','مصدر، مرشح، كاشف','راجع منحنى شدة مرجعي','الضوء يصل للكاشف دون إشارة خرج','الكاشف','حامل العينة'],
 ['غسيل الكلى','ميزان السوائل','يحوّل تشوه خلية الحمل إلى إشارة وزن','خلية حمل، مضخم، شاشة','قارن القراءات بكتل مرجعية','تتغير القراءة مع ثني كابل الحساس','كابل خلية الحمل','جرس التنبيه'],
 ['التعقيم','مسجل الحرارة','يحول إشارة المجس إلى سلسلة قياسات مؤرخة','مجس، ساعة، ذاكرة','راجع انتظام الفاصل الزمني','تظهر القراءة الآنية وتغيب الملفات','ذاكرة التسجيل','المجس'],
 ['الطوارئ','مراقب العلامات الحيوية','يلتقط إشارات متعددة ويعرض تغيرها مع الزمن','مجسات، مضخم، شاشة','قارن القنوات بمولد إشارات','فقد قناة واحدة','كابل القناة','الشاشة','demo-hospital-monitor'],
 ['العمليات','مضخة الحقن','يحوّل المحرك دورانه إلى حركة خطية للمكبس','محرك، لولب، حساس ضغط','سجّل انحراف الإزاحة على منصة اختبار','يدور المحرك دون انتقال الحركة','لولب النقل','البطارية'],
 ['العناية المركزة','جهاز التنفس','ينظم تدفق الغاز بالتغذية الراجعة','صمامات، حساس تدفق، متحكم','قارن قراءة التدفق بمرجع مختبري','المرجع يسجل تدفقاً والقراءة ثابتة عند الصفر','مسار قياس التدفق','إضاءة الشاشة'],
 ['الأشعة','جهاز الموجات فوق الصوتية','يحسب العمق من زمن عودة الصدى','مسبار، مستقبل، معالج','قارن صورة نموذج اختباري بالمرجع','شريط مفقود يتبع مسباراً بعينه','عناصر المسبار','ذاكرة الصور'],
 ['القلب','جهاز تخطيط القلب','يضخم فروق الجهد ويحولها إلى موجات رقمية','أقطاب، مضخم تفاضلي، محول رقمي','راجع شكل موجة اختبار معلومة','تشويش يتبع سلكاً عند تبديله','السلك','الطابعة'],
 ['المختبرات الطبية','جهاز الطرد المركزي','يفصل مكونات العينة باختلاف الترسيب أثناء الدوران','دوار، محرك، مقياس سرعة','قارن السرعة بمقياس مستقل','دوران ثابت وقراءة سرعة متقطعة','حساس السرعة','مؤقت الدورة'],
 ['غسيل الكلى','جهاز الغسيل الدموي','يتيح انتقال المذاب عبر غشاء شبه منفذ','مرشح، مضخات، حساس موصلية','راجع سجل قياسات محلول مرجعي','انحراف قراءة الموصلية وحدها','دائرة الموصلية','مؤشر الوقت'],
 ['التعقيم','المعقم البخاري','ينقل البخار المتكثف الحرارة إلى الحمولة','حجرة، سخان، مجسات','قارن سجل الحرارة بمرجع مستقل','السجل ثابت رغم تغير حرارة المرجع','قناة الحرارة','مفتاح الإضاءة']
 ];
 // Append only: saved edits refer to the original device indices.
 const sources=[
 ['WHO • مراقبة المريض ودعم التنفس','https://www.who.int/publications-detail-redirect/WHO-2019-nCoV-MedDev-TS-O2T.V2'],
 ['FDA • قياس التأكسج','https://www.fda.gov/consumers/consumer-updates/pulse-oximeter-basics'],
 ['WHO • أجهزة قياس الضغط','https://www.who.int/publications/i/item/9789240002654'],
 ['FDA • إزالة الرجفان','https://www.fda.gov/medical-devices/cardiovascular-devices/automated-external-defibrillators-aeds'],
 ['FDA • تقنيات ضخ السوائل','https://www.fda.gov/medical-devices/infusion-pumps/what-infusion-pump'],
 ['FDA • التصوير بالأشعة السينية','https://www.fda.gov/radiation-emitting-products/medical-imaging/medical-x-ray-imaging'],
 ['FDA • التصوير المقطعي','https://www.fda.gov/radiation-emitting-products/medical-x-ray-imaging/computed-tomography-ct'],
 ['FDA • الرنين المغناطيسي','https://www.fda.gov/radiation-emitting-products/medical-imaging/mri-magnetic-resonance-imaging'],
 ['FDA • الموجات فوق الصوتية','https://www.fda.gov/radiation-emitting-products/medical-imaging/ultrasound-imaging'],
 ['OpenStax • المجاهر','https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes'],
 ['MedlinePlus • تعداد الدم','https://www.medlineplus.gov/lab-tests/complete-blood-count-cbc/'],
 ['NIDDK • الغسيل الدموي','https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis'],
 ['NCBI • منظومة التخدير','https://www.ncbi.nlm.nih.gov/sites/books/NBK572060/'],
 ['FDA • الجراحة الكهربائية','https://www.fda.gov/media/87995/download#page=28'],
 ['Merck • مكونات الأطراف','https://www.merckmanuals.com/en-ca/home/special-subjects/limb-prosthetics/prosthesis-parts'],
 ['MedlinePlus • تخطيط القلب','https://www.medlineplus.gov/ency/article/003868.htm'],
 ['WHO • برامج الصيانة','https://www.who.int/publications-detail-redirect/9789241501538'],
 ['OpenStax • قانون أوم','https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits'],
 ['OpenStax • القدرة والطاقة','https://openstax.org/books/college-physics/pages/20-4-electric-power-and-energy'],
 ['OpenStax • عزم القوة','https://openstax.org/books/university-physics-volume-1/pages/10-6-torque'],
 ['Analog Devices • أخذ العينات','https://www.analog.com/media/en/training-seminars/tutorials/MT-002.pdf'],
 ['Analog Devices • مرشح الترددات المنخفضة','https://www.analog.com/en/resources/glossary/low-pass-filter.html'],
 ['OpenStax • الموجات والصوت','https://openstax.org/books/college-physics/pages/17-section-summary']
 ];
 function cite(parent,n){
  const entry=sources[n];if(entry)node(parent,"p",entry[0]);
 }
 const sourceIndex={2:4,3:5,4:15,8:0,9:4,10:0,11:8,12:15,14:11};
 const additions=[
 ['الطوارئ','مقياس التأكسج النبضي','يقدّر تشبع الأكسجين من تغيّر امتصاص الضوء الأحمر وتحت الأحمر مع النبض، وتتأثر جودة الإشارة بالحركة.','باعث ثنائي الطول الموجي، كاشف ضوئي، مضخم، معالج','قارن منحنيي المحاكاة مع الحركة وبدونها.','لا يستجيب المسار الأحمر فقط مع سلامة المستقبل المشترك','قناة الباعث الأحمر','شاشة العرض',1,'demo-fingertip-oximeter'],
 ['العناية المركزة','جهاز قياس ضغط الدم الإلكتروني','يحلل التذبذبات المتراكبة على ضغط الكفّة ويقدّر ضغط الدم بخوارزمية الجهاز.','كفّة، مضخة وصمام، حساس ضغط، محول ومعالج','ميّز بين هبوط الضغط الحقيقي وانحراف قراءة الحساس باستخدام سجل مرجعي.','يبقى ضغط المرجع ثابتاً فيما تنجرف القراءة الرقمية','مسار القياس','تسرّب الكفّة',2],
 ['الطوارئ','مزيل الرجفان الخارجي الآلي','يحلل إشارة القلب ويضبط نقل الطاقة المخزنة وفق منطق الحماية في الجهاز.','أقطاب، تحليل الإشارة، وحدة تخزين الطاقة، دائرة إخراج','افصل بين مسار التحليل ومسار القدرة في مخطط الكتل فقط.','تعرض محاكاة الطاقة قيمة سليمة ولا تُقرأ إشارة التخطيط','قناة الإشارة','إضاءة الشاشة',3],
 ['الأشعة','جهاز الأشعة السينية','تختلف شدة الفوتونات الواصلة إلى الكاشف باختلاف توهين المواد، فتتكون صورة إسقاطية.','مولد، أنبوب، محدد حقل، كاشف، محطة عرض','قارن صورتين مؤرشفتين لمجسم اختبار دون تشغيل مصدر إشعاع.','الصورة المؤرشفة سليمة على محطة أخرى فقط','محطة العرض','أنبوب الأشعة',5],
 ['الأشعة','المفراس • CT','يجمع إسقاطات من زوايا مختلفة ويعيد بناء مقاطع تمثل توهين الأشعة في الحجم المصوّر.','منظومة دوران، مصدر وكواشف، نظام اقتناء، حاسوب إعادة بناء','قارن إعادة بناء البيانات نفسها بإعدادين وحدد أثر التنعيم.','تتغير حدة الحواف عند إعادة معالجة الملف نفسه','خوارزمية إعادة البناء','سرعة الطاولة',6],
 ['الأشعة','التصوير بالرنين المغناطيسي • MRI','تثير نبضات التردد الراديوي المغنطة وتشفّر تدرجات المجال الموضع، ثم تُعاد الصورة من الإشارة المستقبلة.','مغناطيس، تدرجات، ملفات إرسال واستقبال، إعادة بناء','تتبّع إشارة قناة واحدة في ملف تدريبي. لا تدخل بيئة المغناطيس.','يغيب خرج قناة واحدة في سجل الاستقبال مع بقاء القنوات الأخرى','مسار استقبال القناة','شاشة مشتركة',7],
 ['المختبرات الطبية','المجهر الضوئي','تكوّن العدسة الشيئية صورة مكبّرة تفحصها العينية. زيادة التكبير وحدها لا تضمن تحسن الاستبانة.','مصدر ضوء، مكثف، عدسة شيئية، عدسة عينية','احسب تكبير شيئية 40× وعينية 10× وقارنه بتكبير كل منهما.','تدور بقعة مع العينية وحدها في نموذج بصري','العينية','مصدر الضوء',9],
 ['المختبرات الطبية','محلل تعداد الدم • CBC','يعرض أعداد خلايا الدم ومؤشراتها. تختلف تقنيات القياس بين الطرز، ويعرض هذا التدريب مسار معالجة البيانات فقط.','وحدة قياس، معالجة رقمية، واجهة نتائج، اتصال بنظام المختبر','قارن رموز الحقول في سجل محاكاة مع تقرير العرض.','القيم المحلية مطابقة للمرجع لكن ترتيب الأعمدة يتبدل بعد التصدير','ربط حقول التصدير','مصدر تغذية الشاشة',10],
 ['العمليات','محطة التخدير','تجمع منظومة توصيل الغازات ودائرة التنفس والمراقبة في محطة ذات مسارات مستقلة للتحكم والإنذار.','وحدة إمداد، تنظيم تدفق، دائرة تنفس، مراقبة وإنذارات','تتبّع مسار إنذار افتراضي من الحساس حتى واجهة العرض.','يسجل النظام التنبيه وتعرضه الشاشة دون صوت في المحاكاة','مسار التنبيه الصوتي','قناة القياس',12],
 ['العمليات','جهاز الجراحة الكهربائية • الكي','يولّد تياراً عالي التردد لتأثير حراري موضعي. يختلف مسار الرجوع بين التكوينين الأحادي والثنائي.','مولد تردد عال، دائرة تحكم، ملحقات إخراج، مراقبة','قارن مخططي مسار التيار دون تشغيل مولد حقيقي.','يبقى سجل الاستشعار سليماً لكن أمر التنشيط لا يظهر في سجل المدخلات','مسار أمر التحكم','عرض الاستطاعة',13],
 ['التأهيل','طرف علوي صناعي','ينقل التجويف الحركة والحمل إلى الطرف، وقد يعتمد فتح اليد على كابل ميكانيكي أو إشارة عضلية معالجة.','تجويف، تعليق، وحدة تحكم، أداة نهائية','ارسم مسار التحكم وقارن استجابة النموذج عند تغيير الكسب.','تصل إشارة الأمر للمحرك ويدور محوره دون تحرك الأصابع','ناقل الحركة','حساس الأمر',14],
 ['التأهيل','طرف سفلي صناعي','تنقل البنية الحمل من التجويف إلى القدم. يعتمد وجود وحدة الركبة على مستوى البتر.','تجويف، تعليق، وصلات، قدم','قارن عزم حمل افتراضي عند تغيير ذراع القوة بنفس المقدار.','تتغير الزاوية بين علامتين على وصلة واحدة تحت الحمل الافتراضي','ثبات الوصلة','حساس نبض خارجي',14],
 ['ورشة الهندسة الطبية','منصة قياس المقاومة','تحسب المقاومة من نسبة الجهد إلى التيار ضمن النموذج الأومي المثالي.','مصدر اختبار، مقاومة مرجعية، قياس جهد وتيار','قارن القراءة عند قيمتين معلومتين ثم احسب الخطأ النسبي.','يتضاعف الجهد المقروء وحده فيما لا يتغير المرجع','معامل قناة الجهد','وحدة عرض الزمن',17]
 ];
 for(const item of additions){sourceIndex[devices.length]=item[8];const entry=item.slice(0,8);if(item[9])entry.push(item[9]);devices.push(entry)}
 const ward=x=>({'الأشعة':'التصوير الطبي','القلب':'العناية المركزة','التعقيم':'ورشة الهندسة الطبية'})[x]||x;
 const exercises=[
 ['دورية الإشارة','التردد بالهرتز','T = 1/f','ms',x=>1000/x,'ضاعف التردد. لماذا ينخفض زمن الدورة إلى النصف؟',22],
 ['طول الموجة','التردد بالكيلوهرتز','λ = c/f • c = 1500 m/s','m',x=>1.5/x,'قارن ترددين في الوسط نفسه. ما الذي يبقى ثابتاً؟',22],
 ['حجم تسجيل أحادي القناة','مدة التسجيل بالثواني','500 sample/s × 2 byte/sample × t','byte',x=>1000*x,'احسب الحجم لقناتين دون ضغط ثم قارن.',20],
 ['التردد الظاهري بعد أخذ العينات','تردد الدخل بالهرتز','fs = 80 Hz • |f − round(f/fs) × fs|','Hz',x=>Math.abs(x-Math.round(x/80)*80),'قارن 30 و50 هرتز وفسّر فقدان التمييز.',20],
 ['طاقة حمل ثابت','زمن التشغيل بالدقائق','E = 2 W × t','J',x=>120*x,'قارن الطاقة عند مضاعفة الزمن مع ثبات القدرة.',18],
 ['مقاومتان على التوازي','المقاومة الثانية بالكيلو أوم','R = 10R₂ / (10 + R₂)','kΩ',x=>10*x/(10+x),'اختبر مقاومتين متساويتين. هل تقل النتيجة عن كل منهما؟',17],
 ['التكبير البصري','تكبير العدسة الشيئية','M = 10 × Mobj','×',x=>10*x,'ثبّت العينية عند 10 ثم قارن 4 و40. ميّز التكبير عن الاستبانة.',9],
 ['اتزان رافعة','ذراع الحمل بالسنتيمتر','F × 0.2 m = 20 N × d','N',x=>x,'حدّد متى تساوي القوة المطلوبة وزن الحمل، مع إهمال الاحتكاك.',19]
 ];

 const projectRefs=["https://openstax.org/books/physics/pages/6-key-equations","https://www.analog.com/media/en/technical-documentation/technical-articles/ECG-EEG-EMG_FINAL.pdf","https://scikit-learn.org/stable/modules/neighbors.html","https://scikit-image.org/docs/stable/auto_examples/color_exposure/plot_equalize.html","https://physionet.org/content/mitdb/1.0.0/","https://docs.arduino.cc/built-in-examples/analog/Calibration/"];
 const briefs=[
 ['قياس نبض القلب','حوّل الزمن بين قمتين إلى معدل في الدقيقة.','حساس ضوئي ← مؤقت ← عرض المعدل','الفاصل بالملّي ثانية',800,100,3000,x=>60000/x,'نبضة/دقيقة','جرّب 1000 ثم 500. يجب أن يتضاعف المعدل من 60 إلى 120. ناقش أثر قمة إضافية.',4],
 ['قياس درجة حرارة الجسم','عاير مقياساً خطياً افتراضياً من نقطتي مرجع، دون قياس شخص.','حساس تجريبي ← محول رقمي ← تعويض الإزاحة','قراءة المحول',400,200,600,x=>30+(x-200)*10/400,'°C','اضبط الطرفين 200 و600 عند 30 و40. تحقّق أن نقطة المنتصف 35، ثم ناقش اللاخطية.',5],
 ['مراقبة وضعية الجلوس','استخرج زاوية ميل نموذج ساكن من مركبتي التسارع.','مقياس تسارع ← حساب زاوية ← مؤشر','المركبة الأفقية نسبة إلى الرأسية بالمئة',100,-200,200,x=>Math.atan2(x,100)*180/Math.PI,'درجة','اختبر الصفر ثم 100 و−100. يجب أن تتغير إشارة الزاوية مع الاتجاه. افصل الحركة عن الميل.',0],
 ['صندوق التذكير بالأدوية','احسب زمن الانتظار لموعد افتراضي يتكرر يومياً دون اقتراح علاج.','ساعة ← مقارنة بالموعد 08:00 ← ضوء','الدقائق منذ منتصف الليل',465,0,1439,x=>(480-x+1440)%1440,'دقيقة','اختبر 479 و480 و481. توقّع 1 ثم 0 ثم 1439. وثّق سلوك عبور منتصف الليل.',5],
 ['إنذار انخفاض المحلول','قدّر مقدار السائل في وعاء اختبار من الكتلة بعد التصفير.','خلية حمل ← طرح وزن الوعاء ← مقارنة','الكتلة الكلية بالغرام',150,50,550,x=>x-50,'مل ماء تقريباً','استخدم وعاءً افتراضياً كتلته 50 غراماً وكثافة 1 غ/مل. جرّب 75 ثم 100 وسجّل متى ينخفض المتبقي عن 30 مل.',5],
 ['قياس التأكسج الضوئي','حلّل نسبة المركبة المتغيرة إلى الثابتة في قناتين، دون تحويلها إلى تشبع سريري.','باعثان ← ملتقط ضوئي ← نسبة النسب','سعة الأحمر، وحدة نسبية',12,1,40,x=>(x/1000)/(20/800),'R','ثبّت الأحمر المستمر عند 1000 وتحت الأحمر عند 20 و800. تحقق من R=1 عند 25. لا تستنتج SpO₂ دون معايرة.',5],
 ['قفاز ترجمة لغة الإشارة','اختبر فصل وضعيتين لإصبع واحد بوصفه خطوة قبل بناء معجم حركات.','مجس انحناء ← تطبيع ← فئة وضعية','قراءة المجس',480,200,800,x=>x>=500?'منثنٍ':'ممدود','','عاير المدى بين 200 و800 ثم اختبر 499 و500. وضّح سبب الحاجة إلى عدة أصابع ومعلومات الحركة لترجمة إشارة كاملة.',5],
 ['يد صناعية تتحكم بها الحساسات','حوّل إشارة قبض نسبية إلى زاوية محدودة.','مجس ضغط ← متحكم ← محرك افتراضي','إشارة القبض بالمئة',50,0,100,x=>Math.min(75,x*0.9),'درجة','ارفع الدخل تدريجياً من الصفر وخطّط الاستجابة. عند 100 تبقى الزاوية 75 بسبب قيد النموذج.',5],
 ['مراقبة المريض عن بُعد','قيّم موثوقية نقل قياسات صناعية من دون بيانات أشخاص.','مولّد قياسات ← قناة اتصال ← عدّاد فقد','عدد الحزم الواصلة من أصل 200',194,0,200,x=>100*(200-x)/200,'% فقد','قارن 200 و190 حزمة. يجب أن ينتقل الفقد من صفر إلى 5%. صمّم حقلاً لتمييز الحزم المعادة.',5],
 ['تحليل إشارات ECG','قارن متوسط ثلاث عينات بالعينة الوسطى لاكتشاف أثر التنعيم على قمة افتراضية.','إشارة رقمية ← مرشح متوسط ← مقارنة القمة','العينة الوسطى بالميكروفولت',900,-500,1500,x=>(100+x+200)/3,'µV','ثبّت الجوار عند 100 و200. مع 900 يعطي المرشح 400. ناقش انخفاض القمة وتأثير طول النافذة.',4],
 ['التحكم بالأطراف بإشارات EMG','حوّل غلاف إشارة عضلية مسجلة إلى أمر تحكم محدود.','غلاف رقمي ← طرح خط الأساس ← تشبع الأمر','غلاف الإشارة بوحدة نسبية',55,0,150,x=>Math.min(100,Math.max(0,x-10)),'%','اختبر 5 و60 و130. توقّع 0 و50 و100. هذا تدريب على معالجة إشارات مسجلة فقط.',1],
 ['تحليل المشي والحركة','احسب متوسط سرعة جسم على مسار افتراضي طوله ستة أمتار.','علامتا موقع ← فرق زمني ← سرعة','مدة العبور بعُشر الثانية',60,10,200,x=>60/x,'م/ث','قارن 60 و120. توقّع 1 و0.5 م/ث. فسّر لماذا لا يكشف المتوسط وحده عدم تماثل الخطوات.',0],
 ['معالجة الصور الطبية','وسّع تباين شدّة بكسل في صورة تعليمية ضمن نافذة 40 إلى 200.','بكسل ← قص القيم ← إعادة تدريج','شدة البكسل',120,0,255,x=>Math.round(255*Math.max(0,Math.min(1,(x-40)/160))),'من 255','اختبر 40 و120 و200. توقّع 0 و128 و255. حدّد القيم التي فقدت الفروق بعد القص.',3],
 ['تصنيف الصور الطبية بالتعلّم الآلي','صنّف سطوع رقعة افتراضية بأقرب جار. لا يصنّف النموذج أمراضاً.','متوسط البكسلات ← مسافة ← فئة','متوسط الشدة',80,0,255,x=>Math.abs(x-50)<=Math.abs(x-190)?'منخفضة':'مرتفعة','','استعمل مرجعين 50 و190. اختبر التعادل عند 120 ثم 121. افصل مجموعة الاختبار عن التدريب في التطبيق الموسّع.',2],
 ['روبوت إعادة التأهيل','احسب عزم نموذج مفصل افتراضي تحت حمل عمودي، من دون تحريكه على شخص.','قوة ← ذراع 0.25 م ← عزم مفصل','القوة بالنيوتن',20,0,80,x=>0.25*x,'N·m','اختبر 20 و40. توقّع 5 و10 نيوتن متر. قارن ذلك بحالة اتجاه القوة الموازي للذراع.',0]
 ];
 function workshop(){
  show('<h3>مشاريع تدريبية • محاكاة برمجية</h3><p>لا تمثل أعمالاً مقدّمة من طلاب أو أجهزة معتمدة. تشغيل الكود هنا لا يتطلب شراء مكوّنات. تكلفة البناء المادي تحتاج عروض أسعار محلية.</p>');
  const pick=field(lesson,'اختر المشروع',briefs[0][0],briefs.map(x=>x[0])),panel=node(lesson,'section');
  pick.onchange=()=>{
   panel.replaceChildren();
   const i=pick.selectedIndex,[title,goal,flow,label,start,min,max,fn,unit,exercise,ref]=briefs[i];
   node(panel,'h3',title+' • '+['مبتدئ','متوسط','متقدم'][Math.floor(i/5)]);
   node(panel,'p',goal);node(panel,'strong','مخطط الإشارة والمكونات');node(panel,'p',flow);
   node(panel,'p','١. حدّد المدخل والمخرج. ٢. غيّر المدخل وقارن النتيجة بحساب يدوي. ٣. اختبر الحالات التالية ودوّن الفرق.');
   node(panel,'p',exercise);
   const x=field(panel,label,start,'range');x.min=min;x.max=max;x.value=start;
   const out=node(panel,'output');out.setAttribute('aria-live','polite');
   const code=node(panel,'pre');code.dir='ltr';code.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';
   x.oninput=()=>{const v=fn(Number(x.value));out.textContent=x.value+' ← '+(typeof v==='number'?Number(v.toFixed(4)):v)+' '+unit;code.textContent='const model = '+fn.toString()+';\nconsole.log(model('+x.value+'));'};
   x.oninput();
   node(panel,'p',['OpenStax • الحركة','Analog Devices • الأقطاب','scikit-learn • أقرب الجيران','scikit-image • التباين','PhysioNet • تخطيط القلب','Arduino • معايرة المدخلات'][ref]);
   if(i===5)cite(panel,1);if([7,10].includes(i))cite(panel,14)
  };pick.onchange()
 }
 function assembly(){
  show('<h3>تجميع وظيفي افتراضي</h3><p>مقارنة تعليمية بين خمس بنيات. لا يُستخدم النموذج لاختيار طرف لشخص أو لتقدير سعر منتج تجاري.</p>');
  const options=['يد ميكانيكية بكابل','يد بتحكم عضلي','طرف علوي بمرفق ميكانيكي','طرف تحت الركبة','طرف فوق الركبة'];
  const list=field(lesson,'البنية',options[0],options),panel=node(lesson,'section');
  list.onchange=()=>{
   panel.replaceChildren();
   const i=list.selectedIndex;
   const parts=[['التجويف','واجهة توزيع الحمل'],['التعليق','تثبيت الطرف بالنسبة للتجويف']];
   if(i===1)parts.push(['أقطاب ووحدة معالجة','تحويل الإشارة العضلية إلى أمر'],['بطارية ومحرك','تحويل الطاقة إلى حركة']);
   if(i===2)parts.push(['مرفق','تغيير وضع الساعد']);
   if(i===0||i===2)parts.push(['كابل','نقل الشد الميكانيكي']);
   if(i===4)parts.push(['ركبة صناعية','تنظيم الثني والمد في نموذج المشي']);
   if(i>=3)parts.push(['وصلة بنيوية','نقل الحمل إلى القدم']);
   parts.push(i<3?['أداة نهائية','تنفيذ القبض والإفلات']:['قدم صناعية','نقل الحمل إلى الأرض']);
   const total=node(panel,'output'),prices=[],selected=[];
   const sum=()=>{const used=selected.map((x,j)=>x.checked?prices[j]:null).filter(Boolean);
    total.textContent='المكونات المختارة '+used.length+' / '+parts.length+' • '+(!used.length||used.some(x=>!x.value||!x.validity.valid)?'أدخل أسعار المكونات المختارة بالدينار العراقي لتقدير المجموع':'المجموع التقديري '+used.reduce((v,x)=>v+Number(x.value),0).toLocaleString('ar-IQ')+' د.ع')};
   for(const [part,job] of parts){
    const box=field(panel,'إضافة '+part+' • '+job,'','checkbox'),price=field(panel,'سعر '+part+' (د.ع)','','number');
    price.min=0;price.max=1000000000;price.disabled=true;box.onchange=()=>{price.disabled=!box.checked;sum()};price.oninput=sum;prices.push(price);selected.push(box)
   }
   sum();cite(panel,14)
  };list.onchange()
 }

 const paths=['M3 11L12 3L21 11V21H3ZM9 21V14H15V21','M4 3H20V21H4ZM12 7V17M7 12H17','M8 3H16M10 3V10L4 21H20L14 10V3M7 16H17','M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M2 9L12 4L22 9L12 14ZM6 11V17Q12 22 18 17V11','M4 8H20V21H4ZM8 8V4H16V8M4 14H20','M6 3H18V10A6 6 0 0 1 6 10ZM6 5H2Q2 11 6 11M18 5H22Q22 11 18 11M12 16V21M7 21H17','M9 17Q1 8 9 4Q12 2 15 4Q23 8 15 17ZM9 21H15','M3 7H21V20H3ZM8 7V4H16V7M3 12H21M12 11V15','M8 11A4 4 0 1 1 8 3A4 4 0 1 1 8 11M2 21Q2 13 8 13T14 21M16 5Q22 8 16 11M16 14Q22 14 22 21','M5 11H19V21H5ZM8 11V7A4 4 0 0 1 16 7V11M12 15V18'];
 const root=document.createElement('div');
 root.id='bioAtlas';
 root.innerHTML=`<style>
 #bioAtlas{display:flex;direction:rtl;background:#f4f8fb;color:#10243a;border:1px solid #dbe6ed;border-radius:18px;overflow:hidden;margin:12px auto;width:100%;max-width:1300px;text-align:right;line-height:1.8}
 #bioAtlas nav{position:static;display:block;height:auto;max-width:none;background:#10243a;padding:8px;flex:none;width:232px;box-sizing:border-box}
 #bioAtlas button{display:flex;align-items:center;gap:9px;padding:11px;border-radius:10px;font:inherit;font-size:14px;cursor:pointer;text-align:right;background:white;color:#123953;border:1px solid #d7e6ed;min-height:44px}
 #bioAtlas nav button{width:100%;color:white;background:none;border:none}
 #bioAtlas button:focus-visible{outline:3px solid #087e76} #bioAtlas button:hover,#bioAtlas nav [aria-current=true]{background:#08796f;color:white}
 #bioAtlas svg{width:20px;flex:none}
 #bioAtlas article{background:linear-gradient(145deg,#e8f7f5,#f7faff 55%);flex:1;min-width:0;padding:clamp(10px,3vw,32px)}
 #bioAtlas .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,178px),1fr));gap:9px}
 #bioAtlas h2,#bioAtlas h3{color:#123953;margin:10px 0}
 #bioAtlas details{background:white;padding:12px;border-radius:10px;margin:8px 0}
 #bioAtlas summary{cursor:pointer;font-weight:bold}
 #bioAtlas input{max-width:95%;accent-color:#08796f}
 #bioAtlas nav.narrow{width:58px}#bioAtlas .narrow span{display:none}
 @media(max-width:720px){#bioAtlas nav:not(.narrow){width:100%}#bioAtlas nav:not(.narrow)+article{display:none}}
 .atlas-routed,#homeSection>.bottom-overview-bar{display:none!important}
 #homeSection[data-atlas-page]:not([data-atlas-page="0"])>:is(.welcome-banner,.home-top-bar,.global-search-box,#globalSearchResults){display:none!important}
 #bioAtlas #bioArchive{padding:clamp(10px,2vw,16px);border:1px solid var(--edge);border-radius:14px;margin:0 0 14px;background:var(--surface);color:var(--ink)}
 #bioAtlas #bioArchive[hidden]{display:none!important}
 #bioArchiveReturn[hidden]{display:none!important}
 #bioAtlas #bioArchive h3{scroll-margin-top:90px;margin:0 0 6px}
 #bioAtlas #bioArchive p{margin:0 0 10px}
 #mainRoutes{display:grid;gap:5px;padding:8px}
 #mainRoutes button{display:flex;align-items:center;gap:10px;border:0;border-radius:10px;background:#102b4b;color:white;padding:12px;min-height:46px;text-align:start;font:inherit;cursor:pointer}
 #mainRoutes button[aria-current=true]{background:#08645f;box-shadow:inset -4px 0 #91ded2}
 #mainRoutes svg{width:21px;height:21px;fill:none;stroke:currentColor}
 #atlasSearch{grid-column:1/-1;position:relative;margin:8px 0}
 #atlasSearch input{font:inherit;border:1px solid #8196ac;border-radius:15px;background:white;color:#102b4b;padding:12px 16px;width:100%;box-sizing:border-box}
 #atlasSearch div:not(:empty){display:grid;gap:5px;max-height:45vh;overflow:auto;padding:8px}
 #atlasSearch button{background:#ebf5fa;color:#12395a;padding:12px;border:0;text-align:start;font:inherit;border-radius:10px;cursor:pointer}
 .dark-mode #atlasSearch :is(input,button){background:#102b4b;color:white}
 #bioAtlas .tiles button small{padding:2px 7px;background:#08645f;color:white;border-radius:14px}
 #bioAtlas .tiles button[hidden],#bioAtlas .bioAtlasBack[hidden]{display:none!important}
 #bioAtlas .bioSectionEdit{margin-block:.4rem .75rem;max-inline-size:100%}
 #bioAtlas .bioHomePermissionMenu{background:var(--surface);color:var(--ink);border:1px solid #86aab8;border-radius:16px;padding:12px;margin-block:8px 14px}
 #bioAtlas .bioHomePermissionMenu>h3{margin:0 0 10px}
 #bioAtlas .bioHomePermissionMenu .permissionButtons{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:8px}
 #bioAtlas .bioHomePermissionMenu :is(button,a){min-width:0;min-height:44px;box-sizing:border-box;border:1px solid #42647f;border-radius:11px;padding:10px;display:flex;align-items:center;justify-content:center;gap:5px;text-align:center;white-space:normal;overflow-wrap:anywhere;font:inherit;font-weight:700;background:#102d50;color:#fff;text-decoration:none;cursor:pointer;line-height:1.4}
 #bioAtlas .bioHomePermissionMenu button[aria-expanded=true]{background:#d5b56b;color:#102d50}
 #bioAtlas .bioHomePermissionMenu :is(button,a):focus-visible{outline:3px solid #087e76;outline-offset:2px}
 #bioAtlas .bioHomePermissionMenu .permissionDestinations:not([hidden]){padding:10px;border:1px solid #86aab8;border-radius:12px;margin-top:10px}
 #bioAtlas .bioHomePermissionMenu .permissionDestinations[hidden]{display:none!important}
 #bioAtlas .bioHomePermissionMenu .permissionDestinations>h4{margin:0 0 8px}

 #bioAtlas .bioSectionEditPane:not(:empty){margin-block:.6rem 1rem;padding:1rem;border-radius:12px;background:var(--surface);color:var(--ink)}
 #bioAtlas article .bioAtlasBack,#bioArchiveReturn{
  min-block-size:48px;min-inline-size:48px;width:max-content;max-width:100%;
  margin:0 0 10px;display:inline-flex;align-items:center;justify-content:center;gap:8px;
  padding:7px 12px;border:2px solid #72c9bd!important;border-radius:12px;
  background:#102a47!important;color:#fff!important;font-weight:750;text-align:start
 }
 #bioAtlas article>.bioAtlasBack{margin-inline:0 auto}
 #bioAtlas article .bioAtlasBack[hidden],#bioArchiveReturn[hidden]{display:none!important}
 #bioAtlas article .bioAtlasBack::after{content:none}
 #bioAtlas .bioAtlasBack>svg,#bioArchiveReturn>svg{width:24px;height:24px;flex:none;color:#b4ece3;stroke-width:2.6}
 #bioAtlas article .bioAtlasBack>span,#bioArchiveReturn>span{display:inline!important;color:inherit!important}
 #bioAtlas article .bioAtlasBack:focus-visible,#bioArchiveReturn:focus-visible{outline:3px solid #087e76;outline-offset:3px}
 #drawerBackdrop .drawer{overflow-y:auto;overscroll-behavior:contain}
 #drawerBackdrop .drawer>details{padding:12px;flex-shrink:0}
 #mainRoutes{flex-shrink:0}
 #bioAtlas{scroll-margin-top:130px}

 #homeSection[data-atlas-ready]>:is(.legacy-home-promo,.team-pulse-card,.home-top-bar,.global-search-box,.bottom-overview-bar,.sync-status-line){display:none!important}
 #homeSection[data-atlas-ready]:not([data-show-classic-welcome])>#smartWelcomeBanner{display:none!important}
 #bioAtlas .bioArchiveCreditEntry{font-size:.85rem;margin-top:12px}
 #bioAtlas{box-shadow:0 12px 32px #12395312;align-items:stretch}
 #bioAtlas article>b{letter-spacing:3px;color:#086860;font-size:12px}
 #bioAtlas article h2{font-size:clamp(21px,3vw,32px);line-height:1.35}
 #bioAtlas .intro{color:#456073;margin:4px 0 20px}
 #bioAtlas article button{font-weight:650;justify-content:space-between;box-shadow:0 3px 9px #0e304808}
 #bioAtlas article button:after{content:'←';color:inherit}
 #bioAtlas .lesson:not(:empty){background:#fff;padding:15px;margin-top:16px;border-radius:14px;border-right:4px solid #08796f;overflow-wrap:anywhere}
 #bioAtlas form{border-bottom:1px solid #cbe1e0;padding:12px 0}
 #bioAtlas :is(input:not([type=checkbox]),textarea,select){display:block;width:95%;padding:9px;background:#f3f9fb;color:#10243a;border:1px solid #94b9be;border-radius:9px;margin:6px 0;box-sizing:border-box;font:inherit}
 #bioAtlas output{display:block;color:#09685d;font-weight:bold}
 #bioAtlas nav button{line-height:1.45}
 @media(max-width:720px){#bioAtlas nav.narrow{width:51px;padding:4px}#bioAtlas article{padding:12px}#bioAtlas article button{font-size:13px}}
 #bioAtlas nav{background:#0c2444;border-inline-end:3px solid #dfc598}
 #bioAtlas .studio{margin-top:18px;overflow-wrap:anywhere}
 #bioAtlas .studio .tiles:not(:empty){margin-block:12px}
 #bioAtlas .studio img{max-width:100%;max-height:240px;object-fit:contain}
 #bioAtlas .studio p{white-space:pre-wrap}
 #bioAtlas .chain{display:flex;flex-wrap:wrap;gap:8px}
 #bioAtlas .chain span{padding:8px 13px;border:1px solid #15968e;border-radius:12px}
 #bioAtlas article>b:before{content:'◇';color:#957740;padding:8px}
 #bioAtlas article button{border-color:#d6dee7}
 #bioAtlas textarea{min-height:90px}
 #bioAtlas .studio label{display:block;margin:7px 0}
 .dark-mode #bioAtlas,.dark-mode #bioAtlas :is(article,details,article button,.lesson:not(:empty),input,textarea,select){background:#122742!important;color:#eff8ff!important;border-color:#42647d}
 .dark-mode #bioAtlas :is(h2,h3,p,b,a,output,.intro){color:#c3efea}
 #smartWelcomeBanner #welcomeGreetingTitle{display:none}

 #bioAtlas{--ink:#102b4b;--aqua:#086c69;--edge:#d6e4ec;--surface:#fff;--tint:#e3f5f2;border-radius:22px;box-shadow:0 12px 38px #102b4b10}
 .dark-mode #bioAtlas{--ink:#effaff;--aqua:#7de4d6;--edge:#385672;--surface:#122742;--tint:#203d56}
 #bioAtlas *{box-sizing:border-box}
 #bioAtlas nav{width:246px;padding:12px;background:linear-gradient(170deg,#102d50,#081c34);border:0}
 #bioAtlas nav button{min-height:47px;margin:3px 0;padding:11px 10px;gap:12px;color:#e3edf7;border-radius:12px;font-weight:550}
 #bioAtlas nav button:first-child{margin-bottom:14px;border:1px solid #ffffff35;color:#efd6a9}
 #bioAtlas nav svg{width:21px;height:21px;stroke-linecap:round}
 #bioAtlas nav button:hover{background:#ffffff16}
 #bioAtlas nav button[aria-current=true]{background:#096d6c;color:white;box-shadow:inset -3px 0 #91ded2}
 #bioAtlas nav.narrow{width:68px;padding:9px}
 #bioAtlas nav.narrow button{justify-content:center}
 #bioAtlas article{background:linear-gradient(155deg,#e0f4f1,transparent 290px),#f5f8fc}
 #bioAtlas article>b{display:inline-flex;align-items:center;gap:9px;font-weight:800;letter-spacing:2px}
 #bioAtlas article>b:before{content:none}
 #bioAtlas article>b svg{width:37px;height:30px}
 #bioAtlas article h2{letter-spacing:-.4px;color:var(--ink)}
 #bioAtlas article button{min-height:46px;border:1px solid var(--edge);padding:11px 15px;border-radius:13px;overflow-wrap:anywhere;transition:box-shadow .18s,border-color .18s,transform .18s}
 #bioAtlas article button:after{content:none}
 #bioAtlas article>.tiles{grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:13px}
 #bioAtlas article>.tiles button{min-height:82px;justify-content:flex-start;gap:12px;box-shadow:0 4px 12px #12395308}
 #bioAtlas article>.tiles button svg{width:40px;height:40px;padding:9px;border-radius:12px;color:var(--aqua);background:var(--tint)}
 #bioAtlas article>.tiles button:after{content:'';width:8px;height:8px;flex:none;border:solid currentColor;border-width:0 0 2px 2px;transform:rotate(45deg);margin-inline-start:auto;opacity:.6}
 #bioAtlas article button:hover,#bioAtlas article button[data-active]{background:var(--surface);color:var(--aqua);border-color:var(--aqua);box-shadow:0 5px 15px #08796f17}
 #bioAtlas article button:active{transform:scale(.98)}
 #bioAtlas :is(button,input,select,textarea,summary):focus-visible{outline:3px solid #ce9232;outline-offset:2px}
 #bioAtlas :is(button,summary):focus-visible{outline-color:#087e76}
 #bioAtlas .studio{border-top:1px solid var(--edge);padding-top:8px}
 #bioAtlas .studio:empty,#bioAtlas [hidden]{display:none!important}
 #bioAtlas article button[data-primary]{background:#086c69!important;color:white!important}
 #bioAtlas article button[data-danger]{color:#aa353c!important;background:#fff3f2!important;border-color:#efcecb}
 #bioAtlas details{border:1px solid var(--edge);padding:14px;border-radius:14px}
 #bioAtlas summary{color:var(--aqua);min-height:30px}
 #bioAtlas article input.toolFind{width:100%;max-width:none;background:var(--surface);border-color:var(--edge);padding:11px 15px;border-radius:13px;margin:0 0 14px}
 #bioAtlas .notice{padding:12px 16px;background:var(--tint);color:var(--ink);border-inline-start:3px solid #cbab73;border-radius:10px}
 @media(max-width:720px){
 #bioAtlas{display:block;border-radius:16px}
 #bioAtlas nav,#bioAtlas nav.narrow{width:100%;padding:6px 10px}
 #bioAtlas nav.narrow button:not(:first-child){display:none!important}
 #bioAtlas nav.narrow button:first-child{justify-content:flex-start}
 #bioAtlas nav button:first-child{margin:0;border:none}
 #bioAtlas nav.narrow button:first-child span{display:inline}
 #bioAtlas nav button:first-child:after{content:'−';margin-inline-start:auto}
 #bioAtlas nav.narrow button:first-child:after{content:'+'}
 #bioAtlas article>.tiles{grid-template-columns:1fr;gap:8px}
 #bioAtlas article>.tiles button{min-height:62px;padding:9px 12px;font-size:14px}
 #bioAtlas article input,#bioAtlas article select,#bioAtlas article textarea{font-size:16px}
 }
 @media(prefers-reduced-motion:reduce){#bioAtlas article button{transition:none}}
#newUserRedPromoBanner,#homeSection[data-atlas-page]>.home-top-bar,#guestTeamJoinOverlay{display:none!important}
 #bioAtlas .studio details summary{line-height:1.7;padding:7px 0;overflow-wrap:anywhere}
 #bioAtlas .studio :is(button,summary),#bioWelcome button{min-height:46px}
 #bioAtlas .studio input[type=checkbox]{width:20px;height:20px;vertical-align:middle}
 #bioAtlas .studio output{padding:8px 0}
 #bioAtlas .studio .tiles button{justify-content:center;text-align:center}
 #bioAtlas .studio .tiles button:disabled{opacity:.58;cursor:wait}
 #bioAtlas .studio :is(input,select,textarea){max-width:100%}
 #bioAtlas .studio details[open]{border-inline-start:3px solid var(--aqua)}
 #bioAtlas [data-classroom-access]{width:100%;min-width:0;display:grid;gap:12px}
 #bioAtlas [data-classroom-access] section,#bioAtlas [data-classroom-access] details{border:1px solid var(--edge);border-radius:14px;padding:12px;margin:10px 0;background:var(--surface)}
 #bioAtlas [data-classroom-access] button{display:flex;width:100%;max-width:100%;white-space:normal;text-align:start;min-height:46px;margin:6px 0;gap:8px}
 #bioAtlas [data-classroom-access] :is(input,select,textarea){width:100%}
 #bioAtlas [data-classroom-access] input[readonly]{direction:ltr;font-variant-numeric:tabular-nums}
 #bioAtlas [data-classroom-access] [role=status]{min-height:1.5em;color:var(--aqua);font-weight:600}
 #bioAtlas [data-classroom-access] small{display:block;margin:8px 0;line-height:1.6}
 #bioAtlas [data-classroom-access] pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.8;max-width:100%;margin:8px 0}
 @media screen{#bioClassroomPrint{display:none!important}}
 @media print{body.bioClassroomPrinting > :not(#bioClassroomPrint){display:none!important}body.bioClassroomPrinting #bioClassroomPrint{display:block!important;color:#111!important;background:white!important;margin:0;padding:20px;font:14pt sans-serif}body.bioClassroomPrinting #bioClassroomPrint pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;line-height:1.7}}


 #bioWelcome{box-sizing:border-box;width:min(470px,94vw);max-height:90dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #bfd9df;border-radius:24px;padding:clamp(20px,4vw,34px);margin:auto;background:linear-gradient(150deg,#dcf5f1,transparent 210px),#fff;color:#102b4b;font:inherit;text-align:right;line-height:1.85;box-shadow:0 26px 90px #061a3840;overflow-wrap:anywhere}
 #bioWelcome::backdrop{background:linear-gradient(130deg,#081b38eb,#073e50c9);backdrop-filter:blur(7px)}
 #bioWelcome>b{display:flex;align-items:center;gap:10px;font-size:14px;letter-spacing:3px;color:#096e6a}
 #bioWelcome>b svg{width:42px}
 #bioWelcome .bioBadge{display:grid;place-items:center;background:#102b4b;color:#f1d5a0;border-radius:19px;width:66px;height:66px;margin:24px 0 16px}
 #bioWelcome .bioBadge svg{width:34px}
 #bioWelcome h2{font-size:clamp(22px,4vw,29px);line-height:1.45;outline:0;margin:0;color:inherit}
 #bioWelcome p{font-size:16px;margin:12px 0 16px;color:#415d72}
 #bioWelcome progress{display:block;width:100%;height:8px;accent-color:#08766e}
 #bioWelcome .bioActions{display:flex;gap:9px;flex-wrap:wrap;margin-top:16px}
 #bioWelcome button{display:flex;justify-content:center;align-items:center;font:inherit;font-size:14px;font-weight:700;min-height:46px;border-radius:13px;border:1px solid #c6dce3;color:#123857;background:#fff;cursor:pointer;padding:10px 15px;overflow-wrap:anywhere}
 #bioAtlas .bioTools{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;direction:rtl;min-width:0}
 #bioAtlas .bioTools>button{display:flex;align-items:center;justify-content:flex-start;gap:8px;width:100%;min-width:0;min-height:50px;padding:7px 10px;border-radius:12px;border:1px solid #c4d6de;color:#15344a;background:#fbfdfe;cursor:pointer;text-align:start;font:inherit;font-size:.92rem;font-weight:700;line-height:1.25}
 #bioAtlas .bioTools>button>svg{width:29px;height:29px;flex:0 0 29px;padding:5px;background:#e4f2f2;color:#175d59;border-radius:8px}
 #bioAtlas .bioTools>button>span{min-width:0;word-break:normal;overflow-wrap:normal}
 #bioAtlas .bioTools>button:focus-visible{outline:2px solid #946923;outline-offset:2px}
 @media(max-width:1000px){#bioAtlas .bioTools{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}}
 @media(max-width:360px){#bioAtlas .bioTools>button{gap:6px;padding-inline:7px;font-size:.86rem}#bioAtlas .bioTools>button>svg{width:25px;height:25px;flex-basis:25px}}
 #bioWelcome button{flex:1 1 120px}
 #bioWelcome button:first-child{background:#08736d;border-color:#08736d;color:white;flex-basis:100%}
 #bioWelcome button:hover,#bioAtlas .bioTools button:hover{box-shadow:0 3px 9px #08736d22;border-color:#08736d}
 #bioWelcome button:focus-visible{outline:3px solid #087e76;outline-offset:2px}
 #bioWelcome input,#bioWelcome output{display:block;max-width:100%;margin:15px 0}
 #bioAtlas .bioTools{margin:0 0 14px;float:none}
 #bioAtlas article h2{clear:both}
 .dark-mode #bioWelcome{background:#102742;color:#f5faff}
 .dark-mode #bioWelcome :is(p,b){color:#bde9e4}
 @media(max-width:850px){#bioAtlas .bioTools{margin:0 0 12px}}


 #bioAtlas:not(.dark-mode) article>b{color:var(--brandChoice)}
 body:not(.dark-mode) #bioAtlas nav button[aria-current=true],body:not(.dark-mode) #bioAtlas article button[data-primary]{background:var(--brandChoice)!important}
 #bioAtlas .ownerPanel{background:var(--surface);padding:clamp(12px,2vw,22px);border:1px solid var(--edge);border-top:4px solid #c4a263;border-radius:16px;margin:14px 0}
 #bioAtlas .ownerPanel small{color:var(--aqua);font-weight:700;letter-spacing:1.4px}
 #bioAtlas .ownerPanel .rightsGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px}
 #bioAtlas .ownerPanel button{margin-block:5px}
 #bioAtlas .ownerPanel select{width:100%;max-width:100%;min-height:45px}
 #bioAtlas .ownerPanel label{font-weight:600}
 #bioAtlas .ownerPanel :is(button,select){overflow-wrap:anywhere}

 #bioAtlas .classPreview{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,225px),1fr));gap:12px;list-style:none;padding:0;margin:14px 0}
 #bioAtlas .classPreview li{border:1px solid var(--edge);background:var(--surface);display:flex;align-items:center;padding:17px 14px;gap:12px;border-radius:16px;min-height:94px;box-shadow:0 4px 15px #10243a08}
 #bioAtlas .classPreview li>div:first-child{background:var(--tint);color:var(--aqua);border-radius:13px;padding:10px;display:grid;place-items:center}
 #bioAtlas .classPreview small{display:block;color:var(--bio-gold);font-weight:600;font-size:13px}
 #bioAtlas .classPreview strong{font-size:15px;color:var(--ink)}
 #bioAtlas .classPreview svg{width:23px;height:23px}
 #bioAtlas nav button:last-child span{unicode-bidi:plaintext;line-height:1.65}
  #appRoot .top-header, html body .top-header{background:#0d2744!important;border-bottom:1px solid #42627b;color:#f0f7fb}
 html body .top-header .brand-title{color:#f0f7fb!important}
 html body .top-header .brand-sub{color:#c3d6e4!important}
 html body .top-header :is(.header-account-btn,.header-nav-btn){color:#f4fbff!important;border:1px solid #5b7589}
 #bioAtlas article>.bioDashboard{grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
 #bioAtlas article>.bioDashboard button{align-items:flex-start;flex-direction:column;justify-content:space-between;gap:8px;min-height:106px;padding:13px;background:linear-gradient(140deg,#153858,#102540)!important;color:#f3fbff!important;border-color:#31536d;box-shadow:0 6px 12px #0f213220}
 #bioAtlas article>.bioDashboard button:hover{border-color:#72c9bd;box-shadow:0 8px 18px #0f213242}
 #bioAtlas article>.bioDashboard button:after{content:none}
 #bioAtlas article>.bioDashboard button svg{color:#f0d09b;background:#ffffff17;width:37px;height:37px;padding:8px}
 #bioAtlas article>.bioDashboard button span{line-height:1.45}
 @media(min-width:1460px){#bioAtlas article>.bioDashboard{grid-template-columns:repeat(5,minmax(0,1fr))}}
 @media(max-width:690px){#bioAtlas article>.bioDashboard{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}#bioAtlas article>.bioDashboard button{padding:10px;min-height:91px}}
 @media(max-width:355px){#bioAtlas article>.bioDashboard button{padding:8px}}
 #bioAtlas .bioSectionArt{display:grid;grid-template-columns:minmax(96px,27%) minmax(0,1fr);align-items:center;gap:clamp(10px,2.5vw,20px);padding:10px 12px;margin:3px 0 15px;border:1px solid #7995a363;border-radius:16px}
 #bioAtlas .bioSectionArt[hidden]{display:none!important}
 #bioAtlas .bioSectionArt img{display:block;width:100%;height:auto;border-radius:9px}
 #bioAtlas .bioSectionArt .intro{margin:0}
 #bioAtlas .tiles.bioIllustratedCatalogue{grid-template-columns:repeat(auto-fit,minmax(min(100%,195px),1fr))}
 #bioAtlas .tiles.bioIllustratedCatalogue>.bioSimulationVideosEntry{grid-column:1/-1;display:flex;align-items:center;gap:12px;min-height:70px;padding:14px 16px;text-align:start;border:2px solid #b8954d;border-radius:16px;background:linear-gradient(110deg,#102c47,#15565c);color:#fff9e7;box-shadow:0 5px 16px #0d274629} #bioAtlas .bioSimulationVideosEntry>svg{flex:none;width:30px;height:30px;color:#f0cb79} #bioAtlas .bioSimulationVideosEntry>span{font-weight:800;font-size:1.05rem} #bioAtlas .bioSimulationVideosEntry>small{color:#e4eee9;margin-inline-start:auto;font-size:.78rem} @media(max-width:480px){#bioAtlas .bioSimulationVideosEntry>small{font-size:.68rem}}
 #bioAtlas article>.tiles .bioDeviceCard{display:grid;gap:8px;overflow:hidden;padding:0 0 12px;min-width:0;align-content:start;justify-content:stretch}
 #bioAtlas article>.tiles .bioDeviceCard:after{content:none}
 #bioAtlas .bioDeviceCard>span,#bioAtlas .bioDeviceCard>small,#bioAtlas .bioDeviceCard>p{margin:0 12px}
 #bioAtlas .bioDeviceCard>span{font-weight:800;font-size:1rem}
 #bioAtlas .bioDeviceCard>p{font-weight:400;font-size:.92rem;line-height:1.65}
 #bioAtlas .bioDeviceCard>small{width:fit-content}
 #bioAtlas .bioType{color:#17364b;background:#e7eff2;font-size:.76rem;justify-self:start}
 #bioAtlas .bioPhotoCredit{font-weight:400;font-size:.88rem;color:inherit}
 #bioAtlas .bioPhotoCredit a{color:inherit;text-decoration:underline;text-underline-offset:3px}
 #bioAtlas .bioSectionArt>.bioPhotoCredit{grid-column:1/-1}
 #bioAtlas .bioReferencePhoto{object-fit:contain;background:#e6edf1}
 .dark-mode #bioAtlas .bioReferencePhoto{background:#142436}
 #bioAtlas .bioDevicePhoto{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#152d49}
 #bioAtlas .bioDeviceCard .bioImageBlank{display:grid;place-items:center;font-size:.85rem;color:#fff}
 #bioAtlas .bioDeviceFigure{margin:8px 0 14px;max-width:610px}
 #bioAtlas .bioDeviceFigure .bioDevicePhoto{border-radius:13px}
 #bioAtlas .bioDeviceFigure figcaption{font-size:.88rem;margin-top:5px}
 #bioAtlas article>.bioDashboard .bioHomeCard{padding:0 0 10px;justify-content:flex-start;overflow:hidden;min-height:0}
 #bioAtlas .bioHomeCard img{width:100%;height:auto;aspect-ratio:2.25;object-fit:cover}
 #bioAtlas .bioHomeCard span{padding:0 10px}
 #bioAtlas .bioHomeCard small{padding:0 10px;color:#dceaf1;font-size:.86rem;font-weight:400;line-height:1.45}
 @media(max-width:415px){#bioAtlas .tiles.bioIllustratedCatalogue{grid-template-columns:1fr}}
 /* Navigation hierarchy and a shared visual rhythm for the public Atlas. */
 #bioAtlas .bioNavLabel,#mainRoutes .bioNavLabel{display:block;margin:15px 3px 5px;padding:.35rem .6rem;color:#ffe2ae;background:#1a3755;border-inline-start:2px solid #e6bc72;border-radius:5px;font-size:.79rem;font-weight:800;letter-spacing:.015em}
 #bioAtlas nav.narrow .bioNavLabel{display:none}
 #bioAtlas nav button[data-route]{margin-block:3px;padding:9px 11px}
 #bioAtlas nav button[data-route="0"],#mainRoutes button[data-route="0"]{margin-block-end:8px}
 #bioAtlas nav button[aria-current="true"],#mainRoutes button[aria-current="true"]{box-shadow:inset -3px 0 #91ded2;border-color:#72c9bd}
 #bioAtlas .tiles .bioShelfLabel{grid-column:1/-1;display:flex;align-items:center;gap:10px;margin:16px 0 2px;color:var(--ink);font-size:clamp(.98rem,1.6vw,1.16rem);font-weight:850;line-height:1.5;scroll-margin-top:104px}
 #bioAtlas .tiles .bioShelfLead{grid-column:1/-1;margin:0 0 .25rem;color:var(--ink);font-size:.9rem}
 #bioAtlas .tiles .bioShelfLead[hidden]{display:none!important}
 #bioAtlas .tiles [data-city-group]{display:grid;gap:.25rem;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:center;text-align:start;min-height:58px}
 #bioAtlas .tiles [data-city-group][hidden]{display:none!important}
 /* City descriptions are text, not the generic dark badge. Inherit the
    card foreground so day, hover, active and night all retain contrast. */
 #bioAtlas .tiles [data-city-group]>small{grid-column:2;background:none;color:inherit;padding:0;border-radius:0;font-size:.8rem;font-weight:500;opacity:1;line-height:1.5;overflow-wrap:anywhere}
 #bioAtlas .tiles [data-city-group=tour]{font-weight:800;border-color:#a58046}
 #bioAtlas .bioCityPractice{margin-block:18px;padding:clamp(10px,2vw,18px);border:1px solid var(--edge);border-radius:12px}
 #bioAtlas .tiles .bioShelfLabel:before{content:'';height:1.15em;width:4px;flex:none;border-radius:5px;background:#0e8279}
 #bioAtlas .tiles .bioShelfLabel:after{content:'';height:1px;min-width:10px;flex:1;background:linear-gradient(270deg,#c5a468,transparent)}
 #bioAtlas article>.bioDashboard button{min-width:0;min-height:116px;justify-content:flex-start;padding:13px;border-radius:16px}
 #bioAtlas article>.bioDashboard .bioHomeCard{min-height:116px}
 #bioAtlas article>.bioDashboard .bioHomeCard:not(:has(img)){padding:12px}
 #bioAtlas article>.bioDashboard button span{font-size:clamp(.89rem,1.4vw,1rem);font-weight:850;line-height:1.5}
 #bioAtlas article>.bioDashboard small{display:block;width:auto;padding:0;background:none;border-radius:0;font-size:.76rem;line-height:1.55;color:#deebf4}
 #bioAtlas .bioHomeCard:has(img) small{padding-inline:10px}
 #homeSection[data-atlas-page]>.global-search-box,#homeSection[data-atlas-page="0"] #bioAtlas .toolFind{display:none!important}
 #atlasSearch input{min-height:48px;font-size:16px}
 #atlasSearch button:focus-visible{outline:3px solid #087e76;outline-offset:2px}
 #bioAtlas article>.bioDashboard button:focus-visible,#mainRoutes button:focus-visible{outline:3px solid #087e76;outline-offset:3px}
 #mainRoutes{gap:4px;padding:10px 9px;background:linear-gradient(150deg,#112c4e,#0b203b);border:1px solid #2f4962;border-radius:15px}
 #mainRoutes .bioNavLabel{margin-block:8px 2px}
 #mainRoutes button{background:transparent;border:1px solid transparent;border-radius:9px;padding-block:8px}
 #mainRoutes button:hover{background:#ffffff13;border-color:#ffffff25}
 #mainRoutes .bioDrawerDisclosure{min-width:0;border:1px solid #819eae4a;border-radius:11px;background:#102b4b;color:#e3edf7}
 #mainRoutes .bioDrawerDisclosure[hidden]{display:none!important}
 #mainRoutes .bioDrawerDisclosure>summary{min-height:46px;padding:12px;box-sizing:border-box;color:#ffe2ae;line-height:1.5;overflow-wrap:anywhere}
 #mainRoutes .bioDrawerDisclosure>summary:focus-visible{outline:3px solid #087e76;outline-offset:-3px;border-radius:9px}
 #mainRoutes .bioDrawerBody{display:grid;gap:5px;padding:5px 8px 10px}
 #mainRoutes .bioDrawerBody :is(button,a.themed-btn){width:100%;min-height:44px;white-space:normal;overflow-wrap:anywhere;text-align:start;align-items:center;justify-content:flex-start;background:#163956;color:#f4fbff!important;border:1px solid #819eae4a;border-radius:9px;text-decoration:none;padding:9px 10px;box-sizing:border-box;line-height:1.5}
 #mainRoutes .bioDrawerBody :is(button,a)[hidden]{display:none!important}
 #mainRoutes .bioDrawerBody :is(button,a).atlas-routed{display:none!important}
 #mainRoutes .bioDrawerBody button[aria-current=true]{background:#08645f;color:white}
 #mainRoutes .bioDrawerBody svg{flex:none}
 #mainRoutes .bioDrawerBody button span{min-width:0;overflow-wrap:anywhere}
 @media(max-width:480px){#bioAtlas article>.tiles:not(.bioDashboard)>button{min-height:52px;line-height:1.5;overflow-wrap:anywhere;white-space:normal}#bioAtlas article>.tiles:not(.bioDashboard)>button>span{min-width:0;overflow-wrap:anywhere}#mainRoutes .bioDrawerBody{padding-inline:5px}}

 #drawerBackdrop .drawer{width:min(340px,91vw);gap:11px}
 #drawerBackdrop .drawer-items .themed-btn{min-height:44px;border:1px solid #819eae4a;border-radius:9px}
 #drawerBackdrop .drawer details>summary{cursor:pointer;padding:4px 2px 7px;line-height:1.6;font-weight:800}
 #drawerBackdrop .drawer-items .drawer-group[hidden]{display:none!important}
 @media(max-width:720px){
  #bioAtlas>nav{display:none!important}
  #bioAtlas>nav+article,#bioAtlas>nav:not(.narrow)+article{display:block}
  #bioAtlas .tiles .bioShelfLabel{margin-top:13px}
  #bioAtlas article>.bioDashboard button,#bioAtlas article>.bioDashboard .bioHomeCard{min-height:97px}
  #bioAtlas article>.bioDashboard small{font-size:.72rem}
 }
 /* Medium cards with full-bleed reference photographs or illustrations. */
 #bioAtlas article>.bioDashboard{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;align-items:stretch}
 #bioAtlas article>.bioDashboard .bioShelfLabel{margin:18px 0 2px;padding-block:5px;border-bottom:1px solid var(--edge)}
 #bioAtlas article>.bioDashboard .bioShelfLabel:first-child{margin-block-start:5px}
 #bioAtlas article>.bioDashboard .bioHomeCard,#bioAtlas article>.bioDashboard .bioHomeCard:not(:has(img)){
  display:flex;position:relative;isolation:isolate;overflow:hidden;text-align:start;align-items:stretch;flex-direction:column;
  justify-content:flex-end;min-height:clamp(168px,16vw,196px);gap:4px;padding:15px;
  border-radius:14px;background:#102840!important;color:#fff!important
 }
 #bioAtlas article>.bioDashboard .bioHomeCard[data-shelf-wide]{grid-column:1/-1}
 #bioAtlas article>.bioDashboard .bioHomeCard::after{position:absolute;inset-block-start:13px;inset-inline-end:15px;margin:0;transform:rotate(135deg);opacity:.85;pointer-events:none}
 #bioAtlas article>.bioDashboard .bioHomeCard>img{position:absolute;inset:0;z-index:-3;width:100%;height:100%;aspect-ratio:auto;object-fit:cover;object-position:center}
 #bioAtlas article>.bioDashboard .bioHomeCard::before{
  content:'';position:absolute;inset:0;z-index:-1;
  background:linear-gradient(180deg,#0b1c2a15 0%,transparent 23%,#10284040 44%,#0a1c35d9 70%,#08172cf5 100%);pointer-events:none
 }
 #bioAtlas article>.bioDashboard .bioHomeCard:not(:has(img))::before{
  background:linear-gradient(0deg,#08172cf7 0%,#10284065 85%),repeating-linear-gradient(45deg,#244561 0 1px,#142f4c 1px 14px)
 }
 #bioAtlas article>.bioDashboard .bioHomeCard>svg{position:absolute;inset-block-start:16px;inset-inline-end:18px;width:62px;height:62px;opacity:.82}
 #bioAtlas article>.bioDashboard .bioHomeCard>span{padding:0;font-size:clamp(1rem,1.7vw,1.24rem);line-height:1.35;color:white!important;text-shadow:0 1px 5px #061828}
 #bioAtlas article>.bioDashboard .bioHomeCard>small{padding:0;color:#e3edf6!important;font-size:.81rem;line-height:1.4;overflow-wrap:anywhere}
 @media(max-width:620px){
  #bioAtlas article>.bioDashboard{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  #bioAtlas article>.bioDashboard .bioHomeCard,#bioAtlas article>.bioDashboard .bioHomeCard:not(:has(img)){min-height:162px;padding:10px}
 }
 @media(max-width:350px){#bioAtlas article>.bioDashboard{grid-template-columns:1fr}}
 /* Consistent turquoise navigation surfaces; preserve photographic cards,
    destructive controls, and the server-authorized visibility rules. */
 #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger]){
  background:linear-gradient(145deg,#d3f3ee,#b4e9e1);color:#10364b;border-color:#75bfb5;
  box-shadow:0 3px 9px #153b4d0d
 }
 #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger]) svg{background:#91d7cb;color:#104b53}
 #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger]):is(:hover,[data-active]){background:#9bdfd4;color:#093943;border-color:#317f77}
 /* The five home shortcuts share a restrained champagne-gold treatment. */
 #bioAtlas .bioTools>button{
  background:linear-gradient(145deg,#f5e3b6,#e5c47d);color:#26364b;border-color:#b58a40;
  box-shadow:0 3px 9px #76551c12
 }
 #bioAtlas .bioTools>button>svg{background:#d6b16a;color:#453317}
 #bioAtlas .bioTools>button:hover{background:#e1bb6b;color:#26364b;border-color:#956a29;box-shadow:0 3px 9px #76551c22}
 #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger])::after{opacity:1;color:#1f6564}
 [dir=ltr] #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger])::after{transform:rotate(225deg)}
 #bioAtlas article>.tiles:not(.bioDashboard)>button:disabled,#bioAtlas .bioTools>button:disabled{cursor:not-allowed;opacity:.55}
 .dark-mode #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger]){background:#183f4b;color:#e8fbf7;border-color:#477f86}
 .dark-mode #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger]) svg{background:#276471;color:#ebfbf8}
 .dark-mode #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger])::after{color:#9de4d7}
 .dark-mode #bioAtlas article>.tiles:not(.bioDashboard)>button:not([data-primary]):not([data-danger]):is(:hover,[data-active]){background:#245867;color:#effdf9;border-color:#81cbbd}
 .dark-mode #bioAtlas .bioTools>button{background:linear-gradient(145deg,#e4c783,#c49a51);color:#26364b;border-color:#e2c580}
 .dark-mode #bioAtlas .bioTools>button>svg{background:#b78b42;color:#241b0e}
 .dark-mode #bioAtlas .bioTools>button:hover{background:#e8cb86;color:#26364b;border-color:#f4dfac}
 #mainRoutes .bioDrawerDisclosure>summary{
  display:flex;align-items:center;gap:10px;justify-content:space-between;list-style:none;
  background:#bfeee5;color:#123a4b;border-radius:10px;padding:12px
 }
 #mainRoutes .bioDrawerDisclosure>summary::-webkit-details-marker{display:none}
 #mainRoutes .bioDrawerDisclosure>summary::marker{content:''}
 #mainRoutes .bioDrawerDisclosure>summary::after{
  content:'';width:9px;height:9px;flex:0 0 9px;border:solid currentColor;border-width:0 0 2px 2px;
  transform:rotate(45deg);margin-inline-start:auto
 }
 [dir=ltr] #mainRoutes .bioDrawerDisclosure>summary::after{transform:rotate(225deg)}
 #mainRoutes .bioDrawerDisclosure[open]>summary::after{transform:rotate(-45deg)}
 #mainRoutes .bioDrawerDisclosure[open]>summary{background:#9edfd3}
 #mainRoutes .bioDrawerDisclosure>summary:hover{background:#9edfd3}
 #mainRoutes .bioDrawerBody :is(button,a.themed-btn){background:#cfeee9;color:#14384a!important;border-color:#8ac8be}
 #mainRoutes .bioDrawerBody :is(button,a.themed-btn):hover{background:#a8dfd5;color:#12384a!important;border-color:#74bbad}
 #mainRoutes .bioDrawerBody button[aria-current=true]{background:#096969;color:#fff!important}
 .dark-mode #mainRoutes .bioDrawerDisclosure>summary{background:#245762;color:#e4f8f4}
 .dark-mode #mainRoutes .bioDrawerDisclosure[open]>summary,.dark-mode #mainRoutes .bioDrawerDisclosure>summary:hover{background:#306e74}
 .dark-mode #mainRoutes .bioDrawerBody :is(button,a.themed-btn){background:#173f50;color:#e5f9f6!important;border-color:#457582}
 .dark-mode #mainRoutes .bioDrawerBody :is(button,a.themed-btn):hover,.dark-mode #mainRoutes .bioDrawerBody button[aria-current=true]{background:#29666c;color:#fff!important}
 #bioAtlas .university-gallery{margin:0 0 16px;min-width:0}
 #bioAtlas .university-gallery-frame{height:clamp(195px,38vw,365px);display:grid;place-items:center;overflow:hidden;border-radius:16px;background:#102842;color:#eff8ff;text-align:center;padding:0}
 #bioAtlas .university-gallery-frame[data-empty]{height:auto;min-height:84px;padding:12px}
 #bioAtlas .university-gallery-frame img{display:block;width:100%;height:100%;object-fit:cover;min-height:0;animation:university-photo-fade .42s ease-out both}
 @keyframes university-photo-fade{from{opacity:0}to{opacity:1}}
 #bioAtlas .university-gallery-frame p{max-width:38ch;margin:12px;color:#eff8ff}
 #bioAtlas .university-gallery-caption{min-height:3em;margin:6px 0;overflow-wrap:anywhere}
 #bioAtlas .university-gallery-feedback{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
 #bioAtlas .university-gallery-controls{display:flex;gap:7px;flex-wrap:wrap}
 #bioAtlas .university-gallery-controls button{min-height:44px}
 #bioAtlas .university-gallery-controls[hidden]{display:none!important}
 @media(prefers-reduced-motion:reduce){#bioAtlas .university-gallery-frame img{animation:none}}
 </style><nav aria-label="أقسام الموسوعة"></nav><article><h2 tabindex="-1"></h2><p class="intro"></p><div class="tiles"></div><div class="lesson"></div></article>`;
 home.prepend(root);
 for(const p of document.querySelectorAll('#accountModal .spec-item p')){
  if(p.textContent.includes('المدير الرئيسي (Owner)'))p.textContent='يمكن للعضو المؤكد إرسال طلب رتبة بالموسوعة عبر الملف الشخصي، ولا تتغير الرتبة إلا باعتماد المالك. أما الرتبة الجامعية فتتطلب توثيق الانتساب الجامعي. تخضع الإجراءات لصلاحيات الحساب الفعلية على الخادم.';
 }
 for(const b of home.querySelectorAll('.info-box strong'))if(b.textContent.includes('قيد الإنشاء'))b.textContent='شارك في تطوير الموسوعة مع الفريق الطلابي.';
 const q=s=>root.querySelector(s==='h2'?'article > h2':s),nav=q('nav'),tiles=q('.tiles'),lesson=q('.lesson');
 const copyPreview=document.createElement('div');
 copyPreview.className='bioSectionEdit';copyPreview.hidden=true;q('article').append(copyPreview);
 const sectionContext=document.createElement('section');sectionContext.className='bioSectionEdit';sectionContext.hidden=true;q('article').append(sectionContext);
 let copyRows=new Map(),copyOwner=false,copyEpoch=0,copyFallback='';
 const canCopy=i=>Number.isInteger(i)&&i>=0&&i<=14&&i!==1&&i!==10&&i!==11;
 const copyTitle=(i,original)=>{const title=copyRows.get(i)?.title;return i===1&&title==='المستشفى الافتراضي'?'المدينة الطبية':title??original};
 async function ownerSettingsRpc(cmd){
  const error=status=>Object.assign(Error('owner settings unavailable'),{status});
  if(!sbClient||typeof sbClient.rpc!=='function')throw error(503);
  const live=await sbClient.auth.getUser();if(live.error||!live.data?.user?.id)throw error(403);
  const r=await sbClient.rpc('biomedapp_owner_layout_copy_v1',{cmd});
  if(r.error)throw error(r.error.code==='42501'?403:r.error.code==='40001'?409:r.error.code==='22023'?422:503);
  if(!r.data||typeof r.data!=='object')throw error(503);return r.data;
 }
 async function copyApi(data,history){
  const cmd=data?{kind:'copy',op:'save',section:data.section,revision:data.revision,title:data.title,summary:data.summary}
    :history===undefined?{kind:'copy',op:'read'}:{kind:'copy',op:'history',section:history};
  return ownerSettingsRpc(cmd);
 }
 function applyCopy(i,fallback){
  const saved=copyRows.get(i);
  if(!canCopy(i)||String(i)!==view)return;
  q('h2').textContent=copyTitle(i,titles[i]);
  q('h2').toggleAttribute('data-no-ui-translation',saved?.title!=null&&saved.title!==titles[i]);
  q('.intro').textContent=saved?.summary??fallback;
  q('.intro').toggleAttribute('data-no-ui-translation',saved?.summary!=null&&saved.summary!==fallback&&saved.summary!==descriptions[i]);
 }
 function resetCopyPanel(i,reuseBase=false){
  copyPreview.hidden=true;copyPreview.replaceChildren();
  if(!sbClient||!canCopy(i))return;
  const fallback=reuseBase?copyFallback:(copyFallback=q('.intro').textContent);
  applyCopy(i,fallback);
  if(!copyOwner)return;
  copyPreview.hidden=false;
  const open=button(copyPreview,'تعديل عنوان ووصف القسم',()=>{
   if(form.hidden){form.hidden=false;name.focus()}else{form.hidden=true;open.focus()}
  });
  const form=node(copyPreview,'form');form.className='bioSectionEditPane';form.hidden=true;
  node(form,'p','تعديل عنوان ووصف القسم بإقرار الخادم دون تغيير المحتوى أو الصلاحيات.');
  const name=field(form,'عنوان القسم',copyTitle(i,titles[i]));
  name.required=true;name.minLength=2;name.maxLength=80;
  const summary=field(form,'وصف القسم',copyRows.get(i)?.summary??fallback,'textarea');
  summary.required=true;summary.minLength=2;summary.maxLength=360;
  const save=node(form,'button','احفظ التعديل');save.type='submit';
  const restore=button(form,'أعد العنوان والوصف الأصليين',()=>submit(true));
  restore.hidden=copyRows.get(i)?.title==null;
  const status=node(form,'p');status.setAttribute('role','status');
  const history=button(form,'اعرض الإصدارات السابقة',loadHistory);
  const versions=node(form,'div');versions.hidden=true;
  const active=()=>form.isConnected&&view===String(i)&&copyOwner;
  let pending=false,loading=false,stale=false,baseRevision=copyRows.get(i)?.revision??0;
  history.hidden=baseRevision<2;
  const disableEdit=()=>{
   stale=true;save.hidden=restore.hidden=history.hidden=versions.hidden=true;
  };
  async function loadHistory(){
   if(pending||loading||stale||!active())return;
   loading=true;history.disabled=save.disabled=restore.disabled=true;
   versions.hidden=true;versions.replaceChildren();status.textContent='جارٍ قراءة الإصدارات السابقة…';
   try{
    const info=await copyApi(undefined,i);
    if(!active())return;
    if(info?.section!==i||!Number.isSafeInteger(info.revision)||!Array.isArray(info.rows)||info.rows.length>30)throw Error();
    if(info.revision!==baseRevision){disableEdit();status.textContent='تغيّر القسم من جلسة ثانية. حدّث الصفحة قبل استعادة نسخة.';return}
    const opts=info.rows.filter(v=>v?.section===i&&Number.isSafeInteger(v.revision)&&v.revision>0&&v.revision<baseRevision&&
     typeof v.title==='string'&&v.title.length>=2&&v.title.length<=160&&typeof v.summary==='string'&&v.summary.length>=2&&v.summary.length<=720);
    if(!opts.length){status.textContent='ماكو نص محرّر سابق. تقدر ترجع للنص الأصلي من زر الإعادة.';return}
    node(versions,'p','اختيار نسخة يملأ المسودة فقط. الحفظ ينشئ إصداراً جديداً ولا يمحو السجل.');
    const selector=node(node(versions,'label','الإصدار السابق'),'select');
    for(const v of opts){node(selector,'option','إصدار '+v.revision+' · '+v.title).value=String(v.revision)}
    button(versions,'حمّل النص في المسودة',()=>{
     const chosen=opts.find(v=>String(v.revision)===selector.value);
     if(!chosen||pending||loading||stale||!active())return;
     name.value=chosen.title;summary.value=chosen.summary;
     status.textContent='تحمّل الإصدار '+chosen.revision+' بالمسودة. راجعه واضغط احفظ إذا تريده.';
     name.focus();
    });
    versions.hidden=false;status.textContent='اختَر الإصدار اللي تريد تراجعه.';
   }catch(err){
    if(!active())return;
    if(err.status===403){resetCopyCapability();return}
    status.textContent='تعذّر قراءة الإصدارات السابقة. ما صار أي تغيير.';
   }finally{loading=false;history.disabled=save.disabled=restore.disabled=false}
  }
  form.onsubmit=e=>{e.preventDefault();void submit(false)};
  async function submit(reset){
   if(pending||loading||stale||!active())return;
   const original=baseRevision;
   const data={section:i,revision:original,title:reset?null:name.value.trim(),summary:reset?null:summary.value.trim()};
   if(!reset&&(data.title.length<2||data.summary.length<2)){status.textContent='اكتب عنواناً ووصفاً واضحين.';return}
   history.disabled=save.disabled=restore.disabled=true;pending=true;status.textContent='جارٍ الحفظ والتحقق…';
   let problem=0;
   try{await copyApi(data)}catch(err){problem=err.status??0}
   try{
    const fresh=await copyApi();
    if(!active())return;
    if(fresh.editable!==true||!Array.isArray(fresh.rows)){resetCopyCapability();return}
    const row=fresh.rows.find(x=>x.section===i);
    if(row){
     copyRows.set(i,row);applyCopy(i,fallback);drawMenu();
     if(i===0)renderDashboard();
    }
    if(row?.revision===original+1&&row.title===data.title&&row.summary===data.summary){
     baseRevision=row.revision;history.hidden=baseRevision<2;versions.hidden=true;versions.replaceChildren();
     name.value=copyTitle(i,titles[i]);summary.value=row.summary??fallback;restore.hidden=row.title==null;
     status.textContent=reset?'رجعت النصوص الأصلية.':'انحفظ التعديل وتأكدت قراءته من الخادم.';
    }else if(problem===409||row?.revision>original){
     status.textContent='تغيّر القسم من جلسة ثانية. راجع النص الظاهر قبل ما تحاول مجدداً.';disableEdit();
    }else{
     status.textContent=problem===422?'راجع طول النص. ما انحفظ التعديل.':'تعذّر تأكيد الحفظ. جرّب من جديد بعد التحقق من الاتصال.';
    }
   }catch{
    if(active())status.textContent='ما قدرت أقرأ نتيجة الحفظ. حدّث الصفحة حتى تتأكد قبل إعادة المحاولة.';
    if(active())disableEdit();
   }finally{pending=false;history.disabled=save.disabled=restore.disabled=false}
  }
 }
 function resetCopyCapability(){copyOwner=false;copyPreview.hidden=true;copyPreview.replaceChildren();refreshOwnerConsole()}
 async function loadSectionCopy(){
  if(!sbClient)return;
  const epoch=++copyEpoch;
  try{
   const state=await copyApi();
   if(epoch!==copyEpoch)return;
   if(!Array.isArray(state.rows))throw Error();
   copyRows=new Map(state.rows.filter(r=>canCopy(r.section)&&Number.isSafeInteger(r.revision)).map(r=>[r.section,r]));
   copyOwner=state.editable===true;
   drawMenu();
   if(view==='0')renderDashboard();
   resetCopyPanel(Number(view),true);
  }catch{if(epoch===copyEpoch)resetCopyCapability()}
  refreshOwnerConsole();
 }
 const introHero=document.createElement('section');
 introHero.className='bioHomeNews';introHero.setAttribute('aria-labelledby','bioHeroTitle');introHero.hidden=true;
 const brandLine=node(introHero,'div');brandLine.className='bioHomeNewsBrand';
 const brandWordmark=node(brandLine,'small');brandWordmark.className='bioRoyalWordmark';brandWordmark.setAttribute('aria-label','BIOMEDAPP');node(brandWordmark,'span','BIOMED');node(brandWordmark,'span','APP');
 const brandTitle=node(brandLine,'h2','موسوعة الطب الحياتي');brandTitle.id='bioHeroTitle';
 node(brandLine,'p','العلم، التقنية، الحياة');
 const newsArea=node(introHero,'details');newsArea.className='bioHomeNewsFeed';
 node(newsArea,'summary','آخر التحديثات والأخبار');
 const newsBody=node(newsArea,'div');newsBody.className='bioHomeNewsItems';
 const bulletinHost=node(newsBody,'div'),legacyNewsHost=node(newsBody,'div');
 const newsActions=node(brandLine,'div');newsActions.className='bioHomeNewsActions';
 const homeSummary=node(q('article'),'section');homeSummary.className='bioDashboardSummary';homeSummary.hidden=true;
 const overviewStats=node(homeSummary,'section');overviewStats.className='bioDashboardPanel bioDashboardStats';
 const overviewNews=node(homeSummary,'section');overviewNews.className='bioDashboardPanel bioDashboardNews';overviewNews.append(newsArea);newsArea.open=true;
 const overviewStudent=node(homeSummary,'section');overviewStudent.className='bioDashboardPanel bioDashboardStudent';
 // Keep editorial actions out of the public-facing masthead. The same server-checked
 // controls and forms remain accessible at the end of the home page.
 const newsAdminArea=node(q('article'),'section');newsAdminArea.className='bioAcademicNewsAdmin';newsAdminArea.hidden=true;newsAdminArea.dataset.home='false';
 const newsAdminTitle=node(newsAdminArea,'h3','إدارة الأخبار والمستجدات');newsAdminTitle.className='bioAcademicNewsTitle';
 const newsManageActions=node(newsAdminArea,'div');newsManageActions.className='bioHomeNewsActions';
 const bulletinManageHost=node(newsAdminArea,'div'),legacyNewsManageHost=node(newsAdminArea,'div');
 function syncNewsAdminVisibility(){
  const active=newsAdminArea.dataset.home==='true'&&Boolean(newsManageActions.querySelector('button:not([hidden])')||bulletinManageHost.childElementCount||legacyNewsManageHost.childElementCount||newsAdminArea.querySelector(':scope > form:not([hidden]),:scope > .bioNewsTickerFeedback:not([hidden])'));
  if(newsAdminArea.hidden===active)newsAdminArea.hidden=!active;
 }
 new MutationObserver(syncNewsAdminVisibility).observe(newsAdminArea,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 const ticker=node(introHero,'div');ticker.className='bioNewsTicker';ticker.setAttribute('aria-label','شريط أخبار الموسوعة');
 const tickerTag=node(ticker,'span','المستجدات');tickerTag.className='bioNewsTickerTag';tickerTag.setAttribute('aria-hidden','true');
 const tickerViewport=node(ticker,'div');tickerViewport.className='bioNewsTickerViewport';tickerViewport.setAttribute('aria-hidden','true');
 const tickerTrack=node(tickerViewport,'div');tickerTrack.className='bioNewsTickerTrack';
 const tickerA=node(tickerTrack,'span'),tickerB=node(tickerTrack,'span');
 tickerB.className='bioNewsTickerDuplicate';tickerA.dir=tickerB.dir='rtl';
 const tickerSpoken=node(ticker,'p');tickerSpoken.className='bioNewsSR';tickerSpoken.setAttribute('aria-live','polite');
 const tickerPause=button(ticker,'إيقاف الحركة',()=>{
  const paused=ticker.dataset.paused!=='true';ticker.dataset.paused=String(paused);
  const label=paused?'استئناف الحركة':'إيقاف الحركة';
  tickerPause.querySelector('span').textContent=label;tickerPause.setAttribute('aria-label',label);tickerPause.setAttribute('aria-pressed',String(paused));tickerPause.title=label
 });tickerPause.className='bioNewsTickerPause';tickerPause.setAttribute('aria-pressed','false');
 const tickerEditor=node(newsAdminArea,'form');tickerEditor.className='bioNewsTickerEditor';tickerEditor.hidden=true;
 const tickerHeading=node(tickerEditor,'h3','نشر خبر في الشريط');
 const tickerText=field(tickerEditor,'نص الشريط','','textarea');tickerText.maxLength=460;tickerText.required=true;
 const tickerSubmit=node(tickerEditor,'button','نشر للزوار والأعضاء');tickerSubmit.type='submit';
 const tickerFeedback=node(newsAdminArea,'p');tickerFeedback.className='bioNewsTickerFeedback';tickerFeedback.hidden=true;tickerFeedback.setAttribute('role','status');
 let tickerCanEdit=false,tickerRow=null,tickerBase=null,tickerSaving=false,tickerEpoch=0,tickerPending=null;
 let publicTickerKnown=false,publicTickerText=null;
 let tickerStatus='loading';
 home.prepend(introHero);
 const welcomeMessage={
  title:'مرحباً بك في موسوعة الطب الحياتي | BIOMEDAPP',
  paragraphs:[
   'يسرّنا انضمامك إلى منصتنا التعليمية العربية المتخصصة في هندسة الطب الحياتي، حيث يجتمع العلم والتقنية والابتكار في بيئة معرفية واحدة.',
   'استكشف الأجهزة الطبية، والمختبرات التفاعلية، والمستشفى الافتراضي، والمكتبة العلمية، وتعرّف على مجتمع طلبة هندسة الطب الحياتي في العراق والوطن العربي.',
   'نتطلع إلى أن تكون جزءاً من رحلتنا نحو مستقبل علمي أفضل.'
  ],
  signature:['موسوعة الطب الحياتي','العلم، التقنية، الحياة.','مع تحيات المؤسس وإدارة الموسوعة.']
 };
 function writeWelcomeMessage(target,message){
  const block=node(target,'div');block.className='bio-welcome-message';
  for(const p of message.paragraphs)node(block,'p',p);
  const sign=node(block,'div');sign.className='bio-welcome-signature';
  message.signature.forEach((line,i)=>node(sign,i===0?'strong':'span',line));
 }
 const homeWelcome=document.createElement('section');
 homeWelcome.className='bioHomeWelcome';homeWelcome.hidden=true;homeWelcome.setAttribute('aria-labelledby','bioHomeWelcomeTitle');
 const welcomeHeader=node(homeWelcome,'div');welcomeHeader.className='bioHomeWelcomeHead';
 const homeWelcomeTitle=node(welcomeHeader,'h2',welcomeMessage.title);homeWelcomeTitle.id='bioHomeWelcomeTitle';
 const homeWelcomeSkip=button(welcomeHeader,'تخطّي',()=>{
  remember(homeWelcomeKey);homeWelcome.hidden=true;q('h2')?.focus({preventScroll:true});
 });homeWelcomeSkip.type='button';homeWelcomeSkip.className='bioHomeWelcomeSkip';
 writeWelcomeMessage(homeWelcome,welcomeMessage);
 const homeWelcomeActions=node(homeWelcome,'div');homeWelcomeActions.className='bioHomeWelcomeActions';
 const welcomeLogin=node(homeWelcomeActions,'a','الحساب وتسجيل الدخول');welcomeLogin.href='./account.html';
 const welcomeChannel=node(homeWelcomeActions,'a','قناة المطورين');welcomeChannel.href='https://t.me/Biomedapp';welcomeChannel.target='_blank';welcomeChannel.rel='noopener noreferrer';
 const welcomeUniversities=button(homeWelcomeActions,'جامعات الوطن العربي',()=>navigateSection(6));welcomeUniversities.type='button';
 home.prepend(homeWelcome);
 // News is shown only from its real feed. No synthetic fallback announcements.
 function renderHomeNews(feed=[],owner=false,previewFallback=false,authenticated=false){
  legacyNewsHost.replaceChildren();legacyNewsManageHost.replaceChildren();
  const now=Date.now();
  const dated=feed.filter(r=>r&&r.state==='published'&&r.kind==='إعلان'&&r.section==='0'
   &&typeof r.title==='string'&&r.title.trim()&&typeof r.updated==='string'
   &&Number.isFinite(Date.parse(r.updated))&&Date.parse(r.updated)<=now);
  const latest=dated.sort((a,b)=>Date.parse(b.updated)-Date.parse(a.updated)).slice(0,3);
  for(const record of latest){
   const item=node(legacyNewsHost,'article');item.className='bioHomeNewsItem';
   const when=new Date(record.updated);
   const date=node(item,'time',new Intl.DateTimeFormat('ar-IQ',{dateStyle:'medium',timeZone:'Asia/Baghdad'}).format(when));
   date.dateTime=when.toISOString();node(item,'h4',record.title.trim().slice(0,140));
   if(typeof record.body==='string'&&record.body.trim()){
    const text=record.body.trim();node(item,'p',text.slice(0,360)+(text.length>360?'…':''));
   }
   const authoritative=records.find(x=>x.id===record.id&&x.updated===record.updated&&x.state==='published');
   if(uid&&rank&&has('0','view')&&authoritative){const group=node(legacyNewsManageHost,'section');group.className='bioAcademicNewsRecord';node(group,'h4',record.title);entry(group,authoritative,true);if(!group.querySelector('button,a'))group.remove();}
  }
  // The news list does not write to, mirror, or derive the moving strip.
  displayTicker();
 }
 function displayTicker(){
  const active=tickerRow?.revision>0;
  const known=Boolean(tickerRow)||publicTickerKnown;
  const published=active?tickerRow.text:publicTickerKnown?publicTickerText:null;
  const text=published|| (known
   ?deviceText('لا توجد مستجدات منشورة حالياً.','No ticker updates have been published.')
   :tickerStatus==='loading'
    ?deviceText('جارٍ تحميل المستجدات…','Loading ticker updates…')
    :deviceText('تعذّر تحميل المستجدات الآن.','Could not load ticker updates.'));
  for(const part of [tickerA,tickerB,tickerSpoken]){
   part.setAttribute('data-no-ui-translation','');part.dir=published?'auto':deviceEnglish()?'ltr':'rtl';
   if(part.textContent!==text)part.textContent=text;
  }
  ticker.dataset.motion=String(Boolean(published));tickerPause.hidden=ticker.dataset.motion!=='true';
  tickerCreate.hidden=!sbClient||!tickerCanEdit||!tickerRow;
 }
 const tickerAPI='/api/home-ticker';
 const tickerDTO=(r)=>r&&Number.isSafeInteger(r.revision)&&r.revision>=0&&typeof r.text==='string'
   &&(r.revision===0?r.text===''&&r.updated_at===null:[...r.text].length>=2&&[...r.text].length<=460
     &&!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(r.text)&&typeof r.updated_at==='string'&&Number.isFinite(Date.parse(r.updated_at)));
 async function tickerRequest(path,options={}){
  const err=(status)=>Object.assign(new Error('ticker unavailable'),{status});
  if(!sbClient||typeof sbClient.rpc!=='function')throw err(503);
  const post=path===tickerAPI&&options.method==='POST';
  const owner=path===tickerAPI+'/owner'&&!options.method;
  if(path!==tickerAPI&&!owner)throw err(404);
  let cmd;
  if(post){const parsed=JSON.parse(options.body);cmd={op:'publish_public',expected_revision:parsed.expected_revision,text:parsed.text};}
  else if(owner){cmd={op:'owner'};}
  else if(!options.method||options.method==='GET'){cmd={op:'read'};}
  else throw err(405);
  {
   const session=await sbClient.auth.getUser();
   if(session.error||!session.data?.user?.id)throw err(403);
  }
  const r=await sbClient.rpc('biomedapp_home_ticker_v1',{cmd});
  if(r.error){throw err(r.error.code==='42501'?403:r.error.code==='40001'?409:503);}
  if(owner){if(r.data?.owner!==true)throw err(403);}
  else if(!tickerDTO(r.data))throw err(503);
  return r.data;
 }
 async function refreshTicker({preserveDraft=false}={}){
  const turn=++tickerEpoch;
  tickerStatus='loading';
  // Guest reads ONLY the dedicated no-argument public projection, never the authenticated multi-op ticker.
  let who;try{who=await sbClient?.auth?.getUser();}catch{}
  if(turn!==tickerEpoch)return false;
  if(who?.error||!who?.data?.user?.id){
   tickerRow=null;tickerCanEdit=false;tickerEditor.hidden=true;tickerBase=null;tickerText.value='';tickerPending=null;publicTickerKnown=false;publicTickerText=null;
   try{const r=await sbClient?.rpc('biomedapp_public_home_news_v1');if(turn!==tickerEpoch)return false;if(!r?.error&&r?.data&&Object.keys(r.data).length===1&&Object.hasOwn(r.data,'text')&&(r.data.text===null||(typeof r.data.text==='string'&&[...r.data.text].length>=2&&[...r.data.text].length<=460&&!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(r.data.text)))){publicTickerKnown=true;publicTickerText=r.data.text;}}catch{}
   if(turn!==tickerEpoch)return false;tickerStatus=publicTickerKnown?'ready':'failed';displayTicker();refreshOwnerConsole();return publicTickerKnown;
  }
  publicTickerKnown=false;publicTickerText=null;
  const [data,owner]=await Promise.allSettled([tickerRequest(tickerAPI),tickerRequest(tickerAPI+'/owner')]);
  if(turn!==tickerEpoch)return false;
  tickerRow=data.status==='fulfilled'&&tickerDTO(data.value)?data.value:null;
  tickerCanEdit=Boolean(tickerRow&&owner.status==='fulfilled'&&owner.value?.owner===true);
  // The dedicated public projection is also the safe read-only fallback when the signed-in read is unavailable.
  if(!tickerRow){
   try{const r=await sbClient?.rpc('biomedapp_public_home_news_v1');if(turn!==tickerEpoch)return false;if(!r?.error&&r?.data&&Object.keys(r.data).length===1&&Object.hasOwn(r.data,'text')&&(r.data.text===null||(typeof r.data.text==='string'&&[...r.data.text].length>=2&&[...r.data.text].length<=460&&!/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(r.data.text)))){publicTickerKnown=true;publicTickerText=r.data.text;}}catch{}
  }
  if(turn!==tickerEpoch)return false;
  tickerStatus=(tickerRow||publicTickerKnown)?'ready':'failed';
  const denied=owner.status==='rejected'&&owner.reason?.status===403 || owner.status==='fulfilled'&&owner.value?.owner!==true;
  if(denied||!tickerCanEdit&&!preserveDraft){tickerEditor.hidden=true;tickerBase=null;tickerText.value='';tickerPending=null}
  displayTicker();
  refreshOwnerConsole();
  return Boolean(tickerRow);
 }
 function organizeTiles(sets){
  const entries=[...tiles.querySelectorAll(':scope > button')];
  if(!entries.length)return;
  const matched=new Set();
  const groups=sets.map(([label,test,summary])=>[label,entries.filter(b=>{
   if(matched.has(b)||!test(b))return false;matched.add(b);return true;
  }),summary]);
  const rest=entries.filter(b=>!matched.has(b));
  if(rest.length)groups.push(['واجهات وتمارين إضافية',rest]);
  for(const [i,[title,items,summary]] of groups.entries()){
   if(!items.length)continue;
   const key='section-'+i,h=node(tiles,'h3',title);
   h.className='bioShelfLabel';h.dataset.shelf=key;
   if(summary){const lead=node(tiles,'p',summary);lead.className='bioShelfLead';lead.dataset.shelf=key;}
   for(const b of items){b.dataset.shelf=key;tiles.append(b)}
  }
 }
 const intro=q('.intro'),sectionBanner=document.createElement('div');
 sectionBanner.className='bioSectionArt';sectionBanner.hidden=true;
 intro.before(sectionBanner);
 const sectionArt={2:'engineering-labs',3:'scientific-library',4:'academy',5:'student-bag',6:'university-network',7:'project-workshop',8:'career-center',9:'academic-community',10:'administration',11:'classroom',12:'medical-devices',13:'prosthetics-factory',14:'biomedical-topics'};
 const homeArtDesc={2:'تجارب الإشارات والقياس',3:'مراجع وقاموس علمي',5:'ملاحظاتك والمواد المحفوظة',6:'الفرق والمواسم الجامعية',7:'معرض الأعمال وتمارين المشاريع',12:'صور الأجهزة وشرح عملها',13:'مكونات الأطراف وتجاربها',14:'الفروع والموضوعات العلمية'};
 function artImage(name,css='',lazy=true){
  const img=document.createElement('img');img.alt='';img.className=css;img.width=480;img.height=270;
  img.loading=lazy?'lazy':'eager';img.decoding='async';
  img.src=name;return img
 }
 const photos=()=>window.BIOMEDAPP_PHOTOS||{devices:{},sections:{},archive:{}};
 // User-supplied illustrative covers for this private preview. Keep distinct from model/device reference media.
 const sectionCovers=Object.freeze({
  1:['hospital','89% 55%'],2:['labs','50% 58%'],7:['glove','40% 43%'],12:['devices','43% 48%'],
  13:['prosthetics','65% 43%'],14:['anatomy','49% 46%'],lab3d:['cad','85% 55%']
 });
 function previewCover([name,focus],lazy=true){
  const img=artImage('./assets/section-covers/v77/'+name+'.jpg','bioPreviewCover',lazy);
  img.style.objectPosition=focus;return img;
 }
 function sectionImage(slug,lazy=true){
  const photo=photos().sections[slug];
  return artImage(photo?.url||'./assets/sections/'+slug+'.svg',photo?'bioReferencePhoto':'',lazy)
 }
 function setSectionArt(i){
  const slug=sectionArt[i];sectionBanner.hidden=!slug;
  if(i===12){
   sectionBanner.replaceChildren(previewCover(['imaging','62% 44%'],false),intro);
   return;
  }
  sectionBanner.replaceChildren();
  if(slug){
   sectionBanner.append(sectionImage(slug,false),intro);
   const photo=photos().sections[slug];
   if(photo)showPhotoNotice(sectionBanner,photo,true)
  }
  else sectionBanner.after(intro)
 }
 const mobile=()=>matchMedia('(max-width:720px)').matches;
 const icon=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="${paths[i]}"/></svg>`;
 function button(parent,label,action,symbol=''){
  const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);
  b.innerHTML=symbol;node(b,'span',label);if(/^(تأكيد|اعتماد|حفظ|إرسال|إضافة محتوى|مساهمة علمية)/.test(label))b.dataset.primary='';if(/^(نقل إلى|رفض)/.test(label))b.dataset.danger='';b.onclick=action;parent.append(b);return b;
 }
 const backIcon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
 const backParent=(i)=>({4:5,8:5,9:6})[i]??0;
 const safeRouteKey=x=>typeof x==='string'&&x.length>0&&x.length<=120&&/^[\p{L}\p{N}_.-]+$/u.test(x);
 const mainHash=i=>i===14?'#area=biomedical-sections':i>0&&![1,10].includes(i)?'#section='+i:'';
 function openAtlasTool(relative){
  const destination=new URL(relative,location.href);
  if(destination.origin!==location.origin)return;
  destination.searchParams.set('bioLang',document.documentElement.lang.startsWith('en')?'en':'ar');
  if(/^(?:[0-9]|12|13|14)$/.test(view)){
   destination.searchParams.set('bioFrom',view);
   const p=new URLSearchParams(location.hash.slice(1)),ref=p.get('ref');
   if(view==='3'&&p.get('panel')==='reading'){
    destination.searchParams.set('bioPanel','reading');
    if(ref&&/^[A-Za-z0-9._:/() -]{1,120}$/.test(ref))destination.searchParams.set('bioRef',ref);
   }
  }
  location.assign(destination.href);
 }
 function rememberRoute(hash,mode='pushState'){
  if(hash===location.hash)return;
  const target=location.pathname+location.search+hash;
  history[mode](history.state,'',target);
 }
 const navTrailKey='biomedAtlasTrail';
 function atlasTrail(){
  const state=history.state?.[navTrailKey];
  return Array.isArray(state)?state.filter(n=>Number.isSafeInteger(n)&&n>=0&&n<titles.length&&n!==10).slice(-20):[];
 }
 function lastAtlasParent(i){
  const chain=atlasTrail();
  const top=chain.at(-1);
  return top!==undefined&&top!==i&&(top===0||readable(top))?top:backParent(i);
 }
 function navigateSection(i){
  if(i===0){history.pushState({...history.state,[navTrailKey]:[]},'',location.pathname+location.search);return page(i);}
  const from=Number(view), hash=i===1?'#area=hospital3d':mainHash(i);
  if(i!==10&&readable(i)&&from!==i){
   const chain=atlasTrail();
   if(Number.isSafeInteger(from)&&from>=0&&from<titles.length&&from!==10)chain.push(from);
   history.pushState({...history.state,[navTrailKey]:chain.slice(-20)},'',location.pathname+location.search+hash);
  }
  return page(i);
 }
 function archiveHash(department,item){
  const q=new URLSearchParams({area:'biomedical-sections'});
  if(safeRouteKey(department))q.set('branch',department);
  if(safeRouteKey(item))q.set('item',item);
  return '#'+q.toString();
 }
 function localTool(){
  return view!=='0'&&view!=='10'&&Boolean(lesson.querySelector(':scope > :not(.bioSectionNotice)'));
 }
 const bibliography=()=>window.BIOMEDAPP_RESEARCH_LIBRARY;
 function bibliographyHash(ref){
  const p=new URLSearchParams({section:'3',panel:'reading'});
  if(ref&&bibliography()?.knows(ref))p.set('ref',ref);
  return '#'+p.toString();
 }
 async function openBibliography(ref){
  if(!bibliography()||!readable(3))return;
  rememberRoute(bibliographyHash(ref));
  if(view!=='3')await page(3);
  if(view==='3')bibliography().render(lesson,{reference:ref,focus:true});
 }

 // Consume only Atlas deep links on deliberate in-app navigation; preserve auth
 // and unknown fragments, and don't consume the URL during app initialization.
 function clearAtlasLocation(){
  const p=new URLSearchParams(location.hash.slice(1));
  if(['biomedical-sections','medical-devices','sampling-lab','prosthetics','hospital3d'].includes(p.get('area')) || p.has('device3d')||p.has('section')){
   history.replaceState(history.state,'',location.pathname+location.search);
  }
 }
 function setBackLabel(control,label){
  control.title=label;control.setAttribute('aria-label',label);
  const text=control.querySelector('span');if(text)text.textContent=label;
 }
 const sectionBack=button(q('article'),'العودة إلى الرئيسية',async()=>{
  if(localTool()){
   lesson.replaceChildren();
   if(new URLSearchParams(location.hash.slice(1)).get('panel')==='reading')rememberRoute(mainHash(3),'replaceState');
   (tiles.querySelector('[data-active]')||q('h2')).focus({preventScroll:true});
   root.scrollIntoView({block:'start'});return;
  }
  const parent=lastAtlasParent(Number(view)), chain=atlasTrail();
  if(chain.at(-1)===parent)chain.pop();else chain.length=0;
  const parentHash=parent===1?'#area=hospital3d':mainHash(parent);
  history.replaceState({...history.state,[navTrailKey]:chain},'',location.pathname+location.search+parentHash);
  await page(parent);
  q('h2').focus({preventScroll:true});
  root.scrollIntoView({block:'start'});
 },backIcon);
 sectionBack.classList.add('bioAtlasBack');sectionBack.hidden=true;
 q('h2').before(sectionBack);
 new MutationObserver(()=>{
  if(sectionBack.hidden)return;
  const label=localTool()?'العودة إلى أدوات القسم':sectionBack.dataset.parentLabel;
  if(label)setBackLabel(sectionBack,label);
 }).observe(lesson,{childList:true});
 const toggle=button(nav,'الأقسام',()=>fold(!nav.classList.contains('narrow')),'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 5H21M3 12H17M3 19H21"/></svg>');
 function fold(v){nav.classList.toggle('narrow',v);toggle.setAttribute('aria-expanded',String(!v))}
 fold(mobile());
 matchMedia('(max-width:720px)').addEventListener('change',()=>fold(mobile()));
 nav.onkeydown=e=>{if(e.key==='Escape'){fold(true);toggle.focus()}};
 const finder=document.createElement('input'),empty=document.createElement('small');
 finder.type='search';finder.className='toolFind';finder.placeholder='ابحث في أدوات هذا القسم';finder.setAttribute('aria-label',finder.placeholder);
 empty.textContent='لا توجد أدوات مطابقة';empty.hidden=true;empty.setAttribute('role','status');tiles.before(finder,empty);
 const normalize=value=>String(value).normalize('NFKD').replace(/[\u064B-\u065F\u0670ـ]/g,'').replace(/ى/g,'ي').toLowerCase().trim();
 finder.oninput=()=>{
  const words=normalize(finder.value).split(/\s+/);
  for(const b of tiles.querySelectorAll(':scope > button')){
   const label=b.getAttribute('aria-label')||b.textContent;
   const corpus=normalize([b.dataset.search||'',b.textContent,window.BiomedLanguage?.searchText(label)||label].join(' '));
   b.hidden=!words.every(w=>corpus.includes(w));
  }
  for(const label of tiles.querySelectorAll('.bioShelfLabel,.bioShelfLead'))label.hidden=![...tiles.querySelectorAll(':scope > button:not([hidden])')].some(b=>b.dataset.shelf===label.dataset.shelf);
  empty.hidden=!!tiles.querySelector('button:not([hidden])')
 };

 tiles.onclick=e=>{const b=e.target.closest('button');if(b&&tiles.contains(b)){tiles.querySelector('[data-active]')?.removeAttribute('data-active');b.dataset.active=''}};
 new MutationObserver(()=>finder.hidden=tiles.childElementCount<5).observe(tiles,{childList:true});finder.hidden=true;
 const ARCHIVE_ROUTE=14, ARCHIVE_HASH='#area=biomedical-sections';
 titles.push('القاعات الدراسية • BIOMED Classroom','موسوعة الأجهزة الطبية','مصنع الأطراف الصناعية','أقسام الطب الحياتي');
 const navSets=[
  {key:'home',label:'',ids:[0]},
  {key:'knowledge',label:'المعرفة والمراجع',ids:[14,12,3]},
  {key:'practice',label:'المختبرات والمحاكاة',ids:[2,13,1]},
  {key:'community',label:'القاعات والمشاريع والجامعات',ids:[11,5,7,6]},
  {key:'manage',label:'إدارة الموسوعة',ids:[10]},
  {key:'custom',label:'أقسام إضافية',ids:[]}
 ];
 const mainOrder=navSets.flatMap(g=>g.ids);
 paths.push('M3 4H21V16H3ZM8 20H16M12 16V20M7 8H17M7 12H13');
 paths.push('M2 4H22V17H2ZM5 11H9L11 7L14 14L16 11H20M8 21H16M12 17V21','M7 3H17L15 11H9ZM9 13H15V18L21 20V22H8Z','M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z');
 const links=titles.map((t,i)=>button(nav,t,()=>navigateSection(i),icon(i)));
 const actions=[
 [['الدعم والحقوق','SupportRightsSection']], [['ملحق تقنيات الأجهزة والأطراف','DevicesTechLimbsSection']],
 [['المختبر والمحاكاة','VirtualLabsSection']], [['مصادر المكتبة وإضافاتي المحلية','LibrarySection'],['القاموس','DictionarySection']],
 [['اختبار سريع','QuickQuizModal'],['بنك الأسئلة','QuizBank']],
 [['ملاحظاتي على هذا المتصفح','StudentNotesModal'],['مفضلاتي على هذا المتصفح','FavoritesModal']],
 [], // A/B university tools use the verified Account routes below; legacy routes excluded.
 [['معرض المشاريع والمقترحات','ProjectsSection']],[],
 [],[]];
 actions.push([],actions[1],[],[]);actions[1]=[];
 const support=actions[0].pop();links.forEach((b,i)=>b.dataset.route=i);
 const heroStart=button(newsActions,'استكشف الأقسام',()=>{
  const h=tiles.querySelector('.bioShelfLabel');if(h){h.scrollIntoView({block:'start'});h.focus({preventScroll:true})}
 },icon(14));
 const assistantTool='./scientific-assistant.html';
 const homeScientificAssistant=button(newsActions,'المساعد العلمي',()=>openAtlasTool(assistantTool),icon(3));
 homeScientificAssistant.id='homeScientificAssistant';
 const newsOwner=button(newsManageActions,'إضافة خبر',()=>{});
 newsOwner.hidden=true;
 const bulletinModule=typeof sbClient!=='undefined'&&sbClient&&window.BiomedHomeBulletins?.create({client:sbClient,host:bulletinHost,editorHost:newsAdminArea,manageHost:bulletinManageHost,addButton:newsOwner,feed:newsArea,closeTicker:()=>{if(!tickerSaving&&!tickerPending){tickerEditor.hidden=true;tickerBase=null;tickerNotice('')}}});
 async function openVerifiedBulletin(){
  if(view!=='0')await navigateSection(0);
  if(view==='0')await bulletinModule?.open();
 }
 const tickerNotice=(text)=>{
  tickerFeedback.textContent=text;tickerFeedback.hidden=!text;
 };
 async function openVerifiedTicker(){
  if(rank!=='owner'||!uid)return;
  if(!await refreshTicker({preserveDraft:true})||!tickerCanEdit){tickerNotice('تعذر تأكيد صلاحية النشر. إذا انتهت الجلسة، تحقق من حساب المالك.');return;}
  if(view!=='0')await navigateSection(0);
  if(view==='0')openTickerEditor();
 }
 function openTickerEditor(){
  if(!tickerCanEdit||!tickerRow||tickerSaving)return;
  bulletinModule?.close();
  tickerBase=tickerPending?.expected??tickerRow.revision;tickerHeading.textContent='تعديل نص شريط المستجدات';
  tickerText.value=tickerPending?.text??(tickerBase?tickerRow.text:'');
  tickerNotice(tickerPending?'الحفظ السابق غير مؤكّد. تحقّق من ظهوره قبل إعادة النشر.':'');
  tickerEditor.hidden=false;syncTickerControls();(tickerPending?tickerRecheck:tickerText).focus();
 }
 const tickerCreate=button(newsManageActions,'تحرير شريط المستجدات',()=>void openVerifiedTicker());
 const tickerRecheck=button(tickerEditor,'تحقّق من ظهور النص',()=>void verifyTicker());
 tickerRecheck.hidden=true;
 const tickerCancel=button(tickerEditor,'إلغاء',()=>{if(!tickerSaving){tickerEditor.hidden=true;tickerBase=null;tickerNotice('')}});
 function syncTickerControls(){
  tickerSubmit.disabled=tickerSaving||Boolean(tickerPending);
  tickerText.readOnly=tickerSaving||Boolean(tickerPending);
  tickerRecheck.hidden=!tickerPending;tickerRecheck.disabled=tickerSaving;
  tickerCancel.disabled=tickerSaving;
 }
 function tickerOutcome(attempt,fresh){
  if(!tickerDTO(fresh)||fresh.revision<attempt.expected)return 'unknown';
  if(fresh.revision===attempt.expected)return attempt.acknowledged||attempt.conflict?'unknown':'unchanged';
  if(fresh.revision===attempt.expected+1&&fresh.text===attempt.text)return attempt.conflict?'matchingConflict':'matches';
  return attempt.acknowledged&&fresh.revision>attempt.expected+1?'superseded':'newer';
 }
 async function verifyTicker(){
  const attempt=tickerPending;
  if(!attempt||tickerSaving)return;
  tickerSaving=true;syncTickerControls();tickerNotice('جارٍ التحقق من الشريط دون إعادة النشر…');
  try{
   const available=await refreshTicker({preserveDraft:true});
   if(tickerPending!==attempt){tickerNotice('ما تأكدت صلاحية التعديل.');return;}
   if(!available||!tickerCanEdit){tickerNotice('تعذّر تأكيد حالة النشر الآن. تقدر تتحقّق مرة ثانية دون إعادة إرسال النص.');return;}
   switch(tickerOutcome(attempt,tickerRow)){
    case 'unknown':
     tickerNotice('تعذّر تأكيد حالة النشر الآن. تقدر تتحقّق مرة ثانية دون إعادة إرسال النص.');return;
    case 'unchanged':
     tickerPending=null;tickerBase=attempt.expected;
     tickerNotice('النص ما ظهر على الخادم. تقدر تعيد المحاولة بعد التحقق.');return;
    case 'newer': case 'matchingConflict':
     tickerPending=null;tickerEditor.hidden=true;tickerBase=null;
     tickerNotice('ظهر تحديث آخر على الخادم. افتح المحرر من جديد وراجع النص قبل الحفظ.');return;
    case 'matches':
     tickerPending=null;tickerEditor.hidden=true;tickerBase=null;
     tickerNotice('تأكد ظهور النص المطلوب على الخادم.');return;
    case 'superseded':
     tickerPending=null;tickerEditor.hidden=true;tickerBase=null;
     tickerNotice('حُفظ النص، ويظهر الآن تحديث أحدث من الخادم.');return;
   }
  }finally{tickerSaving=false;syncTickerControls();}
 }
 tickerEditor.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!tickerCanEdit||tickerEditor.hidden||tickerSaving||tickerPending||tickerBase===null)return;
  const expected=tickerBase, text=tickerText.value.trim();
  if([...text].length<2||[...text].length>460||/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(text)){
   tickerNotice('اكتب نصاً واضحاً من ٢ إلى ٤٦٠ حرفاً، في سطر واحد.');return
  }
  if(!window.confirm('سيظهر هذا النص علناً لكل زائر، حتى بدون حساب. هل تؤكد النشر العام؟'))return;
  const attempt={expected,text,acknowledged:false,conflict:false};
  tickerPending=attempt;tickerSaving=true;syncTickerControls();tickerNotice('جارٍ حفظ النص…');
  try{
   const saved=await tickerRequest(tickerAPI,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({expected_revision:expected,text})});
   attempt.acknowledged=tickerDTO(saved)&&saved.revision===expected+1&&saved.text===text;
  }catch(err){
   attempt.conflict=err?.status===409;
   if(err?.status===403){
    tickerPending=null;tickerBase=null;tickerEditor.hidden=true;tickerCanEdit=false;tickerText.value='';
    refreshOwnerConsole();tickerNotice('ما تأكدت صلاحية التعديل.');
   }
  }finally{tickerSaving=false;syncTickerControls();}
  if(tickerPending===attempt)await verifyTicker();
 });
 window.addEventListener('biomed-language-change',displayTicker);
 renderHomeNews([],false,!sbClient);
 void refreshTicker();void bulletinModule?.load();
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!introHero.hidden){if(!tickerSaving)void refreshTicker({preserveDraft:true});void bulletinModule?.load();}});
 const homeLabels={1:'المدينة الطبية',2:'المختبرات الهندسية',5:'حقيبة الطالب'};
 const shelfNotes={1:'جولة تعليمية في الأقسام',11:'قاعات خاصة • محاضرات وملفات وواجبات',5:'ملاحظاتك ومفضّلاتك'};
 const homeDefault=navSets.filter(g=>['knowledge','practice','community'].includes(g.key))
  .map(g=>[g.key,[...g.ids.map(String),...(g.key==='practice'?['lab3d']:[])]]);
 let homeArrangement=null, homeLayoutEditable=false,homeLayoutEpoch=0;
 function viewHomeLayout(){
  return homeArrangement?.layout||homeDefault;
 }
 function renderDashboard(){
  tiles.replaceChildren();
  // The owner's stored order and group membership are retained; only the presentation changes.
  const arranged=window.BiomedToolVisuals?.homeGrid(viewHomeLayout(),homeDefault)||viewHomeLayout();
  for(const [group,ids] of arranged){
   const set=navSets.find(g=>g.key===group);
   if(!set)continue;
   const available=ids.filter(i=>i==='lab3d'?readable(2):i==='league'?readable(6):readable(Number(i)));
   if(!available.length)continue;
   const h=node(tiles,'h3',set.label);h.className='bioShelfLabel';h.tabIndex=-1;h.dataset.shelf=set.key;
   for(const id of available){
    if(id==='league'){
     const b=button(tiles,'دوري الجامعات',()=>{if(readable(6))openAtlasTool('./university-league.html')});
     b.prepend(artImage('./assets/section-covers/v77/university-league.svg','bioLeagueCover'));b.dataset.homeRoute='league';b.dataset.shelf=set.key;b.classList.add('bioHomeCard','bioLeagueCard');node(b,'small','المنافسات الشهرية وترتيب المواسم');continue;
    }
    if(id==='lab3d'){
     const b=button(tiles,'النمذجة ثلاثية الأبعاد',()=>openAtlasTool('./lab3d.html'));
     b.prepend(previewCover(sectionCovers.lab3d));b.dataset.homeRoute='lab3d';b.dataset.shelf=set.key;b.classList.add('bioHomeCard');node(b,'small','مجسّمات وتجارب تفاعلية');continue;
    }
    const i=Number(id),slug=i===1?'virtual-hospital':sectionArt[i],b=button(tiles,copyTitle(i,homeLabels[i]||titles[i]),()=>navigateSection(i),slug?'':icon(i));
    b.toggleAttribute('data-no-ui-translation',(copyRows.get(i)?.title!=null&&copyRows.get(i).title!==(homeLabels[i]||titles[i]))||records.some(r=>r.kind==='settings'&&r.section===String(i)&&r.state!=='trash'&&r.title&&r.title!==names[i]));
    b.dataset.homeRoute=id;b.dataset.shelf=set.key;b.classList.add('bioHomeCard');
    if(sectionCovers[i])b.prepend(previewCover(sectionCovers[i]));else if(slug)b.prepend(sectionImage(slug));
    const desc=shelfNotes[i]||homeArtDesc[i];if(desc)node(b,'small',desc);
   }
  }
  heroStart.hidden=!tiles.querySelector('button');
  renderDashboardSummary();
 }
 function renderDashboardSummary(){
  overviewStats.replaceChildren();overviewStudent.replaceChildren();
  const en=document.documentElement.lang.startsWith('en'),tr=(a,b)=>en?b:a;
  node(overviewStats,'h3',tr('إحصائيات المحتوى التعليمي','Educational content'));
  const counts=node(overviewStats,'div');counts.className='bioDashboardCounts';
  const archive=window.BIOMEDAPP_BRANCH_ENTRIES;
  const stats=[];
  if(readable(14)&&archive&&typeof archive==='object'){
   const sections=Object.values(archive).filter(Array.isArray);
   stats.push([sections.length,tr('تخصصاً','Specialties'),'folder'],[sections.reduce((n,a)=>n+a.length,0),tr('مادة علمية مضمّنة','Bundled lessons'),'book']);
  }
  if(readable(12))stats.push([catalogue().length,tr('بطاقة جهاز','Device cards'),'pulse']);
  if(readable(3)&&typeof window.BIOMEDAPP_DICTIONARY_V31?.bundled==='function')stats.push([window.BIOMEDAPP_DICTIONARY_V31.bundled().length,tr('مصطلحاً علمياً','Scientific terms'),'dictionary']);
  for(const [count,label,kind] of stats){if(!Number.isSafeInteger(count)||count<0)continue;const cell=node(counts,'div');cell.innerHTML=window.BiomedToolVisuals?.icon(kind)||'';const value=node(cell,'strong',String(count));value.setAttribute('data-no-ui-translation','');node(cell,'small',label);}
  overviewStats.hidden=!counts.childElementCount;
  node(overviewStudent,'h3',tr('أدوات الطالب','Student tools'));
  const student=node(overviewStudent,'div');student.className='bioDashboardStudentGrid';
  const launch=async(route,legacy)=>{if(!readable(route))return;await navigateSection(route);if(String(route)===view&&legacy){tiles.querySelector('[data-legacy="'+legacy+'"]')?.click();}};
  const shortcut=(route,label,kind,legacy)=>{if(!readable(route))return;const b=button(student,label,()=>void launch(route,legacy),window.BiomedToolVisuals?.icon(kind)||icon(route));b.dataset.dashboardShortcut=kind;};
  shortcut(5,tr('حقيبة الطالب','Student bag'),'bag');
  shortcut(5,tr('ملاحظاتي','My notes'),'note','StudentNotesModal');
  shortcut(5,tr('مفضلاتي','Favorites'),'bookmark','FavoritesModal');
  shortcut(3,tr('القاموس الطبي','Medical glossary'),'dictionary','DictionarySection');
  shortcut(4,tr('اختبار سريع','Quick quiz'),'quiz','QuickQuizModal');
  if(readable(6))button(student,tr('التحديات الأسبوعية','Weekly challenges'),()=>location.assign('./weekly-exams.html'),window.BiomedToolVisuals?.icon('trophy')||icon(6));
  overviewStudent.hidden=!student.childElementCount;
 }
 window.addEventListener('biomed-language-change',()=>{if(view==='0')renderDashboardSummary();});
 async function layoutRequest(data,history=false){
  const cmd=data?{kind:'layout',op:'save',revision:data.revision,layout:data.layout}:{kind:'layout',op:history?'history':'read'};
  return ownerSettingsRpc(cmd);
 }
 function normalizeHomeLayout(data){
  if(!Number.isSafeInteger(data?.revision)||data.revision<0||!Array.isArray(data.layout)||data.layout.length!==homeDefault.length)throw Error();
  const expected=new Map(homeDefault),seen=new Set();
  for(const [group,ids] of data.layout){
   const allowed=expected.get(group);
   if(!allowed||seen.has(group)||!Array.isArray(ids)||ids.length!==allowed.length||new Set(ids).size!==allowed.length||!ids.every(id=>allowed.includes(id)))throw Error();
   seen.add(group);
  }
  return data;
 }
 async function loadHomeLayout(){
  if(!sbClient)return;
  const epoch=++homeLayoutEpoch;
  try{
   const fresh=normalizeHomeLayout(await layoutRequest());if(epoch!==homeLayoutEpoch)return;homeArrangement=fresh;
   homeLayoutEditable=homeArrangement.editable===true;
   if(view==='0')renderDashboard();
  }catch{if(epoch===homeLayoutEpoch)homeLayoutEditable=false}
  refreshLayoutControl();
 }
 function refreshLayoutControl(){
  refreshOwnerConsole();
  if(view!=='0'||!homeLayoutEditable||!sbClient){homeLayoutPanel.hidden=true;homeLayoutPanel.replaceChildren()}
 }
 function openHomeLayout(){
  if(!homeLayoutEditable||view!=='0')return;
  if(!homeLayoutPanel.hidden){homeLayoutPanel.hidden=true;homeLayoutPanel.replaceChildren();return}
  homeLayoutPanel.hidden=false;homeLayoutPanel.replaceChildren();
  let draft=structuredClone(viewHomeLayout()), pending=false,loading=false;
  const baseline=homeArrangement?.revision??0;
  const heading=node(homeLayoutPanel,'h3','ترتيب أزرار الرئيسية');heading.tabIndex=-1;
  button(homeLayoutPanel,'أغلق محرر الترتيب',()=>{
   homeLayoutPanel.hidden=true;homeLayoutPanel.replaceChildren();ownerConsoleButton.focus({preventScroll:true});
  });
  node(homeLayoutPanel,'p','حرّك مجموعات الأقسام أو الأزرار داخل كل مجموعة. يحفظ الخادم إصداراً جديداً من ترتيب البطاقات.');
  const list=node(homeLayoutPanel,'div'),controls=node(homeLayoutPanel,'div');
  const save=button(controls,'احفظ الترتيب',commit);
  const restore=button(controls,'ارجع للترتيب الأصلي',()=>{draft=structuredClone(homeDefault);draw();status.textContent='هذا الترتيب الأصلي، اضغط احفظ الترتيب لتطبيقه.'});
  const previous=button(controls,'اعرض ترتيبات الرئيسية السابقة',loadPrevious);previous.hidden=baseline<2;
  const status=node(homeLayoutPanel,'p');status.setAttribute('role','status');
  const snapshots=node(homeLayoutPanel,'div');snapshots.hidden=true;
  const active=()=>heading.isConnected&&view==='0'&&homeLayoutEditable&&!homeLayoutPanel.hidden;
  function setBusy(busy){save.disabled=restore.disabled=previous.disabled=busy;}
  async function loadPrevious(){
   if(pending||loading||!active())return;
   if(!snapshots.hidden){snapshots.hidden=true;return;}
   loading=true;setBusy(true);
   status.textContent='جارٍ قراءة ترتيبات الرئيسية السابقة…';
   try{
    const reply=await layoutRequest(undefined,true);
    if(!active())return;
    if(!Number.isSafeInteger(reply?.revision)||reply.revision<0)throw Error();
    if(reply.revision!==baseline){
     status.textContent='الترتيب تغيّر من صفحة ثانية. أغلق الأداة وافتحها مرة ثانية.';
     controls.hidden=true;snapshots.hidden=true;list.hidden=true;
     await loadHomeLayout();return;
    }
    if(!Array.isArray(reply.rows)||reply.rows.length>30)throw Error();
    const rows=reply.rows.map(normalizeHomeLayout);
    if(rows.some((r,i)=>r.revision<=0||r.revision>=(i?rows[i-1].revision:baseline)))throw Error();
    snapshots.replaceChildren();
    node(snapshots,'h4','ترتيبات الرئيسية السابقة');
    if(!rows.length)node(snapshots,'p','ماكو ترتيبات سابقة محفوظة.');
    for(const row of rows)button(snapshots,'معاينة الترتيب رقم '+row.revision,()=>{
     if(pending||loading||!active()||controls.hidden)return;
     draft=structuredClone(row.layout);draw();snapshots.hidden=true;
     status.textContent='هذا ترتيب سابق للمعاينة. اضغط احفظ الترتيب إذا تريد تطبّقه.';
     save.focus({preventScroll:true});
    });
    status.textContent='اختَر ترتيباً سابقاً للمعاينة. ما تغير ترتيب الموقع.';
    snapshots.hidden=false;
   }catch(error){
    if(!active())return;
    if(error?.status===403){homeLayoutEditable=false;refreshLayoutControl();return;}
    status.textContent='تعذّر تحميل الترتيبات السابقة. ترتيب الموقع ما تغيّر.';
   }finally{loading=false;setBusy(false);}
  }
  const swap=(array,x,y)=>{[array[x],array[y]]=[array[y],array[x]]};
  function move(c,label,at,arr,focusKey){
   for(const [delta,arrow,verb] of [[-1,'↑','قدّم'],[1,'↓','أخّر']]){
    const ans=button(c,arrow,()=>{
      if(pending||loading||!active()||controls.hidden)return;
      swap(arr,at,at+delta);draw();
      const next=[...list.querySelectorAll('button')].find(b=>b.dataset.layoutKey===focusKey+delta&&!b.disabled);
      (next||list.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
    });
    ans.setAttribute('aria-label',verb+' '+label);ans.title=verb+' '+label;
    ans.dataset.layoutKey=focusKey+delta;ans.disabled=pending||at+delta<0||at+delta>=arr.length;
   }
  }
  function draw(){
   list.replaceChildren();
   draft.forEach(([group,ids],gi)=>{
    const part=node(list,'section');part.className='info-box';
    const label=navSets.find(x=>x.key===group)?.label||group;
    node(part,'h4',label);move(part,'مجموعة '+label,gi,draft,group);
    const items=node(part,'ol');
    ids.forEach((id,n)=>{
     const name=id==='lab3d'?'النمذجة ثلاثية الأبعاد':copyTitle(Number(id),homeLabels[id]||titles[id]);
     const item=node(items,'li');node(item,'span',name+' ');move(item,name,n,ids,group+'-'+id+'-');
    });
   });
  }
  async function commit(){
   if(pending||loading||!active()||controls.hidden)return;
   const payload={layout:structuredClone(draft),revision:baseline};pending=true;setBusy(true);snapshots.hidden=true;draw();
   status.textContent='جارٍ الحفظ والتحقق…';
   try{await layoutRequest(payload)}catch{}
   try{
    const fresh=normalizeHomeLayout(await layoutRequest());homeArrangement=fresh;homeLayoutEditable=fresh.editable===true;
    if(view==='0')renderDashboard();
    refreshLayoutControl();if(!heading.isConnected)return;
    if(fresh.revision===baseline+1&&JSON.stringify(fresh.layout)===JSON.stringify(payload.layout)){
     status.textContent='انحفظ الترتيب في المعاينة.';list.hidden=true;controls.hidden=true;
    }else if(fresh.revision!==baseline){
     status.textContent='الترتيب تغيّر من صفحة ثانية. أغلق الأداة وافتحها مرة ثانية.';controls.hidden=true;
    }else status.textContent='ما تأكد الحفظ. تقدر تعيد المحاولة.';
   }catch{if(heading.isConnected)status.textContent='ما قدرت أقرأ نتيجة الحفظ. حدّث الصفحة قبل إعادة المحاولة.';controls.hidden=true}
   finally{pending=false;setBusy(false);if(heading.isConnected)draw()}
  }
  draw();heading.focus({preventScroll:true});
 }
  function show(html){lesson.innerHTML=html;lesson.scrollIntoView({block:'nearest'})}
 function card(label,fn){const visuals=window.BiomedToolVisuals,p=visuals?.profile(label,Number(view));const b=button(tiles,label,fn,p?visuals.icon(p.icon):icon(Number(view)||0));return visuals?visuals.apply(b,label,Number(view)):b;}
 function check(title,items,key){
  show('<h3>'+title+'</h3><p>تُحفظ علاماتي على هذا الجهاز</p>');
  items.forEach((s,i)=>{
   const row=document.createElement('label'),box=document.createElement('input');
   box.type='checkbox';row.style.display='block';row.append(box,' '+s);lesson.append(row);
   const k='biomed.atlas.'+key+i;
   try{box.checked=localStorage.getItem(k)==='1'}catch{}
   box.onchange=()=>{try{localStorage.setItem(k,box.checked?'1':'0')}catch{row.append(' — تعذر الحفظ')}}
  })
 }
 function safe(value){const holder=document.createElement('span');holder.textContent=value;return holder.innerHTML}
 function readable(id){
  if(id===ARCHIVE_ROUTE&&!archiveGrid)return false;
  const k=String(id);
  if(id===10)return adminReadable();
  if(!id)return true;
  const state=records.find(r=>r.kind==='settings'&&r.section===k&&r.state==='published')?.meta.availability;
  return has(k,'view')&&!hidden.includes(k)&&(!state||state==='متاح'||rank==='owner')
 }
 window.biomedQuizCanReadArchive=()=>readable(ARCHIVE_ROUTE);
 function catalogue(){
  const result=devices.map(d=>({d}));
  const seen=new Set();
  // Bundled public device cards belong to each entry route. Server rows stay under their existing section-1 authorization.
  const edits=records.filter(x=>readable(1)&&x.section==='1'&&x.kind==='جهاز'&&x.state==='published')
   .sort((a,b)=>String(b.updated_at||'').localeCompare(String(a.updated_at||'')));
  for(const row of edits){
   const m=row.meta||{};
   const d=[m.department,row.title,row.body,m.parts,m.task,m.fault,m.yes,m.no];
   if(!d.every(x=>typeof x==='string'&&x.trim()))continue;
   if(Number.isInteger(m.base)&&devices[m.base]){
    if(!seen.has(m.base))result[m.base]={d,row};
    seen.add(m.base)
   }else result.push({d,row})
  }
  return result
 }
 function deviceFavoriteEntry(d,row){
  const base=Number.isInteger(row?.meta?.base)&&devices[row.meta.base]?row.meta.base:devices.indexOf(d);
  const id=base>=0?window.BiomedFavoriteIdentity?.id('device','b',base):row?.id?window.BiomedFavoriteIdentity?.id('device','r',row.id):null;
  return id?{id,title:d[1],type:'جهاز طبي'}:null;
 }
 function resolveFavorite(id){
  const identity=window.BiomedFavoriteIdentity;
  if(!identity?.typed(id))return null;
  const target=identity.section(id);
  if(!readable(target))return null;
  if(target===12){
   const entry=catalogue().find(({d,row})=>deviceFavoriteEntry(d,row)?.id===id);
   return entry?{...entry,id,title:entry.d[1],section:12,shareable:true}:null;
  }
  const store=typeof loadStore==='function'?loadStore():null;
  if(target===14&&store){
   for(const dept of biomedArchiveDepartments(store))for(const item of biomedArchiveEntries(store,dept.key)){
    if(identity.id('archive',dept.key,item.id)!==id)continue;
    const shareable=[...(window.BIOMEDAPP_BRANCH_ENTRIES?.[dept.key]||[]),...(typeof SEED_DATA!=="undefined"?SEED_DATA.items?.[dept.key]||[]:[])].some(x=>x.id===item.id&&x.title===item.title);
    return {id,title:item.title,section:14,dept:dept.key,item,shareable};
   }
  }
  if(target===3&&id.startsWith('term:')&&store){
   const list=window.BIOMEDAPP_DICTIONARY_V31?.merge(store.dictionary)||store.dictionary||[];
   const term=list.find(t=>identity.id('term',t.id)===id);
   const shareable=!!window.BIOMEDAPP_DICTIONARY_V31?.bundled?.().some(t=>identity.id('term',t.id)===id&&t.en===term?.en&&t.ar===term?.ar);
   return term?{id,title:term.en+' ('+term.ar+')',section:3,term,shareable}:null;
  }
  if(target===3){
   const reference=bibliography()?.resolveFavorite?.(id);
   if(reference)return {...reference,section:3,shareable:true};
   const library=(store?.library||[]).find(x=>x?.id&&identity.id('library',x.id)===id);
   if(library)return {id,title:library.title,section:3,library,shareable:false};
  }
  return null;
 }
 window.biomedResolveFavorite=resolveFavorite;
 window.biomedOpenFavorite=async function(id){
  const favorite=resolveFavorite(id);if(!favorite)return false;
  if(home.style.display==='none')resetHome(false,window);
  const expected=revision+1;
  await page(favorite.section);
  if(revision!==expected||view!==String(favorite.section)||!readable(favorite.section))return false;
  const current=resolveFavorite(id);if(!current)return false;
  if(current.d)device(current.d,current.row);
  else if(current.item){window.jumpToDevice(current.dept,current.item.id);if(String(activeItemId)!==String(current.item.id))return false;}
  else if(current.term)runLegacyAction(3,'DictionarySection',{query:current.term.en,favoriteId:id});
  else if(current.library){
   runLegacyAction(3,'LibrarySection');
   const exact=[...document.querySelectorAll('#libraryListBox [data-biomed-favorite]')].find(b=>b.dataset.biomedFavorite===id);
   if(!exact)return false;
   exact.focus({preventScroll:true});exact.scrollIntoView({block:'nearest'});
  }else if(current.pdf||current.reference)bibliography()?.render(lesson,{reference:current.reference,pdf:current.pdf,focus:true});
  else return false;
  rememberRoute('#'+new URLSearchParams({section:String(current.section),favorite:id}),'replaceState');
  return true;
 };
 const archiveGrid=document.getElementById('departmentsGrid');
 const archivePane=document.createElement('section');archivePane.id='bioArchive';archivePane.hidden=true;
 const archiveHeading=node(archivePane,'h3','أرشيف الموضوعات حسب التصنيف العلمي');
 archiveHeading.id='bioArchiveHeading';archiveHeading.tabIndex=-1;archivePane.setAttribute('aria-labelledby',archiveHeading.id);
 node(archivePane,'p','اختر قسماً لعرض موضوعاته. أعداد الأرشيف منفصلة عن عدد بطاقات الأجهزة في الفهرس.');
 function setArchive(focus=false){
  const allowed=view===String(ARCHIVE_ROUTE)&&readable(ARCHIVE_ROUTE);
  archivePane.hidden=!allowed;
  if(allowed&&archiveGrid?.dataset.language!==document.documentElement.lang&&typeof renderDepartmentsGrid==='function')renderDepartmentsGrid();
  if(allowed&&focus)archiveHeading.focus();
 }
 const branchBar=document.querySelector('#branchSection .branch-bar');
 const archiveBack=branchBar&&button(branchBar,'العودة إلى أقسام الطب الحياتي',async()=>{
  if(!readable(ARCHIVE_ROUTE)){window.goHome();return}
  rememberRoute(ARCHIVE_HASH,'replaceState');resetHome(false,window);await page(ARCHIVE_ROUTE);setArchive(true)
 },backIcon);
 if(archiveBack){archiveBack.id='bioArchiveReturn';archiveBack.classList.add('themed-btn');archiveBack.hidden=true;}
 if(archiveGrid){
  tiles.before(archivePane);archivePane.append(archiveGrid);archiveGrid.style.removeProperty('display');
  archiveGrid.addEventListener('click',e=>{
   if(archiveBack&&e.target.closest('.dept-card'))archiveBack.hidden=archivePane.hidden||view!==String(ARCHIVE_ROUTE)||!readable(ARCHIVE_ROUTE)
  },true)
 }
 // Preserve the archive's parent and selected item in the same site's history.
 const legacyOpenDepartment=window.openDepartment,legacyOpenItem=window.openItemDetail,legacyBackItem=window.backToBranchFromDetail;
 function activeArchive(){return view===String(ARCHIVE_ROUTE)&&readable(ARCHIVE_ROUTE)}
 if(typeof legacyOpenDepartment==='function')window.openDepartment=function(key){
  const ret=legacyOpenDepartment.apply(this,arguments);
  if(activeArchive()&&safeRouteKey(key)&&activeDeptKey===key){
   rememberRoute(archiveHash(key));if(archiveBack)archiveBack.hidden=false;
  }
  return ret;
 };
 if(typeof legacyOpenItem==='function')window.openItemDetail=function(id){
  const ret=legacyOpenItem.apply(this,arguments);
  if(activeArchive()&&safeRouteKey(activeDeptKey)&&safeRouteKey(String(id))&&String(activeItemId)===String(id))rememberRoute(archiveHash(activeDeptKey,String(id)));
  return ret;
 };
 if(typeof legacyBackItem==='function')window.backToBranchFromDetail=function(){
  const ret=legacyBackItem.apply(this,arguments);
  if(activeArchive()&&safeRouteKey(activeDeptKey))rememberRoute(archiveHash(activeDeptKey),'replaceState');
  return ret;
 };
 const searchBox=document.createElement('section');searchBox.id='atlasSearch';root.before(searchBox);
 const query=node(searchBox,'input');query.type='search';query.placeholder='ابحث عن قسم أو جهاز أو مصطلح';
 query.setAttribute('aria-label',query.placeholder);
 const results=node(searchBox,'div');results.setAttribute('aria-live','polite');
 function clearResults(){query.value='';results.replaceChildren()}
 query.onkeydown=e=>{if(e.key==='Escape')clearResults();if(e.key==='Enter')results.querySelector('button')?.click()};
 query.oninput=()=>{
  results.replaceChildren();const key=normalize(query.value);if(!key)return;
  const words=key.split(/\s+/),seen=new Set();
  const match=(title,body,open,identity=title)=>{
   const id=normalize(identity),english=window.BiomedLanguage?.searchText(title)||title,corpus=normalize(title+' '+body+' '+english);
   if(!id||seen.has(id)||!words.every(w=>corpus.includes(w)))return false;
   seen.add(id);button(results,title,open);return true
  };
  for(const i of mainOrder){
   if(!readable(i))continue;
   match(titles[i],descriptions[i],()=>navigateSection(i));
   for(const [label,fn] of actions[i])match(label,titles[i],async()=>{
    await page(i);const el=[...tiles.querySelectorAll('button')].find(b=>b.dataset.legacy===fn||b.title===label);
    if(el)el.click()
   })
  }
  if(readable(12))for(const {d,row} of catalogue()){
   const entry=deviceFavoriteEntry(d,row),alternate=window.BiomedAtlasDeviceEN?.translate(d,Boolean(row));
   if(entry)match(d[1]+' • '+ward(d[0]),[...d.slice(0,5),...(alternate||[]).slice(0,5)].join(' '),()=>window.biomedOpenFavorite(entry.id),entry.id)
  }
  if(readable(7))briefs.forEach(([name,goal],i)=>match(name,goal,async()=>{
   await page(7);if(view!=='7')return;workshop();const pick=lesson.querySelector('select');pick.selectedIndex=i;pick.onchange()
  }));
  if(readable(3))sources.forEach(([title],i)=>match(title,'مرجع علمي',async()=>{
   await page(3);if(view!=='3')return;show('<h3>المراجع العلمية</h3>');cite(lesson,i)
  }));
  // Preserve the local encyclopedia, dictionary and project search in the single search box.
  const store=typeof loadStore==='function'?loadStore():null;
  if(store){
   if(readable(ARCHIVE_ROUTE)&&typeof window.jumpToDevice==='function'){
    for(const d of biomedArchiveDepartments(store))for(const item of biomedArchiveEntries(store,d.key)){
     if(!item?.id||!item?.title)continue;
     const id=window.BiomedFavoriteIdentity?.id('archive',d.key,item.id);
     const parts=(Array.isArray(item.parts)?item.parts:[]).map(p=>[p?.name,p?.role].join(' ')).join(' ');
     const translated=typeof biomedArchiveTranslation==='function'?biomedArchiveTranslation(d.key,item):null;
     if(id)match(item.title+' • '+d.title,[item.enTitle,item.acronym,item.subBranch,item.description,item.physics,item.publishedByUni,item.relatedTerms,item.source,parts,...Object.values(translated||{}).filter(v=>typeof v==='string')].join(' '),()=>window.biomedOpenFavorite(id),id);
    }
   }
   if(readable(3)&&typeof window.openDictionarySection==='function'){
    for(const t of (window.BIOMEDAPP_DICTIONARY_V31?.merge(store.dictionary)||store.dictionary||[])){
     if(!t?.en||!t.id)continue;
     const id=window.BiomedFavoriteIdentity?.id('term',t.id);
     if(id)match(t.en+' — '+(t.ar||''),[t.def,t.example,t.enDef,t.enExample,'مصطلح علمي'].join(' '),()=>window.biomedOpenFavorite(id),id);
    }
    for(const entry of bibliography()?.favoriteItems?.()||[]){
     match(entry.title,[entry.titleEn,entry.body].join(' '),()=>window.biomedOpenFavorite(entry.id),entry.id);
    }
   }
   let shown=0;
   if(readable(7)&&typeof window.openProjectsSection==='function'){
    for(const p of (Array.isArray(store.projects)?store.projects:[])){
     if(shown>=8||!p?.title)continue;
     if(match(p.title,[p.author,p.uni,p.publishedByUni,p.problem,p.tools,'مشروع طلابي'].join(' '),async()=>{clearResults();await page(7);if(view==='7'&&readable(7))runLegacyAction(7,'ProjectsSection',{id:p.id,title:p.title})},'project:'+String(p.id||p.title)))shown++;
    }
   }
  }
  if(!results.childElementCount)node(results,'p','لم نجد نتيجة مطابقة')
 };
 const drawer=document.querySelector('#drawerBackdrop .drawer');
 if(drawer){
  const head=drawer.querySelector('.drawer-head'),legacy=drawer.querySelector('.drawer-items');
  const routes=document.createElement('nav');routes.id='mainRoutes';routes.setAttribute('aria-label','أقسام الموسوعة');
  head.after(routes);
  if(legacy){
   const duplicates=new Map([['goHome()',0],['openLibrarySection()',3],['openProjectsSection()',7]]);
   const duplicateRank=legacy.querySelector('#requestRankBtn');
   if(duplicateRank)duplicateRank.classList.add('atlas-routed');
   legacy.querySelectorAll('button[onclick]').forEach(b=>{
    const route=duplicates.get(b.getAttribute('onclick').trim());
    if(route!==undefined)b.dataset.legacyAlias=route;
   })
  }
  legacy?.querySelector('#drawerScientificAssistant')?.addEventListener('click',event=>{
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   event.preventDefault();openAtlasTool(assistantTool);
  });
  // Preserve actual legacy controls (IDs, handlers and permission attributes).
  // A presentation group never grants a role or changes server permissions.
  const drawerGroups=new Map();
  const drawerLabels=[
   ['science','الموسوعة العلمية'],['training','التدريب والمحاكاة'],
   ['universities','شبكة الجامعات'],['student','حقيبة الطالب'],
   ['account','الحساب والإعدادات'],['preview','القراءة والأدوات المحلية'],
   ['admin','إدارة الموسوعة']
  ];
  const routeGroup=i=>[1,2,13].includes(i)?'training':[6,7,11].includes(i)?'universities':[5,4,8].includes(i)?'student':i===10?'admin':'science';
  const legacyGroup=(el,source)=>{
   const action=el.getAttribute('onclick')||'',href=el.getAttribute('href')||'';
   
   if(source==='management')return 'admin';
   if(source==='prefs'||source==='account')return action.includes('university-entry')||action.includes('university-rank-entry')?'universities': 'account';
   if(source==='student')return 'student';
   if(action.includes('Universit')||action.includes('Projects'))return 'universities';
   if(action.includes('VirtualLabs')||href.includes('lab3d')||href.includes('prosthetics'))return 'training';
   return 'science';
  };
  if(legacy)legacy.prepend(routes);
  for(const [key,label] of drawerLabels){
   const details=node(routes,'details');details.className='bioDrawerDisclosure';details.dataset.group=key;
   const summary=node(details,'summary',label);summary.id='bioDrawer-'+key;
   const body=node(details,'div');body.className='bioDrawerBody';details.open=key==='science';
   drawerGroups.set(key,{details,body});
  }
  const visibleControl=el=>!el.hidden&&!el.classList.contains('atlas-routed')&&el.style.display!=='none'&&getComputedStyle(el).display!=='none';
  const updateDrawerVisibility=()=>{
   for(const {details,body} of drawerGroups.values()){const hide=![...body.querySelectorAll('button,a')].some(visibleControl);if(details.hidden!==hide)details.hidden=hide;}
  };
  const moveLegacy=()=>{
   for(const group of legacy?.querySelectorAll('.drawer-group')||[]){
    for(const el of [...group.querySelectorAll(':scope > button,:scope > a,:scope > span')]){
     if(el.tagName==='SPAN'){drawerGroups.get('admin').body.append(el);continue;}
     drawerGroups.get(legacyGroup(el,group.dataset.drawerGroup)).body.append(el);
    }
   }
  };
  // One canonical JSON import tool, with the same section selector for every subject.
  const localTools=drawerGroups.get('preview').body;
  button(localTools,'استيراد حزمة علمية محلية (JSON) — أداة متقدمة',()=>{window.closeBox('drawerBackdrop');openAtlasTool('./science-preview.html')});
  button(localTools,'القراءة التعليمية دون إنترنت',()=>{window.closeBox('drawerBackdrop');location.assign('./offline-education.html?bioLang='+(document.documentElement.lang==='en'?'en':'ar'))});
  const oldOpen=window.openDrawer;
  const rebuild=()=>{
   moveLegacy();
   routes.querySelectorAll('[data-drawer-route-copy]').forEach(el=>el.remove());
   for(const b of nav.children){
    if(b===toggle||b.hidden||b.style.display==='none'||b.tagName!=='BUTTON')continue;
    const copy=b.cloneNode(true);window.BiomedLanguage?.originalClone(b,copy);copy.removeAttribute('style');copy.removeAttribute('id');
    copy.dataset.drawerRouteCopy='';
    copy.onclick=()=>{
     window.closeBox('drawerBackdrop');
     if(!home.getClientRects().length)window.goHome();
     b.click();root.scrollIntoView({block:'start'});q('h2').tabIndex=-1;q('h2').focus({preventScroll:true})
    };
    const group=drawerGroups.get(routeGroup(b.dataset.route===undefined?-1:Number(b.dataset.route)));
    // Keep route order from the existing authorized nav, before legacy actions.
    const firstLegacy=[...group.body.children].find(child=>!child.hasAttribute('data-drawer-route-copy'));
    group.body.insertBefore(copy,firstLegacy||null);
   }
   if(readable(2)){
    const model=button(drawerGroups.get('training').body,'النمذجة ثلاثية الأبعاد',()=>{window.closeBox('drawerBackdrop');openAtlasTool('./lab3d.html')},icon(2));
    model.dataset.drawerRouteCopy='';
   }
   for(const alias of legacy?.querySelectorAll('[data-legacy-alias]')||[]){
    alias.classList.toggle('atlas-routed',!!routes.querySelector('[data-route="'+alias.dataset.legacyAlias+'"]'));
   }
   reconcileDrawerGroups(legacy);
   // Owner button is shown only when the original server-backed entry is visible.
   if(typeof ownerConsoleButton!=='undefined'&&!ownerConsoleButton.hidden){
    const copy=button(drawerGroups.get('admin').body,'لوحة تحكم المالك',()=>{window.closeBox('drawerBackdrop');ownerConsoleButton.click()});
    copy.dataset.drawerRouteCopy='';copy.dataset.ownerConsoleCopy='';
   }
   updateDrawerVisibility();
  };
  window.openDrawer=function(...args){rebuild();oldOpen.apply(this,args);drawer.scrollTop=0;routes.querySelector('details:not([hidden]) > summary')?.focus({preventScroll:true})};
  new MutationObserver(()=>{if(drawer.closest('.open'))rebuild()}).observe(nav,{childList:true,attributes:true,subtree:true,attributeFilter:['style','aria-current']});
  new MutationObserver(()=>{if(drawer.closest('.open'))updateDrawerVisibility()}).observe(routes,{attributes:true,subtree:true,attributeFilter:['style','class','hidden']});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.closest('.open')){window.closeBox('drawerBackdrop');document.querySelector('.menu-btn')?.focus()}})
 }

 // Independent ward exercises use invented digital evidence only; no patient data, settings, or field service instructions.
 const wardCases=new Map([
  ['الطوارئ',['قناة العرض الغائبة','سجّل مولّد الاختبار ثلاث موجات افتراضية. ملف القياس المحفوظ يحوي القنوات الثلاث، لكن واجهة العرض تعرض الأولى والثالثة فقط.','أقارن ربط القناة الثانية بواجهة العرض','أفترض أن المولّد لم ينتج القناة الثانية','وجود القناة في الملف يدعم فحص الربط بين السجل والعرض أولاً، ولا يثبت سبباً مادياً.']],
  ['العمليات',['إنذار ظاهر بلا صوت','محاكي محطة العمليات يعرض حدث الإنذار ويسجّله في وقت واحد. سجل خرج الصوت الافتراضي لا يحوي الحدث.','أقارن سجل الحدث مع خرج الصوت الافتراضي','أعامل غياب الصوت كدليل على غياب الحدث','الحدث مثبت في سجل المحاكي. غياب تمثيله الصوتي مسار آخر للفحص في النموذج.']],
  ['العناية المركزة',['طابع زمني غير متطابق','أعاد المحاكي تشغيل الملف نفسه على لوحتين. تطابقت العينات، لكن طوابع اللوحة الثانية تقدّمت خمس ثوانٍ في كامل السجل.','أقارن طريقة تحويل المرجع الزمني في اللوحتين','أستنتج أن قيم العينات تغيرت','الإزاحة موجودة في الطوابع لا القيم، لذلك المقارنة الأولى تُعنى بالوقت.']],
  ['التصوير الطبي',['تباين العرض والبيانات الخام','عرضت محطتان ملف مجسم تدريبي واحداً. تطابقت مصفوفة البكسلات الخام، لكن التباين المرئي اختلف.','أقارن تحويل السطوع والتباين في العرض','أستنتج أن ملف البيانات الخام تبدّل','القيم الخام متطابقة في السيناريو؛ اختلاف تحويل العرض تفسير يستحق الفحص أولاً.']],
  ['المختبرات الطبية',['أعمدة تغيّرت عند التصدير','سجل عينات صناعية من عشرة صفوف يطابق الشاشة. بعد التصدير ظهر عنوان العمود B فوق قيم العمود C.','أقارن أسماء الحقول وترتيبها عند التصدير','أعتبر كل قراءة في سجل العينات خاطئة','المشكلة تظهر عند التصدير، لذلك افحص ارتباط العناوين بالحقول قبل اتهام القياس.']],
  ['غسيل الكلى',['مرجع وإشارة بوحدتين افتراضيتين','شاشة تدريب رقمية تعرض قيمة بواحدة مختبرية، وملف المحاكي يحمل القيمة نفسها بعد التحويل إلى وحدة أصغر. الأعداد وحدها مختلفة.','أوحّد وحدة المقارنة قبل تقييم الفرق','أعلن وجود اختلاف في القياس من الأعداد فقط','قد يختلف الرقم عند تمثيل الكمية نفسها بوحدتين؛ لا تقارن قيمتين قبل توحيد المرجع.']],
  ['ورشة الهندسة الطبية',['معرّف ثابت بعد النقل','سجل الجرد الافتراضي يضم عنصراً واحداً بمعرّف ثابت، موثقاً في حدثين: كان في المختبر ثم ظهر في الورشة.','أربط الحدثين بالأصل نفسه وأحفظ التاريخ','أعد الحدثين أصلين مستقلين','معرّف العنصر واحد؛ الحدثان يمثلان تغيير الموقع، لا وجود عنصرين.']],
  ['التأهيل',['إزاحة مرئية في الرسم','تغيّر موضع علامة في فيديو محاكى بعد تبديل زاوية الكاميرا الافتراضية، بينما ظلت إحداثيات العلامة في المشهد نفسه.','أفرّق بين إسقاط الصورة وحركة العلامة في المشهد','أعد تغير البكسل دليلاً على حركة العلامة نفسها','موضع الإسقاط قد يتغير دون حركة داخل المشهد. هذا مثال هندسي لا يقيس أداء شخص.']]
 ]);
 function renderWardCase(target,unit){
  const entry=wardCases.get(unit);if(!entry)return;
  const [title,evidence,right,wrong,why]=entry;
  const box=node(target,'section');box.dataset.wardExercise=unit;
  node(box,'h4','تحليل دليل افتراضي: '+title);
  node(box,'p','تمرين هندسي ببيانات خيالية، لا يوجّه إلى تشخيص طبي أو تشغيل جهاز حقيقي. لا تُسجّل درجة أو تقدّم لهذا التمرين.');
  node(box,'p',evidence);
  node(box,'p','ما الخطوة التحليلية الأولى التي يدعمها هذا الدليل؟');
  const choices=node(box,'div');choices.className='tiles';
  const result=node(box,'output');result.setAttribute('aria-live','polite');
  const answer=(label,ok)=>button(choices,label,()=>{
   result.textContent=ok?'استنتاج مدعوم: '+why:'لا يدعم الدليل هذا الاستنتاج. قارن موضع ظهور الفرق في السجل ثم أعد المحاولة.';
   result.dataset.outcome=ok?'supported':'retry';
  });
  const wrongFirst=[...wardCases.keys()].indexOf(unit)%2===0;
  if(wrongFirst)answer(wrong,false);
  answer(right,true);
  if(!wrongFirst)answer(wrong,false);
  const reset=button(box,'إعادة التمرين',()=>{result.textContent='';delete result.dataset.outcome;choices.querySelector('button').focus()});
  reset.type='button';
  cite(box,16);
 }
 // Presentation-only groups for the City landing page. The virtual building and the source catalog keep their own structure.
 function medicalCityWardGroups(items){
  const suggested=['الطوارئ','العناية المركزة','العمليات','القلب','التصوير الطبي','المختبرات الطبية','غسيل الكلى','حديثو الولادة','التأهيل','التعقيم','ورشة الهندسة الطبية'];
  const sort=new Intl.Collator('ar');
  const groups=new Map();
  for(const item of items){
   const name=String(item.d?.[0]??'').trim();
   const section=name==='الأشعة'?'التصوير الطبي':name||'أجهزة غير مصنفة';
   if(!groups.has(section))groups.set(section,[]);
   groups.get(section).push(item);
  }
  const order=label=>{const i=suggested.indexOf(label);return i<0?suggested.length:i;};
  return [...groups.entries()].sort(([a],[b])=>order(a)-order(b)||sort.compare(a,b));
 }
 function renderMedicalCityCards(){
  const link=(section,title,summary,action)=>{
   const b=card(title,action);
   b.dataset.cityGroup=section;
   if(summary){
    const detail=node(b,'small',summary);
    detail.className='bioCityCardText';detail.id='bioCityCardDetail-'+tiles.childElementCount;
    b.setAttribute('aria-describedby',detail.id);
   }
   return b;
  };
  if(document.documentElement.dataset.privateHospitalWing==='ready'){
   link('tour','ادخل المدينة الطبية','افتح المستشفى الافتراضي وتجوّل بين غرفه.',()=>openAtlasTool('./virtual-hospital/index.html'));
  }else{
   link('tour','دخول مبنى المستشفى ثلاثي الأبعاد','ابدأ من ممر الاستقبال.',()=>openAtlasTool('./hospital3d.html'));
   link('tour','ورشة الهندسة الطبية ثلاثية الأبعاد','ابدأ من الورشة في الجولة الأصلية.',()=>openAtlasTool('./hospital3d.html#workshop'));
   link('tour','غرفة التصوير الطبي ثلاثية الأبعاد','ابدأ من غرفة التصوير في الجولة الأصلية.',()=>openAtlasTool('./hospital3d.html#imaging'));
  }
  const format=new Intl.NumberFormat('ar-IQ');
  for(const [area,group] of medicalCityWardGroups(catalogue())){
   const count=group.length===1?'بطاقة جهاز واحدة':group.length===2?'بطاقتا جهاز':format.format(group.length)+' بطاقات أجهزة';
   link('wards',area,count+(wardCases.has(area)?' · تمرين القسم':''),()=>showMedicalCityWard(area,group));
  }
  link('engineering','تمرين استلام الأجهزة ومطابقة السجل','قارن بيانات الجهاز مع سجل الاستلام.',()=>openAtlasTool('./workshop-equipment-intake.html'));
  link('engineering','مكتب مهندس الطب الحياتي','رتّب البلاغات وأولويات الفحص.',()=>check('خطة الجولة',['مراجعة بلاغات الأقسام','ترتيب أولويات الفحص','توثيق نتائج الجولة'],'office'));
  link('engineering','الصيانة','وثّق معلومات الجهاز ونتيجة الفحص الافتراضي.',()=>check('سجل تدريب الصيانة',['تحديد الأصل ورقمه','توثيق وصف العطل','مقارنة النتائج بالمواصفات','إرفاق تقرير الاختبار'],'service'));
 }
 function showMedicalCityWard(area,group,focusDevice=null){
  lesson.replaceChildren();
  const summary=node(lesson,'h3',area);summary.tabIndex=-1;
  node(lesson,'p','اختَر بطاقة حتى تقرأ شلون يشتغل الجهاز ومكوّناته. هذا دليل تعليمي، وما يفتح المحاكاة ثلاثية الأبعاد.');
  const deviceTitle=node(lesson,'h4','أجهزة القسم');
  const sub=node(lesson,'div');sub.className='tiles';
  let target=summary;
  for(const {d,row} of group){
   const entry=button(sub,d[1],()=>{
    device(d,row);
    const heading=lesson.querySelector('h3');
    if(heading){
     const back=button(lesson,'العودة إلى أجهزة القسم',()=>showMedicalCityWard(area,group,d),backIcon);
     back.classList.add('bioAtlasBack');heading.before(back);
     heading.tabIndex=-1;heading.focus({preventScroll:true});
    }
   });
   bindDeviceLanguage(entry,()=>syncDeviceButton(entry,deviceDisplay(d,row)[1]));
   if(d===focusDevice)target=entry;
  }
  deviceTitle.id='bioCityDeviceListTitle';sub.setAttribute('aria-labelledby',deviceTitle.id);
  if(wardCases.has(area)){
   const practice=node(lesson,'section');practice.className='bioCityPractice';
   node(practice,'h4','تمرين القسم');
   renderWardCase(practice,area);
  }
  target.focus({preventScroll:true});
  lesson.scrollIntoView({block:'nearest'});
 }
 // Catalogue content is translated only for an exact bundled row. Live or
 // user-edited records retain their original strings and management actions.
 const deviceLanguageUpdates=new Set();
 function deviceEnglish(){return document.documentElement.lang==='en'}
 function deviceText(ar,en){return deviceEnglish()?en:ar}
 function deviceDisplay(d,row){return deviceEnglish()?(window.BiomedAtlasDeviceEN?.translate(d,Boolean(row))||d):d}
 function syncDeviceButton(button,text){
  button.title=text;button.setAttribute('aria-label',text);
  const label=button.querySelector('span:not(.bioImageBlank)');if(label)label.textContent=text;
 }
 function bindDeviceLanguage(anchor,render){
  anchor.setAttribute('data-no-ui-translation','');
  const binding={anchor,render};deviceLanguageUpdates.add(binding);render();
  for(const old of deviceLanguageUpdates)if(old!==binding&&!old.anchor.isConnected)deviceLanguageUpdates.delete(old);
 }
 window.addEventListener('biomed-language-change',()=>{
  for(const entry of deviceLanguageUpdates){if(entry.anchor.isConnected)entry.render();else deviceLanguageUpdates.delete(entry)}
 });
 function deviceModelId(d,row){
  const base=Number.isInteger(row?.meta?.base)?row.meta.base:devices.indexOf(d);
  return devices[base]?.[8];
 }
 function showPhotoNotice(parent,photo,isCover=false){
  if(!isCover)node(parent,'small',window.BiomedDevicePhotoCredit?.(photo,deviceEnglish())||photo?.notice||'صورة مرجعية تعليمية.').className='bioPhotoCredit';
 }
 function catalogArt(d,row){
  const index=row?.meta?.base??devices.indexOf(d);
  const uploaded=row?.meta?.file;
  if(typeof uploaded==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(uploaded))
   return {url:uploaded,note:'صورة مرفقة بالبطاقة المنشورة'};
  if(!Number.isInteger(index)||!devices[index]||normalize(devices[index][1])!==normalize(d[1]))return null;
  const photo=photos().devices[String(index+1)];
  if(photo)return {url:photo.url,photo};
  if(photos().unavailable?.includes(String(index+1)))return null;
  return {url:'./assets/devices/device-'+String(index+1).padStart(2,'0')+'.svg',note:'رسم تعليمي مؤقت • لا توجد صورة فوتوغرافية مطابقة موثّقة بعد'};
 }
 function deviceFigure(d,row){
  const figure=document.createElement('figure');figure.className='bioDeviceFigure';
  const art=catalogArt(d,row);
  if(art){
   const img=artImage(art.url,'bioDevicePhoto'+(art.photo?' bioReferencePhoto':''),false);
   img.alt=d[1];figure.append(img);
   const caption=node(figure,'figcaption');
   if(art.photo)showPhotoNotice(caption,art.photo);else caption.textContent=art.note;
  }
  else node(figure,'figcaption','بانتظار صورة مطابقة يوفّرها المالك أو صورة مأذون بنشرها لهذا الجهاز.');
  return figure
 }
 function device(d,row,originButton){
  const [area,name,principle,parts,task,fault,yes,no]=d;
  // Build the exact same actions once; update the visible language in place.
  show('<h3></h3><p data-device-principle></p><b data-device-parts-label></b><p data-device-parts></p><b data-device-task-label></b><p data-device-task></p><details open><summary></summary><p data-device-fault></p><div class="tiles"></div><output aria-live="polite"></output></details>');
  const title=lesson.querySelector('h3'),details=lesson.querySelector('details');
  const fav=deviceFavoriteEntry(d,row);
  if(fav&&readable(12)&&typeof window.makeFavoriteButton==='function'){
   const favoriteHost=node(lesson,'div');title.after(favoriteHost);window.makeFavoriteButton(favoriteHost,fav);
  }
  const notice=node(lesson,'p');notice.className='notice';
  const diagram=document.createElement('div');diagram.className='chain';
  let figure=null,back=null;
  if(view==='1'){
   lesson.prepend(diagram);
   if(row)fileLink(lesson,row.meta);
  }else{
   figure=deviceFigure(d,row);title.after(figure);
   back=button(lesson,'العودة إلى قائمة الأجهزة',()=>{
    lesson.replaceChildren();
    const source=originButton?.isConnected&&!originButton.hidden?originButton:q('h2');
    source.focus({preventScroll:true});source.scrollIntoView({block:'nearest'});
   },backIcon);
   back.classList.add('bioAtlasBack');title.before(back);
   details.before(diagram);
   if(row&&!catalogArt(d,row)?.url.startsWith('data:image/'))fileLink(lesson,row.meta);
   title.tabIndex=-1;title.focus({preventScroll:true});
  }
  const index=row?.meta.base??devices.indexOf(d);
  const warning=node(lesson,'p');
  const citations=[];
  if(sourceIndex[index]!=null&&sources[sourceIndex[index]])citations.push([node(lesson,'p'),sources[sourceIndex[index]][0]]);
  citations.push([node(lesson,'p'),sources[16][0]]);
  const simulationByBase={"0":"suction","2":"infusion-pump","5":"spectrophotometer","8":"patient-monitor","9":"syringe-pump","10":"ventilator","11":"ultrasound","12":"ecg","13":"centrifuge","14":"dialysis","15":"autoclave","16":"oximeter","17":"bp-monitor","18":"defibrillator","19":"xray","20":"ct","21":"mri","22":"microscope","23":"hematology","26":"myoelectric-hand","27":"prosthetic-leg"};
  const simulationId=Number.isInteger(index)&&devices[index]&&normalize(devices[index][1])===normalize(name)?simulationByBase[index]:null;
  let simulationLink=null;
  if(simulationId==='ecg'&&readable(12)){
   const training=button(lesson,'مسار التدريب الهندسي لجهاز ECG',()=>{if(readable(12))openAtlasTool('./ecg-training.html')});
   training.classList.add('themed-btn','bioEcgTrainingEntry');
   bindDeviceLanguage(training,()=>syncDeviceButton(training,deviceText('مسار التدريب الهندسي لجهاز ECG','ECG Engineering Training (Arabic)')));
  }
  if(simulationId){
   simulationLink=node(lesson,'a','');simulationLink.className='themed-btn';
   simulationLink.href='./device-simulation-videos.html?rev=382&bioLang='+deviceText('ar','en')+'#'+simulationId;
  } else if(view==='12'&&Number.isInteger(index)){
   simulationLink=node(lesson,'p','');simulationLink.className='notice';
  }
  const modelId=deviceModelId(d,row);
  let modelLink=null,editButton=null,suggestButton=null,reportButton=null;
  if(modelId){
   modelLink=node(lesson,'a','');modelLink.className='themed-btn';
   modelLink.href='./lab3d.html?bioLang='+deviceText('ar','en')+'#'+new URLSearchParams({model:modelId,from:view==='1'?'hospital':'catalog'});
  }
  if(uid&&rank&&has('1','view')){
   const inlinePane=node(lesson,'div');inlinePane.className='bio-context-actions';title.after(inlinePane);
   if(row){node(inlinePane,'p',Number.isInteger(row.meta?.base)?'هذه نسخة جهاز معتمدة ومسجلة. تعديلها يمر بالمراجعة؛ إخفاؤها أو نقلها للسلة لا يحذف البطاقة الأصلية.':'هذه بطاقة جهاز مسجلة على الخادم؛ إدارة الحالة حسب صلاحية الحساب.');entry(inlinePane,row,true);}
   else if(Number.isInteger(index)&&index>=0&&devices[index]){
    const actionBar=node(inlinePane,'div');actionBar.className='tiles';const form=node(inlinePane,'div');
    const seed={base:index,title:name,body:principle,department:area,parts,task,fault,yes,no};
    node(inlinePane,'small','بطاقة أصلية ضمن الحزمة العلمية. يمكن إرسال نسخة معدلة للمراجعة؛ لا يمكن حذف الأصل من واجهة الإدارة.');
    const who=uid,role=rank,g=generation,here=revision;
    const same=()=>who===uid&&role===rank&&g===generation&&here===revision&&inlinePane.isConnected;
    const check=async(edit)=>same()&&await verifiedAtlasAuthority(role,'add','1')&&(!edit||await verifiedAtlasAuthority(role,'edit','1'))&&same();
    if(has('1','edit')&&has('1','add'))editButton=button(actionBar,'تحرير بطاقة الجهاز للمراجعة',async()=>{
     if(!await check(true)){if(same())node(form,'output','تعذّر تأكيد صلاحية التعديل.');return;}
     compose(form,'1','جهاز',null,seed,()=>check(true));
    });
    if(has('1','add'))suggestButton=button(actionBar,'اقتراح تعديل',async()=>{
     if(!await check(false)){if(same())node(form,'output','تعذّر تأكيد صلاحية الاقتراح.');return;}
     compose(form,'1','اقتراح تعديل',null,{title:('اقتراح تعديل: '+name).slice(0,180),body:principle,base:index,originalKind:'جهاز',department:area},()=>check(false));node(form,'p','اقتراح مستقل للمراجعة؛ لا يغيّر الأصل تلقائياً.');
    });
   }
  }
  if(uid&&rank&&has('5','view')&&has('5','add'))reportButton=button(lesson,'تقرير فحص خاص',()=>compose(lesson,'5','personal',null,{title:name,category:'تقرير فحص',body:task+'\nالملاحظة: '+fault+'\nالنتيجة: '}));
  const choices=[6,7];if(Math.random()<.5)choices.reverse();
  let selected=null;
  const output=details.querySelector('output');
  const buttons=choices.map(choice=>button(details.querySelector('.tiles'),d[choice],()=>{
   selected=choice;renderOutput();
  }));
  const patchText=(control,value)=>{if(control)control.textContent=value};
  function renderOutput(){
   const display=deviceDisplay(d,row);
   output.textContent=selected===null?'':selected===6?deviceText('صحيح في هذا النموذج. ','Correct for this model. ')+display[4]:deviceText('راجع مصدر الإشارة أو الحركة ثم حاول مجدداً.','Review the signal or motion source and try again.');
  }
  bindDeviceLanguage(title,()=>{
   const display=deviceDisplay(d,row),matched=display!==d;
   patchText(title,display[0]+' · '+display[1]);
   if(simulationLink){
    patchText(simulationLink,simulationId?deviceText('عرض فيديو محاكاة تعليمي مرتبط','Watch related educational simulation video'):deviceText('لا يتوفر فيديو مطابق لهذه البطاقة حالياً.','No matching video is available for this card yet.'));
    if(simulationId) simulationLink.href='./device-simulation-videos.html?rev=382&bioLang='+deviceText('ar','en')+'#'+simulationId;
   }
   // Mark the content nodes as original data to avoid dictionary translating
   // a custom entry that happens to match a built-in interface phrase.
   const setData=(selector,text)=>{
    const el=lesson.querySelector(selector);el.setAttribute('data-no-ui-translation','');patchText(el,text);
   };
   setData('[data-device-principle]',display[2]);
   patchText(lesson.querySelector('[data-device-parts-label]'),deviceText('المكونات','Components'));
   setData('[data-device-parts]',display[3]);
   patchText(lesson.querySelector('[data-device-task-label]'),deviceText('مهمة المهندس','Engineering exercise'));
   setData('[data-device-task]',display[4]);
   patchText(details.querySelector('summary'),deviceText('محاكاة عطل تعليمية','Educational fault simulation'));
   setData('[data-device-fault]',display[5]+deviceText('. ما الجزء الأرجح ارتباطاً بالملاحظة؟','. Which component is most closely associated with this observation?'));
   diagram.replaceChildren();diagram.setAttribute('data-no-ui-translation','');
   display[3].split(matched?',':'،').forEach(x=>node(diagram,'span',x.trim()));
   notice.textContent=deviceText('بطاقة تعليمية. لم تُثبت المراجعة العلمية المستقلة لهذه البطاقة.','Educational card. Independent scientific review has not been verified for this card.')+
    (deviceEnglish()&&!matched?' The original content is shown; an exact English translation is unavailable.':'');
   warning.textContent=deviceText('تدريب هندسي • راجع سجل الفحص وتعليمات الشركة قبل تقييم الصيانة. السيناريو افتراضي، ولا يُستخدم لتشخيص جهاز حقيقي أو تشغيله.','Engineering training • Consult inspection records and manufacturer documentation before maintenance assessment. This fictional scenario is not for diagnosing or operating real equipment.');
   for(const [node,label] of citations)node.textContent=deviceEnglish()?(window.BiomedAtlasDeviceEN?.sourceName(label)||label):label;
   if(figure){
    const art=catalogArt(d,row),image=figure.querySelector('img'),caption=figure.querySelector('figcaption');
    if(image)image.alt=display[1];
    if(caption){
     if(art?.photo){
      const original=art.photo.notice||'صورة مرجعية تعليمية.';
      const text=deviceEnglish()?(art.photo.notice?window.BiomedAtlasDeviceEN?.photoName(original)||original:'Educational reference photograph.'):original;
      caption.textContent=window.BiomedDevicePhotoCredit?.(art.photo,deviceEnglish())||text+deviceText(' حقوق إعادة النشر غير متحققة بصورة مستقلة.',' Redistribution rights have not been independently verified.');
     }else caption.textContent=art?art.note==='صورة مرفقة بالبطاقة المنشورة'?deviceText(art.note,'Image attached to the published card'):deviceText(art.note,'Temporary educational illustration • No independently verified matching photograph yet.'):deviceText('بانتظار صورة مطابقة يوفّرها المالك أو صورة مأذون بنشرها لهذا الجهاز.','Awaiting a matching owner-supplied or permission-backed photograph for this device.');
    }
   }
   if(back)syncDeviceButton(back,deviceText('العودة إلى قائمة الأجهزة','Back to the device list'));
   if(modelLink){modelLink.textContent=deviceText('افتح نموذج هذا الجهاز ثلاثي الأبعاد','Open this device’s 3D model');modelLink.href='./lab3d.html?bioLang='+deviceText('ar','en')+'#'+new URLSearchParams({model:modelId,from:view==='1'?'hospital':'catalog'});}
   if(editButton)syncDeviceButton(editButton,deviceText('تحرير بطاقة الجهاز للمراجعة','Review device card edit'));if(suggestButton)syncDeviceButton(suggestButton,deviceText('اقتراح تعديل','Suggest an edit'));
   if(reportButton)syncDeviceButton(reportButton,deviceText('تقرير فحص خاص','Private Inspection Report'));
   choices.forEach((choice,i)=>{buttons[i].setAttribute('data-no-ui-translation','');syncDeviceButton(buttons[i],display[choice])});
   renderOutput();
  });
 }

 function slider(title,label,calc){
  show('<h3>'+title+'</h3><label>'+label+'<br><input type="range" min="1" max="100" value="25"></label><br><output dir="ltr"></output>');
  const input=lesson.querySelector('input'),output=lesson.querySelector('output');
  const min=Number(input.min),max=Number(input.max);
  const render=()=>{output.textContent=calc(Number(input.value))};
  input.addEventListener('input',render);
  const ledger=window.BIOMEDAPP_CALC_HISTORY;
  if(ledger){
   let storage;try{storage=window.localStorage}catch{}
   const scope=uid||(copyOwner?'preview-owner':'guest');
   const id=JSON.stringify([view,title,label]);
   const prev=ledger.read(storage,scope,id,min,max);
   if(prev!==null)input.value=String(prev);
   const actions=node(lesson,'div');actions.className='bioActions';
   const note=node(lesson,'p',prev===null?'تحفظ القيم في هذا المتصفح فقط وتُحسب النتيجة من جديد عند الرجوع.':'استعدت آخر قيمة حفظتها في هذا المتصفح.');
   note.setAttribute('role','status');
   const currentScope=()=>uid||(copyOwner?'preview-owner':'guest');
   const clear=button(actions,'مسح القيمة المحفوظة',()=>{
    if(currentScope()!==scope)return void(note.textContent='تغيّر الحساب. افتح الحاسبة من جديد.');
    const ok=ledger.clear(storage,scope,id);
    note.textContent=ok?'انمسحت القيمة المحفوظة.':'تعذّر مسح القيمة.';
    if(ok){clear.hidden=true;input.value=input.defaultValue;input.dispatchEvent(new Event('input'))}
   });
   clear.hidden=prev===null;
   const save=button(actions,'احفظ القيمة والنتيجة',()=>{
    if(currentScope()!==scope)return void(note.textContent='تغيّر الحساب. افتح الحاسبة من جديد.');
    const ok=ledger.save(storage,scope,id,Number(input.value),min,max);
    note.textContent=ok?'انحفظت القيمة. ترجع النتيجة عند فتح هذه الحاسبة من نفس المتصفح.':'ما تم الحفظ. المتصفح ما سمح بالتخزين.';
    if(ok)clear.hidden=false;
   });
   actions.prepend(save);
  }
  render();
 }
 const descriptions=['ابدأ رحلة التعلّم، أو ابحث في فهرس الموسوعة.','اختَر جولة المستشفى الافتراضي، أو اقرأ دليل الأقسام والأجهزة وتمارين الهندسة والصيانة على نفس الصفحة.','غيّر المتغيرات وقارن النتائج في نماذج تعليمية مبسطة.','تصفح المراجع وفسّر مصطلحات الأجهزة.','راجع أساسياتك ثم اختبر فهمك.','ارجع إلى ملاحظاتك والمواد المحفوظة.','شارك في الموسم الجامعي أو راجع سجل التدريب المنفصل.','استعرض أعمال الطلبة ووثّق مشروعك.','تابع مهارات التدريب واستعد للتوظيف.','تعرّف إلى الفريق وطرق المساهمة في الموسوعة.','الوصول حسب الرتبة وحالة الحساب.'];
 descriptions[ARCHIVE_ROUTE]='استكشف فروع الطب الحياتي وموضوعاتها مرتبة بحسب تصنيفها العلمي.';
 const routed=new Set(actions.flat().map(([,fn])=>'open'+fn+'()'));
 ['openDevelopersTeamModal()', 'openTeamHub()', 'openTeamPrompt()', 'openUniversityChallengesSection()', 'openArabUniversitiesSection()', 'openStudentGuideModal()', 'openRankRequestModal()', 'openGhModal()', 'openPendingModal()', 'openAddDeptModal()', 'openManageDeptsModal()', 'openQuickAddModal()', 'openActivityLogModal()', 'openBroadcastNotificationModal()'].forEach(action=>routed.add(action));
 for(const el of document.querySelectorAll('.drawer-items button,.drawer-items a,.bottom-overview-bar button')){
  if(routed.has(el.getAttribute('onclick'))||['./lab3d.html','./prosthetics-factory.html'].includes(el.getAttribute('href')))el.classList.add('atlas-routed')
 }
 function reconcileDrawerGroups(container){
  for(const group of container?.querySelectorAll('.drawer-group')||[]){
   group.classList.toggle('atlas-routed',!group.querySelector('button:not(.atlas-routed),a:not(.atlas-routed)'));
  }
 }
 document.querySelectorAll('.drawer-items').forEach(reconcileDrawerGroups);
 const legacyParents=new Map();
 const legacyScreens={LibrarySection:'librarySection',DictionarySection:'dictionarySection',
  ProjectsSection:'projectsSection',VirtualLabsSection:'virtualLabsSection',
  DevicesTechLimbsSection:'devicesTechLimbsSection',UniversityChallengesSection:'universityChallengesSection'};
 function runLegacyAction(i,fn,arg){
  const open=window['open'+fn];
  if(typeof open!=='function'){show('تعذر تحميل الأداة. أعد تحميل الصفحة.');return;}
  const section=legacyScreens[fn]&&document.getElementById(legacyScreens[fn]);
  const back=section?.querySelector('button.back-arrow-right[onclick="goHome()"]');
  legacyParents.clear();
  if(back&&i>0&&view===String(i)&&readable(i))legacyParents.set(back,i);
  return fn==='LibrarySection'?open({includeBibliography:false}):open(arg);
 }
 document.addEventListener('click',event=>{
  const back=event.target?.closest?.('button.back-arrow-right'),i=legacyParents.get(back);
  if(i===undefined)return;
  legacyParents.delete(back);
  if(typeof previousHome!=='function'||view!==String(i)||!readable(i)||home.style.display!=='none')return;
  event.preventDefault();event.stopImmediatePropagation();
  const hash=i===1?'#area=hospital3d':mainHash(i);
  if(location.hash!==hash)rememberRoute(hash,'replaceState');
  previousHome.call(window);
  home.removeAttribute('data-show-classic-welcome');
  void page(i).then(()=>{
   if(view!==String(i))return;
   const heading=q('h2');heading.tabIndex=-1;heading.focus({preventScroll:true});
  });
 },true);
 const previousHome=window.goHome;
 if(typeof previousHome==='function')window.goHome=function(...args){
  return resetHome(true,this,args);
 };
 function resetHome(clear,context,args=[]){
  if(clear)clearAtlasLocation();
  const value=previousHome.apply(context,args);
  home.removeAttribute('data-show-classic-welcome');void page(0);return value;
 }
 for(const [name,value] of [['showSmartWelcome',true],['hideSmartWelcome',false]]){
  const fn=window[name];if(typeof fn==='function')window[name]=function(...args){
   home.toggleAttribute('data-show-classic-welcome',value);
   return fn.apply(this,args);
  };
 }
 let revision=0;
 descriptions[11]='قاعات خاصة بالدعوات والمحاضرات والواجبات والملفات النصية • تجريبي';
 descriptions[12]='تتبّع مبدأ العمل والمكونات ومهمة المهندس في كل جهاز.';
 descriptions[13]='اختر المكونات واستكشف النماذج التعليمية ضمن المصنع.';
 async function classroom(){
  finder.hidden=true;
  const box=node(area,'section'),who=uid;
  const userText=(p,t,value)=>{const n=node(p,t,value);n.setAttribute('data-no-ui-translation','');return n};
  box.dataset.classroomAccess='pilot';
  node(box,'h3','قاعاتي الدراسية • BIOMED Classroom');
  if(!who||!rank){
   node(box,'p','القاعات خاصة لأعضاء الموسوعة المدعوين. سجّل الدخول ثم انضم برمز الدعوة الذي يصلك من التدريسي. لا توجد محاضرات عامة أو بث مباشر. حساب المالك يحتاج جلسة التحقق المعتادة.');
   const link=node(box,'a','فتح الحساب وتسجيل الدخول');link.href='./account.html';
   return;
  }
  const active=()=>box.isConnected&&uid===who&&view==='11';
  const call=async cmd=>{
   const {data,error}=await sbClient.rpc('biomedapp_classroom_v1',{cmd});
   if(error||data==null||!active())throw Error();
   return data;
  };
  const note=node(box,'p','جارٍ تحميل القاعات…');note.setAttribute('role','status');
  const body=node(box,'div');let sending=false,cap=null;
  const requests=new Map(),drafts=new Map(),pendingGrades=new Map();
  function request(key,value){
   const encoded=JSON.stringify(value),old=requests.get(key);
   if(old&&old.encoded===encoded)return old.request;
   const request=crypto.randomUUID();requests.set(key,{encoded,request});return request;
  }
  function action(parent,label,fn,symbol=''){
   return button(parent,label,async()=>{
    if(sending||!active())return;
    sending=true;note.textContent='جارٍ التحقق…';
    try{const result=await fn();if(active())note.textContent=typeof result==='string'?result:''}
    catch{if(active())note.textContent='تعذّر تأكيد العملية. تحقق من الاتصال والصلاحية، ثم أعد المحاولة بنفس البيانات.'}
    finally{sending=false}
   },symbol)
  }
  function validList(rows){if(!Array.isArray(rows))throw Error();return rows}
  const classroomUUID=x=>typeof x==='string'&&/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(x);
  function validRooms(rows){if(!Array.isArray(rows)||rows.length>100||new Set(rows.map(x=>x?.id)).size!==rows.length||!rows.every(x=>classroomUUID(x?.id)&&['subject','university','department','stage'].every(k=>typeof x[k]==='string')&&['teacher','closed','teacherAvailable'].every(k=>typeof x[k]==='boolean')&&(x.invite===null||x.teacher&&!x.closed&&classroomUUID(x.invite))&&(!x.teacher||cap?.teacher===true)))throw Error();return rows}
  function validTasks(rows,x){if(!Array.isArray(rows)||rows.length>40||new Set(rows.map(t=>t?.id)).size!==rows.length||!rows.every(t=>classroomUUID(t?.id)&&typeof t.body==='string'&&Number.isFinite(Date.parse(t.due))&&typeof t.closed==='boolean'&&Number.isInteger(t.answer_count)&&t.answer_count>=0&&Array.isArray(t.answers)&&t.answers.every(a=>classroomUUID(a?.id)&&a.task===t.id&&classroomUUID(a.student)&&(x.teacher||a.student===who)&&typeof a.body==='string'&&Number.isFinite(Date.parse(a.submitted)))))throw Error();return rows}
  async function capabilities(){
   const c=await call({op:'capabilities'});
   if(c.actor!==who||c.version!==1||typeof c.teacher!=='boolean'||typeof c.owner!=='boolean')throw Error();
   cap=c;return c;
  }
  async function list(expected=null){
   body.replaceChildren();action(body,'تحديث القاعات',()=>list());cap=null;await capabilities();const rooms=validRooms(await call({op:'list'}));
   if(expected&&!rooms.some(expected))throw Error();
   body.replaceChildren();
   node(body,'p','القاعات خاصة بالدعوة. تُحفظ الواجبات والتسليمات والتقييمات في الحساب، ولا تظهر درجات الطالب للطلاب الآخرين. هذه نسخة تعليمية تجريبية، وليست سجلاً جامعياً رسمياً.');
   node(body,'h3','قاعاتي');
   node(body,'p',cap.teacher?'صلاحية التدريس مؤكدة لحسابك. يمكنك إنشاء قاعة خاصة ثم إرسال رمز الدعوة.':cap.owner?'يمكنك إدارة تخويل التدريسيين، وإنشاء قاعة فقط إذا تأكد تخويل التدريس أيضاً.':'لا توجد صلاحية تدريس مؤكدة لهذا الحساب. للانضمام كطالب، يلزم رمز من تدريسي مخوّل.');
   if(!rooms.length)node(body,'p','لا توجد قاعات مرتبطة بحسابك وفق القائمة الحالية. اطلب رمز دعوة من التدريسي أو أنشئ قاعة إذا كنت مخوّلاً.');
   for(const x of rooms){const b=action(body,[x.subject,x.university,x.department,x.stage,x.teacher?'تدريسي':'طالب',x.closed||!x.teacherAvailable?'مغلقة للتسليم':'متاحة'].join(' • '),()=>room(x));b.setAttribute('data-no-ui-translation','');}
   const joinBox=node(body,'section');node(joinBox,'h3','الانضمام إلى قاعة');
   const code=field(joinBox,'رمز الدعوة من التدريسي');code.autocomplete='off';code.spellcheck=false;
   const joinButton=action(joinBox,'الانضمام إلى القاعة',async()=>{
    const invite=code.value.trim();if(!classroomUUID(invite))return 'أدخل رمز الدعوة الكامل.';
    const res=await call({op:'join',id:invite});if(res.ok!==true||!res.id)throw Error();
    await list(x=>x.id===res.id);return 'تأكد الانضمام من قائمة قاعاتك.';
   });
   code.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();joinButton.click()}});
   if(cap.teacher){
    const form=node(body,'details');form.open=true;node(form,'summary','إنشاء قاعة دراسية');
    const fields=['المادة','الجامعة','القسم','المرحلة'].map(label=>field(form,label));
    node(form,'small','بيانات تعريفية يكتبها التدريسي، لا تُعد توثيقاً رسمياً للجامعة.');
    action(form,'إنشاء القاعة',async()=>{
     const [subject,university,department,stage]=fields.map(el=>el.value.trim());
     if(subject.length<2||university.length<2||department.length<2||!stage)return 'أكمل بيانات القاعة.';
     const values={op:'create',body:subject,university,department,stage};
     const res=await call({...values,request:request('create',values)});
     if(res.ok!==true||!res.id)throw Error();
     await list(x=>x.id===res.id&&x.teacher&&x.subject===subject);requests.delete('create');
     return 'تم إنشاء القاعة وحفظها فعلياً. افتحها للحصول على رمز الدعوة.';
    });
   }
   if(cap.owner){
    const staff=node(body,'details');node(staff,'summary','إدارة التدريسيين • للمالك فقط');
    const target=node(staff,'div');node(target,'p','منح صلاحية التدريس مستقل عن رتبة الموسوعة. لا يمنح صلاحيات إدارية عامة.');
    async function loadStaff(){
     const rows=validList(await call({op:'staff'}));target.replaceChildren();
     if(!rows.length)node(target,'p','لا يوجد أعضاء مؤهلون حالياً.');
     for(const r of rows){
      const card=node(target,'section');userText(card,'strong',r.name+' • '+r.role);node(card,'p',r.enabled?'مخوّل بالتدريس':'غير مخوّل بالتدريس');
      action(card,r.enabled?'إيقاف صلاحية التدريس':'منح صلاحية التدريس',async()=>{
       const enabled=!r.enabled;
       if(!confirm((enabled?'منح':'إيقاف')+' صلاحية التدريس لـ '+r.name+'؟ تبقى السجلات محفوظة.'))return '';
       const out=await call({op:'staff_set',id:r.id,enabled});
       if(out.ok!==true||out.id!==r.id||out.enabled!==enabled)throw Error();
       const verified=validList(await call({op:'staff'}));if(!verified.some(x=>x.id===r.id&&x.enabled===enabled))throw Error();
       await loadStaff();return 'تم التأكيد من الخادم.';
      });
     }
    }
    action(staff,'عرض الأعضاء وتعيين التدريسيين',loadStaff);
   }
   action(body,'تحديث القاعات',()=>list());
  }
  const sendLabel='تسليم الحل',verifyLabel='إعادة تأكيد التسليم بنفس الطلب';
  function setLabel(control,label){control.title=label;control.setAttribute('aria-label',label);const sp=control.querySelector('span');if(sp)sp.textContent=label}
  async function submit(x,t,input,control){
   const text=input.value.trim(),key='submit:'+t.id;
   if([...text].length<2||[...text].length>6000)return 'اكتب حلاً من حرفين إلى ٦٠٠٠ حرف.';
   const data={op:'submit',id:t.id,body:text};
   drafts.set(t.id,input.value);const req=request(key,data);setLabel(control,verifyLabel);
   const out=await call({...data,request:req});
   if(out.ok!==true||!out.id)throw Error();
   const rows=validList(await call({op:'tasks',id:x.id}));
   const found=rows.find(item=>item.id===t.id);
   if(!found?.answers?.some(a=>a.id===out.id&&a.student===who&&a.body===text))throw Error();
   requests.delete(key);drafts.delete(t.id);await room(x,rows);return 'تأكد حفظ إصدار الحل في سجل الواجب.';
  }
  async function changeGrade(x,t,a,mark,feedback,control){
   const raw=mark.value.trim(),grade=Number(raw),comment=feedback.value.trim();
   if(!raw||!mark.validity.valid||!Number.isInteger(grade)||grade<0||grade>100||comment.length>2000)return 'درجة صحيحة من صفر إلى ١٠٠ وملاحظات حتى ٢٠٠٠ حرف.';
   pendingGrades.set(a.id,{grade,body:comment});setLabel(control,'إعادة تأكيد التقييم');
   const out=await call({op:'grade',id:a.id,grade,body:comment});if(out.ok!==true||out.id!==a.id)throw Error();
   const rows=validList(await call({op:'tasks',id:x.id,answer_task:t.id}));
   const found=rows.find(item=>item.id===t.id)?.answers?.find(b=>b.id===a.id&&b.student===a.student);
   if(!found||found.grade!==grade||(found.feedback??'')!==comment)throw Error();
   pendingGrades.delete(a.id);await room(x,rows,t.id);return 'تأكد تسجيل الدرجة والملاحظات.';
  }
  async function materialCall(cmd){
   const {data,error}=await sbClient.rpc('biomedapp_classroom_materials_v1',{cmd});
   if(error||data==null||!active())throw Error();return data;
  }
  const localDate=v=>{if(!v)return '';const t=new Date(v);return Number.isFinite(t.getTime())?new Date(t.getTime()-t.getTimezoneOffset()*60000).toISOString().slice(0,16):''};
  const safeFileName=name=>String(name||'lecture').replace(/[^\p{L}\p{N} _.-]/gu,'_').slice(0,80)+'.txt';
  function downloadText(filename,text){
   const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');
   a.href=url;a.download=filename;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }
  function printLecture(lecture){
   document.getElementById('bioClassroomPrint')?.remove();
   const print=node(document.body,'article');print.id='bioClassroomPrint';print.dir=document.documentElement.dir||'rtl';
   node(print,'h1',lecture.title);node(print,'p','BIOMEDAPP • '+(lecture.starts_at?new Date(lecture.starts_at).toLocaleString('ar-IQ'):'محاضرة مكتوبة'));
   node(print,'pre',lecture.body);document.body.classList.add('bioClassroomPrinting');
   const cleanup=()=>{print.remove();document.body.classList.remove('bioClassroomPrinting')};
   window.addEventListener('afterprint',cleanup,{once:true});setTimeout(cleanup,120000);
   window.print();
  }
  async function readTextFile(file,maxBytes=65536){
   if(!file||!/[.]txt$/i.test(file.name)||file.size<1||file.size>maxBytes||file.name.length>124||!/^[\p{L}\p{N}][\p{L}\p{N} _().-]{0,119}[.]txt$/iu.test(file.name))throw Error('txt-only');
   const text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer()).replace(/\r\n?/g,'\n');
   if(!text||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f]/u.test(text)||new TextEncoder().encode(text).length>maxBytes)throw Error('invalid-text');
   return text;
  }
  async function textHash(text){
   const bytes=new TextEncoder().encode(text),hash=await crypto.subtle.digest('SHA-256',bytes);
   return {bytes:bytes.length,sha:Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')};
  }
  const lectureDrafts=new Map();
  function lectureFields(form,old=null){
   const title=field(form,'عنوان المحاضرة',old?.title||''),text=field(form,'شرح المحاضرة',old?.body||'','textarea');
   title.maxLength=180;text.maxLength=12000;
   const date=field(form,'موعد المحاضرة الاختياري',localDate(old?.starts_at),'datetime-local'),duration=field(form,'المدة بالدقائق',old?.duration??60,'number');duration.min='15';duration.max='240';duration.step='1';
   return ()=>{
    const starts=date.value?new Date(date.value):null,minutes=Number(duration.value);
    if(title.value.trim().length<2||text.value.trim().length<2||text.value.length>12000||starts&&(!Number.isFinite(starts.getTime())||!Number.isInteger(minutes)||minutes<15||minutes>240))return null;
    return {title:title.value.trim(),body:text.value,starts_at:starts?starts.toISOString():null,duration:starts?minutes:null};
   };
  }
  async function lectureList(x,expected=null){
   const list=await materialCall({op:'list',room:x.id});
   if(list.actor!==who||list.room!==x.id||typeof list.teacher!=='boolean'||!Array.isArray(list.items)||expected&&!list.items.some(expected))throw Error();
   body.replaceChildren();action(body,'العودة إلى القاعة',()=>room(x),backIcon).classList.add('bioAtlasBack');
   node(body,'h3','المحاضرات والملفات الدراسية');userText(body,'p',x.subject);
   node(body,'p','المحاضرات المكتوبة ومواعيدها والملفات النصية خاصة بأعضاء هذه القاعة. البث المباشر ورفع PDF الأصلي غير مفعّلين.');
   if(!list.items.length)node(body,'p',list.teacher?'لا توجد محاضرات في هذه القاعة بعد؛ يمكن للتدريسي المخوّل حفظ مسودة أو نشر محاضرة.':'لا توجد محاضرات منشورة متاحة لحسابك بعد.');
   for(const l of list.items){
    const card=node(body,'section');userText(card,'h3',l.title);
    if(l.starts_at)userText(card,'p',new Date(l.starts_at).toLocaleString(document.documentElement.lang==='en'?'en-GB':'ar-IQ')+' • '+l.duration+' دقيقة');
    else node(card,'p','محاضرة مكتوبة دون موعد محدد');
    node(card,'p',l.visible?'منشورة للأعضاء':'مسودة مخفية');
    node(card,'small','عدد الملفات: '+l.file_count);
    action(card,'فتح المحاضرة',()=>lectureView(x,l.id));
   }
   if(list.teacher&&!list.closed){
    const form=node(body,'details');form.open=true;node(form,'summary','إضافة محاضرة جديدة');
    const draft=lectureDrafts.get(x.id);const fields=lectureFields(form,draft||null);
    const save=async visible=>{
     const values=fields();if(!values)return 'أكمل عنوان المحاضرة وشرحها والموعد إذا حددته.';
     lectureDrafts.set(x.id,values);const data={op:'create',room:x.id,...values,visible};
     const key='lecture:'+x.id,res=await materialCall({...data,request:request(key,data)});
     if(res.ok!==true||!res.id)throw Error();
     lectureDrafts.delete(x.id);try{await lectureList(x,l=>l.id===res.id&&l.title===values.title&&l.visible===visible)}catch(e){lectureDrafts.set(x.id,values);throw e}
     requests.delete(key);return 'تم تأكيد حفظ المحاضرة من الخادم.';
    };
    action(form,'نشر المحاضرة للأعضاء',()=>save(true));
    action(form,'حفظ مسودة المحاضرة',()=>save(false));
   }
   action(body,'تحديث المحاضرات',()=>lectureList(x));
  }
  async function lectureView(x,id,expected=null){
   const l=await materialCall({op:'read',room:x.id,lecture:id});
   if(l.id!==id||!Array.isArray(l.files)||expected&&!expected(l))throw Error();
   body.replaceChildren();action(body,'العودة إلى المحاضرات',()=>lectureList(x),backIcon).classList.add('bioAtlasBack');
   userText(body,'h3',l.title);
   if(l.starts_at)userText(body,'p',new Date(l.starts_at).toLocaleString(document.documentElement.lang==='en'?'en-GB':'ar-IQ')+' • '+l.duration+' دقيقة');
   node(body,'small',l.visible?'منشورة للأعضاء':'مسودة مخفية');
   const content=node(body,'section');userText(content,'pre',l.body);
   button(content,'تنزيل نص المحاضرة',()=>{if(active())downloadText(safeFileName(l.title),l.title+'\n\n'+l.body)});
   button(content,'طباعة المحاضرة أو حفظها PDF محلياً',()=>{if(active())printLecture(l)});
   if(l.teacher&&!l.closed){
    const edit=node(body,'details');node(edit,'summary','تعديل المحاضرة');const values=lectureFields(edit,l);
    action(edit,'حفظ تعديل المحاضرة',async()=>{
     const fields=values();if(!fields)return 'أكمل بيانات المحاضرة.';
     const res=await materialCall({op:'edit',room:x.id,lecture:l.id,version:l.version,...fields,visible:l.visible});
     if(res.ok!==true||res.id!==l.id)throw Error();
     await lectureView(x,l.id,v=>v.version===res.version&&v.title===fields.title&&v.body===fields.body);
     return 'تأكد حفظ إصدار المحاضرة.';
    });
    action(body,l.visible?'إخفاء المحاضرة عن الطلاب':'نشر المحاضرة للأعضاء',async()=>{
     if(!confirm(l.visible?'إخفاء المحاضرة وملفاتها عن الطلاب مع إبقاء السجل؟':'نشر المحاضرة وملفاتها المرئية لأعضاء القاعة؟'))return '';
     const out=await materialCall({op:'visibility',room:x.id,lecture:l.id,version:l.version,visible:!l.visible});
     if(out.ok!==true)throw Error();await lectureView(x,l.id,v=>v.visible===!l.visible&&v.version===out.version);return 'تم تأكيد حالة المحاضرة.';
    });
   }
   if(l.teacher){
    const history=node(body,'details');node(history,'summary','سجل إصدارات المحاضرة');const versions=node(history,'div');
    action(history,'عرض الإصدارات السابقة',async()=>{
     const rows=validList(await materialCall({op:'versions',room:x.id,lecture:l.id}));
     versions.replaceChildren();for(const v of rows){const item=node(versions,'details');userText(item,'summary','إصدار '+v.version+' • '+v.title);userText(item,'pre',v.body)}
    });
   }
   const files=node(body,'section');node(files,'h3','ملفات المحاضرة');
   node(files,'p','المرفقات الفعلية حالياً ملفات TXT فقط (UTF-8). رفع PDF أو أي ملف ثنائي غير متاح. يمكنك حفظ نص المحاضرة بصيغة PDF محلياً عبر زر الطباعة؛ لا يرفع ذلك ملف PDF للقاعة.');
   if(!l.files.length)node(files,'p','لا توجد ملفات نصية مرتبطة ومتاحة لهذه المحاضرة.');
   for(const f of l.files){
    const row=node(files,'section');userText(row,'strong',f.filename);node(row,'p',Math.ceil(f.bytes/1024)+' KB • '+(f.visible?'متاح':'مخفي'));
    const preview=node(row,'div');
    action(row,'قراءة الملف النصي',async()=>{
     const file=await materialCall({op:'file_read',room:x.id,lecture:l.id,file:f.id});
     if(file.id!==f.id||file.type!=='text/plain'||file.filename!==f.filename||typeof file.content!=='string')throw Error();
     const checked=await textHash(file.content);
     if(checked.bytes!==file.bytes||checked.sha!==file.sha||file.sha!==f.sha||!active()||!preview.isConnected)throw Error();
     preview.replaceChildren();userText(preview,'pre',file.content);
     button(preview,'تنزيل الملف TXT',()=>{if(active())downloadText(file.filename,file.content)});
     return 'تمت قراءة النص والتحقق من بصمته.';
    });
    if(l.teacher&&!l.closed)action(row,f.visible?'إخفاء الملف':'إعادة إظهار الملف',async()=>{
     if(!confirm(f.visible?'إخفاء الملف عن الطلاب مع الاحتفاظ به؟':'إظهار الملف لأعضاء القاعة؟'))return '';
     const out=await materialCall({op:'file_visibility',room:x.id,lecture:l.id,file:f.id,visible:!f.visible});
     if(out.ok!==true)throw Error();await lectureView(x,l.id,v=>v.files.some(k=>k.id===f.id&&k.visible===!f.visible));return 'تأكد تحديث حالة الملف.';
    });
   }
   if(l.teacher&&!l.closed){
    const form=node(files,'details');form.open=true;node(form,'summary','إضافة ملف نصي للمحاضرة');
    const input=field(form,'اختر ملف TXT بترميز UTF-8','','file');input.accept='.txt,text/plain';
    node(form,'small','حتى ٦٤ كيلوبايت للملف، ١٠ ملفات للمحاضرة. يُحفظ النص فقط ببصمة SHA-256. ملفات PDF الأصلية والملفات الثنائية غير مفعّلة لحين ربط الفاحص.');
    action(form,'حفظ الملف في المحاضرة',async()=>{
     let text,file=input.files?.[0];try{text=await readTextFile(file)}catch{return 'اختر ملف TXT صالحاً بترميز UTF-8 وحجم لا يتجاوز ٦٤ كيلوبايت.'}
     const checksum=await textHash(text),data={op:'file_add',room:x.id,lecture:l.id,filename:file.name,content:text},key='lecture-file:'+l.id;
     const out=await materialCall({...data,request:request(key,data)});
     if(out.ok!==true||out.bytes!==checksum.bytes||out.sha!==checksum.sha)throw Error();
     await lectureView(x,l.id,v=>v.files.some(f=>f.id===out.id&&f.sha===out.sha&&f.filename===file.name));requests.delete(key);
     return 'تأكد حفظ الملف النصي وبصمته في القاعة.';
    });
   }
  }
  async function room(x,loaded=null,answerTask=null){
   body.replaceChildren();action(body,'العودة إلى قاعاتي',()=>list(),backIcon).classList.add('bioAtlasBack');await capabilities();const currentRooms=validRooms(await call({op:'list'}));const selected=currentRooms.find(r=>r.id===x.id);if(!selected)throw Error();x=selected;
   const rows=validTasks(loaded??await call({op:'tasks',id:x.id,...(answerTask?{answer_task:answerTask}:{})}),x);
   body.replaceChildren();action(body,'العودة إلى قاعاتي',()=>list(),backIcon).classList.add('bioAtlasBack');
   userText(body,'h3',x.subject);userText(body,'p',[x.university,x.department,x.stage].join(' • '));
   action(body,'المحاضرات والملفات الدراسية',()=>lectureList(x));
   node(body,'h3','الواجبات والتسليمات');
   const closed=x.closed||!x.teacherAvailable||rows.some(t=>t.closed);
   if(closed)node(body,'p','القاعة مغلقة للتسليم حالياً؛ السجلات السابقة محفوظة.').className='notice';
   if(x.teacher){
    if(!x.closed&&x.invite){
     const code=field(body,'رمز الدعوة الخاص بالقاعة',x.invite);code.readOnly=true;
     action(body,'نسخ رمز الدعوة',async()=>{await navigator.clipboard.writeText(x.invite);return 'تم نسخ الرمز. أرسله فقط إلى طلاب قاعتك.'});
     action(body,'تغيير رمز الدعوة',async()=>{if(!confirm('سيبطل رمز الدعوة القديم. هل تريد المتابعة؟'))return '';const out=await call({op:'rotate',id:x.id});if(out.ok!==true)throw Error();await list(r=>r.id===x.id&&r.invite&&r.invite!==x.invite);return 'تأكد تغيير الرمز.'});
    }
    action(body,x.closed?'إعادة فتح القاعة':'إغلاق القاعة للتسليم',async()=>{
     if(!confirm(x.closed?'إعادة فتح القاعة؟':'إغلاق التسليمات الجديدة مع حفظ السجلات؟'))return '';
     const out=await call({op:x.closed?'reopen':'close',id:x.id});if(out.ok!==true)throw Error();
     await list(r=>r.id===x.id&&r.closed===!x.closed);return 'تأكد تحديث حالة القاعة.';
    });
    const roster=node(body,'details');node(roster,'summary','أعضاء هذه القاعة');const rosterItems=node(roster,'div');
    async function members(expected=null){
     const people=validList(await call({op:'members',id:x.id}));if(expected&&!people.some(expected))throw Error();rosterItems.replaceChildren();
     if(!people.length)node(rosterItems,'p','لا يوجد طلاب بعد.');
     for(const person of people){
      const item=node(rosterItems,'section');userText(item,'p',person.name+' • '+(person.active?'عضو':'موقوف داخل القاعة'));
      if(!closed)action(item,person.active?'إيقاف العضوية في القاعة':'إعادة العضوية',async()=>{
       const isActive=!person.active;if(!confirm('تأكيد تغيير عضوية '+person.name+'؟ تبقى تسليماته محفوظة.'))return '';
       const out=await call({op:'member_set',id:x.id,student:person.id,active:isActive});
       if(out.ok!==true||out.active!==isActive)throw Error();
       await members(p=>p.id===person.id&&p.active===isActive);return 'تم تحديث عضوية القاعة.';
      });
     }
    }
    action(roster,'عرض أعضاء القاعة',members);
    if(!closed){
     const form=node(body,'details');form.open=true;node(form,'summary','نشر واجب جديد');
     const prompt=field(form,'نص الواجب','','textarea'),due=field(form,'موعد التسليم بالتوقيت المحلي','','datetime-local');
     const refs=[11,12,1,2,13,7],resource=field(form,'القسم المرتبط',titles[11],refs.map(i=>titles[i]));
     action(form,'نشر الواجب',async()=>{
      const deadline=new Date(due.value),text=prompt.value.trim();if(text.length<2||!Number.isFinite(deadline.getTime())||deadline<=new Date())return 'أدخل الواجب وموعداً مستقبلياً.';
      const values={op:'task',id:x.id,body:text,due:deadline.toISOString(),resource:String(refs[resource.selectedIndex])};
      const key='task:'+x.id,out=await call({...values,request:request(key,values)});
      if(out.ok!==true||!out.id)throw Error();
      const read=validList(await call({op:'tasks',id:x.id}));
      if(!read.some(t=>t.id===out.id&&t.body===text))throw Error();requests.delete(key);await room(x,read);return 'تأكد نشر الواجب.';
     });
    }
   }
   if(!rows.length)node(body,'p',x.teacher?'لا توجد واجبات في هذه القاعة بعد.':'لا توجد واجبات متاحة لك حالياً.');
   for(const t of rows){
    const card=node(body,'section');userText(card,'h3',t.body);node(card,'p','الموعد • '+new Date(t.due).toLocaleString('ar-IQ'));
    if(t.resource!=='11'&&has(t.resource,'view'))button(card,'فتح '+titles[+t.resource],()=>page(+t.resource));
    if(!x.teacher&&!closed&&Date.parse(t.due)>Date.now()&&t.answer_count<5){
     const input=field(card,'الحل النصي الخاص • حتى خمسة إصدارات',drafts.get(t.id)||'','textarea');
     input.addEventListener('input',()=>drafts.set(t.id,input.value));
     const importFile=field(card,'استيراد حل من ملف TXT (اختياري)','','file');importFile.accept='.txt,text/plain';
     action(card,'قراءة نص الحل من الملف',async()=>{
      try{const text=await readTextFile(importFile.files?.[0],24000);if([...text].length>6000)return 'النص أكثر من ٦٠٠٠ حرف.';input.value=text;drafts.set(t.id,text);return 'تمت قراءة النص فقط. راجع الحل ثم اضغط تسليم الحل.'}
      catch{return 'اختر ملف TXT UTF-8 صالحاً.'}
     });

     const control=action(card,sendLabel,()=>submit(x,t,input,control));
     node(card,'small','يُؤكد التسليم بعد القراءة من الخادم؛ لا ترفع ملفات أو بيانات حساسة هنا.');
    }
    if(!x.teacher&&t.answer_count>=5)node(card,'p','وصلت إلى الحد الأقصى (خمسة إصدارات مؤكدة) لهذا الواجب؛ سجلك محفوظ.');
    else if(!x.teacher&&!closed&&Date.parse(t.due)<=Date.now())node(card,'p','انتهى موعد التسليم؛ يمكنك قراءة سجلك السابق.');
    if(x.teacher){
     node(card,'p','عدد إصدارات التسليم: '+Number(t.answer_count||0));
     if(answerTask!==t.id&&t.answer_count)action(card,'عرض تسليمات هذا الواجب وتقييمها',()=>room(x,null,t.id));
    }
    for(const a of t.answers||[]){
     const detail=node(card,'details');userText(detail,'summary',(x.teacher?(a.student_name||'طالب')+' • ':'')+new Date(a.submitted).toLocaleString('ar-IQ')+' • '+(a.grade==null?'بانتظار التقييم':a.grade+' / 100'));
     userText(detail,'p',a.body);if(a.feedback)userText(detail,'p',a.feedback);
     if(x.teacher&&!closed){
      const saved=pendingGrades.get(a.id);
      const mark=field(detail,'الدرجة من 100',saved?.grade??a.grade??'','number'),feedback=field(detail,'ملاحظات التدريسي',saved?.body??a.feedback??'','textarea');mark.min='0';mark.max='100';mark.step='1';
      const control=action(detail,'حفظ التقييم',()=>changeGrade(x,t,a,mark,feedback,control));
     }
    }
   }
  }
  try{await list();note.textContent=''}catch{note.textContent='تعذّر تأكيد الوصول إلى القاعات. سجّل الدخول أو تحقق من اتصال الإنترنت.';action(body,'إعادة المحاولة',()=>list())}
 }
 let closeUniversityGallery=null;
 function mountUniversityGallery(show){
  closeUniversityGallery?.();closeUniversityGallery=null;
  if(!show)return;
  const gallery=document.createElement('section');
  gallery.className='university-gallery';gallery.setAttribute('aria-label','صور مباني الجامعات المسجّلة');
  q('h2').before(gallery);
  const frame=node(gallery,'div');frame.className='university-gallery-frame';
  node(frame,'p','جارٍ قراءة صور الجامعات المسجّلة…');
  const caption=node(gallery,'p');caption.className='university-gallery-caption';
  const notice=node(gallery,'span');notice.className='university-gallery-feedback';notice.setAttribute('role','status');
  const controls=node(gallery,'div');controls.className='university-gallery-controls';controls.hidden=true;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),abort=new AbortController();
  let interval=null,rows=[],index=0,request=0,paused=reduced.matches;
  const clear=()=>{clearInterval(interval);interval=null};
  function timer(){
   clear();
   if(gallery.isConnected&&rows.length>1&&!paused&&!document.hidden)interval=setInterval(()=>step(1,false),6200);
  }
  function display(manual){
   const row=rows[index],n=++request;
   const photo=new Image();photo.alt='مبنى '+row.name;photo.decoding='async';
   photo.onload=()=>{
    if(!gallery.isConnected||request!==n)return;
    frame.replaceChildren(photo);caption.textContent=row.name+' · '+(index+1)+' / '+rows.length;
    if(typeof row.attribution==='string'&&row.attribution.trim()&&[...row.attribution].length<=240)node(caption,'small',' · الصورة: '+row.attribution);
    if(manual)notice.textContent=caption.textContent;
   };
   photo.onerror=()=>{
    if(!gallery.isConnected||request!==n)return;
    frame.replaceChildren();node(frame,'p','تعذّر عرض الصورة المسجّلة لهذه الجامعة.');
    caption.textContent=row.name;
    if(manual)notice.textContent='تعذّر عرض صورة '+row.name;
   };
   photo.src=new URL('.'+row.photo,location.href).href;
  }
  function step(delta,manual){index=(index+delta+rows.length)%rows.length;display(manual);if(manual)timer()}
  button(controls,'السابق',()=>step(-1,true));
  button(controls,'التالي',()=>step(1,true));
  const toggle=button(controls,'إيقاف التبديل الآلي',()=>{
   paused=!paused;sync();timer();
  });
  function sync(){
   const label=paused?'تشغيل التبديل الآلي':'إيقاف التبديل الآلي';
   toggle.querySelector('span').textContent=label;toggle.title=label;toggle.setAttribute('aria-label',label);
  }
  const motion=()=>{if(reduced.matches)paused=true;sync();timer()};
  reduced.addEventListener('change',motion);document.addEventListener('visibilitychange',timer);sync();
  closeUniversityGallery=()=>{clear();abort.abort();reduced.removeEventListener('change',motion);document.removeEventListener('visibilitychange',timer);gallery.remove()};
  const empty=()=>{frame.setAttribute('data-empty','');caption.hidden=true;frame.replaceChildren();node(frame,'p','ماكو صور جامعات موثّقة متاحة للعرض حالياً. تقدر تكمل تصفّح الشبكة بالأسفل.');};
  const readGallery=async()=>{if(!sbClient)throw Error('gallery not configured');const u=await sbClient.auth.getUser();if(u.error||!u.data?.user?.id||u.data.user.role!=='authenticated'||u.data.user.is_anonymous===true||abort.signal.aborted)throw Error('gallery sign-in required');const r=await sbClient.rpc('biomedapp_university_gallery_v1',{cmd:{op:'read'}});const after=await sbClient.auth.getUser();if(r.error||!r.data||after.error||after.data?.user?.id!==u.data.user.id||abort.signal.aborted)throw Error('gallery not confirmed');return r.data;};
  void readGallery()
   .then(data=>{
    if(!gallery.isConnected)return;
    if(!Array.isArray(data?.universities)||data.universities.length>100)throw Error();
    const seen=new Set();
    rows=data.universities.filter(x=>{
     if(typeof x?.name!=='string'||!x.name.trim()||[...x.name].length>160||
       typeof x.photo!=='string'||!/^\/university-photos\/[a-z0-9][a-z0-9-]{0,100}\.(?:webp|jpg|jpeg|png)$/.test(x.photo)||seen.has(x.photo))return false;
     seen.add(x.photo);return true;
    });
    if(!rows.length){empty();return;}
    controls.hidden=rows.length<2;
    display(false);timer();
   }).catch(()=>{if(gallery.isConnected){empty();frame.replaceChildren();node(frame,'p','سجّل الدخول بحساب مؤكد لعرض صور الجامعات، أو حدّث الاتصال.');}});
 }
 async function page(i){
  legacyParents.clear();
  clearResults();copyPreview.hidden=true;copyPreview.replaceChildren();const current=++revision;finder.value='';empty.hidden=true;extras.forEach(b=>b.removeAttribute('aria-current'));
  if(i===10&&!adminReadable()||i===ARCHIVE_ROUTE&&!readable(ARCHIVE_ROUTE)||i>0&&i!==10&&i!==ARCHIVE_ROUTE&&(hidden.includes(String(i))||!has(String(i),'view')))i=0;
  if(mobile())fold(true);
  links.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
  q('h2').removeAttribute('data-no-ui-translation');q('.intro').removeAttribute('data-no-ui-translation');
  q('h2').textContent=titles[i];tiles.replaceChildren();lesson.replaceChildren();
  home.dataset.atlasPage=String(i);sectionBack.hidden=i===0;
  mountUniversityGallery(i===6);
  const backwardLabel='العودة إلى '+titles[lastAtlasParent(i)];
  setBackLabel(sectionBack,backwardLabel);
  sectionBack.dataset.parentLabel=backwardLabel;
  introHero.hidden=i!==0;homeSummary.hidden=i!==0;newsAdminArea.dataset.home=String(i===0);syncNewsAdminVisibility();homeWelcome.hidden=i!==0||remembered(homeWelcomeKey);tiles.classList.toggle('bioDashboard',i===0);
  tiles.classList.toggle('bioIllustratedCatalogue',i===12);setSectionArt(i);
  if(archiveBack)archiveBack.hidden=true;
  q('.intro').textContent=i===11?'':descriptions[i];view=String(i);refreshLayoutControl();mount();if(i===11||i===ARCHIVE_ROUTE){resetCopyPanel(i);return;}
  const status=records.find(x=>x.kind==='settings'&&x.section===view&&x.state==='published')?.meta.availability;
  if(i>0&&i!==10&&status&&status!=='متاح'&&rank!=='owner'){area.replaceChildren();node(area,'p',status).className='notice';return}

  actions[i].forEach(([name,fn])=>{
   const config=records.find(r=>r.kind==='settings'&&r.section===String(i)&&r.state==='published');
   const b=card(config?.meta['label'+fn]||name,()=>runLegacyAction(i,fn));b.dataset.legacy=fn;
   b.toggleAttribute('data-no-ui-translation',Boolean(config?.meta['label'+fn]));
  });
  if(i===4)card('دليل الاستخدام المصوّر',()=>openAtlasTool('./quick-guide.html'));
   if(i===9){
    card('حسابي والمشاركة في فريق الموسوعة',()=>location.assign('./account.html'));
    card('طلب رتبة بالموسوعة',()=>location.assign('./account.html#brrank-mine'));
   }
   if(i===12&&readable(12)){
    const training=button(tiles,'مسار التدريب الهندسي لجهاز ECG',()=>{if(readable(12))openAtlasTool('./ecg-training.html')},'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="3" width="20" height="15" rx="2"/><path d="M4 11h4l2-5 3 10 2-5h5M8 21h8"/></svg>');
    training.dataset.search=normalize('ECG تخطيط القلب التدريب الهندسي الأعطال الاختبار جهاز');
    const trainingHint=node(training,'small','المكونات · محاكاة · أعطال · اختبار');
    bindDeviceLanguage(training,()=>{syncDeviceButton(training,deviceText('مسار التدريب الهندسي لجهاز ECG','ECG Engineering Training (Arabic)'));trainingHint.textContent=deviceText('المكونات · محاكاة · أعطال · اختبار','Components · simulation · faults · assessment');});
    const simulationVideos=button(tiles,'فيديوهات المحاكاة',()=>openAtlasTool('./device-simulation-videos.html?rev=379'),'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none"/></svg>');
    simulationVideos.classList.add('bioSimulationVideosEntry');
    simulationVideos.dataset.search=normalize('فيديوهات المحاكاة فيديوهات شرح الأجهزة ECG ultrasound sonography X-ray pulse oximeter dialysis فيديو');
    const videoHint=node(simulationVideos,'small','٣٠ مقطعاً تعليمياً متحركاً');
    bindDeviceLanguage(simulationVideos,()=>{syncDeviceButton(simulationVideos,deviceText('فيديوهات المحاكاة','Simulation Videos'));videoHint.textContent=deviceText('٣٠ مقطعاً تعليمياً متحركاً','30 animated educational videos');});
   q('.intro').textContent='عدد بطاقات الأجهزة المتاحة '+catalogue().length+' • الصور الموثّقة فوتوغرافية ومرجعية، والرسوم المؤقتة موسومة. ابحث بالاسم أو القسم أو المكوّن.';
   for(const {d,row} of catalogue()){
    const b=button(tiles,d[1],()=>device(d,row,b));b.className='bioDeviceCard';
    const art=catalogArt(d,row);
    if(art){
     b.prepend(artImage(art.url,'bioDevicePhoto'+(art.photo?' bioReferencePhoto':'')));
     if(art.photo||!art.url.startsWith('data:image/')){
      const marker=node(b,'small',art.photo?'صورة فوتوغرافية':'رسم مؤقت');marker.className='bioType';
     }
    }
    else{const blank=node(b,'span','لا توجد صورة منشورة');blank.className='bioDevicePhoto bioImageBlank';b.prepend(blank)}
    const tag=node(b,'small',d[0]);b.querySelector('span:not(.bioImageBlank)').before(tag);
    const summary=node(b,'p',d[2]);summary.id='bioDeviceSummary-'+tiles.childElementCount;
    b.setAttribute('aria-describedby',summary.id);
    const alternate=window.BiomedAtlasDeviceEN?.translate(d,Boolean(row));
    b.dataset.search=normalize([...d.slice(0,5),...(alternate||[]).slice(0,5)].join(' '));
    bindDeviceLanguage(b,()=>{
     const display=deviceDisplay(d,row);
     syncDeviceButton(b,display[1]);summary.textContent=display[2];tag.textContent=display[0];
     const visual=b.querySelector('.bioType');
     if(visual)visual.textContent=art?.photo?deviceText('صورة فوتوغرافية','Reference photograph'):deviceText('رسم مؤقت','Temporary illustration');
     const blank=b.querySelector('.bioImageBlank');if(blank)blank.textContent=deviceText('لا توجد صورة منشورة','No published image');
    });
   }
  }
  if(i===5){
   const cloudCard=card('ملاحظات ومفضّلات الحساب',()=>location.assign('./account.html#oas-panel'));
   const scope=node(tiles,'p','حقيبة الحساب تحتاج تسجيل دخول. ملاحظات ومفضّلات هذا المتصفح تبقى هنا ولا تنتقل تلقائياً.');
   scope.id='bio-account-study-scope';
   cloudCard.setAttribute('aria-describedby',scope.id);
  }
  // JSON imports are consolidated under the drawer's advanced local tools, not repeated as ordinary lessons.
  if(i===3)card('بحوث ومراجع علمية',()=>openBibliography());
  if(i===2&&bibliography()?.knows('JCGM 200:2012')&&readable(3))card('مرجع المعايرة في المكتبة',()=>openBibliography('JCGM 200:2012'));
  if(i===13&&bibliography()?.knows('10.1038/sdata.2014.53')&&readable(3))card('مرجع NinaPro في المكتبة',()=>openBibliography('10.1038/sdata.2014.53'));
  if(i===12&&bibliography()?.knows('10.1038/s41597-020-0495-6')&&readable(3))card('مرجع بيانات تخطيط القلب في المكتبة',()=>openBibliography('10.1038/s41597-020-0495-6'));
  if(i===3)card('مصادر الأجهزة والتجارب',()=>{show('<h3>مراجع الأجهزة والمختبرات</h3>');sources.forEach((_,n)=>cite(lesson,n))});
  if(i===7)card('مشاريع برمجية متدرجة',workshop);
  if(i===6||i===7)card('مختبر تدقيق أدلة المشروع',()=>openAtlasTool('./project-evidence-lab.html'));
  if(i===7)card('بيان حقوق المشروع أو الابتكار',()=>openAtlasTool('./publication-rights.html?section=project'));
  if(i===3)card('بيان حقوق مواد المكتبة',()=>openAtlasTool('./publication-rights.html?section=library'));
  if(i===13)card('اختيار المكونات وتقدير التكلفة',assembly);
  if(i===13)card('فتح مصنع الأطراف التفاعلي',()=>openAtlasTool('./prosthetics-factory.html'));
  if(i===13){
   card('استكشاف أجزاء الساق',()=>{
    slider('نموذج هندسي مبسط لساق صناعية','زاوية الدوران',x=>x*3.6+'°');
    const model=document.createElement('div');model.style.cssText='margin:28px auto;width:60px;height:140px;transform-style:preserve-3d';
    for(const [w,h,z,y,c] of [[56,44,50,0,'#137971'],[16,80,16,44,'#657e98'],[38,16,90,124,'#123953']]){
     for(let j=0;j<6;j++){
      const face=document.createElement('div'),a=j<4?(j%2?z:w):w,b=j<4?h:z;
      face.style.cssText='position:absolute;background:'+c+';border:1px solid #b8d8df;width:'+a+'px;height:'+b+'px;left:'+(30-a/2)+'px;top:'+(y+(h-b)/2)+'px;transform:'+(j<4?'rotateY('+90*j+'deg)':'rotateX('+(j===4?90:-90)+'deg)')+' translateZ('+(j<4?(j%2?w:z):h)/2+'px)';model.append(face)
     }
    }
    lesson.append(model);const s=lesson.querySelector('input');const rotate=()=>model.style.transform='perspective(500px) rotateX(-18deg) rotateY('+s.value*3.6+'deg)';s.addEventListener('input',rotate);rotate()
   })
  }
  if(i===13)card('مختبر حركة المفصل الصناعي',()=>openAtlasTool('./prosthetics-joint-lab.html'));
  if(i===13)card('مختبر توزيع الحمل',()=>openAtlasTool('./prosthetics-load-balance-lab.html'));
  if(i===13)card('مختبر التحقق من تجميع النموذج',()=>openAtlasTool('./prosthetics-fixture-check.html'));
  if(i===5)for(const n of [4,8])if(has(String(n),'view')&&!hidden.includes(String(n)))card(titles[n],()=>navigateSection(n));
  if(i===6&&has('9','view')&&!hidden.includes('9'))card(titles[9],()=>navigateSection(9));
  if(i===1)renderMedicalCityCards();
  if(i===2){
   card('مختبر النماذج ثلاثية الأبعاد',()=>openAtlasTool('./lab3d.html'));
   card('مختبر الإشارات: المتوسط والوسيط',()=>openAtlasTool('./signal-transients-lab.html'));
   card('مختبر توأم العينات',()=>openAtlasTool('./sampling-twins-lab.html'));
   card('مختبر التكميم والقصّ',()=>openAtlasTool('./quantizer-range-lab.html'));
   card('مختبر تصحيح انحراف الحساس',()=>openAtlasTool('./sensor-calibration-lab.html'));
   card('مختبر الضوضاء المشتركة',()=>openAtlasTool('./common-mode-noise-lab.html'));
   card('مختبر انحناء العارضة ثلاثي الأبعاد',()=>openAtlasTool('./beam-bending-lab.html'));
   card('تجربة مقسّم الجهد',()=>slider('جهد الدخل 5 فولت ومقاومة علوية 10 كيلو أوم','المقاومة السفلية بالكيلو أوم',x=>(5*x/(10+x)).toFixed(3)+' V'));
   card('الإلكترونيات الطبية · قانون أوم',()=>slider('مصدر 5 فولت · I = V/R','المقاومة بالكيلو أوم',x=>x+' kΩ → '+(5/x).toFixed(3)+' mA')).dataset.biomedLab='ohms-law';
   card('التصوير الطبي · الصدى',()=>slider('نموذج بسرعة ثابتة 1540 م/ث','زمن الذهاب والعودة بالميكروثانية',x=>x+' μs → '+(.77*x).toFixed(2)+' mm'));

  }
  if(i===2){
   card('الإشارات الحيوية · المرشح',()=>slider('تردد القطع • C = 1 µF','المقاومة بالكيلو أوم',x=>x+' kΩ → '+(1000/(2*Math.PI*x)).toFixed(2)+' Hz')).dataset.biomedLab='rc-cutoff';
   card('أخذ العينات',()=>slider('إشارة جيبية 20 هرتز','معدل أخذ العينات في الثانية',x=>x+' Hz · '+(x>40?'أعلى من حد نايكويست':'لا يكفي لتمثيل مضمون')));
   card('تضخيم الإشارات',()=>slider('دخل ثابت 2 ملي فولت','معامل التضخيم المثالي',x=>'× '+x+' → '+2*x+' mV'));
  }
  if(i===6){
   card('اختبر معلوماتك • التحديات الأسبوعية والامتحانات',()=>location.assign('./weekly-exams.html'));
   card('دوري الجامعات • التحديات الشهرية وترتيب الموسم',()=>location.assign('./university-league.html'));
   card('دليل وصفحات الجامعات المسجلة (بحساب مؤكد)',()=>openAtlasTool('./universities.html'));
   card('نتائج الدوري الرسمية وأرشيف المواسم',()=>openAtlasTool('./university-results.html'));
   card('التحقق من شهادة جامعية',()=>openAtlasTool('./verify-university-award.html'));
   // The stable Account entry handles guests, pending affiliation and verified roles.
   // It never infers university powers from an encyclopedia rank or a route.
   card('جامعتي وفريقي — الانتساب والتوثيق',()=>location.assign('./account.html#university-entry'));
   card('طلب رتبة جامعية أو ترشيح سفير',()=>location.assign('./account.html#university-rank-entry'));
   if(uid&&rank){
    card('مواسم الجامعات والفرق',()=>location.assign('./account.html#aus-panel'));
    card('فريقي الجامعي',()=>location.assign('./account.html#university-team'));
    card('تحديات الجامعات والتحكيم',()=>location.assign('./account.html#auc-tools'));
    card('شهاداتي الجامعية',()=>location.assign('./account.html#university-awards'));
    card('مشاريع الفريق وموافقات المؤلفين',()=>location.assign('./account.html#university-projects'));
    if(rank==='owner'){
     card('إدارة دليل الجامعات وتوثيق البريد الجامعي',()=>location.assign('./university-registry.html'));
     card('لوحة إدارة الجامعة والفريق',()=>location.assign('./account.html#aupage-root'));
     card('الرتب الإدارية للجامعة',()=>location.assign('./account.html#university-staff-v1'));
    }
   }
   node(lesson,'p','تُعرض النتائج الرسمية المؤكدة فقط. رفع البحث للحجر الخاص للطالب المستوفي للأهلية والموافقة؛ ربط الإيداعات وإقرارات الملكية والنشر متوقفة.').className='notice bioSectionNotice';
  }
  if(i===2){
   card('الميكانيكا الحيوية',()=>slider('عزم قوة عمودية مقدارها 10 نيوتن','طول الذراع بالسنتيمتر',x=>x+' cm → '+(x/10).toFixed(1)+' N·m'));
   card('قدرة الحمل المقاوم',()=>slider('مصدر مثالي 5 فولت • P = V²/R','المقاومة بالكيلو أوم',x=>(25/x).toFixed(3)+' mW'));
   card('دقة المحول الرقمي',()=>slider('محول 12 بت • مجال من الصفر حتى الجهد المرجعي','الجهد المرجعي بعُشر الفولت',x=>(100*x/4096).toFixed(4)+' mV / LSB'));
   card('استطالة نابض',()=>slider('ثابت المرونة 200 نيوتن لكل متر • ضمن المجال الخطي','القوة بالنيوتن',x=>x*5+' mm'));
   for(const [title,label,formula,unit,calc,prompt,source] of exercises)card(title,()=>{
    slider(formula,label,x=>calc(x).toFixed(3)+' '+unit);
    node(lesson,'p',prompt);cite(lesson,source)
   });
   card('تقرير التجربة',()=>{if(uid&&rank&&has('5','view')&&has('5','add'))compose(lesson,'5','personal',null,{category:'تقرير تجربة',body:'الهدف\nالمتغيرات\nالقياسات\nالاستنتاج'});else show(uid?'صلاحية حفظ التقارير الخاصة غير مؤكدة لهذا الحساب.':'سجّل الدخول لحفظ تقريرك الخاص.')})
  }
  if(i===8){
   card('قائمة تجهيز التدريب الميداني (محلية)',()=>check('سجل المهارات',['رسم مخطط كتل جهاز','قراءة كتيب خدمة','صياغة تقرير عطل'],'skills'));
   card('قائمة تجهيز ملف التوظيف (محلية)',()=>check('تجهيز ملف التقديم',['تحديث السيرة الذاتية','توثيق مشروع مع نتائج القياس','مراجعة متطلبات الوظيفة'],'career'))
  }
  if(i===1)organizeTiles([
   ['١. جولة المستشفى',b=>b.dataset.cityGroup==='tour','هذا المسار يفتح المستشفى الافتراضي. إذا تريد الشرح والأجهزة فقط، اختَر قسماً من الدليل أدناه.'],
   ['٢. دليل الأقسام والأجهزة',b=>b.dataset.cityGroup==='wards','ابدأ بالقسم اللي يهمّك. بكل قسم قائمة أجهزة، وبالأقسام المتاحة تمرين قصير على تحليل دليل هندسي.'],
   ['٣. الهندسة الطبية والصيانة',b=>b.dataset.cityGroup==='engineering','تمارين منفصلة عن الجولة: استلام الأجهزة، ترتيب بلاغات الأقسام، وتوثيق الصيانة.'],
   ['٤. المراجع التعليمية',b=>b.dataset.cityGroup==='references']
  ]);
  if(i===2)organizeTiles([
   ['مختبرات ومحاكاة تفاعلية',b=>/^(مختبر|المختبر والمحاكاة)/.test(b.title)],
   ['الحسابات والتمارين السريعة',b=>typeof b.onclick==='function'&&!/الحزمة|تقرير/.test(b.title)],
   ['المواد والتوثيق',b=>/الحزمة|تقرير/.test(b.title)]
  ]);
  if(i===3)organizeTiles([
   ['ابدأ بالمراجع العلمية',b=>b.title==='بحوث ومراجع علمية','ابحث عن ورقة أو كتاب أو معيار علمي في دليل المراجع.'],
   ['القاموس والقراءة الإضافية',b=>['LibrarySection','DictionarySection'].includes(b.dataset.legacy)],
   ['مواد التدريب والتوثيق',b=>/الحزمة العلمية|مصادر الأجهزة|حقوق مواد المكتبة/.test(b.title)]
  ]);
  if(i===7)organizeTiles([
   ['معرض مشاريع الطلبة',b=>b.dataset.legacy==='ProjectsSection'],
   ['التطبيق والتوثيق',b=>/مشاريع برمجية|أدلة المشروع/.test(b.title)],
   ['الحزمة العلمية',b=>b.title.includes('الحزمة العلمية')]
  ]);
  if(i===13)organizeTiles([
   ['التصميم والتجميع',b=>/فتح مصنع|اختيار المكونات/.test(b.title)],
   ['مختبرات الأطراف',b=>b.title.startsWith('مختبر')||b.title==='استكشاف أجزاء الساق'],
   ['المحتوى العلمي',b=>b.title.includes('الحزمة العلمية')]
  ]);
  resetCopyPanel(i);
  if(i===10){
   if(revision!==current)return;
   show('أدوات الإدارة بحسب الصلاحيات الحالية موضّحة أدناه. إدارة الأعضاء والسجل للمالك وحده.');
  }
 }
 async function league(){
  const token=++revision;
  if(typeof sbClient==='undefined'||!sbClient){show('الدوري غير مفعّل في هذه المعاينة. السجل المحلي لا يُحتسب نتيجةً أو مشاركةً رسمية داخل BIOMEDAPP.');return;}
  show('<h3>دوري الجامعات السابق</h3><p>جارٍ الاتصال…</p>');
  const add=(tag,value,parent=lesson)=>{
   const node=document.createElement(tag);node.textContent=value;parent.append(node);return node
  };
  const form=(label,fields,table,extra={},composition=null)=>{
   const f=add('form','');
   add('h3',label,f);
   for(const [name,title,type='text',max=100,min=2] of fields){
    const input=add(max>200?'textarea':'input','',add('label',title,f));
    input.name=name; input.required=true;
    if(type==='number'){input.type=type;input.min=0;input.max=max}
    else if(type==='datetime-local')input.type=type;
    else {input.minLength=min;input.maxLength=max}
   }
   const msg=add('output','',f),send=add('button',label,f);
   f.onsubmit=async ev=>{
    ev.preventDefault();send.disabled=true;
    try{
     let payload={...extra};
     for(const [key,v] of new FormData(f)){
      const type=f.elements.namedItem(key).type;
      payload[key]=type==='number'?Number(v):type==='datetime-local'?new Date(v).toISOString():v.trim()
     }
     if(composition)payload=composition(payload);
     if(!payload||payload.deadline&&payload.starts>=payload.deadline)throw Error();
     const r=table.startsWith('@')?await sbClient.rpc('bio_association',{action:table.slice(1),details:payload}):await sbClient.from('bio_'+table).insert(payload);
     if(r.error){msg.textContent=r.error.code==='23505'?'هذا التسجيل موجود بالفعل.':'تعذر الحفظ. تحقق من الصلاحية والموعد والحقول.';return}
     if(token===revision){if(payload.title)selectedSeason='';await league()}
    }catch{msg.textContent='تحقق من اتصالك ومن ترتيب المواعيد.'}
    finally{send.disabled=false}
   }
  };
  try{
   const {data,error}=await sbClient.auth.getUser();
   if(token!==revision)return;
   if(error||!data?.user){show('سجّل الدخول لعرض المواسم والمشاركة.');button(lesson,'الحساب',()=>openAccountModal('profile'));return}
   const uid=data.user.id;
   async function rows(table,season){
    const query=sbClient.from('bio_'+table).select('*');
    const result=await (season?query.eq('season',season):query.order('deadline',{ascending:false}));
    if(result.error)throw Error();return result.data
   }
   const seasons=await rows('seasons'),owner=rank==='owner';
   const clubs=await sbClient.from('bio_clubs').select('*'),members=await sbClient.from('bio_members').select('*');
   if(clubs.error||members.error)throw Error();
   if(token!==revision)return;
   show('<h3>دوري الجامعات السابق</h3>');
   add('p','معايير النظام السابق فقط: التصميم 40 • الأدلة 40 • وضوح العرض 20. لا تمثل معايير الشبكة الجديدة.');
   if(owner)form('إنشاء موسم',[['title','اسم الموسم'],['category','تصنيف الموسم: بحث علمي، هندسي، ابتكاري'],['brief','مسألة الموسم','text',800,3],['starts','البداية بالتوقيت المحلي','datetime-local'],['deadline','إغلاق التسليم','datetime-local']],'seasons');
   const club=clubs.data.find(c=>c.captain===uid),member=members.data.find(m=>m.person===uid),admin=owner||rank==='super_admin';
   if(!club&&!member)form('طلب اعتماد جامعة وفريق',[['university','الجامعة'],['squad','اسم الفريق']],'@apply');
   for(const c of clubs.data){
    const box=add('details','');add('summary',c.university+' · '+c.squad+(c.approved?'':' • بانتظار الاعتماد'),box);
    const action=(label,op,target)=>button(box,label,async()=>{
     const code=op==='approve'?prompt('أدخل الرمز الرسمي الموحّد للجامعة بعد التحقق من هويتها'):null;
     if(op==='approve'&&!code)return;
     const r=await sbClient.rpc('bio_association',{action:op,details:{club:c.id,target,code}});
     if(r.error)add('p','تعذر التنفيذ. تحقق من الصلاحية أو وجود فريق معتمد مسبقاً.',box);else if(token===revision)league()
    });
    if(admin&&!c.approved)action('اعتماد الجامعة والفريق','approve');
    if(!club&&!member&&c.approved)action('طلب الانضمام','join');
    for(const m of members.data.filter(x=>x.club===c.id)){
     add('p',m.accepted?'عضو مقبول':'طلب انضمام',box);
     if(c.captain===uid&&!m.accepted)action('قبول العضو','accept',m.person)
    }
   }
   if(!seasons.length){add('p','لا توجد مواسم منشورة حالياً.');return}
   const pick=add('select','',add('label','الموسم'));
   seasons.forEach(s=>add('option',(Date.now()>=Date.parse(s.closing)?'الأرشيف · ':'')+s.title,pick).value=s.id);
   const season=seasons.find(s=>s.id===selectedSeason)||seasons[0];
   selectedSeason=pick.value=season.id;
   pick.onchange=()=>{selectedSeason=pick.value;league()};
   const id=season.id, now=Date.now(),open=now<Date.parse(season.deadline),final=now>=Date.parse(season.closing);
   if(admin&&open)form('اعتماد محكّم',[['target','معرّف حساب المراجع']], '@judge',{season:id});
   const phaseHeading=add('h3',now<Date.parse(season.starts)?'قريباً':open?'التسجيل والتسليم':final?'نهاية الموسم':'مرحلة التحكيم');
   add('p',season.category+' · '+season.brief);
   add('p','آخر تسليم '+new Date(season.deadline).toLocaleString('ar')+' • إعلان النتائج '+new Date(season.closing).toLocaleString('ar'));
   async function finalResults(seasonID){
    const {data,error}=await sbClient.rpc('bio_league_standings',{p_season:seasonID});
    if(error||typeof data?.closed!=='boolean'||!Array.isArray(data.standings))throw Error();
    return data
   }
   const [teams,entries,judges]=await Promise.all(['teams','entries','judges'].map(t=>rows(t,id)));
   const mine=teams.find(t=>t.captain===uid),judge=judges.some(j=>j.judge===uid);
   let judgedTeams=new Set();
   let official=null;
   try {official=await finalResults(id);}catch{}
   if(official?.closed)phaseHeading.textContent='النتائج النهائية';
   if(judge&&!mine&&!open&&!final&&!official?.closed){
    const reply=await sbClient.from('bio_scores').select('team').eq('season',id).eq('judge',uid);
    if(reply.error||!Array.isArray(reply.data))throw Error();
    judgedTeams=new Set(reply.data.map(mark=>mark.team));
   }

   if(token!==revision)return;
   const notice=add('p',official?.closed?'صدرت نتائج الموسم':final?'النتائج الرسمية غير متاحة من الخادم حالياً':(open?'المتبقي للتسليم':'المتبقي لإعلان النتيجة')+' · '+Math.ceil((Date.parse(open?season.deadline:season.closing)-now)/3600000)+' ساعة');notice.className='notice';
   if(!official?.closed&&open&&now>=Date.parse(season.starts)&&club?.approved&&!mine&&!judge)form('تسجيل الفريق الرسمي',[],'teams',{season:id,club:club.id,university:club.university,squad:club.squad});
   if(mine){
    add('h3',mine.squad);
    if(entries.some(e=>e.team===mine.id))add('p','تم استلام المشاركة.');
    else if(open&&!official?.closed){
     const research=/بحث|بحوث|research/i.test(season.category||'');
     if(research){
      add('p','مسار البحوث: سلّم ملخصاً واحداً للفريق. أدرج DOI أو مرجع الدليل نصّاً، دون بيانات خاصة أو ملفات غير منشورة.');
      form('تسليم بحث الفريق',[['title','عنوان البحث','text',160,3],['question','سؤال البحث','text',420,10],['method','المنهج','text',800,20],['evidence','النتائج والدليل أو DOI','text',780,10],['limits','الحدود وما لا تثبته النتائج','text',530,10]],'entries',{},p=>{
       const labels=[['title','العنوان'],['question','السؤال'],['method','المنهج'],['evidence','الدليل'],['limits','الحدود']];
       if(!labels.every(([k])=>typeof p[k]==='string'&&p[k].length>2))return null;
       const answer=labels.map(([k,l])=>l+': '+p[k]).join('\n\n');
       return answer.length<=3000?{season:id,team:mine.id,answer}:null;
      });
     }else form('تسليم نهائي لمرة واحدة',[['answer','الحل والأدلة','text',3000,10]],'entries',{season:id,team:mine.id});
    }
   }
   if(judge&&!mine&&!open&&!final&&!official?.closed)for(const entry of entries){
    add('h3',teams.find(t=>t.id===entry.team)?.squad);
    const answer=add('p',entry.answer);answer.style.whiteSpace='pre-wrap';
    if(judgedTeams.has(entry.team))add('p','تم التحكيم');
    else form('اعتماد الدرجة',[['design','التصميم من 40','number',40],['evidence','الأدلة من 40','number',40],['clarity','العرض من 20','number',20],['note','تعليل الدرجة','text',500,3]],'scores',{season:id,team:entry.team})
   }
   add('h3',official?.closed?'الترتيب حسب متوسط درجات المحكّمين من 100':'الفرق المسجلة');
   const list=add('ol','');
   for(const t of official?.closed?official.standings:teams){
    const profile=add('details','',add('li','',list));
    add('summary',t.university+' · '+t.squad,profile);
    add('p',season.title+' · '+season.category,profile);
    if(official?.closed)add('p',t.average===null?'دون تقييم':'المركز '+t.rank+' · '+Number(t.average).toFixed(2)+' / 100',profile);
    const past=add('div','',profile);
    button(profile,'سجل الجامعة عبر المواسم',async()=>{
     past.replaceChildren();
     try{for(const old of seasons.filter(x=>Date.parse(x.closing)<=Date.now())){
      const archived=await finalResults(old.id);
      const result=archived.closed&&archived.standings.find(x=>x.university===t.university);
      if(result)add('p',old.title+' · '+result.squad+' · '+(result.average==null?'دون تقييم':Number(result.average).toFixed(2)+' / 100'),past)
     }if(!past.children.length)add('p','لا توجد نتائج مؤرشفة.',past)}catch{add('p','تعذر تحميل الأرشيف',past)}
    })
   }
  }catch{if(token===revision)show('تعذر الوصول إلى خدمة المواسم. يلزم اتصال وخدمة مهيأة. لا تُحتسب نقاط السجل المحلي ضمن الدوري.')}
 }
 let selectedSeason='';
 // Phase 3. All mutations go through the staging RPCs.
 const names=titles.slice(), labels={pending:'بانتظار المراجعة',published:'منشور',rejected:'مرفوض',trash:'في السلة',hidden:'مخفي',private:'خاص'};
 const groups=['إعلان','جهاز|سيناريو|مخطط','تجربة|دليل مختبر','كتاب|مرجع|بحث|قاموس|دليل فني|مخطط','مسار|دورة|درس|سؤال','محاضرة عامة','خبر بطولة','مشروع|فكرة','تدريب صيفي|فرصة عمل|مهارة|توجيه مهني','نقاش|سؤال علمي|تعليق','إعلان'];
 let rank='',uid='',records=[],hidden=[],extras=[],view='0',generation=0,busy=false;
 const area=document.createElement('div');area.className='studio';root.querySelector('article').append(area);
 function node(p,tag,text=''){const n=document.createElement(tag);n.textContent=text;p.append(n);return n}
 function field(p,label,v='',type='text'){
  const n=node(node(p,'label',label),Array.isArray(type)?'select':type==='textarea'?'textarea':'input');
  if(Array.isArray(type))type.forEach(t=>node(n,'option',t).value=t);
  if(n.tagName==='INPUT')n.type=type;n.value=v??'';return n
 }
 function identity(){return records.find(x=>x.kind==='settings'&&x.section==='0'&&x.state==='published')?.meta||{}}
 function drawMenu(){
  const brand=identity();
  root.style.setProperty('--brandChoice',({'كحلي':'#12395a','بترولي':'#16596a'})[brand.palette]||'#086c69');
  extras.forEach(n=>n.remove());extras=[];
  nav.querySelectorAll('.bioNavLabel').forEach(n=>n.remove());
  const order=links.map((btn,i)=>({btn,i,row:records.find(r=>r.kind==='settings'&&r.section===String(i)&&r.state!=='trash')}));
  for(const row of records.filter(r=>r.kind==='section'&&r.section==='root'&&r.state==='published')){
   const btn=button(nav,'',()=>custom(row));extras.push(btn);order.push({btn,i:-1,row})
  }
  for(const {btn,i,row} of order){
   const baseLabel=row?.title||names[i],label=copyTitle(i,baseLabel),idx=Number(row?.meta.icon??(i<0?3:i));
   if(i>=0)titles[i]=baseLabel;
   btn.title=label;btn.setAttribute('aria-label',label);btn.toggleAttribute('data-no-ui-translation',Boolean(row?.title&&row.title!==names[i])||(copyRows.get(i)?.title!=null&&copyRows.get(i).title!==baseLabel));
   btn.innerHTML=icon(Number.isInteger(idx)&&idx>=0&&idx<paths.length?idx:3);node(btn,'span',label);
   btn.style.display=(i>=0&&!mainOrder.includes(i))||(i===10&&!adminReadable())||(i===ARCHIVE_ROUTE&&!readable(ARCHIVE_ROUTE))||(i!==0&&i!==10&&i!==ARCHIVE_ROUTE&&!has(i<0?row.id:String(i),'view'))||hidden.includes(String(i))&&i>0&&i!==10?'none':'flex';
  }
  for(const group of navSets){
   const entries=order.filter(x=>x.btn.style.display!=='none'&&(group.key==='custom'?x.i<0:group.ids.includes(x.i)));
   entries.sort((a,b)=>(a.row?.meta.order??mainOrder.indexOf(a.i))-(b.row?.meta.order??mainOrder.indexOf(b.i)));
   if(!entries.length)continue;
   if(group.label)node(nav,'span',group.label).className='bioNavLabel';
   for(const x of entries)nav.append(x.btn);
  }
 }
 function custom(row){
  if(!has(row.id,"view"))return;
  clearAtlasLocation();page(0);
  copyPreview.hidden=true;copyPreview.replaceChildren();
  sectionBack.hidden=false;introHero.hidden=true;homeSummary.hidden=true;newsAdminArea.dataset.home='false';syncNewsAdminVisibility();homeWelcome.hidden=true;tiles.classList.remove('bioDashboard');tiles.replaceChildren();view=row.id;q('h2').textContent=row.title;q('.intro').textContent=row.body;q('h2').setAttribute('data-no-ui-translation','');q('.intro').setAttribute('data-no-ui-translation','');
  links.concat(extras).forEach(b=>b.setAttribute('aria-current',String(b.title===row.title)));mount();
  if(row.meta.availability&&row.meta.availability!=='متاح'&&rank!=='owner'){area.replaceChildren();node(area,'p',row.meta.availability)}
 }
 async function refresh(){
  const id=++generation;wipeAccountAlerts();sectionContext.querySelector('#bioHomePermissionMenu')?.remove();renderHomeNews([],false,!sbClient);
  let user;
  try{
   user=(await sbClient.auth.getUser()).data?.user;
   let name='';
   if(user)try{name=(await sbClient.from('profiles').select('full_name').eq('id',user.id).maybeSingle()).data?.full_name}catch{}
   if(id!==generation)return;
   const [role,data,mask]=user?await Promise.all([sbClient.rpc('bio_rank'),sbClient.rpc('biomedapp_atlas_rows_v1'),sbClient.rpc('bio_hidden')]):[{data:''},{data:[]},{data:[]}];
   if(id!==generation)return;
   if(role.error||data.error||mask.error){
    records=[];rank=uid='';hidden=[];drawMenu();arrive(user,name);countAlerts();throw Error()
   }
   if(role.data==='owner'){
    const canonical = typeof window.verifyCanonicalOwnerSession==='function'
      && Boolean(await window.verifyCanonicalOwnerSession(user?.id));
    if(id!==generation)return;
    if(!canonical){records=[];rank=uid='';hidden=[];rights={};drawMenu();arrive(user,name);countAlerts();throw Error()}
   }
   records=Array.isArray(data.data)?data.data:[];rank=role.data||'';uid=user?.id||'';hidden=Array.isArray(mask.data)?mask.data:[];
   rights={};
   if(rank){
    const sections=['root',...titles.map((_,i)=>String(i)),...records.filter(x=>x.kind==='section').map(x=>x.id)];
    const access=await sbClient.rpc('bio_rights',{sections});
    if(id!==generation)return;
    if(!access.error&&access.data&&typeof access.data==='object')rights=access.data;else {rank='';records=[];hidden=[];}
   }
   drawMenu();if(view==='6')await page(6);else mount();arrive(user,name);countAlerts();void refreshAccountAlerts().then(()=>{if(id===generation)countAlerts();});renderHomeNews(records,!!uid&&rank==='owner',false,Boolean(uid));return true
  }catch{if(id===generation){if(!attempted)arrive(user,'');area.replaceChildren();sectionContext.replaceChildren();sectionContext.hidden=true;if(view!=='11')node(area,'small',user?'خدمة المحتوى الإضافي غير متصلة. الأدوات الأساسية متاحة.':'سجّل الدخول للوصول إلى محتوى حسابك وحقيبتك الخاصة.').className='bioConnectivityNotice';}return false}
 }
 async function save(payload,p){
  if(busy)return;busy=true;
  const out=node(p,'output','جارٍ الحفظ…');
  try{
   const res=await sbClient.rpc('bio_save',{payload});
   if(res.error||!res.data)throw Error();
   if(await refresh()){
    if(['settings','section'].includes(payload.kind)){
     const stored=records.find(x=>x.id===res.data);
     if(!stored||stored.kind!==payload.kind||stored.section!==payload.section||stored.title!==payload.title||stored.body!==payload.body||stored.state!==payload.state){
      node(area,'output','استلم الخادم طلب التعديل، لكن قراءة السجل لم تؤكد النتيجة. حدّث القسم قبل إعادة الحفظ.');
      return;
     }
    }
    if(payload.kind==='settings')await page(Number(view)||0);
    if(payload.kind==='جهاز'&&['1','12'].includes(view))await page(Number(view));
    node(sectionContext.hidden?area:sectionContext,'output','تم الحفظ في قاعدة البيانات.')
   }
  }catch{out.textContent='تعذر الحفظ. تحقق من الصلاحية وحداثة النسخة ثم أعد المحاولة.'}
  finally{busy=false}
 }
 function fileLink(p,m){
  if(!/^data:(image\/(png|jpeg|webp)|application\/pdf);base64,[A-Za-z0-9+/=]+$/.test(m.file||''))return;
  if(m.file.startsWith('data:image')){const img=node(p,'img');img.alt=m.filename||'مرفق';img.src=m.file}
  const a=node(p,'a','تنزيل المرفق');a.href=m.file;a.download='biomed.'+m.file.split('/')[1].split(';')[0]
 }
 function compose(p,key,kind,old,seed={},guard=null){
  p.replaceChildren();const m=old?.meta||seed,priv=kind==='personal',section=['settings','section'].includes(kind);
  node(p,'h3',section?'إعدادات القسم':priv?'سجل خاص بالحساب':kind);
  const title=field(p,'العنوان',old?.title||seed.title),body=field(p,'المحتوى',old?.body||seed.body,'textarea'),inputs={};
  if(section){
   if(key!=='0'&&key!=='10')inputs.availability=field(p,'حالة العرض',m.availability||'متاح',['متاح','قيد التطوير','قيد الصيانة']);
   if(key==='0'){
    inputs.welcome=field(p,'رسالة شاشة الدخول',m.welcome||'');
    inputs.mission=field(p,'رؤية الموسوعة',m.mission||'','textarea');
    inputs.palette=field(p,'لون الهوية',m.palette||'فيروزي',['فيروزي','كحلي','بترولي'])
   }
   inputs.tour=field(p,'نص الجولة التعريفية',m.tour||'');
   if(kind==='settings')for(const [name,fn] of actions[Number(key)]||[])inputs['label'+fn]=field(p,'اسم الأداة • '+name,m['label'+fn]||name);
   inputs.order=field(p,'الترتيب',m.order??(mainOrder.includes(+key)?mainOrder.indexOf(+key):mainOrder.length),'number');inputs.icon=field(p,'رقم الأيقونة من 0 إلى 13',m.icon??(Number(key)||0),'number')
  }else{
   if(kind==='جهاز'){
    inputs.department=field(p,'قسم المستشفى',m.department||devices[0][0],[...new Set(devices.map(d=>d[0]))]);
    inputs.department.disabled=Number.isInteger(m.base);
    for(const [key,label] of Object.entries({parts:'المكونات',task:'المهمة الهندسية',fault:'وصف العطل',yes:'الإجابة الصحيحة',no:'الخيار الآخر'}))inputs[key]=field(p,label,m[key])
   }
   if(priv)inputs.category=field(p,'نوع السجل',m.category||'مادة',['الجامعة والقسم والمرحلة','مادة','محاضرة','جدول دراسي','امتحان','مهمة','نتيجة','تقرير فحص','تقرير تجربة','سيرة ذاتية','تقدم تعليمي']);
   for(const [k,t] of Object.entries({group:'الجامعة أو المسار',topic:'المجال أو المادة',level:'المستوى أو المرحلة',date:'التاريخ والوقت',source:'رابط المصدر المرخّص'}))inputs[k]=field(p,t,m[k],priv&&k==="date"&&!m[k]?"datetime-local":"text");
   if(priv){
    inputs.emailReminder=field(p,'تذكير بريدي للموعد عبر خدمة الاختبار المحلية','','checkbox');inputs.emailReminder.checked=m.emailReminder===true;
    inputs.minutes=field(p,'مدة الموعد بالدقائق',m.minutes??60,'number');
    inputs.repeat=field(p,'تكرار الموعد',m.repeat||'مرة واحدة',['مرة واحدة','يومي','أسبوعي']);
   }
   if(priv)inputs.progress=field(p,'التقدم من 0 إلى 100',m.progress||0,'number');
   if(['سؤال','سيناريو'].includes(kind))for(const [k,t] of Object.entries({answer:'الإجابة الصحيحة',other:'البديل الخاطئ',reason:'التفسير العلمي'}))inputs[k]=field(p,t,m[k]);
   if(kind==='تجربة'){inputs.factor=field(p,'معامل التحويل الخطي',m.factor??1,'number');inputs.unit=field(p,'وحدة الناتج',m.unit)}
  }
  node(p,'small','رفع المرفقات الجديدة مقفّل إلى أن تتوفر خدمة التخزين والفحص الخاصة.');
  const remove=field(p,'إزالة المرفق القديم','','checkbox');
  button(p,'معاينة قبل الحفظ',async()=>{
   preview.replaceChildren();const meta={...m};delete meta.title;delete meta.body;
   for(const [k,v] of Object.entries(inputs))meta[k]=v.type==='checkbox'?v.checked:v.type==='number'?Number(v.value):v.value.trim();
   if(priv){
    if(meta.date&&Number.isFinite(Date.parse(meta.date)))meta.dueUtc=new Date(meta.date).toISOString();else delete meta.dueUtc;
    if(meta.emailReminder&&!meta.dueUtc){node(preview,'output','أدخل موعداً صالحاً للتذكير.');return}
   }
   if(remove.checked){delete meta.file;delete meta.filename}
   try{
    if(!title.value.trim()||title.value.length>180||body.value.length>12000||meta.progress<0||meta.progress>100||meta.icon<0||meta.icon>=paths.length||meta.source&&!/^https:\/\//i.test(meta.source))throw Error();
    if(priv&&(!Number.isInteger(meta.minutes)||meta.minutes<1||meta.minutes>1440))throw Error();
    if(kind==='اقتراح تعديل'&&!body.value.trim())throw Error();
    if(kind==='جهاز'&&(!body.value.trim()||!meta.parts||!meta.task||!meta.fault||!meta.yes||!meta.no||meta.yes===meta.no))throw Error();
    if(inputs.answer&&(!meta.answer||!meta.other||!meta.reason||meta.answer===meta.other||!meta.source))throw Error();
    if(['مرجع','كتاب','بحث','فرصة عمل','تدريب صيفي'].includes(kind)&&!meta.source)throw Error();
   }catch{node(preview,'output','تحقق من العنوان والحقول ورابط المصدر HTTPS وحجم المرفق.');return}
   const state=priv?'private':section||kind==='إعلان'&&key==='0'&&rank==='owner'?'published':'pending';
   const row={...old,section:key,kind,title:title.value.trim(),body:body.value,meta,state};
   node(preview,'h3',row.title);node(preview,'p',row.body);fileLink(preview,meta);
   node(preview,'p',Object.keys(inputs).map(k=>meta[k]).filter(Boolean).join(' • '));
   button(preview,state==='pending'?'إرسال للمراجعة':priv?'حفظ خاص':'تأكيد النشر',async()=>{if(guard&&!await guard()){node(preview,'output','تغيّر الحساب أو الصلاحية. افتح المادة من جديد.');return;}return save(row,preview)})
  });
  const preview=node(p,'div');p.oninput=()=>preview.replaceChildren()
 }
 function entry(p,row,actionsOnly=false){
  if(actionsOnly&&(!uid||!rank||!has(row.section,'view')))return;
  const box=node(p,actionsOnly?'section':'details'),m=row.meta||{};
  if(actionsOnly)box.className='bio-context-actions';
  if(!actionsOnly){
  node(box,'summary',row.title+' · '+(m.category||row.kind)+' · '+labels[row.state]);
  node(box,'p',[m.group,m.topic,m.level,m.date,m.progress!=null?m.progress+'%':''].filter(Boolean).join(' • '));
  node(box,'p',row.body);fileLink(box,m);
  if(typeof m.source==='string'&&m.source.trim())node(box,'p','مصدر المادة: '+m.source);
  }
  const bar=node(box,'div');bar.className='tiles';
  if(row.state==='private'||rank==='owner'&&['published','hidden'].includes(row.state)){
   const history=node(box,'div');button(bar,'النسخ السابقة',()=>versions(history,row))
  }
  const actor0=uid,role0=rank,gen0=generation,rev0=revision;
  const currentEntry=()=>actor0&&actor0===uid&&role0===rank&&gen0===generation&&rev0===revision&&box.isConnected&&records.some(x=>x.id===row.id&&x.updated===row.updated&&x.state===row.state);
  const entryGuard=async(...ops)=>{
   if(!currentEntry())return false;
   for(const op of ops)if(!await verifiedAtlasAuthority(role0,op,row.section)||!currentEntry())return false;
   return true;
  };
  const guardMessage=()=>{if(box.isConnected)node(box,'output','لم تُؤكد الصلاحية الحالية أو تغيّر السجل؛ حدّث القسم.');};
  const change=async state=>{
   if(!await entryGuard(...(state==='published'?['review','approve']:['review']))||row.author===actor0){guardMessage();return;}
   return save({...row,state},box);
  };
  const editorialState=async(state,message,ask)=>{
   const actor=uid, current=records.find(x=>x.id===row.id);
   const allowed=managed?has(row.section,'manage'):state==='published'?has(row.section,'publish'):has(row.section,'edit')&&(state!=='trash'||has(row.section,'delete'));
   if(!actor||busy||!current||current.updated!==row.updated||current.state!==row.state||!allowed)return;
   const ops=managed?['manage']:state==='published'?['publish']:state==='trash'?['edit','delete']:['edit'];
   if(!await entryGuard(...ops)){guardMessage();return;}
   if(ask&&!confirm(ask))return;
   busy=true;const pending=node(box,'output','جارٍ تحديث حالة المحتوى…');
   try{
    const res=await sbClient.rpc('bio_save',{payload:{...current,state}});
    if(res.error||!res.data||actor!==uid)throw Error();
    if(!await refresh())throw Error();
    const confirmed=records.some(x=>x.id===row.id&&x.state===state);
    if(row.kind==='جهاز'&&['1','12'].includes(view))await page(Number(view));
    if(row.kind==='مراجعة أرشيفية'&&activeArchive()&&row.meta?.ref==='items/'+activeDeptKey+'/'+String(activeItemId)&&typeof renderItemDetail==='function')renderItemDetail(activeDeptKey,activeItemId,true);
    if(actor===uid&&confirmed)
     node(area,'output',message);
    else if(actor===uid)node(area,'output','ما تأكّدت من الحالة بعد التحديث. راجع السجل قبل إعادة المحاولة.');
   }catch{if(actor===uid){const out=pending.isConnected?pending:node(area,'output');out.textContent='تعذّر تأكيد العملية. راجع الصلاحية وحالة السجل.';}}
   finally{busy=false;}
  };
  if(row.kind==='section'&&row.state==='published')button(bar,'استعراض القسم',()=>custom(row));
  if(!actionsOnly&&row.state==='published'&&m.answer){
   const out=node(box,'output');
   for(const v of [m.answer,m.other].sort(()=>Math.random()-.5)){
    const b=button(bar,'',()=>{
     out.textContent=(v===m.answer?'إجابة صحيحة. ':'الإجابة الصحيحة هي '+m.answer+'. ')+m.reason;
     if(rank&&v===m.answer)button(out,'حفظ الإنجاز',()=>save({section:'5',kind:'personal',title:row.title,body:'اجتياز السؤال',meta:{category:'تقدم تعليمي',progress:100},state:'private'},box))
    });b.textContent=v;b.title=v;b.setAttribute('aria-label',v)
   }
  }
  if(!actionsOnly&&row.kind==='تجربة'){
   const n=field(box,'قيمة الدخل',1,'number'),o=node(box,'output');n.oninput=()=>o.textContent=(Number(n.value)*Number(m.factor)).toFixed(3)+' '+m.unit;n.oninput()
  }
  const managed=['settings','section'].includes(row.kind),canEdit=managed?has(row.section,'manage'):has(row.section,'edit'),canPublish=managed?has(row.section,'manage'):has(row.section,'publish');
  if((row.state==='private'&&row.author===uid)||(canEdit&&['published','hidden'].includes(row.state))||(row.author===uid&&has(row.section,'add')&&['pending','rejected'].includes(row.state)&&row.kind!=='report'))button(bar,'تعديل',async()=>{
   const op=row.state==='private'?'view':managed?'manage':['pending','rejected'].includes(row.state)?'add':'edit';
   if(!await entryGuard(op)){guardMessage();return;}
   compose(box,row.section,row.kind,row,{},()=>entryGuard(op));
  });
  if(rank&&uid&&row.state==='published'&&has(row.section,'view')&&has(row.section,'add')&&!['settings','section','report','اقتراح تعديل'].includes(row.kind))button(bar,'اقتراح تعديل',async()=>{if(!await entryGuard('add')){guardMessage();return;}const form=node(box,'div');compose(form,row.section,'اقتراح تعديل',null,{title:('اقتراح تعديل: '+row.title).slice(0,180),body:row.body,parent:row.id,originalKind:row.kind},()=>entryGuard('add'));node(form,'p','اقتراح مستقل للمراجعة؛ لا يغيّر الأصل تلقائياً.');});
  const base=row.kind==='جهاز'&&Number.isInteger(m.base)&&Boolean(devices[m.base]);
  if(['published','hidden','trash'].includes(row.state)){
   if(canEdit&&row.state==='published')button(bar,base?'إخفاء النسخة المعدّلة':'إخفاء',()=>editorialState('hidden',base?'أُخفيت النسخة المعدّلة؛ الأصل محفوظ.':'المحتوى مخفي الآن.'));
   if(canPublish&&row.state==='hidden')button(bar,'نشر المحتوى',()=>editorialState('published','تأكد النشر.','تنشر هذا المحتوى حتى يظهر للقرّاء؟'));
   if(canEdit&&row.state==='trash')button(bar,'استعادة دون نشر',()=>editorialState('hidden','استُعيد المحتوى مخفياً، ولم يُنشر.'));
   if(canEdit&&row.state!=='trash'&&has(row.section,'delete'))button(bar,base?'نقل النسخة المعدّلة للسلة':'حذف (نقل للسلة)',()=>editorialState('trash',base?'نُقلت النسخة المعدّلة إلى السلة؛ الأصل محفوظ.':'نُقل المحتوى إلى سلة المحذوفات.','تنقل هذا العنصر إلى سلة المحذوفات؟'))
  }
  if(rank&&uid&&has(row.section,'review')&&row.state==='pending'&&row.author!==uid){
   if(row.kind!=='report'&&has(row.section,'approve'))button(bar,'اعتماد ونشر',()=>change('published'));button(bar,'رفض أو إغلاق',()=>change('rejected'))
  }
  if(rank&&row.state==='published'&&row.section==='9'){
   button(bar,'تعليق',()=>compose(box,'9','تعليق',null,{parent:row.id,title:'رد على '+row.title}));
   button(bar,'إبلاغ',()=>compose(box,'9','report',null,{parent:row.id,title:'بلاغ عن '+row.title}))
  }
 }
function archive(panel,key){
  panel.replaceChildren();
  const source=loadStore(),list=[];
  function collect(category,path,rows){
   if(!Array.isArray(rows))return;
   rows.forEach((v,index)=>{
    if(!v||typeof v!=='object')return;
    const title=String(v.title||v.name||v.term||v.question||v.word||v.label||category+' '+(index+1));
    const ref=path+'/'+(v.id||v.key||title);
    const current=records.find(x=>x.state==='published'&&x.kind==='مراجعة أرشيفية'&&x.meta.ref===ref);
    const body=Object.entries(v).filter(([k,x])=>typeof x==='string'&&x&&!/^(id|title|name|term|word|label|email|author|image|avatar|url|user|phone|created|updated|approved|reviewer|submitted|status|workflow|added|owner|editor)/i.test(k)&&!x.startsWith('data:')).map(([k,x])=>k+' — '+x).join('\n');
    list.push({category,ref,title:current?.title||title,body:current?.body||body})
   })
  }
  if(key==='1'){
   for(const dept of biomedArchiveDepartments(source))collect(dept.name||dept.title||dept.key,'items/'+dept.key,biomedArchiveEntries(source,dept.key));
   collect('أجهزة وتقنيات','devicesTechLimbs',source.devicesTechLimbs)
  }
  if(key==='2')collect('المختبرات','virtualLabs',source.virtualLabs);
  if(key==='3'){collect('القاموس','dictionary',source.dictionary);collect('المكتبة','library',source.library)}
  if(key==='7')collect('المشاريع','projects',source.projects);
  if(key==='9')collect('أفكار الفريق','teamIdeas',source.teamIdeas);
  if(!list.length)return node(panel,'p','لا توجد مواد قديمة محمّلة في هذا القسم.');
  node(panel,'p','راجع النص قبل الإرسال. تبقى النسخة الأصلية محفوظة. تُنشر المراجعة المعتمدة في القسم.');
  const search=field(panel,'البحث في الأرشيف'),results=node(panel,'div');
  search.oninput=()=>{
   results.replaceChildren();
   for(const item of list.filter(x=>(x.title+x.category+x.body).toLowerCase().includes(search.value.trim().toLowerCase()))){
    const box=node(results,'details');node(box,'summary',item.category+' · '+item.title);node(box,'p',item.body);
    button(box,'اقتراح مراجعة',()=>{box.open=true;compose(box,key,'مراجعة أرشيفية',null,item)})
   }
   if(!results.children.length)node(results,'p','لا توجد نتائج')
  };search.oninput()
 }
 async function versions(panel,row){
  panel.replaceChildren();const who=uid;
  try{
   const r=await sbClient.rpc('bio_versions',{target:row.id});
   if(r.error||!Array.isArray(r.data))throw Error();
   if(!r.data.length)node(panel,'p','لا توجد إصدارات أقدم.');
   for(const v of r.data){
    const details=node(panel,'details');node(details,'summary',v.title+' • '+new Date(v.saved).toLocaleString('ar'));
    node(details,'p',v.body);
    button(details,'اختيار هذه النسخة',()=>{
     const b=button(details,'تأكيد استعادة السجل ومرفقاته',async()=>{
      b.disabled=true;
      try{
       if(!who||who!==uid)throw Error();
       const saved=await sbClient.rpc('bio_restore',{target:row.id,version_id:v.seq,expected:row.updated});
       if(saved.error||saved.data!==row.id)throw Error();
       if(await refresh())node(area,'output','تمت الاستعادة وحُفظت النسخة السابقة.')
      }catch{node(panel,'output','تعذرت الاستعادة. راجع الصلاحية وحداثة السجل.')}
     });b.focus()
    })
   }
  }catch{node(panel,'output','لم تتوفر خدمة نسخ السجلات. تحقق من ترحيل الاستعادة.')}
 }
 function desktopAlerts(){
  if(!uid||!('Notification' in window)||Notification.permission!=='granted'||!remembered(keyFor('notify')))return;
  const pending=alerts().filter(a=>!remembered(alertKey(a))&&!remembered(keyFor('sent.'+a.id,a.personal?a.who:actor)));
  if(!pending.length)return;
  try{
   const who=uid,notice=new Notification('BIOMEDAPP',{body:'لديك مستجدات في الموسوعة. افتح الإشعارات لمراجعتها.',tag:'biomedapp'});
   notice.onclick=()=>{if(who===uid){window.focus();bell.click()}notice.close()};
   pending.forEach(a=>remember(keyFor('sent.'+a.id,a.personal?a.who:actor)))
  }catch{}
 }
 function notificationPreferences(actions){
  if(!uid||!('Notification' in window)||!window.isSecureContext)return;
  const k=keyFor('notify');
  button(actions,remembered(k)?'إيقاف إشعارات الجهاز':'تفعيل إشعارات الجهاز',async()=>{
   if(remembered(k)){memory.delete(k);try{localStorage.removeItem(k)}catch{}welcome.close();return}
   try{
    if(await Notification.requestPermission()!=='granted')throw Error();
    remember(k);desktopAlerts();welcome.close()
   }catch{node(actions,'output','لم يُمنح الإذن بإظهار الإشعارات.')}
  })
 }

const permissionLabels={view:'العرض',add:'الإضافة',edit:'التعديل',delete:'الحذف',publish:'النشر',review:'المراجعة',approve:'الاعتماد',manage:'إدارة القسم'};
 let rights={};
 function has(section,op){
  if(!rank)return op==='view';
  return rights[section]?.[op]===true
 }
 function adminReadable(){return Boolean(uid&&rank&&has('10','view')&&(has('10','review')||has('10','manage')))}
 async function verifiedAtlasAuthority(expected,op,sec){
  const who=uid,g=generation;
  if(!who||!rank||rank!==expected)return false;
  const same=()=>uid===who&&rank===expected&&generation===g;
  try{
   const live=await sbClient.auth.getUser();if(live.error||live.data?.user?.id!==who||!same())return false;
   const [rr,rights0]=await Promise.all([sbClient.rpc('bio_rank'),sbClient.rpc('bio_rights',{sections:[sec]})]);
   if(rr.error||rr.data!==expected||rights0.error||rights0.data?.[sec]?.view!==true||rights0.data?.[sec]?.[op]!==true||!same())return false;
   if(expected==='owner'&&(typeof window.verifyCanonicalOwnerSession!=='function'||!await window.verifyCanonicalOwnerSession(who)))return false;
   return same();
  }catch{return false;}
 }
 window.biomedOpenVerifiedNews=async()=>{
  if(!await verifiedAtlasAuthority('owner','manage','0')){showToast('الخبر العام متاح للمالك بعد التحقق.');return false;}
  await openVerifiedBulletin();return true;
 };
 window.biomedOpenVerifiedAdmin=async(kind)=>{
  const who=uid,role=rank,g=generation;
  if(!who||!role){showToast('سجّل الدخول ثم تحقق من صلاحياتك.');return false;}
  const same=()=>who===uid&&role===rank&&generation===g;
  if(kind==='activity'){
   if(!await verifiedAtlasAuthority('owner','manage','10')){showToast('سجل الإدارة متاح للمالك بعد التحقق.');return false;}
   await navigateSection(10);
   if(same()&&view==='10')area.querySelector('[data-verified-admin-activity]')?.click();
   return same();
  }
  await navigateSection(0);
  if(!same()||view!=='0')return false;
  const menu=sectionContext.querySelector('#bioHomePermissionMenu');
  if(!menu){showToast('لا توجد صلاحيات إدارية مؤكدة لهذا الحساب.');return false;}
  menu.scrollIntoView({block:'start'});menu.querySelector('button')?.focus();
  return true;
 };
 function ownerConsole(container){
  const card=node(container,'div');card.className='ownerPanel';
  node(card,'small','BIOMEDAPP   /   OWNER CONTROL CENTER');
  node(card,'h3','مركز تحكم المالك');
  const tools=node(card,'div');tools.className='tiles';
  const panel=node(card,'div');
  const select=(p,label,items,fixed=false)=>{
   const n=node(node(p,'label',label),'select');
   for(const [key,text] of items){const o=node(n,'option',text);o.value=key;if(!fixed&&/^[a-f0-9-]{36}$/i.test(key))o.setAttribute('data-no-ui-translation','');}
   return n
  };
  const sections=()=>titles.map((t,i)=>[String(i),t]).filter(([id])=>id!=='root').concat(records.filter(x=>x.kind==='section'&&x.state==='published').map(x=>[x.id,x.title]));
  button(tools,'الأقسام والقوائم',()=>{
   panel.replaceChildren();
   const target=select(panel,'القسم',sections().filter(([id])=>id!=='10'));
   const sheet=node(panel,'div');
   target.onchange=()=>{
    const v=target.value,custom=records.find(x=>x.id===v),cfg=records.find(x=>x.section===v&&x.kind==='settings'&&x.state!=='trash');
    if(custom)compose(sheet,custom.section,'section',custom);
    else compose(sheet,v,'settings',cfg,{title:titles[v],body:descriptions[v]})
   };target.onchange()
  });
  button(tools,'الهوية والترحيب',()=>{panel.replaceChildren();compose(panel,'0','settings',records.find(x=>x.section==='0'&&x.kind==='settings'&&x.state!=='trash'),{title:titles[0],body:descriptions[0]})});
  button(tools,'إضافة خبر مستقل',()=>void openVerifiedBulletin());
  button(tools,'تحرير شريط المستجدات',()=>void openVerifiedTicker());
  button(tools,'إدارة أعضاء الموسوعة',()=>{if(rank==='owner'&&uid)location.assign('./account.html?members=1#owner-tools')});
  button(tools,'إدارة الجامعات والفرق',()=>location.assign('./account.html#afo-panel'));
  button(tools,'طلبات المراجعة',()=>{panel.replaceChildren();const queue=records.filter(x=>x.state==='pending'&&x.author!==uid&&has(x.section,'view')&&has(x.section,'review'));node(panel,'p','بانتظار المراجعة المستقلة • '+queue.length);queue.forEach(x=>entry(panel,x))});
  button(tools,'سلة المحذوفات',()=>{panel.replaceChildren();const trash=records.filter(x=>x.state==='trash');node(panel,'p','عناصر محذوفة • '+trash.length);trash.forEach(x=>entry(panel,x))});
  let pending=false;
  async function control(cmd){
   if(rank!=='owner'||pending)return;
   if(cmd.op!=='list'&&!confirm(deviceText('تأكيد التغيير المحدد؟ سيُسجّل القرار في سجل الإدارة.','Confirm this change? It will be recorded in the administration log.')))return;
   pending=true;const feedback=node(panel,'output','جارٍ التحقق…');
   try{
    const r=await sbClient.rpc('bio_control',{cmd});
    if(r.error||!r.data||rank!=='owner')throw Error();
    if(cmd.op==='list'){render(r.data);return}
    if(r.data.ok!==true)throw Error();
    const list=await sbClient.rpc('bio_control',{cmd:{op:'list'}});
    if(list.error||!list.data)throw Error();
    render(list.data);node(panel,'output','تم حفظ القرار وتحديث القائمة.')
   }catch{feedback.textContent='تعذر تأكيد العملية. تحقق من الصلاحية والبيانات ثم أعد تحميل القائمة.'}
   finally{pending=false}
  }
  button(tools,'إدارة الحسابات والصلاحيات',async()=>{
   panel.replaceChildren();
   const mfaPanel=node(panel,'div');mfaPanel.dataset.biomedMfaUi='true';
   const note=node(mfaPanel,'p','جارٍ التحقق من جلسة المالك…');
   if(rank!=='owner'||!uid)return;
   try{
    const expected=uid;
    const valid=async()=>rank==='owner'&&uid===expected&&panel.isConnected&&mfaPanel.isConnected&&
      typeof window.verifyCanonicalOwnerSession==='function'&&Boolean(await window.verifyCanonicalOwnerSession(expected));
    if(!await valid())throw Error();
    const aal=await sbClient.auth.mfa.getAuthenticatorAssuranceLevel();
    if(aal.error||!await valid())throw Error();
    if(aal.data?.currentLevel==='aal2')return control({op:'list'});
    const f=await sbClient.auth.mfa.listFactors();
    if(f.error||!await valid())throw Error();
    const factors=(f.data?.totp||[]).filter(x=>x.status==='verified'&&/^[a-f0-9-]{36}$/i.test(x.id));
    if(!factors.length){note.textContent='يلزم إعداد تحقق المالك بخطوتين في الحساب.';const link=node(mfaPanel,'a','فتح الحساب وإعداد التحقق');link.href='./account.html';return;}
    note.textContent='أدخل رمز التحقق من تطبيق المصادقة لهذه الجلسة.';
    const factor=select(mfaPanel,'عامل التحقق',factors.map((x,i)=>[x.id,'عامل التحقق '+(i+1)]),true);
    const code=field(mfaPanel,'رمز مكوّن من 6 أرقام');
    code.type='password';code.inputMode='numeric';code.autocomplete='one-time-code';code.maxLength=6;
    let verifying=false;
    button(mfaPanel,'تحقق ثم افتح الصلاحيات',async()=>{
     if(verifying||!/^\d{6}$/.test(code.value))return;
     verifying=true;const supplied=code.value;code.value='';
     try{
      if(!await valid()||!factors.some(x=>x.id===factor.value))throw Error();
      const result=await sbClient.auth.mfa.challengeAndVerify({factorId:factor.value,code:supplied});
      const next=await sbClient.auth.mfa.getAuthenticatorAssuranceLevel();
      if(result.error||next.error||next.data?.currentLevel!=='aal2'||!await valid())throw Error();
      panel.replaceChildren();await control({op:'list'});
     }catch{note.textContent='لم يتم التحقق من جلسة المالك. لم يُنفّذ أي تعديل.'}
     finally{verifying=false}
    });
   }catch{note.textContent='تعذر تأكيد صلاحية المالك. لم يُنفّذ أي تعديل.'}
  });
  function render(data){
   panel.replaceChildren();
   const group=title=>{const g=node(panel,'details');node(g,'summary',title);return g};
   const members=data.members.map(m=>[m.id,(m.name||'عضو')+' • '+m.id.slice(0,8)]);
   const roles=data.roles.map(r=>[r.id,r.label]);
   const form=group('الرتب المخصصة');
   const label=field(form,'اسم الرتبة');
   button(form,'إنشاء رتبة',()=>control({op:'create',label:label.value.trim()}));
   if(roles.length){
    const role=select(form,'الرتبة',roles);
    button(form,'تغيير الاسم',()=>control({op:'rename',role_id:role.value,label:label.value.trim()}));
    button(form,'حذف الرتبة',()=>control({op:'drop',role_id:role.value}));
    if(members.length){
     const member=select(form,'العضو',members);
     for(const [op,title] of [['assign','إسناد الرتبة'],['unassign','سحب الرتبة']])button(form,title,()=>control({op,target:member.value,role_id:role.value}));
     for(const a of data.assignments)node(form,'p',new Map(members).get(a.member)+' • '+new Map(roles).get(a.role_id))
    }
   }
   if(members.length){
    const account=group('حالة الحساب والرتبة الأساسية');
    const target=select(account,'العضو',members),role=select(account,'الرتبة',Object.entries({student:'طالب',contributor:'مساهم',reviewer:'مراجع علمي',editor:'محرر علمي',content_manager:'مدير المحتوى',super_admin:'المدير الرئيسي'})),active=field(account,'حساب مفعّل','','checkbox');
    target.onchange=()=>{const m=data.members.find(x=>x.id===target.value);role.value=m.role;active.checked=m.active};target.onchange();
    button(account,'حفظ حالة الحساب',()=>control({op:'account',target:target.value,role:role.value,active:active.checked}))
   }
   const access=group('صلاحيات المحتوى حسب القسم');access.open=true;
   node(access,'p','المنع الصريح يتقدّم على السماح. اترك الخيار على «موروث» لاستخدام الصلاحيات الأخرى. يلزم السماح بالمراجعة والاعتماد معاً لقبول مساهمة.');
   const scope=select(access,'تطبيق على',[['member','عضو'],['role','رتبة مخصصة'],['team','فريق معتمد'],['university','جامعة معتمدة']]);
   const pane=node(access,'div');
   scope.onchange=()=>{
    pane.replaceChildren();
    const opts=({member:members,role:roles,team:data.teams.map(x=>[x.id,x.name]),university:data.universities.map(x=>[x.id,x.name])})[scope.value];
    if(!opts.length)return node(pane,'p','لا توجد عناصر متاحة لهذا النطاق.');
    const target=select(pane,'الجهة',opts),section=select(pane,'القسم',sections());
    const grid=node(pane,'div');grid.className='rightsGrid';const fields={};
    for(const [name,text] of Object.entries(permissionLabels))fields[name]=select(grid,text,[['','موروث'],['true','سماح'],['false','منع']]);
    const expires=field(pane,'انتهاء المنح والمنع • اتركه فارغاً للدوام','','datetime-local');
    target.onchange=section.onchange=()=>{
     const rule=data.rules.find(r=>r.scope===scope.value&&r.subject===target.value&&r.section===section.value);
     for(const [k,f] of Object.entries(fields))f.value=String(rule?.rights[k]??'');
     const d=rule?.expires&&new Date(rule.expires);
     expires.value=d?new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16):''
    };target.onchange();
    const args=()=>({scope:scope.value,target:target.value,section:section.value});
    button(pane,'تطبيق الصلاحيات',()=>{
     const rights=Object.fromEntries(Object.entries(fields).filter(([,x])=>x.value).map(([k,f])=>[k,f.value==='true']));
     if(!Object.keys(rights).length)return node(pane,'output','حدد صلاحية واحدة أو استخدم إلغاء التخصيص.');
     return control({op:'rule',...args(),rights,expires:expires.value?new Date(expires.value).toISOString():null})
    });
    button(pane,'إلغاء التخصيص',()=>control({op:'clear',...args()}))
   };scope.onchange()
  }
 }

 // Legacy project form delegates to the canonical reviewed-content RPC.
 // Never assert that an author's typed name proves identity or ownership.
 window.biomedAtlasCanSubmitProject=function(){return Boolean(uid&&rank&&view==='7'&&readable(7)&&has('7','add'));};
 window.biomedAtlasSubmitProject=async function(data){
  const actor=uid,role=rank,g=generation;
  const active=()=>actor===uid&&role===rank&&g===generation&&window.biomedAtlasCanSubmitProject();
  if(!active()||busy||!data||typeof data.title!=='string'||typeof data.body!=='string'||!data.title.trim()||data.title.length>180||!data.body.trim()||data.body.length>12000)return {status:'denied'};
  busy=true;
  try{
   const [u,r,access]=await Promise.all([sbClient.auth.getUser(),sbClient.rpc('bio_rank'),sbClient.rpc('bio_rights',{sections:['7']})]);
   if(!active()||u.error||u.data?.user?.id!==actor||r.error||r.data!==role||access.error||access.data?.['7']?.view!==true||access.data?.['7']?.add!==true)return {status:'denied'};
   const payload={section:'7',kind:'مشروع',title:data.title.trim(),body:data.body,meta:{},state:'pending'};
   let result;
   try{result=await sbClient.rpc('bio_save',{payload});}catch{return {status:'uncertain'};}
   if(result.error||!result.data)return {status:'uncertain'};
   // Exact readback confirms the submitted proposal, not publication.
   const check=await sbClient.rpc('biomedapp_atlas_rows_v1');
   if(!active()||check.error||!Array.isArray(check.data))return {status:'uncertain'};
   const saved=check.data.find(x=>x.id===result.data&&x.author===actor&&x.section==='7'&&x.kind==='مشروع'&&x.title===payload.title&&x.body===payload.body&&x.state==='pending');
   if(!saved)return {status:'uncertain'};
   await refresh();return {status:'confirmed'};
  }catch{return {status:'uncertain'};}finally{busy=false;}
 };
 // Contextual controls follow the section's educational content. All mutations retain
 // their existing server RPC/review rules; the UI rechecks live actor and rights.
 window.biomedAtlasArchiveEditActions=function(container,deptKey,itemId,item){
  if(!container||!item||!activeArchive()||!safeRouteKey(deptKey)||!safeRouteKey(String(itemId))||String(item.id)!==String(itemId))return;
  const actor=uid,role=rank,g=generation,ref='items/'+deptKey+'/'+String(itemId);
  container.querySelector('[data-archive-revision-overlay]')?.remove();
  const status=node(container.querySelector('.detail-card')||container,'section');status.className='spec-item';status.dataset.archiveRevisionOverlay='';
  node(status,'small','مادة أصلية ضمن الحزمة العلمية؛ لا يُحذف الأصل من واجهة الإدارة. المراجعة المسجلة منفصلة عنه.');
  if(!uid||!rank||!has('1','view'))return;
  const current=records.filter(x=>x.section==='1'&&x.kind==='مراجعة أرشيفية'&&x.state==='published'&&x.meta?.ref===ref).sort((a,b)=>String(b.updated).localeCompare(String(a.updated)))[0];
  if(current){
   node(status,'h3','مراجعة معتمدة من الموسوعة • '+current.title);
   node(status,'p',current.body).style.whiteSpace='pre-wrap';
   if(typeof current.meta?.source==='string'&&current.meta.source)node(status,'p','المصدر: '+current.meta.source);
   entry(status,current,true);
  }
  if(!has('1','add'))return;
  const title=String(item.title||'مادة علمية').trim().slice(0,180);if(!title)return;
  const fields={description:'التعريف',history:'التاريخ',physics:'آلية العمل',purpose:'الهدف والتطبيقات',signalFlow:'مسار الإشارة',versions:'الأنواع',prosCons:'المزايا والمحددات',faults:'الأعطال والسلامة',companies:'المصنّعون',manufacturing:'التصنيع',capability:'القدرات',labNote:'ملاحظة تعليمية',careTip:'ملاحظة صيانة',quizQ:'سؤال المراجعة',quizA:'الإجابة'};
  const body=Object.entries(fields).filter(([k])=>typeof item[k]==='string'&&item[k].trim()).map(([k,label])=>label+' — '+item[k]).join('\n\n').slice(0,11500);
  const source=typeof item.sourceUrl==='string'&&/^https:\/\/[^\s]+$/.test(item.sourceUrl)?item.sourceUrl:'';
  const bar=node(container.querySelector('.detail-card')||container,'div');bar.className='spec-item bio-context-actions';
  const p=node(bar,'div');
  const same=()=>actor===uid&&role===rank&&g===generation&&activeArchive()&&activeDeptKey===deptKey&&String(activeItemId)===String(itemId)&&bar.isConnected;
  const live=async()=>{if(!same())return false;try{const [u,r,access]=await Promise.all([sbClient.auth.getUser(),sbClient.rpc('bio_rank'),sbClient.rpc('bio_rights',{sections:['1','14']})]);return same()&&!u.error&&u.data?.user?.id===actor&&!r.error&&r.data===role&&!access.error&&access.data?.['1']?.view===true&&access.data?.['1']?.add===true&&access.data?.['14']?.view===true;}catch{return false;}};
  const b=button(bar,has('1','edit')?deviceText('تعديل المادة للمراجعة','Edit item for review'):deviceText('اقتراح تعديل هذه المادة','Suggest an edit to this item'),async()=>{if(b.disabled)return;b.disabled=true;p.replaceChildren();try{if(!await live())throw Error();compose(p,'1','مراجعة أرشيفية',null,{ref,title:current?.title||title,body:current?.body||body,...((current?.meta?.source||source)?{source:current?.meta?.source||source}:{})},live);node(p,'p','تبقى المادة الأصلية محفوظة؛ تنشر المراجعة المعدلة بعد اعتماد مستقل.');}catch{if(bar.isConnected)node(p,'output','تعذّر تأكيد صلاحية الاقتراح. افتح المادة من جديد.');}finally{if(b.isConnected)b.disabled=false;}});
  const report=button(bar,deviceText('إبلاغ عن خطأ علمي','Report a scientific error'),async()=>{
   if(report.disabled)return;report.disabled=true;p.replaceChildren();
   try{if(!await live())throw Error();compose(p,'1','اقتراح تعديل',null,{title:('بلاغ خطأ علمي: '+title).slice(0,180),body:'',ref,originalKind:'مراجعة أرشيفية',...(source?{source}:{})},live);node(p,'p','اكتب الخطأ ومصدر التصحيح إن وجد؛ البلاغ اقتراح مستقل للمراجعة ولا يغيّر الأصل تلقائياً.');}
   catch{if(bar.isConnected)node(p,'output','تعذّر تأكيد صلاحية إرسال البلاغ.');}finally{if(report.isConnected)report.disabled=false;}
  });report.dataset.archiveReport='true';
 };
 // Home shortcuts dispatch the very same contextual, server-revalidated actions.
 // A role name by itself never grants the shortcut or the underlying mutation.
 function renderHomePermissionMenu(host){
  if(!uid||!rank||!rights['0']||!has('0','view'))return;
  const who=uid,g=generation,role=rank;
  const menu=node(host,'section');menu.className='bioHomePermissionMenu';menu.id='bioHomePermissionMenu';
  const tr=(ar,en)=>document.documentElement.lang?.startsWith('en')?en:ar;
  node(menu,'h3',tr('أدواتك حسب الصلاحيات','Your authorized tools'));
  const top=node(menu,'div');top.className='permissionButtons';
  const destination=node(menu,'div');destination.className='permissionDestinations';destination.id='bioPermissionDestinations';destination.hidden=true;
  const active=()=>who===uid&&g===generation&&role===rank&&view==='0'&&menu.isConnected;
  const labelFor=i=>copyTitle(i,titles[i]);
  const linksFor=(allowed)=>mainOrder.filter(i=>i!==0&&i!==10&&i!==11&&readable(i)&&allowed(String(i),i)).map(i=>({key:String(i),label:labelFor(i),open:()=>navigateSection(i)}))
    .concat(records.filter(r=>r.kind==='section'&&r.state==='published'&&has(r.id,'view')&&(!r.meta?.availability||r.meta.availability==='متاح'||role==='owner')&&allowed(r.id,NaN,r)).map(r=>({key:r.id,label:r.title,open:()=>custom(r)})));
  const direct=(label,url)=>{const a=node(top,'a',label);a.href=url;a.addEventListener('click',e=>{if(!active())e.preventDefault()});return a};
  direct(tr('ملفي الشخصي','My profile'),'./account.html#oa-tabpanel-profile');
  direct(tr('أدوات حسابي وجامعتي','My account and university tools'),'./account.html');
  if(role==='owner')direct(tr('إدارة أعضاء الموسوعة','Manage encyclopedia members'),'./account.html?members=1#owner-tools');
  if(adminReadable())button(top,tr('مركز الإدارة والمراجعة','Administration and review'),()=>{if(active())void navigateSection(10)});
  function clearSelection(){for(const b of top.querySelectorAll('[aria-expanded]'))b.setAttribute('aria-expanded','false');destination.hidden=true;destination.replaceChildren();}
  function group(ar,en,kind,list){
   if(!list.length)return;
   const title=tr(ar,en),btn=button(top,title,()=>{
    if(!active())return;
    const was=btn.getAttribute('aria-expanded')==='true';clearSelection();if(was)return;
    btn.setAttribute('aria-expanded','true');destination.hidden=false;
    node(destination,'h4',tr('اختر القسم: ','Select a section: ')+title);
    const buttons=node(destination,'div');buttons.className='permissionButtons';
    for(const item of list)button(buttons,item.label,async()=>{
     if(!active())return;
     await item.open();
     if(who!==uid||g!==generation||role!==rank||view!==item.key)return;
     const target=sectionContext.querySelector('[data-home-permission-action="'+kind+'"]');
     if(target&&!target.disabled&&!target.hidden){target.scrollIntoView({block:'center'});target.click();}
    });
   });
   btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',destination.id);
  }
  group('إضافة محتوى للمراجعة','Submit content for review','add',linksFor(key=>has(key,'add')));
  group('اقتراح تعديل علمي','Suggest a scientific edit','suggest',linksFor((key,i)=>[1,2,3,7,9].includes(i)&&has(key,'add')));
  group('مراجعة المساهمات واعتمادها حسب الصلاحية','Review and approve contributions as authorized','review',linksFor(key=>has(key,'review')));
  group('إدارة المحتوى المسجّل والنشر والسلة حسب الصلاحية','Manage records, publishing and trash as authorized','edit',linksFor(key=>has(key,'edit')||has(key,'publish')||has(key,'delete')));
  group('تعديل إعدادات الأقسام','Edit section settings','manage',linksFor((key,i,row)=>has(key,'manage')&&(!row||has(row.section,'view')&&has(row.section,'manage'))));
  if(readable(12)&&has('1','view')&&has('1','add'))button(top,tr('إضافة جهاز للمراجعة','Add device for review'),async()=>{
   if(!active())return;await navigateSection(12);
   if(who===uid&&g===generation&&role===rank&&view==='12')sectionContext.querySelector('[data-home-permission-action="device"]')?.click();
  });
 }
 function sectionEditTools(key){
  sectionContext.replaceChildren();sectionContext.hidden=true;
  const n=Number(key),custom=records.find(x=>x.kind==='section'&&x.id===key&&x.state==='published');
  if(n===11)return; // Classroom renders its own server-confirmed permissions and availability.
  if(!sbClient||!uid||!rank||(!custom&&!titles[n])||!rights[key]||!has(key,'view'))return;
  const owner=rank==='owner',canManage=has(key,'manage')&&(![0,10].includes(n)||owner),canAdd=has(key,'add')&&n!==10&&n!==0;
  const deviceAdd=n===12&&has('1','view')&&has('1','add');
  sectionContext.hidden=false;
  const roles={student:'طالب',contributor:'مساهم',reviewer:'مراجع علمي',editor:'محرر علمي',content_manager:'مدير المحتوى',super_admin:'المدير الرئيسي',owner:'المالك'};
  node(sectionContext,'h3',n===0?'صلاحياتك في الموسوعة':owner?'إدارة هذا القسم (المالك)':'صلاحياتك في هذا القسم');
  node(sectionContext,'p','رتبتك الحالية: '+(roles[rank]||'عضو')+' • مؤكدة من الخادم');
  const labels={view:'العرض',add:'إرسال مساهمة للمراجعة',edit:'تعديل محتوى وفق المراجعة',delete:'النقل إلى السلة',publish:'نشر محتوى مستوفٍ للشروط',review:'مراجعة مساهمات الآخرين',approve:'اعتماد مساهمات الآخرين',manage:'إدارة إعدادات القسم'};
  const actual=Object.entries(labels).filter(([op])=>rights[key][op]===true).map(([,label])=>label);
  if(n===0)renderHomePermissionMenu(sectionContext);else node(sectionContext,'p','صلاحيات المحتوى في هذا القسم: '+(actual.join(' • ')||'لا توجد صلاحيات مؤكدة.'));
  node(sectionContext,'small','الشروط الفعلية لكل سجل والمراجعة المستقلة تبقى سارية؛ الصلاحيات الجامعية منفصلة عن رتبة الموسوعة.');
  const bar=node(sectionContext,'div');bar.className='tiles';
  const pane=node(sectionContext,'div');pane.className='bioSectionEditPane';pane.hidden=true;
  function action(label,scope,permission,run,requireOwner=false,homeKind=''){
   const b=button(bar,label,async()=>{
    if(b.disabled)return;b.disabled=true;
    const who=uid,role=rank,g=generation,here=revision;
    const same=()=>who===uid&&role===rank&&g===generation&&here===revision&&view===key&&b.isConnected;
    pane.hidden=false;pane.replaceChildren();node(pane,'p','جارٍ التحقق من الصلاحية…');
    try{
     const live=await sbClient.auth.getUser();
     if(live.error||live.data?.user?.id!==who||!same())throw Error();
     const [r,access]=await Promise.all([sbClient.rpc('bio_rank'),sbClient.rpc('bio_rights',{sections:[scope]})]);
     if(r.error||r.data!==role||access.error||access.data?.[scope]?.view!==true||access.data?.[scope]?.[permission]!==true||!same())throw Error();
     if(requireOwner&&role!=='owner')throw Error();
     if(role==='owner'&&(typeof window.verifyCanonicalOwnerSession!=='function'||!await window.verifyCanonicalOwnerSession(who)||!same()))throw Error();
     pane.replaceChildren();await run(pane);if(same())pane.querySelector('input,select,textarea')?.focus();
    }catch{if(same()){sectionContext.replaceChildren();node(sectionContext,'p','لم تُؤكد الصلاحيات الحالية. جارٍ تحديثها…');void refresh();}}
    finally{if(b.isConnected)b.disabled=false;}
   });
   if(homeKind)b.dataset.homePermissionAction=homeKind;
  }
  if(canManage&&n!==10){
   action('تعديل إعدادات هذا القسم',custom?custom.section:key,'manage',p=>{
    if(custom)compose(p,custom.section,'section',custom);
    else compose(p,key,'settings',records.find(x=>x.section===key&&x.kind==='settings'&&x.state!=='trash'),{title:titles[n],body:descriptions[n]||q('.intro').textContent||titles[n]});
   },false,'manage');
   if(n!==0)action('إضافة قسم فرعي',key,'manage',p=>compose(p,key,'section'));
  }
  if(owner&&n===0)action('إضافة خبر عام',key,'manage',p=>{p.hidden=true;return openVerifiedBulletin()},true);
  if(owner&&n===10){
   action('فتح مركز تحكم المالك',key,'manage',p=>{p.hidden=true;area.querySelector('.ownerPanel')?.scrollIntoView({block:'start'});},true);
   action('إضافة قسم رئيسي','root','manage',p=>compose(p,'root','section'),true);
  }
  if(deviceAdd)action('إضافة جهاز للموسوعة (للمراجعة)','1','add',p=>compose(p,'1','جهاز'),false,'device');
  if(canAdd){
   action(n===14?'إضافة مادة تكميلية للمراجعة':'إضافة محتوى للمراجعة',key,'add',p=>{
    const options=(groups[n]||'مقال|مرجع|درس').split('|');
    const pick=field(p,'التصنيف',options[0],options),form=node(p,'div');
    pick.onchange=()=>compose(form,key,pick.value);pick.onchange();
   },false,'add');
  }
  if(has(key,'review'))action('مساهمات القسم بانتظار المراجعة',key,'review',p=>{
   const pending=records.filter(r=>r.section===key&&r.state==='pending'&&r.author!==uid);
   if(!pending.length)node(p,'p','لا توجد مساهمات أخرى بانتظار المراجعة.');
   pending.forEach(r=>entry(p,r));
  },false,'review');
  const editRight=['edit','publish','delete'].find(op=>has(key,op));
  if(editRight)action('إدارة المحتوى المسجّل',key,editRight,p=>{
   const items=records.filter(r=>r.section===key&&r.state!=='private'&&r.kind!=='settings'&&['published','hidden','trash'].includes(r.state));
   if(!items.length)node(p,'p','لا توجد مواد إضافية مسجلة في هذا القسم حالياً.');
   items.forEach(r=>entry(p,r));
  },false,'edit');
  if([1,2,3,7,9].includes(n)&&has(key,'add'))action('اقتراح تعديل مادة علمية',key,'add',p=>archive(p,key),false,'suggest');
  if([1,2,12,13,14].includes(n))node(sectionContext,'small','الإعدادات والمحتوى الإضافي يحفظان حسب الصلاحيات؛ النماذج التفاعلية والأرشيف العلمي الأصلي ليست محررات في هذه الصفحة.');
 }
 function mount(){
  area.replaceChildren();sectionContext.replaceChildren();sectionContext.hidden=true;
  setArchive();
  if(view==='11'){
   tiles.replaceChildren();lesson.replaceChildren();
   sectionEditTools(view);const classroomStatus=records.find(x=>x.kind==='settings'&&x.section==='11'&&x.state==='published')?.meta.availability;if(rank!=='owner'&&classroomStatus&&classroomStatus!=='متاح'){node(area,'p',classroomStatus).className='notice';return;}void classroom();return;
  }
  if(view==='0')renderDashboard();
  const currentStatus=records.find(x=>x.kind==='settings'&&x.section===view&&x.state==='published')?.meta.availability;
  if(rank!=='owner'&&currentStatus&&currentStatus!=='متاح'){
   tiles.replaceChildren();lesson.replaceChildren();node(area,'p',currentStatus);return
  }
  sectionEditTools(view);
  const key=view,i=Number(key),config=records.find(x=>x.section===key&&x.kind==='settings'&&x.state!=='trash');
  if(titles[i]){q('h2').textContent=titles[i];q('h2').toggleAttribute('data-no-ui-translation',Boolean(config?.title&&config.title!==names[i]));}
  if(titles[i])for(const [label,fn] of actions[i]){
   const b=tiles.querySelector('[data-legacy="'+fn+'"]');if(!b)continue;
   const text=config?.meta['label'+fn]||label;b.title=text;b.setAttribute('aria-label',text);b.querySelector('span').textContent=text;b.toggleAttribute('data-no-ui-translation',Boolean(config?.meta['label'+fn]));
  }
  if(config){q('.intro').textContent=config.body;q('.intro').toggleAttribute('data-no-ui-translation',config.body!==descriptions[i]);fileLink(area,config.meta)}
  const bar=node(area,'div');bar.className='tiles';const panel=node(area,'div');
  // Section management/addition surface in the contextual controls below the learning content.
  // Archive recommendations appear in the contextual toolbar under actual rights.
  if(i===3&&rank==='owner'&&uid){
   const owner=uid,currentView=revision,currentSession=generation;
   const access=button(bar,'سجل تراخيص الصور (المالك)',async()=>{
    if(access.disabled)return;access.disabled=true;
    try{
     const {data:session,error}=await sbClient.auth.getUser();
     if(error||session?.user?.id!==owner)return;
     const {data:verified,error:roleError}=await sbClient.rpc('bio_rank');
     if(roleError||verified!=='owner'||owner!==uid||rank!=='owner'||currentView!==revision||currentSession!==generation||!access.isConnected)return;
     panel.replaceChildren();node(panel,'h3','سجل تراخيص الصور');
     node(panel,'p','تفاصيل المصادر محفوظة في سجلّك الخاص. لا يُنشر السجل مع الموسوعة.');
     node(panel,'p','الصور الفوتوغرافية في هذا الدليل: '+(Object.keys(photos().devices).length+6));
    }catch{}finally{if(access.isConnected)access.disabled=false}
   },'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3 M12 14v3"/></svg>');
   access.id='bioOwnerPhotoRegister';
   access.querySelector('span').hidden=true;
   access.style.cssText='inline-size:44px;min-block-size:44px;padding:.4rem;display:inline-grid;place-items:center;justify-self:start';
  }

  if(uid&&rank&&has('5','view')&&has('5','add')&&[1,5,8].includes(i))button(bar,'سجل خاص',()=>compose(panel,'5','personal',null,{category:({1:'تقرير فحص',2:'تقرير تجربة',8:'سيرة ذاتية'})[i]}))
  const rows=records.filter(x=>i===10&&adminReadable()?x.state!=='private'&&has(x.section,'view')&&(x.state==='pending'?has(x.section,'review')&&x.author!==uid:['published','hidden','trash'].includes(x.state)?has(x.section,'edit')||has(x.section,'manage')||has(x.section,'publish'):false):x.section===key&&x.kind!=='settings'&&(x.state!=='trash'||has(key,'edit')||has(key,'manage')));
  if(i===10&&rank==='owner'){
   ownerConsole(area);
   node(area,'p','المحتوى '+rows.length+' • المراجعة '+rows.filter(x=>x.state==='pending').length+' • السلة '+rows.filter(x=>x.state==='trash').length);
   const activityButton=button(bar,'سجل الإدارة',async()=>{
    const who=uid,g=generation,here=revision;const same=()=>who===uid&&g===generation&&here===revision&&view==='10'&&panel.isConnected;
    if(!await verifiedAtlasAuthority('owner','manage','10')||!same())return;
    const r=await sbClient.rpc('biomedapp_atlas_activity_v1');
    if(!same())return;
    panel.replaceChildren();if(r.error||!Array.isArray(r.data))return node(panel,'p','تعذر قراءة سجل الإدارة من الخادم');
    if(!r.data.length)node(panel,'p','لا توجد أحداث إدارة مسجلة في السجل المعتمد.');
    for(const x of r.data){
     const line=node(panel,'p',[x.admin_name,x.operation,new Date(x.at_time).toLocaleString('ar')].join(' • '));
     if(String(x.operation||'').startsWith('update:')&&x.operation!=='update:private')button(line,'استعادة النسخة السابقة',async()=>{
      if(!same()||!await verifiedAtlasAuthority('owner','manage','10')||!same()||!confirm('استعادة النسخة السابقة المعتمدة؟'))return;
      const r=await sbClient.rpc('bio_revert',{event_id:x.id});
      if(!same())return;
      if(r.error||!r.data)node(line,'output','لا توجد نسخة قابلة للاستعادة.');else await refresh()
     })
    }
   });activityButton.dataset.verifiedAdminActivity='';
  }
  if(i===5&&rank){
   const plans=schedule();
   if(plans.length){
    const agenda=node(area,'details');agenda.open=true;node(agenda,'summary','جدولي • '+plans.length);
    for(const item of plans){
     const {x:plan,start,end,delta}=item;
     const clash=plans.some(other=>item!==other&&other.start<end&&other.end>start);
     const line=node(agenda,'p',(clash?'تعارض مواعيد • ':'')+(delta<0?'فات الموعد':delta<86400000?'خلال 24 ساعة':'قادم')+' · '+plan.title+' · '+new Date(start).toLocaleString('ar')+' • '+(plan.meta.minutes||60)+' دقيقة');
     line.className='notice';
     const days=({'يومي':1,'أسبوعي':7})[plan.meta.repeat];
     if(days)button(line,'إنجاز ونقل للموعد التالي',()=>{
      const d=new Date(start);d.setDate(d.getDate()+days);
      const date=new Date(d.getTime()-60000*d.getTimezoneOffset()).toISOString().slice(0,16);
      return save({...plan,meta:{...plan.meta,date,dueUtc:d.toISOString(),progress:0}},line)
     });
     button(line,'تم الإنجاز',()=>save({...plan,meta:{...plan.meta,progress:100}},line))
    }
   }
  }
  if(!rows.length)return;
  const search=field(area,'البحث بالعنوان أو الجامعة أو المجال'),filter=field(area,'التصنيف','الكل',['الكل',...new Set(rows.map(x=>x.meta.category||x.kind))]);
  const out=node(area,'div');
  search.oninput=filter.onchange=()=>{
   out.replaceChildren();
   rows.filter(x=>(filter.value==='الكل'||(x.meta.category||x.kind)===filter.value)&&[x.title,x.body,x.meta.group,x.meta.topic].join(' ').toLowerCase().includes(search.value.trim().toLowerCase())).sort((a,b)=>(a.meta.order||0)-(b.meta.order||0)).forEach(x=>entry(out,x))
  };filter.onchange()
 }
const welcome=node(document.body,'dialog');welcome.id='bioWelcome';welcome.dir='rtl';welcome.setAttribute('aria-labelledby','bioWelcomeTitle');
 const tools=document.createElement('div');tools.className='bioTools';tools.setAttribute('role','group');tools.setAttribute('aria-label','اختصارات الموسوعة');q('article').append(tools);
 const ownerTools=node(q('article'),'div');ownerTools.className='bioTools bioAcademicOwnerTools';ownerTools.hidden=true;
 const ownerConsoleButton=button(ownerTools,'لوحة تحكم المالك',openOwnerConsole,icon(10));ownerConsoleButton.hidden=true;
 function refreshOwnerConsole(){
  ownerConsoleButton.hidden=!sbClient||!(copyOwner||homeLayoutEditable||tickerCanEdit);ownerTools.hidden=ownerConsoleButton.hidden;
  if(ownerConsoleButton.hidden)document.querySelector('[data-owner-console-copy]')?.remove();
 }
 async function openOwnerConsole(){
  if(!sbClient||!(copyOwner||homeLayoutEditable||tickerCanEdit)||ownerConsoleButton.disabled)return;
  ownerConsoleButton.disabled=true;
  const actions=panel('لوحة تحكم المالك','إدارة الموسوعة ضمن صلاحية المالك الموثقة من الخادم.',10);
  const status=node(actions,'p','جارٍ التحقق من صلاحيات التعديل…');status.setAttribute('role','status');
  button(actions,'إغلاق',()=>welcome.close());
  const timeout=work=>new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(new Error('timeout')),8000);
   work.then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)});
  });
  const [copy,layout,ticker]=await Promise.allSettled([timeout(copyApi()),timeout(layoutRequest()),refreshTicker({preserveDraft:true})]);
  ownerConsoleButton.disabled=false;
  if(!welcome.open||!actions.isConnected)return;
  const canEdit=copy.status==='fulfilled'&&copy.value?.editable===true&&copyOwner;
  const canOrder=layout.status==='fulfilled'&&layout.value?.editable===true&&homeLayoutEditable;
  const canPublish=ticker.status==='fulfilled'&&ticker.value===true&&tickerCanEdit;
  if(!canEdit&&!canOrder&&!canPublish){
   status.textContent='ما تأكدت صلاحية التعديل. حدّث الصفحة وحاول مرة ثانية.';return;
  }
  actions.replaceChildren();
  const group=(title,body)=>{
   const box=node(actions,'section');box.className='bioOwnerConsoleGroup';
   node(box,'h3',title);node(box,'p',body);return box;
  };
  if(canOrder||canEdit){
   const sections=group('الأقسام والرئيسية','رتّب بطاقات الرئيسية، أو عدّل النص الظاهر في قسم محدد.');
   if(canOrder)button(sections,'ترتيب أزرار الرئيسية',async()=>{
    welcome.close();if(view!=='0')await navigateSection(0);
    if(view==='0'&&homeLayoutEditable){if(homeLayoutPanel.hidden)openHomeLayout();homeLayoutPanel.querySelector('h3')?.focus();}
   });
   if(canEdit){
    const candidates=titles.map((label,i)=>({i,label:copyTitle(i,label)})).filter(({i})=>canCopy(i)&&readable(i));
    if(candidates.length){
     const label=node(sections,'label','اختيار القسم');
     const choice=node(label,'select');
     for(const {i,label} of candidates)node(choice,'option',label).value=String(i);
     button(sections,'تعديل عنوان ووصف القسم',async()=>{
      const i=Number(choice.value);
      if(!copyOwner||!canCopy(i)||!readable(i))return;
      welcome.close();if(view!==String(i))await navigateSection(i);
      if(view===String(i)&&copyOwner&&!copyPreview.hidden){
       const form=copyPreview.querySelector('form');
       if(form&&!form.hidden)form.querySelector('input')?.focus();else copyPreview.querySelector('button')?.click();
      }
     });
    }
   }
  }
  if(canPublish){
   const news=group('الأخبار والمستجدات','لكل زر نشر مستقل: الخبر في القائمة، ونص الشريط في الشريط فقط.');
   button(news,'إضافة خبر مستقل',async()=>{welcome.close();await openVerifiedBulletin()});
   button(news,'تحرير شريط المستجدات',async()=>{
    welcome.close();if(view!=='0')await navigateSection(0);
    if(view==='0'&&tickerCanEdit&&tickerRow&&!tickerSaving){
     if(tickerEditor.hidden)openTickerEditor();else tickerText.focus();
    }
   });
  }
  const audit=group('الحسابات والمراجعة','إدارة الأعضاء من الحساب، والمراجعات والسجل من الإدارة الموثقة.');
  if(rank==='owner'&&uid){
   button(audit,'إدارة أعضاء الموسوعة',()=>location.assign('./account.html?members=1#owner-tools'));
   button(audit,'المراجعة والإدارة',async()=>{welcome.close();if(await verifiedAtlasAuthority('owner','manage','10'))await navigateSection(10);});
   button(audit,'سجل الإدارة',()=>{welcome.close();void window.biomedOpenVerifiedAdmin('activity');});
  }
  const pending=node(actions,'details');pending.className='bioOwnerConsoleGroup';node(pending,'summary','ميزات مو متاحة من هذه اللوحة بعد');
  node(pending,'p','صور الأقسام وإغلاقها، غرف وأجهزة المستشفى، قوالب الشهادات، سلة المحذوفات، والرتب. ما تنفتح إلا بعد التحقق من حفظها وصلاحياتها على الخادم.');
  button(actions,'إغلاق',()=>welcome.close());
  actions.querySelector('button')?.focus({preventScroll:true});
 }

 const homeLayoutPanel=node(q('article'),'section');homeLayoutPanel.className='bioSectionEditPane';homeLayoutPanel.hidden=true;
 const toolIcon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>';
 const shortcutIcon={
  settings:toolIcon('M4 7h16M4 12h16M4 17h16M8 5v4m8 1v4m-5 1v4'),
  guide:toolIcon('M12 6v13M3 5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z'),
  support:toolIcon('M11 18h2m-1-4v-1c0-1 3-2 3-4a3 3 0 0 0-6 0M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z'),
  alerts:toolIcon('M10 20a2 2 0 0 0 4 0M5 17h14c-2-2-3-4-3-7a4 4 0 0 0-8 0c0 3-1 5-3 7z')
 };
 const memory=new Set();
 let actor='',display='',attempted='';
 const keyFor=(type,who=actor)=>'biomed.v3.'+type+'.'+(who||'guest');
 const scienceWelcomeKey=keyFor('science-welcome-v3','guest');
 const secondScienceWelcomeKey=keyFor('science-welcome-v3-second','guest');
 const homeWelcomeKey=keyFor('home-welcome-dismissed-v1','guest');
 function remembered(k){try{return memory.has(k)||localStorage.getItem(k)==='1'}catch{return memory.has(k)}}
 function remember(k){memory.add(k);try{localStorage.setItem(k,'1')}catch{}}
 function panel(title,subtitle,index,firstWelcome=false){
  welcome.replaceChildren();
  welcome.classList.toggle('bio-welcome-first',firstWelcome);
  let copy=welcome;
  if(firstWelcome){
   copy=node(welcome,'div');copy.className='bio-entry-copy';
   const brand=node(copy,'div');brand.className='bio-entry-brand';
   const logo=node(brand,'img');logo.src='./assets/brand/entry-mark-v70.svg';logo.alt='';logo.width=44;logo.height=44;
   const wordmark=node(brand,'span','BIOMEDAPP');wordmark.lang='en';wordmark.dir='ltr';
  }else{
   const badge=node(welcome,'div');badge.className='bioBadge';badge.innerHTML=icon(index);
  }
  const heading=node(copy,'h2',title);heading.id='bioWelcomeTitle';heading.tabIndex=-1;
  if(firstWelcome)writeWelcomeMessage(copy,subtitle);
  else node(copy,'p',subtitle);
  const actions=node(copy,'div');actions.className='bioActions';
  if(firstWelcome)window.BiomedLanguage?.addToWelcome(welcome,copy);
  if(!welcome.open)welcome.showModal();heading.focus({preventScroll:true});welcome.scrollTop=0;
  welcome.oncancel=null;window.BiomedLanguage?.refreshDialog?.(welcome);return actions
 }
 async function endTour(){
  const destination=new URLSearchParams(location.hash.slice(1));
  remember(keyFor('intro'));welcome.close();
  if(!await restoreAtlasLocation(destination))await page(0);
  q('h2').focus({preventScroll:true});root.scrollIntoView({block:'start'})
 }
 function mission(){
  const actions=panel('كلمة النظام',identity().mission||'رؤيتنا أن يجد طالب الطب الحياتي بالعربية طريقاً واضحاً من دراسة المبدأ إلى فهم الجهاز والعمل الهندسي.',4);
  for(const [label,text] of [['رسالتنا','نجمع الشرح العلمي والتجربة والمراجعة في مكان واحد.'],['أهدافنا','تنمية مهارات التحليل والتصميم والتوثيق، وربط الجامعات بالمشاريع المشتركة.'],['دورك','جرّب المحاكاة، وشارك مشروعك ومصادرك، وساعد زملاءك بتصحيح معلومة أو اقتراح تجربة.']]){
   const p=node(welcome,'p');node(p,'strong',label+' • ');p.append(text);actions.before(p)
  }
  button(actions,'الانتقال إلى الرئيسية',endTour);welcome.oncancel=e=>{e.preventDefault();endTour()}
 }
 function greeting(){
  const actions=panel('أهلاً بك'+(display?'، '+display:''),'يسعدنا انضمامك إلى مجتمع موسوعة الطب الحياتي.',0);
  button(actions,'قراءة كلمة النظام',mission);welcome.oncancel=e=>{e.preventDefault();endTour()}
 }
 const guestTour=[
  {i:14,title:'أقسام الطب الحياتي',body:'ابدأ من الفروع العلمية. اختَر تخصّصاً حتى تشوف مواضيعه وأجهزته.'},
  {i:12,title:'موسوعة الأجهزة الطبية',body:'كل بطاقة تشرح الجهاز ومبدأ عمله ومكوّناته، وتربطك بالمصطلحات القريبة منه.'},
  {i:3,title:'المكتبة والقاموس',body:'ابحث عن مرجع أو مصطلح، ونزّل الملفات التعليمية المتاحة من المكتبة.'},
  {i:2,title:'المختبرات الهندسية',body:'غيّر القيم داخل تجربة تعليمية وشوف أثرها على النتيجة.'},
  {i:13,title:'مصنع الأطراف الصناعية',body:'استكشف مكوّنات الطرف وجرّب نماذج تعليمية للحركة وتوزيع الحمل.'},
  {i:11,title:'القاعات والشبكة الجامعية',body:'القاعات الدراسية خاصة بالدعوة. سجّل الدخول وانضم برمز من التدريسي، أو استكشف التحديات من الشبكة الجامعية.'},
  {i:5,title:'حقيبة الطالب',body:'تجمع ملاحظاتك ومفضّلاتك. تقدر تكمل تصفّح الأقسام التعليمية بدون حساب.'},
  {i:4,title:'الشهادات والإنجازات',body:'تلاقيها داخل «الحساب» والقائمة. شهادات المشاركة المتاحة حالياً تجريبية، مو اعتماد رسمي.'}
 ];
 function tour(){
  const accessible=[...nav.children].map(b=>links.indexOf(b)).filter(i=>i>=0&&links[i].style.display!=='none'&&(i!==10||adminReadable()));
  const visiting=!actor;
  const route=visiting?guestTour:accessible.map(i=>({i,title:titles[i],body:records.find(r=>r.kind==='settings'&&r.section===String(i)&&r.state==='published')?.meta.tour||records.find(r=>r.kind==='settings'&&r.section===String(i)&&r.state==='published')?.body||descriptions[i]}));
  if(!route.length){void endTour();return;}
  const finish=visiting?mission:greeting;
  const step=n=>{
   const item=route[n], actions=panel(item.title,item.body,item.i);
   const count=node(welcome,'small','جولة الأقسام • '+(n+1)+' من '+route.length);
   const meter=node(welcome,'progress');meter.max=route.length;meter.value=n+1;meter.setAttribute('aria-label','تقدّم الجولة');actions.before(count,meter);
   button(actions,n+1===route.length?'إنهاء الجولة':'التالي',()=>n+1===route.length?finish():step(n+1));
   if(n)button(actions,'السابق',()=>step(n-1));
   button(actions,'تخطّي الجولة',endTour);
   welcome.oncancel=e=>{e.preventDefault();endTour()}
  };step(0)
 }

 function account(tab){
  welcome.close();window.skipGuestTeamJoin?.();window.openAccountModal(tab)
 }
 function arrive(user,name){
  const who=user?.id||'';
  actor=who;display=String(name||user?.user_metadata?.full_name||user?.email?.split('@')[0]||'').slice(0,75);
  if(typeof isPasswordRecoveryMode!=='undefined'&&isPasswordRecoveryMode)return;
  // Count two automatic home entries at most, one per document. The original
  // marker still counts as visit one for returning visitors. Don't count deep links.
  if(attempted||remembered(secondScienceWelcomeKey)||location.hash||welcome.open||document.querySelector('#accountModal.open,#testAccountDialog[open]'))return;
  // Reloads of an already-counted entry are not the next visit.
  let navType='';try{navType=performance.getEntriesByType('navigation')[0]?.type||''}catch{}
  if(remembered(scienceWelcomeKey)&&['reload','back_forward'].includes(navType))return;
  const visit=remembered(scienceWelcomeKey)?secondScienceWelcomeKey:scienceWelcomeKey;
  attempted=visit;
  showWelcome(visit===secondScienceWelcomeKey?'second':'first');
  remember(visit);
 }
 function showWelcome(kind='first'){
  const returning=kind==='second';
  const message=returning?{
   title:'أهلاً بعودتك إلى BIOMEDAPP',
   paragraphs:['يسرّنا عودتك. أكمل استكشاف الموسوعة العلمية، أو اقرأ رسالتنا وأهدافنا ودليل الاستخدام السريع.','تصفّح المحتوى التعليمي دون حساب، وسجّل الدخول للوصول إلى الأدوات التي يتيحها الخادم لحسابك.'],
   signature:welcomeMessage.signature
  }:welcomeMessage;
  const actions=panel(message.title,message,1,true);
  const leaveWelcome=()=>{window.skipGuestTeamJoin?.();remember(homeWelcomeKey);homeWelcome.hidden=true};
  const finish=()=>{leaveWelcome();void endTour()};
  // Skip sits immediately below the title, before the welcome message.
  const skip=node(actions,'button','تخطّي');skip.type='button';skip.addEventListener('click',finish);
  welcome.querySelector('#bioWelcomeTitle')?.after(skip);
  if(!actor){
   button(actions,'تسجيل الدخول',()=>{leaveWelcome();account('login')});
   button(actions,'إنشاء حساب جديد',()=>{leaveWelcome();account('register')});
   button(actions,'تصفّح مجاناً بدون حساب',finish);
  }else button(actions,'ملفي الشخصي',()=>{leaveWelcome();account('profile')});
  button(actions,returning?'الدليل السريع':'ابدأ الاستكشاف',()=>{leaveWelcome();tour()});
  button(actions,'قراءة كلمة النظام',()=>{leaveWelcome();mission()});
  welcome.oncancel=e=>{e.preventDefault();finish()};
  window.BiomedLanguage?.refreshDialog?.(welcome);
 }
 document.getElementById('drawerWelcomeMessage')?.addEventListener('click',()=>{
  window.closeBox?.('drawerBackdrop');showWelcome();
 });
 button(tools,'الإعدادات',()=>{
  const actions=panel('الإعدادات','التفضيلات والجولة التعريفية',5);
  button(actions,'تثبيت الموسوعة كتطبيق',()=>openAtlasTool('./install.html'));
  button(actions,'مشاركة الموسوعة',()=>openAtlasTool('./install.html#share'));
  button(actions,'إعادة الجولة',showWelcome);
  button(actions,actor?'الملف الشخصي':'تسجيل الدخول',()=>account(actor?'profile':'login'));
  const theme=window.toggleThemeMode;
  if(typeof theme==='function')button(actions,document.body.classList.contains('dark-mode')?'الوضع النهاري':'الوضع الليلي',()=>{theme();welcome.close()});
  if(uid&&rank)button(actions,'نسخة حقيبتي',backupPanel);
  if(typeof window.openStudentTrashModal==='function')button(actions,'محذوفات الملاحظات والمفضلة',()=>{welcome.close();window.openStudentTrashModal()});
  button(actions,'إغلاق',()=>welcome.close())
 },shortcutIcon.settings);
 function myItems(){return records.filter(x=>x.kind==='personal'&&x.state==='private'&&x.author===uid)}
 function snapshot(){return {version:1,owner:uid,created:new Date().toISOString(),items:myItems().map(({title,body,meta})=>({title,body,meta}))}}
 function readCopy(raw){
  const data=JSON.parse(raw);
  if(!uid||data.owner!==uid||data.version!==1||!Array.isArray(data.items)||!data.items.every(x=>typeof x?.title==='string'&&x.title.trim()&&x.title.length<=180&&typeof x.body==='string'&&x.body.length<=12000&&x.meta&&typeof x.meta==='object'&&!Array.isArray(x.meta)&&Object.values(x.meta).every(v=>v===null||['string','number','boolean'].includes(typeof v))))throw Error();
  const seen=new Set(myItems().map(r=>r.title));
  return data.items.filter(x=>{if(seen.has(x.title))return false;seen.add(x.title);return true})
 }
 function backupPanel(){
  const who=uid,actions=panel('نسخة حقيبتي','تنزيل نسخة JSON غير مشفّرة من سجلات حقيبتك الخاصة المحمّلة حالياً فقط. قد تشمل مرفقات مضمنة في هذه السجلات. لا تشمل القاعات الدراسية أو الحسابات أو الملفات المخزّنة خارج سجلات الحقيبة. احتفظ بها في مكان آمن. الاستعادة تعيد سجلات الحقيبة المفقودة دون استبدال الموجود.',5);
  const out=node(welcome,'output');out.setAttribute('aria-live','polite');
  button(actions,'تنزيل نسخة الحقيبة • '+myItems().length,()=>{
   if(!who||who!==uid)return;
   const link=node(welcome,'a');link.download='BIOMEDAPP-'+new Date().toISOString().slice(0,10)+'.json';
   const blob=new Blob([JSON.stringify(snapshot())],{type:'application/json'});if(blob.size>32000000){link.remove();out.textContent='تتجاوز النسخة حد الاستعادة البالغ 32 ميغابايت.';return}const url=link.href=URL.createObjectURL(blob);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
  });
  const input=field(welcome,'استعادة سجلات الحقيبة من ملف JSON','','file');input.accept='.json';
  const confirmBox=node(welcome,'div');confirmBox.className='bioActions';
  input.onchange=async()=>{
   confirmBox.replaceChildren();out.textContent='';
   try{
    const f=input.files[0];if(!f||f.size>32000000)throw Error();
    const rows=readCopy(await f.text());out.textContent='سجلات الحقيبة الجديدة • '+rows.length;
    if(rows.length)button(confirmBox,'تأكيد استعادة سجلات الحقيبة',async()=>{
     confirmBox.replaceChildren();input.disabled=true;let done=0;
     try{for(const x of rows){
      if(!who||uid!==who||!welcome.open||!confirmBox.isConnected)break;
      const result=await sbClient.rpc('bio_save',{payload:{section:'5',kind:'personal',state:'private',title:x.title,body:x.body,meta:x.meta}});
      if(result.error||!result.data)break;done++
     }}catch{}finally{out.textContent='استُعيد '+done+' من '+rows.length+' من سجلات الحقيبة.';await refresh();input.disabled=false}
    })
   }catch{out.textContent='تعذّر قراءة نسخة الحقيبة. اختر ملف JSON صالحاً لهذا الحساب حتى 32 ميغابايت.'}
  };button(actions,'إغلاق',()=>welcome.close())
 }
 function schedule(){
  const now=Date.now();
  return myItems().filter(x=>x.meta.date&&Number.isFinite(Date.parse(x.meta.date))&&Number(x.meta.progress||0)<100).map(x=>{
   const start=Date.parse(x.meta.date),end=start+60000*(Number(x.meta.minutes)||60);
   return {x,start,end,delta:start-now}
  }).sort((a,b)=>a.start-b.start)
 }
 let accountAlertRows=[],accountAlertState='idle',accountAlertTurn=0;
 function wipeAccountAlerts(){accountAlertTurn++;accountAlertRows=[];accountAlertState='idle';}
 async function refreshAccountAlerts(){
  const who=uid,role=rank,g=generation,turn=++accountAlertTurn;
  const same=()=>turn===accountAlertTurn&&uid===who&&rank===role&&generation===g;
  accountAlertRows=[];
  if(!who||!role||!sbClient){accountAlertState='idle';return false;}
  accountAlertState='loading';
  try{
   const live=await sbClient.auth.getUser();
   if(!same())return false;
   if(live.error||live.data?.user?.id!==who)throw Error();
   const verified=await sbClient.rpc('bio_rank');
   if(!same())return false;
   if(verified.error||verified.data!==role)throw Error();
   const r=await sbClient.from('notifications').select('id,title,body,target_user,created_at')
     .eq('target_user',who).is('deleted_at',null).order('created_at',{ascending:false}).limit(50);
   if(!same())return false;
   if(r.error||!Array.isArray(r.data))throw Error();
   accountAlertRows=r.data.filter(x=>x.target_user===who&&typeof x.id==='string'&&typeof x.title==='string').map(x=>({
    id:'account.'+x.id,text:x.title,body:typeof x.body==='string'?x.body:'',personal:true,who
   }));
   accountAlertState='ready';return true;
  }catch{if(same()){accountAlertRows=[];accountAlertState='error';}return false;}
 }
 function alerts(){
  const due=schedule().filter(p=>p.delta<86400000).map(p=>({id:p.x.id+p.x.updated,text:(p.delta<0?'فات الموعد • ':'خلال 24 ساعة • ')+p.x.title,i:5}));
  for(const x of records)if(x.state==='published'&&['خبر بطولة','إعلان'].includes(x.kind)&&Number(x.section)>=0&&Number(x.section)<10&&Number.isInteger(Number(x.section))&&!hidden.includes(x.section))due.push({id:x.id+x.updated,text:x.title,i:Number(x.section)});
  if(uid&&rank)due.push(...accountAlertRows.filter(x=>x.who===uid));
  return due
 }
 const alertKey=a=>keyFor('read.'+a.id,a.personal?a.who:actor);
 function countAlerts(){
  desktopAlerts();const n=alerts().filter(a=>!remembered(alertKey(a))).length;
  bell.querySelector('span').textContent='الإشعارات'+(n?' • '+n:'');bell.setAttribute('aria-label',bell.querySelector('span').textContent)
 }
 const guideShortcut=button(tools,'دليل الاستخدام المصوّر',()=>openAtlasTool('./quick-guide.html'),shortcutIcon.guide);
 guideShortcut.dataset.guideTool='';guideShortcut.querySelector('span').textContent='دليل الاستخدام';
 button(tools,'الدعم والحقوق',()=>window.openSupportRightsSection(),shortcutIcon.support).dataset.legacy=support[1];
 const bell=button(tools,'الإشعارات',async()=>{
  const who=uid,role=rank,g=generation;
  const actions=panel('الإشعارات','رسائل الحساب من الخادم ومواعيد الحساب وإعلانات الأقسام.',6);
  const same=()=>who===uid&&role===rank&&g===generation&&welcome.open&&actions.isConnected;
  const list=node(actions,'div');
  const render=()=>{
   list.replaceChildren();
   const items=alerts();
   if(who&&role)node(list,'p',accountAlertState==='loading'?'جارٍ قراءة إشعارات الحساب من الخادم…':accountAlertState==='ready'?'إشعارات الحساب مؤكدة من الخادم. علامات القراءة على هذا المتصفح فقط.':'تعذر تحديث إشعارات الحساب من الخادم. المواعيد والإعلانات منفصلة.').className='notice';
   else node(list,'p','سجّل الدخول لقراءة إشعارات حسابك.');
   const personal=items.filter(a=>a.personal),local=items.filter(a=>!a.personal);
   if(who&&role&&accountAlertState==='ready'&&!personal.length)node(list,'p','لا توجد إشعارات حساب مسجلة حالياً.');
   if(personal.length)node(list,'h4','إشعارات الحساب');
   for(const a of personal){
    const box=node(list,'section');box.className='spec-item';node(box,'strong',a.text);node(box,'p',a.body);
    const mark=button(box,remembered(alertKey(a))?'مقروء على هذا المتصفح':'تحديد كمقروء',()=>{
     if(!same())return;remember(alertKey(a));countAlerts();render();
    });mark.disabled=remembered(alertKey(a));
   }
   if(local.length)node(list,'h4','المواعيد وإعلانات الأقسام');else node(list,'p','لا توجد مواعيد أو إعلانات أقسام في هذه القائمة حالياً.');
   for(const a of local){
    const b=button(list,'',()=>{if(!same())return;remember(alertKey(a));countAlerts();welcome.close();navigateSection(a.i)});
    b.querySelector('span').textContent=(remembered(alertKey(a))?'':'● ')+a.text;b.setAttribute('aria-label',b.textContent);
   }
   if(items.length)button(list,'تحديد الكل كمقروء على هذا المتصفح',()=>{if(!same())return;items.forEach(a=>remember(alertKey(a)));countAlerts();render()});
  };
  notificationPreferences(actions);
  if(who&&role)accountAlertState='loading';
  render();
  button(actions,'تحديث من الخادم',async()=>{if(!same()||!who||!role)return;const work=refreshAccountAlerts();render();await work;if(same()){render();countAlerts();}}).disabled=!who||!role;
  button(actions,'إغلاق',()=>welcome.close());
  if(who&&role){await refreshAccountAlerts();if(same()){render();countAlerts();}}
 },shortcutIcon.alerts);
 // Public learning/navigation first; administrative and role-specific tools last.
 q('article').prepend(searchBox,introHero);
 q('article').append(homeSummary,tools,copyPreview,sectionContext,newsAdminArea,ownerTools,homeLayoutPanel);
 setInterval(()=>{if(!document.hidden){if(uid&&rank)void refreshAccountAlerts().then(()=>countAlerts());else countAlerts();}},60000);

 async function restoreAtlasLocation(params){
  const favorite=params.get('favorite');
  if(favorite)return window.biomedOpenFavorite(favorite);
  const key=params.get('area');
  const archive=key==='biomedical-sections'||key==='medical-devices'&&params.get('topic')==='archive';
  let target=null,model=null;
  const sectionParam=params.get('section');
  if(archive&&readable(ARCHIVE_ROUTE))target=ARCHIVE_ROUTE;
  else if(sectionParam==='0')target=0;
  else if(sectionParam==='10'&&adminReadable())target=10;
  else if(/^(?:[23456789]|11|12|13|14)$/.test(sectionParam??'')&&readable(Number(sectionParam)))target=Number(sectionParam);
  else if(key==='medical-devices'&&readable(12))target=12;
  else if(key==='hospital3d'&&readable(1))target=1;
  else if(key==='sampling-lab'&&readable(2))target=2;
  else if(key==='prosthetics'&&readable(13))target=13;
  else{
   const id=params.get('device3d'),origin=params.get('origin3d');
   const section=origin==='hospital'?1:origin==='catalog'?12:null;
   if(id&&section&&readable(section)){
    model=catalogue().find(({d,row})=>deviceModelId(d,row)===id);
    if(model)target=section;
   }
  }
  if(target===null)return false;
  if(home.style.display==='none')resetHome(false,window);
  const expected=revision+1;
  await page(target);
  if(model&&view===String(target)&&revision===expected)device(model.d,model.row);
  if(target===3&&view==='3'&&revision===expected&&params.get('panel')==='reading'){
   bibliography()?.render(lesson,{reference:params.get('ref'),focus:false});
  }
  if(target===2&&view==='2'&&revision===expected){
   const lab=params.get('lab');
   if(['ohms-law','rc-cutoff'].includes(lab))tiles.querySelector('[data-biomed-lab="'+lab+'"]')?.click();
  }


  if(archive&&view===String(ARCHIVE_ROUTE)&&revision===expected){
   const branch=params.get('branch'), item=params.get('item');
   if(safeRouteKey(branch)&&typeof legacyOpenDepartment==='function'&&biomedArchiveDepartments(loadStore()).some(x=>x.key===branch)){
    legacyOpenDepartment(branch);
    if(archiveBack)archiveBack.hidden=false;
    if(safeRouteKey(item)&&typeof legacyOpenItem==='function'){
     const entry=biomedArchiveEntries(loadStore(),branch).find(x=>String(x.id)===item);
     if(entry)legacyOpenItem(entry.id);
    }
   }
  }
  return true;
 }
 const routeNow=()=>restoreAtlasLocation(new URLSearchParams(location.hash.slice(1)));
 let navTimer;
 const onHistory=()=>{
  legacyParents.clear();
  clearTimeout(navTimer);
  navTimer=setTimeout(()=>{
   if(!location.hash){
    if(home.style.display==='none')resetHome(false,window);
    else void page(0);
   }else void routeNow();
  },0);
 };
 window.addEventListener('hashchange',onHistory);
 window.addEventListener('popstate',onHistory);
 window.addEventListener('pageshow',e=>{
  if(!e.persisted)return;
  resetCopyCapability();void loadSectionCopy();homeLayoutEditable=false;refreshLayoutControl();void loadHomeLayout();
  // BFCache retained the exact page; clear authority-dependent controls until live refresh.
  sectionContext.replaceChildren();sectionContext.hidden=true;bulletinModule?.wipe();void bulletinModule?.load();void refresh();
 });
 async function bootAtlas(){
  drawMenu();
  await page(0);
  home.dataset.atlasReady='true';
  if(location.hash)await routeNow();
  else if(typeof sbClient==='undefined'||!sbClient)arrive(null,'');
  const bootRevision=revision;
  await refresh();
  if(sbClient?.auth?.onAuthStateChange){
   sbClient.auth.onAuthStateChange(event=>{
    if(['SIGNED_OUT','SIGNED_IN','USER_UPDATED','MFA_CHALLENGE_VERIFIED'].includes(event)){bulletinModule?.wipe();tickerRow=null;publicTickerKnown=false;publicTickerText=null;tickerStatus='loading';}
    copyEpoch++;homeLayoutEpoch++;tickerEpoch++;
    resetCopyCapability();homeLayoutEditable=false;refreshLayoutControl();tickerCanEdit=false;tickerPending=null;tickerBase=null;
    tickerEditor.hidden=true;tickerText.value='';tickerNotice('');displayTicker();refreshOwnerConsole();
    setTimeout(()=>{void loadSectionCopy();void loadHomeLayout();void refreshTicker();void bulletinModule?.load();},0);
   });
  }
  void loadSectionCopy();void loadHomeLayout();
  if(location.hash&&revision===bootRevision&&view==='0')await routeNow();
 }
 void bootAtlas().catch(error=>{
  if(!home.hasAttribute('data-atlas-ready')){
   home.dispatchEvent(new Event('biomed-atlas-start-error'));
  }
  console.warn('BIOMEDAPP Atlas startup',error);
 });
 if(typeof sbClient!=='undefined')sbClient?.auth?.onAuthStateChange?.((event)=>{
  if(!['SIGNED_OUT','SIGNED_IN','USER_UPDATED','MFA_CHALLENGE_VERIFIED'].includes(event))return;
  generation++;wipeAccountAlerts();welcome.close();welcome.replaceChildren();actor=display='';hidden=[];records=[];rights={};rank=uid='';countAlerts();area.replaceChildren();lesson.replaceChildren();drawMenu();page(0);setTimeout(refresh,0)
 });

})();



