/* Reversible localization of the Atlas interface. Course and user text is not translated. */
(() => {
  "use strict";
  const strings = new Map(Object.entries({
    "موسوعة الطب الحياتي":"Biomedical Engineering Encyclopedia",
    "موسوعة الطب الحياتي — BIOMEDAPP":"Biomedical Engineering Encyclopedia — BIOMEDAPP",
    "أقسام علمية • مكونات تفاعلية • قاموس • مختبر افتراضي • تحديات الجامعات":"Topics • interactive components • glossary • virtual labs • university challenges",
    "القائمة":"Menu","الحساب":"Account","الحساب والملف الشخصي":"Account and profile",
    "ملاحظاتي على هذا المتصفح":"Notes on this browser",
    "مفضلاتي على هذا المتصفح":"Favorites on this browser",
    "ملاحظات ومفضّلات الحساب":"Account Notes and Favorites",
    "حقيبة الحساب تحتاج تسجيل دخول. ملاحظات ومفضّلات هذا المتصفح تبقى هنا ولا تنتقل تلقائياً.":"Sign in to use the account toolkit. This browser’s notes and favorites stay here and are not transferred automatically.",
    "أقسام الموسوعة":"Encyclopedia sections","الأقسام":"Sections",
    "الرئيسية":"Home","المدينة الطبية":"Medical City","المختبرات الهندسية":"Engineering Labs",
    "المكتبة العلمية":"Scientific Library","أكاديمية الطب الحياتي":"Biomedical Engineering Academy",
    "حقيبة الطالب":"Student Workspace","شبكة الجامعات العربية":"Arab University Network",
    "المشاريع والابتكارات":"Projects and Innovations","المركز المهني":"Career Center",
    "المجتمع الأكاديمي":"Academic Community","إدارة الموسوعة":"Encyclopedia Administration",
    "القاعات الدراسية • BIOMED Classroom":"Classrooms • BIOMED Classroom",
    "موسوعة الأجهزة الطبية":"Medical Device Catalog","مصنع الأطراف الصناعية":"Prosthetics Workshop",
    "أقسام الطب الحياتي":"Biomedical Engineering Topics","المعرفة والمراجع":"Knowledge and References",
    "المختبرات والمحاكاة":"Labs and Simulations","القاعات والمشاريع والجامعات":"Classrooms, Projects and Universities",
    "أقسام إضافية":"Additional Sections",
    "العودة إلى أدوات القسم":"Back to section tools",
    "المساعد العلمي":"Scientific Assistant","استكشف الأقسام":"Explore Sections","ابدأ الاستكشاف":"Start Exploring",
    "أهلاً بعودتك إلى BIOMEDAPP":"Welcome back to BIOMEDAPP","يسرّنا عودتك. أكمل استكشاف الموسوعة العلمية، أو اقرأ رسالتنا وأهدافنا ودليل الاستخدام السريع.":"Welcome back. Continue exploring the encyclopedia, or read our mission, goals and quick guide.","تصفّح المحتوى التعليمي دون حساب، وسجّل الدخول للوصول إلى الأدوات التي يتيحها الخادم لحسابك.":"Browse educational materials without an account, and sign in for tools your account is authorized to use.","تسجيل الدخول":"Sign In","إنشاء حساب جديد":"Create an Account","الدليل السريع":"Quick Guide","قراءة كلمة النظام":"Read Our Mission","تصفّح مجاناً بدون حساب":"Browse without an Account","تخطّي":"Skip","تخطي":"Skip","تسجيل دخول جديد":"Sign In","قناة المطورين":"Developers’ Channel",
    "جامعات الوطن العربي":"Universities Across the Arab World","الجامعات العربية":"Arab Universities",
    "إدارة الإعلانات":"Manage Announcements","العلم، التقنية، الحياة":"Science, Technology, Life",
    "العلم، التقنية، الحياة.":"Science, Technology, Life.",
    "مع تحيات المؤسس وإدارة الموسوعة.":"From the founder and the encyclopedia team.",
    "مرحباً بك في موسوعة الطب الحياتي":"Welcome to the Biomedical Engineering Encyclopedia",
    "مرحباً بك في موسوعة الطب الحياتي | BIOMEDAPP":"Welcome to BIOMEDAPP",
    "يسرّنا انضمامك إلى منصتنا التعليمية العربية المتخصصة في هندسة الطب الحياتي، حيث يجتمع العلم والتقنية والابتكار في بيئة معرفية واحدة.":"Welcome to our Arabic learning platform for biomedical engineering, where science, technology and innovation come together.",
    "استكشف الأجهزة الطبية، والمختبرات التفاعلية، والمستشفى الافتراضي، والمكتبة العلمية، وتعرّف على مجتمع طلبة هندسة الطب الحياتي في العراق والوطن العربي.":"Explore medical devices, interactive labs, the virtual hospital and the scientific library. Meet biomedical engineering students from Iraq and across the Arab world.",
    "نتطلع إلى أن تكون جزءاً من رحلتنا نحو مستقبل علمي أفضل.":"We look forward to learning and building with you.",
    "آخر التحديثات والأخبار":"Latest Updates and News","شريط أخبار الموسوعة":"Encyclopedia news ticker",
    "المستجدات":"News","إيقاف الحركة":"Pause scrolling","استئناف الحركة":"Resume scrolling",
    "جاري تجهيز الموسوعة…":"Getting the encyclopedia ready…","جارٍ تجهيز الموسوعة…":"Getting the encyclopedia ready…",
    "أعد المحاولة":"Try Again","قيد التطوير":"Under Development","قيد الصيانة":"Under Maintenance",
    "ابحث في أدوات هذا القسم":"Search this section’s tools","ابحث عن قسم أو جهاز أو مصطلح":"Search for a section, device or term",
    "لا توجد أدوات مطابقة":"No matching tools","لم نجد نتيجة مطابقة":"No matching results",
    "ابدأ رحلة التعلّم، أو ابحث في فهرس الموسوعة.":"Start learning or search the encyclopedia.",
    "اختر وحدة سريرية لاستكشاف أجهزتها وتحليل الأعطال.":"Choose a simulated clinical unit to explore devices and analyze faults.",
    "غيّر المتغيرات وقارن النتائج في نماذج تعليمية مبسطة.":"Change inputs and compare results in educational models.",
    "تصفح المراجع وفسّر مصطلحات الأجهزة.":"Browse references and look up device terminology.",
    "راجع أساسياتك ثم اختبر فهمك.":"Review the basics and test your understanding.",
    "ارجع إلى ملاحظاتك والمواد المحفوظة.":"Return to your notes and saved materials.",
    "شارك في الموسم الجامعي أو راجع سجل التدريب المنفصل.":"Join a university season or review the separate training record.",
    "استعرض أعمال الطلبة ووثّق مشروعك.":"Explore student work and document your project.",
    "تابع مهارات التدريب واستعد للتوظيف.":"Build your practical skills and prepare for employment.",
    "تعرّف إلى الفريق وطرق المساهمة في الموسوعة.":"Meet the team and learn how to contribute.",
    "الوصول حسب الرتبة وحالة الحساب.":"Access depends on your role and account status.",
    "جولة تعليمية في الأقسام":"An educational tour of the departments",
    "ملاحظاتك ومفضّلاتك":"Your notes and favorites","تجارب الإشارات والقياس":"Signal and measurement experiments",
    "مراجع وقاموس علمي":"References and scientific glossary","ملاحظاتك والمواد المحفوظة":"Notes and saved materials",
    "الفرق والمواسم الجامعية":"University teams and seasons","معرض الأعمال وتمارين المشاريع":"Project gallery and exercises",
    "صور الأجهزة وشرح عملها":"Device photos and how they work","مكونات الأطراف وتجاربها":"Prosthetic components and experiments",
    "الفروع والموضوعات العلمية":"Scientific specialties and topics","النمذجة ثلاثية الأبعاد":"3D Modeling",
    "مجسّمات وتجارب تفاعلية":"Interactive models and experiments",
    "١. جولة المستشفى":"1. Hospital Tour",
    "٢. دليل الأقسام والأجهزة":"2. Department and Device Guide",
    "٣. الهندسة الطبية والصيانة":"3. Biomedical Engineering and Maintenance",
    "٤. المراجع التعليمية":"4. Learning References",
    "ادخل المدينة الطبية":"Enter Medical City",
    "هذا المسار يفتح المستشفى الافتراضي. إذا تريد الشرح والأجهزة فقط، اختَر قسماً من الدليل أدناه.":"This opens the virtual hospital. To read about devices without entering it, choose a department from the guide below.",
    "ابدأ بالقسم اللي يهمّك. بكل قسم قائمة أجهزة، وبالأقسام المتاحة تمرين قصير على تحليل دليل هندسي.":"Pick a department to explore its devices and try a brief engineering exercise where available.",
    "تمارين منفصلة عن الجولة: استلام الأجهزة، ترتيب بلاغات الأقسام، وتوثيق الصيانة.":"Practice equipment intake, report triage and maintenance documentation outside the tour.",
    "اختَر جولة المستشفى الافتراضي، أو اقرأ دليل الأقسام والأجهزة وتمارين الهندسة والصيانة على نفس الصفحة.":"Take the virtual hospital tour or stay here to read the department and device guide and try engineering exercises.",
    "افتح المستشفى الافتراضي وتجوّل بين غرفه.":"Open the virtual hospital and explore its rooms.",
    "الطوارئ":"Emergency","العناية المركزة":"Intensive Care","العمليات":"Operating Rooms","القلب":"Cardiology",
    "التصوير الطبي":"Medical Imaging","المختبرات الطبية":"Clinical Laboratories","غسيل الكلى":"Dialysis",
    "حديثو الولادة":"Neonatal Care","التأهيل":"Rehabilitation","التعقيم":"Sterilization","ورشة الهندسة الطبية":"Biomedical Engineering Workshop",
    "أجهزة غير مصنفة":"Uncategorized Devices",
    "تمرين استلام الأجهزة ومطابقة السجل":"Equipment Intake Exercise","مكتب مهندس الطب الحياتي":"Biomedical Engineering Office","الصيانة":"Maintenance",
    "قارن بيانات الجهاز مع سجل الاستلام.":"Compare a device record with the intake log.",
    "رتّب البلاغات وأولويات الفحص.":"Triage reports and prioritize inspections.",
    "وثّق معلومات الجهاز ونتيجة الفحص الافتراضي.":"Document a device and its simulated inspection.",
    "الدعم والحقوق":"Support and Rights","دليل الأجهزة والتقنيات":"Devices and Technology Guide",
    "المختبر والمحاكاة":"Labs and Simulations","المراجع":"References","القاموس":"Glossary",
    "اختبار سريع":"Quick Quiz","دليل الدراسة":"Study Guide","ملاحظاتي":"My Notes","المفضلة":"Favorites",
    "السجل والتدريب المحلي":"Records and Local Training","معرض المشاريع وإضافة مشروع":"Browse or Add a Project",
    "فريق الموسوعة":"Encyclopedia Team","طلب رتبة":"Request a Role",
    "فتح القاعات الدراسية":"Open Classrooms","أعد قفل القاعات":"Lock Classrooms Again",
    "تحقّق من حالة القفل":"Check Lock Status","رمز دخول المالك":"Owner Access Code","فتح القاعات":"Unlock Classrooms",
    "القاعات مقفلة الآن.":"Classrooms are now locked.",
    "جارٍ التحقق من حالة القاعات…":"Checking classroom access…",
    "جارٍ التحقق من إعادة القفل…":"Confirming that classrooms are locked…",
    "شبكة الجامعات والمشاريع":"University Network and Projects","الموسوعة العلمية":"Scientific Encyclopedia","التدريب والمحاكاة":"Training and Simulation","شبكة الجامعات":"University Network","الحساب والإعدادات":"Account and Settings","أدوات المعاينة الخاصة":"Private Preview Tools","الأهم أولاً":"Essential Topics First","مفضلاتي":"My Favorites","دليل الاستخدام":"User Guide","تقديم مساهمة":"Submit a Contribution","إضافة محتوى علمي":"Add Scientific Content","مفضلاتي المحفوظة":"My Saved Favorites",
    "القائمة الرئيسية":"Main Menu","إغلاق القائمة":"Close Menu","التنقل والاستكشاف":"Browse and Explore",
    "الرئيسية والأقسام العلمية":"Home and Scientific Sections","الأجهزة وتقنيات الأطراف":"Devices and Prosthetic Technology",
    "تحديات الجامعات":"University Challenges","قاموس المصطلحات":"Terminology Glossary",
    "المختبر الافتراضي":"Virtual Lab","المختبر ثلاثي الأبعاد 3D ↗":"3D Lab ↗","مصنع الأطراف الصناعية ↗":"Prosthetics Workshop ↗",
    "المساهمات العلمية":"Scientific Contributions","إرسال مقترح / مسودة":"Submit a Proposal or Draft",
    "إدارة فريق الموسوعة":"Manage the Encyclopedia Team","أدوات الطالب":"Student Tools",
    "اختبار سريع للطلبة":"Student Quick Quiz","ملاحظاتي الدراسية":"My Study Notes","قائمة المفضلة":"Favorite Items",
    "الدليل السريع للطلبة":"Student Quick Guide","المسارات التعليمية":"Learning Paths","الحساب والدعم":"Account and Support",
    "ملفي الشخصي":"My Profile","طلب رتبة بالموسوعة":"Request encyclopedia rank","حساب المعاينة (":"Preview account (","زائر":"Guest","طالب":"Student",
    "الشهادات والإنجازات":"Certificates and Achievements","طلب رتبة جامعية":"Request a University Role",
    "استعادة كلمة المرور":"Reset Password","الدعم والتواصل والحقوق":"Support, Contact and Rights","تسجيل الخروج من الحساب":"Sign Out",
    "التفضيلات والمزامنة":"Preferences and Sync","تبديل الوضع الليلي / النهاري":"Switch Light / Dark Mode",
    "إظهار رسالة الترحيب":"Show Welcome Message","مزامنة سحابية":"Cloud Sync","تثبيت الموسوعة كتطبيق":"Install the App","مشاركة الموسوعة":"Share BIOMEDAPP",
    "الفريق والإدارة":"Team and Administration","لوحة إدارة الفريق والحسابات":"Team and Account Dashboard",
    "المراجعة والاعتماد (":"Review and Approval (","+ قسم جديد":"+ New Section","إدارة الأقسام":"Manage Sections",
    "+ جهاز / موضوع":"+ Device or Topic","سجل نشاطات الفريق":"Team Activity Log",
    "إرسال إشعار عام للأعضاء":"Send a Member Announcement","النسخ الاحتياطي وإعدادات GitHub":"Backups and GitHub Settings",
    "موسوعة الطب الحياتي — منصة علمية وتعاونية":"Biomedical Engineering Encyclopedia — a collaborative learning platform",
    "تم تطوير الموسوعة من قبل طلبة جامعة الشطرة":"Developed by students of Al-Shatrah University",
    "إدارة الأخبار والمستجدات":"News and updates administration"
  }));
  for(const [ar,en] of [
    ["كتب ومصادر إضافية","Additional Books and Resources"],["دوري الجامعات السابق","Past University League"],
    ["ابدأ بالمراجع العلمية","Start With Scientific References"],["بحوث ومراجع علمية","Research and Scientific References"],
    ["ابحث عن ورقة أو كتاب أو معيار علمي في دليل المراجع.","Find a paper, book or scientific standard in the reference guide."],
    ["القاموس والقراءة الإضافية","Glossary and Further Reading"],["مواد التدريب والتوثيق","Training Materials and Documentation"],
    ["أغلق محرر الترتيب","Close Layout Editor"],["اعرض ترتيبات الرئيسية السابقة","Show Previous Home Layouts"],["ترتيبات الرئيسية السابقة","Previous Home Layouts"],
    ["جارٍ قراءة ترتيبات الرئيسية السابقة…","Loading previous home layouts…"],["ماكو ترتيبات سابقة محفوظة.","There are no saved previous layouts."],
    ["هذا ترتيب سابق للمعاينة. اضغط احفظ الترتيب إذا تريد تطبّقه.","This is a preview of a previous layout. Select Save Layout to apply it."],
    ["اختَر ترتيباً سابقاً للمعاينة. ما تغير ترتيب الموقع.","Choose a layout to preview. The site layout has not changed."],
    ["تعذّر تحميل الترتيبات السابقة. ترتيب الموقع ما تغيّر.","Previous layouts could not load. The site layout has not changed."],
    ["لوحة تحكم المالك","Owner Dashboard"],["إدارة النسخة الخاصة. التعديلات ما تنتقل إلى الموقع الرسمي.","Manage the private preview. Changes do not carry over to the official site."],
    ["جارٍ التحقق من صلاحيات التعديل…","Checking edit access…"],["ما تأكدت صلاحية التعديل. حدّث الصفحة وحاول مرة ثانية.","Edit access could not be verified. Reload and try again."],
    ["الأقسام والرئيسية","Sections and Home"],["رتّب بطاقات الرئيسية، أو عدّل النص الظاهر في قسم محدد.","Reorder home cards or edit the text of a section."],
    ["ترتيب أزرار الرئيسية","Reorder Home Cards"],["اختيار القسم","Choose a Section"],["تعديل عنوان ووصف القسم","Edit Section Title and Description"],
    ["تحرير شريط المستجدات","Edit the News Ticker"],["تحرير نص الشريط داخل المعاينة، من دون إرسال إشعار للأعضاء.","Edit the ticker in the preview without notifying members."],
    ["المراجعة والسجل","Review and History"],["راجع آخر تعديلات الأقسام وترتيب البطاقات والمستجدات.","Review recent changes to sections, card order and news."],
    ["سجل تعديلات المعاينة","Preview Change History"],["ميزات مو متاحة من هذه اللوحة بعد","Not Yet Available from This Dashboard"],
    ["صور الأقسام وإغلاقها، غرف وأجهزة المستشفى، قوالب الشهادات، سلة المحذوفات، والرتب. ما تنفتح إلا بعد التحقق من حفظها وصلاحياتها على الخادم.","Section images and access, hospital rooms and equipment, certificate templates, deleted items and roles stay unavailable until their saving and permissions are verified on the server."],
    ["تحليل دليل افتراضي: قناة العرض الغائبة", "Analyze simulated evidence: Missing display channel"],
    ["سجّل مولّد الاختبار ثلاث موجات افتراضية. ملف القياس المحفوظ يحوي القنوات الثلاث، لكن واجهة العرض تعرض الأولى والثالثة فقط.", "The test generator recorded three simulated waveforms. The saved measurement file contains all three channels, but the display only shows the first and third."],
    ["أقارن ربط القناة الثانية بواجهة العرض", "Check how channel two is mapped to the display."],
    ["أفترض أن المولّد لم ينتج القناة الثانية", "Assume the generator never produced channel two."],
    ["استنتاج مدعوم: وجود القناة في الملف يدعم فحص الربط بين السجل والعرض أولاً، ولا يثبت سبباً مادياً.", "Supported conclusion: The channel is in the file. Check the path from the record to the display first; the evidence does not establish a hardware cause."],
    ["تحليل دليل افتراضي: إنذار ظاهر بلا صوت", "Analyze simulated evidence: Visible alarm with no sound"],
    ["محاكي محطة العمليات يعرض حدث الإنذار ويسجّله في وقت واحد. سجل خرج الصوت الافتراضي لا يحوي الحدث.", "The simulated operating station displays an alarm and records it simultaneously. The simulated audio-output log does not contain the event."],
    ["أقارن سجل الحدث مع خرج الصوت الافتراضي", "Compare the event log with the simulated audio-output log."],
    ["أعامل غياب الصوت كدليل على غياب الحدث", "Treat silence as evidence that the event did not happen."],
    ["استنتاج مدعوم: الحدث مثبت في سجل المحاكي. غياب تمثيله الصوتي مسار آخر للفحص في النموذج.", "Supported conclusion: The event exists in the simulation log. Investigate its missing audio representation separately in this model."],
    ["تحليل دليل افتراضي: طابع زمني غير متطابق", "Analyze simulated evidence: Mismatched timestamps"],
    ["أعاد المحاكي تشغيل الملف نفسه على لوحتين. تطابقت العينات، لكن طوابع اللوحة الثانية تقدّمت خمس ثوانٍ في كامل السجل.", "The simulator replayed the same file on two panels. The samples match, but the second panel’s timestamps are five seconds ahead throughout the record."],
    ["أقارن طريقة تحويل المرجع الزمني في اللوحتين", "Compare how both panels convert the time reference."],
    ["أستنتج أن قيم العينات تغيرت", "Conclude that the sample values changed."],
    ["استنتاج مدعوم: الإزاحة موجودة في الطوابع لا القيم، لذلك المقارنة الأولى تُعنى بالوقت.", "Supported conclusion: The shift is in timestamps, not values. Compare the time references first."],
    ["تحليل دليل افتراضي: تباين العرض والبيانات الخام", "Analyze simulated evidence: Display contrast and raw data"],
    ["عرضت محطتان ملف مجسم تدريبي واحداً. تطابقت مصفوفة البكسلات الخام، لكن التباين المرئي اختلف.", "Two stations displayed the same training phantom file. The raw pixel arrays match, but the visible contrast differs."],
    ["أقارن تحويل السطوع والتباين في العرض", "Compare how brightness and contrast are mapped for display."],
    ["أستنتج أن ملف البيانات الخام تبدّل", "Conclude that the raw image file changed."],
    ["استنتاج مدعوم: القيم الخام متطابقة في السيناريو؛ اختلاف تحويل العرض تفسير يستحق الفحص أولاً.", "Supported conclusion: The raw values match in this scenario, so the display mapping is a reasonable place to start."],
    ["تحليل دليل افتراضي: أعمدة تغيّرت عند التصدير", "Analyze simulated evidence: Columns changed during export"],
    ["سجل عينات صناعية من عشرة صفوف يطابق الشاشة. بعد التصدير ظهر عنوان العمود B فوق قيم العمود C.", "A synthetic ten-row sample log matches the display. After export, the header for column B appears above the values of column C."],
    ["أقارن أسماء الحقول وترتيبها عند التصدير", "Compare field names and their order during export."],
    ["أعتبر كل قراءة في سجل العينات خاطئة", "Assume every reading in the sample log is wrong."],
    ["استنتاج مدعوم: المشكلة تظهر عند التصدير، لذلك افحص ارتباط العناوين بالحقول قبل اتهام القياس.", "Supported conclusion: The mismatch appears during export. Check how headers map to fields before blaming the measurement."],
    ["تحليل دليل افتراضي: مرجع وإشارة بوحدتين افتراضيتين", "Analyze simulated evidence: Reference and signal in different simulated units"],
    ["شاشة تدريب رقمية تعرض قيمة بواحدة مختبرية، وملف المحاكي يحمل القيمة نفسها بعد التحويل إلى وحدة أصغر. الأعداد وحدها مختلفة.", "A digital training display shows a value in one laboratory unit. The simulator file reports the same quantity converted to a smaller unit. Only the numbers differ."],
    ["أوحّد وحدة المقارنة قبل تقييم الفرق", "Use the same unit before judging the difference."],
    ["أعلن وجود اختلاف في القياس من الأعداد فقط", "Report a measurement discrepancy based only on the numbers."],
    ["استنتاج مدعوم: قد يختلف الرقم عند تمثيل الكمية نفسها بوحدتين؛ لا تقارن قيمتين قبل توحيد المرجع.", "Supported conclusion: One quantity can have different numbers in two units. Use a common reference before comparing them."],
    ["تحليل دليل افتراضي: معرّف ثابت بعد النقل", "Analyze simulated evidence: An identifier that stays the same when moved"],
    ["سجل الجرد الافتراضي يضم عنصراً واحداً بمعرّف ثابت، موثقاً في حدثين: كان في المختبر ثم ظهر في الورشة.", "A virtual inventory contains one item with a stable identifier and two events: it was in the lab, then appeared in the workshop."],
    ["أربط الحدثين بالأصل نفسه وأحفظ التاريخ", "Link both events to the same asset and retain its history."],
    ["أعد الحدثين أصلين مستقلين", "Count each event as a separate asset."],
    ["استنتاج مدعوم: معرّف العنصر واحد؛ الحدثان يمثلان تغيير الموقع، لا وجود عنصرين.", "Supported conclusion: The same identifier links both events. They describe a location change, not two assets."],
    ["تحليل دليل افتراضي: إزاحة مرئية في الرسم", "Analyze simulated evidence: Apparent movement on the display"],
    ["تغيّر موضع علامة في فيديو محاكى بعد تبديل زاوية الكاميرا الافتراضية، بينما ظلت إحداثيات العلامة في المشهد نفسه.", "A marker appears to shift in a simulated video after the camera angle changes, although its coordinates in the scene are unchanged."],
    ["أفرّق بين إسقاط الصورة وحركة العلامة في المشهد", "Distinguish image projection from movement within the scene."],
    ["أعد تغير البكسل دليلاً على حركة العلامة نفسها", "Treat the pixel shift as evidence of actual motion."],
    ["استنتاج مدعوم: موضع الإسقاط قد يتغير دون حركة داخل المشهد. هذا مثال هندسي لا يقيس أداء شخص.", "Supported conclusion: Projection can shift without anything moving in the scene. This engineering example does not measure a person’s performance."],
    ["تمرين هندسي ببيانات خيالية، لا يوجّه إلى تشخيص طبي أو تشغيل جهاز حقيقي. لا تُسجّل درجة أو تقدّم لهذا التمرين.", "An engineering exercise with fictional data, not instructions for medical diagnosis or real equipment operation. No grade or progress is saved."],
    ["ما الخطوة التحليلية الأولى التي يدعمها هذا الدليل؟", "What first analytical step does this evidence support?"],
    ["لا يدعم الدليل هذا الاستنتاج. قارن موضع ظهور الفرق في السجل ثم أعد المحاولة.", "The evidence does not support this conclusion. Look for where the records diverge and try again."],
    ["إعادة التمرين", "Reset Exercise"],
    ["تعديل نص شريط المستجدات", "Edit News Ticker Text"],
    ["نص الشريط", "Ticker Text"],
    ["نشر على الخادم", "Publish to the Preview"],
    ["إلغاء", "Cancel"],
    ["تحقّق من ظهور النص", "Check Published Text"],
    ["الحفظ السابق غير مؤكّد. تحقّق من ظهوره قبل إعادة النشر.", "The previous save is unconfirmed. Check whether it appeared before publishing again."],
    ["جارٍ التحقق من الشريط دون إعادة النشر…", "Checking the ticker without publishing again…"],
    ["ما تأكدت صلاحية التعديل.", "Edit access could not be confirmed."],
    ["تعذّر تأكيد حالة النشر الآن. تقدر تتحقّق مرة ثانية دون إعادة إرسال النص.", "Publication could not be confirmed. You can check again without resending the text."],
    ["النص ما ظهر على الخادم. تقدر تعيد المحاولة بعد التحقق.", "The text was not found on the server. You can retry now that it has been checked."],
    ["ظهر تحديث آخر على الخادم. افتح المحرر من جديد وراجع النص قبل الحفظ.", "Another update is on the server. Reopen the editor and review it before saving."],
    ["تأكد ظهور النص المطلوب على الخادم.", "The requested text was confirmed on the server."],
    ["حُفظ النص، ويظهر الآن تحديث أحدث من الخادم.", "The text was saved, but the server now shows a newer update."],
    ["جارٍ حفظ النص…", "Saving text…"],
    ["اكتب نصاً واضحاً من ٢ إلى ٤٦٠ حرفاً، في سطر واحد.", "Enter a single line of 2 to 460 characters."],
    ["قاموس المصطلحات (Biomedical Dictionary)","Biomedical Dictionary"],
    ["ابحث بالمصطلح الإنجليزي أو الترجمة العربية...","Search in English or Arabic"],
    ["للخلف","Back"],["العودة إلى موضوعات القسم","Back to the branch topics"],["الميكانيك الحيوي","Biomechanics"],
    ["الإشارات الحيوية","Biosignals"],["بنك الأسئلة","Question Bank"],["اختبار سريع","Quick Quiz"],["لمحة القسم","Branch overview"],
    ["مختبرات ومحاكاة تفاعلية","Interactive labs and simulations"],
    ["الحسابات والتمارين السريعة","Calculations and quick exercises"],
    ["المواد والتوثيق","Materials and documentation"],
    ["مختبر الإشارات: المتوسط والوسيط","Signal Lab: Mean and Median"],
    ["مختبر توأم العينات","Sampling Twins Lab"],["مختبر التكميم والقصّ","Quantization and Clipping Lab"],
    ["مختبر تصحيح انحراف الحساس","Sensor Calibration Lab"],["مختبر الضوضاء المشتركة","Common-Mode Noise Lab"],
    ["مختبر انحناء العارضة ثلاثي الأبعاد","3D Beam-Bending Lab"],
    ["مختبر حركة المفصل الصناعي","Prosthetic Joint Motion Lab"],["مختبر توزيع الحمل","Load Distribution Lab"],["أرشيف الموضوعات حسب التصنيف العلمي","Scientific topic archive"],
    ["استكشف فروع الطب الحياتي وموضوعاتها مرتبة بحسب تصنيفها العلمي.","Explore biomedical engineering topics by discipline."],
    ["اختر قسماً لعرض موضوعاته. أعداد الأرشيف منفصلة عن عدد بطاقات الأجهزة في الفهرس.","Choose a branch to see its topics. Archive counts are separate from the medical device catalog."],
    ["تصفح المراجع وفسّر مصطلحات الأجهزة.","Browse references and look up equipment terminology."],["المراجع والقاموس","References and glossary"],
    ["ابحث داخل هذا القسم بالاسم العربي أو الإنجليزي أو الاختصار أو المكونات...","Search this branch by Arabic or English title, abbreviation or component"],
    ["المهمة أولاً","Essential topics first"],["الكل","All"],["الأساسية فقط","Essential topics only"],
    ["تشخيص وفحص","Diagnosis and examination"],["مراقبة مستمرة","Continuous monitoring"],
    ["علاج وتدخل","Treatment and intervention"],["تأهيل وتعويض حركي","Rehabilitation and mobility assistance"]
  ])strings.set(ar,en);
  // Exact compiled interface phrases, not a general content translator.
  for(const [ar,en] of [
  [
    "معاينة الحزمة العلمية المحلية",
    "Local Science Package Preview"
  ],
  [
    "مرجع المعايرة في المكتبة",
    "Calibration Reference in the Library"
  ],
  [
    "مرجع NinaPro في المكتبة",
    "NinaPro Reference in the Library"
  ],
  [
    "مرجع بيانات تخطيط القلب في المكتبة",
    "ECG Dataset Reference in the Library"
  ],
  [
    "مصادر الأجهزة والتجارب",
    "Device and Experiment References"
  ],
  [
    "مشاريع برمجية متدرجة",
    "Progressive Programming Projects"
  ],
  [
    "مختبر تدقيق أدلة المشروع",
    "Project Evidence Review Lab"
  ],
  [
    "بيان حقوق المشروع أو الابتكار",
    "Project or Innovation Rights Statement"
  ],
  [
    "بيان حقوق مواد المكتبة",
    "Library Materials Rights Statement"
  ],
  [
    "اختيار المكونات وتقدير التكلفة",
    "Component Selection and Cost Estimation"
  ],
  [
    "فتح مصنع الأطراف التفاعلي",
    "Open Interactive Prosthetics Workshop"
  ],
  [
    "مختبر التحقق من تجميع النموذج",
    "Model Assembly Verification Lab"
  ],
  [
    "مختبر النماذج ثلاثية الأبعاد",
    "3D Modeling Lab"
  ],
  [
    "تجربة مقسّم الجهد",
    "Voltage Divider Experiment"
  ],
  [
    "الإلكترونيات الطبية · قانون أوم",
    "Medical Electronics · Ohm's Law"
  ],
  [
    "التصوير الطبي · الصدى",
    "Medical Imaging · Echo"
  ],
  [
    "استكشاف أجزاء الساق",
    "Explore Leg Components"
  ],
  [
    "الإشارات الحيوية · المرشح",
    "Biosignals · Filter"
  ],
  [
    "أخذ العينات",
    "Sampling"
  ],
  [
    "تضخيم الإشارات",
    "Signal Amplification"
  ],
  [
    "مسارات التحديات المقترحة",
    "Proposed Challenge Tracks"
  ],
  [
    "كن سفير جامعتك",
    "Apply to Be Your University Ambassador"
  ],
  [
    "مواسم الجامعات والفرق",
    "University Seasons and Teams"
  ],
  [
    "فريقي الجامعي",
    "My University Team"
  ],
  [
    "تسجيل الفرق والتحكيم",
    "Team Registration and Judging"
  ],
  [
    "الميكانيكا الحيوية",
    "Biomechanics"
  ],
  [
    "قدرة الحمل المقاوم",
    "Resistive Load Power"
  ],
  [
    "دقة المحول الرقمي",
    "ADC Resolution"
  ],
  [
    "استطالة نابض",
    "Spring Extension"
  ],
  [
    "تقرير التجربة",
    "Experiment Report"
  ],
  [
    "التدريب الميداني",
    "Field Training"
  ],
  [
    "ملف التوظيف",
    "Employment Portfolio"
  ],
  [
    "دورية الإشارة",
    "Signal Period"
  ],
  [
    "طول الموجة",
    "Wavelength"
  ],
  [
    "حجم تسجيل أحادي القناة",
    "Single-channel Recording Size"
  ],
  [
    "التردد الظاهري بعد أخذ العينات",
    "Apparent Frequency After Sampling"
  ],
  [
    "طاقة حمل ثابت",
    "Constant-load Energy"
  ],
  [
    "مقاومتان على التوازي",
    "Two Parallel Resistors"
  ],
  [
    "التكبير البصري",
    "Optical Magnification"
  ],
  [
    "اتزان رافعة",
    "Lever Equilibrium"
  ],
  [
    "معرض مشاريع الطلبة",
    "Student Project Gallery"
  ],
  [
    "التطبيق والتوثيق",
    "Application and Documentation"
  ],
  [
    "الحزمة العلمية",
    "Science Package"
  ],
  [
    "التصميم والتجميع",
    "Design and Assembly"
  ],
  [
    "مختبرات الأطراف",
    "Prosthetics Labs"
  ],
  [
    "المحتوى العلمي",
    "Scientific Content"
  ],
  [
    "المكتبة العلمية والمصادر",
    "Scientific Library and Resources"
  ],
  [
    "إضافة مصدر علمي أو محاضرة أو مخطط",
    "Add a Scientific Resource, Lecture or Diagram"
  ],
  [
    "عنوان المصدر *",
    "Resource Title *"
  ],
  [
    "التصنيف",
    "Category"
  ],
  [
    "كتاب مرجعي",
    "Reference Book"
  ],
  [
    "محاضرة",
    "Lecture"
  ],
  [
    "بحث علمي",
    "Research Paper"
  ],
  [
    "فيديو تعليمي",
    "Teaching Video"
  ],
  [
    "مخطط هندسي",
    "Engineering Diagram"
  ],
  [
    "الوصف والمصدر",
    "Description and Source"
  ],
  [
    "الرابط الخارجي",
    "External Link"
  ],
  [
    "حفظ المصدر",
    "Save Resource"
  ],
  [
    "تعديل هذا القسم في المعاينة",
    "Edit This Section in the Preview"
  ],
  [
    "تعديل عنوان ووصف هذا القسم في النسخة الخاصة فقط. ما يغيّر محتواه أو صلاحياته.",
    "Edit this section's title and description only in the private preview. This does not change its content or permissions."
  ],
  [
    "عنوان القسم",
    "Section Title"
  ],
  [
    "وصف القسم",
    "Section Description"
  ],
  [
    "احفظ في المعاينة",
    "Save in Preview"
  ],
  [
    "أعد العنوان والوصف الأصليين",
    "Restore Original Title and Description"
  ],
  [
    "اعرض الإصدارات السابقة",
    "Show Previous Versions"
  ],
  [
    "جارٍ قراءة الإصدارات السابقة…",
    "Loading previous versions…"
  ],
  [
    "تغيّر القسم من جلسة ثانية. حدّث الصفحة قبل استعادة نسخة.",
    "The section changed in another session. Reload the page before restoring a version."
  ],
  [
    "ماكو نص محرّر سابق. تقدر ترجع للنص الأصلي من زر الإعادة.",
    "No previous edited text is available. Use Restore to return to the original text."
  ],
  [
    "اختيار نسخة يملأ المسودة فقط. الحفظ ينشئ إصداراً جديداً ولا يمحو السجل.",
    "Selecting a version fills the draft only. Saving creates a new version and preserves its history."
  ],
  [
    "الإصدار السابق",
    "Previous Version"
  ],
  [
    "حمّل النص في المسودة",
    "Load Text into Draft"
  ],
  [
    "اختَر الإصدار اللي تريد تراجعه.",
    "Choose a version to review."
  ],
  [
    "تعذّر قراءة الإصدارات السابقة. ما صار أي تغيير.",
    "Previous versions could not be read. Nothing changed."
  ],
  [
    "اكتب عنواناً ووصفاً واضحين.",
    "Enter a clear title and description."
  ],
  [
    "جارٍ الحفظ والتحقق…",
    "Saving and verifying…"
  ],
  [
    "رجعت النصوص الأصلية.",
    "The original text was restored."
  ],
  [
    "انحفظ التعديل وتأكدت قراءته من الخادم.",
    "The change was saved and its server readback was confirmed."
  ],
  [
    "تغيّر القسم من جلسة ثانية. راجع النص الظاهر قبل ما تحاول مجدداً.",
    "The section changed in another session. Review the visible text before trying again."
  ],
  [
    "راجع طول النص. ما انحفظ التعديل.",
    "Check the text length. The change was not saved."
  ],
  [
    "تعذّر تأكيد الحفظ. جرّب من جديد بعد التحقق من الاتصال.",
    "Saving could not be confirmed. Check connectivity before trying again."
  ],
  [
    "ما قدرت أقرأ نتيجة الحفظ. حدّث الصفحة حتى تتأكد قبل إعادة المحاولة.",
    "The save result could not be read. Reload to verify before retrying."
  ],
  [
    "معاينة خاصة للموسوعة",
    "Private Encyclopedia Preview"
  ],
  [
    "— مرجع علمي وتعليمي مفتوح لطلبة وتخصصات هندسة الطب الحياتي.",
    "— An open scientific and educational reference for biomedical engineering students and disciplines."
  ],
  [
    "تنويه: المحتوى مخصص للأغراض التعليمية والأكاديمية ولا يُعد بديلاً عن التدريب السريري المعتمد أو أدلة التشغيل الصادرة عن الشركات المصنعة.",
    "Notice: Content is for education and academic study and does not replace accredited clinical training or manufacturer operating instructions."
  ],
  [
    "مسودات الحقوق والخصوصية والمساهمات",
    "Draft Rights, Privacy and Contributions Policies"
  ],
  [
    "جارٍ قراءة صور الجامعات المسجّلة…",
    "Loading registered university images…"
  ],
  [
    "تعذّر عرض الصورة المسجّلة لهذه الجامعة.",
    "The registered university image could not be displayed."
  ],
  [
    "ماكو صور جامعات موثّقة متاحة للعرض حالياً. تقدر تكمل تصفّح الشبكة بالأسفل.",
    "No verified university images are available right now. Continue exploring the network below."
  ],
  [
    "السابق",
    "Previous"
  ],
  [
    "التالي",
    "Next"
  ],
  [
    "إيقاف التبديل الآلي",
    "Pause Automatic Slideshow"
  ],
  [
    "تشغيل التبديل الآلي",
    "Resume Automatic Slideshow"
  ],
  [
    "شبكة جامعات الوطن العربي",
    "Arab University Network"
  ],
  [
    "ربط الحساب بالإيميل الجامعي والدولة والمحافظة واستعراض الجامعات المشاركة",
    "Link the account to a university email, country and governorate and browse participating universities"
  ],
  [
    "تحديث القائمة",
    "Refresh List"
  ],
  [
    "إحصائيات الجامعات المشاركة",
    "Participating University Statistics"
  ],
  [
    "ربط حسابك بالجامعة والانضمام للشبكة",
    "Link Your Account to a University and Join the Network"
  ],
  [
    "الدولة العربية *",
    "Arab Country *"
  ],
  [
    "المحافظة / المدينة *",
    "Governorate / City *"
  ],
  [
    "الإيميل الجامعي *",
    "University Email *"
  ],
  [
    "اسم الجامعة (بالعربية) *",
    "University Name (in Arabic) *"
  ],
  [
    "حفظ الجامعة وربط الحساب",
    "Save University and Link Account"
  ],
  [
    "تعبئة من حسابي",
    "Fill from My Account"
  ],
  [
    "ملاحظات محلية عن المشرفين والممثلين",
    "Local Notes on Supervisors and Representatives"
  ],
  [
    "تُحفظ الملاحظات على هذا الجهاز فقط. لا تعيّن سفيراً أو ممثلاً، ولا تمنح صلاحيات أو اعتماداً.",
    "Notes are saved on this device only. They do not appoint ambassadors or representatives, grant privileges or establish accreditation."
  ],
  [
    "اسم الجامعة *",
    "University Name *"
  ],
  [
    "الصفة / الدور",
    "Position / Role"
  ],
  [
    "طالب ممثل عن الجامعة",
    "Student University Representative"
  ],
  [
    "مشرف / مراجع أكاديمي",
    "Academic Supervisor / Reviewer"
  ],
  [
    "اسم المشرف أو الطالب الممثل *",
    "Supervisor or Student Representative Name *"
  ],
  [
    "القسم أو المرحلة أو التخصص",
    "Department, Year or Specialty"
  ],
  [
    "ملاحظة عامة (اختياري، بدون معلومات اتصال خاصة)",
    "General Note (optional, no private contact information)"
  ],
  [
    "حفظ الملاحظة على هذا الجهاز",
    "Save Note on This Device"
  ],
  [
    "تفريغ الحقول",
    "Clear Fields"
  ],
  [
    "إغلاق",
    "Close"
  ],
  [
    "كل الدول العربية",
    "All Arab Countries"
  ],
  [
    "كل المحافظات",
    "All Governorates"
  ],
  [
    "اختر الدولة...",
    "Choose a country…"
  ],
  [
    "اختر المحافظة...",
    "Choose a governorate…"
  ],
  [
    "مثال: student@uobaghdad.edu.iq",
    "Example: student@uobaghdad.edu.iq"
  ],
  [
    "مثال: جامعة بغداد",
    "Example: University of Baghdad"
  ],
  [
    "مثال: جامعة الشطرة",
    "Example: University of Al-Shatra"
  ],
  [
    "الاسم الكامل...",
    "Full name…"
  ],
  [
    "مثال: هندسة الطب الحياتي — المرحلة الثالثة",
    "Example: biomedical engineering — third year"
  ],
  [
    "مثال: منسق المشاريع الطلابية",
    "Example: student project coordinator"
  ],
  [
    "ابحث باسم الجامعة أو النطاق (edu.iq / edu.eg) أو المحافظة أو الممثل...",
    "Search university name, domain (edu.iq / edu.eg), governorate or representative…"
  ],
  [
    "التنافس والتحديات بين الجامعات",
    "University Competition and Challenges"
  ],
  [
    "فريق خاص لكل جامعة، ترتيب النقاط، ومنافسات وتحديات هندسة الطب الحياتي",
    "A team for each university, points standings and biomedical engineering challenges"
  ],
  [
    "تحديث التنافس",
    "Refresh Competition"
  ],
  [
    "إنشاء أو تسجيل فريق تابع لجامعة",
    "Create or Register a University Team"
  ],
  [
    "اسم الفريق الجامعي *",
    "University Team Name *"
  ],
  [
    "قائد الفريق أو الممثل",
    "Team Leader or Representative"
  ],
  [
    "نقاط التنافس الأولية",
    "Initial Competition Points"
  ],
  [
    "حفظ فريق الجامعة",
    "Save University Team"
  ],
  [
    "إطلاق تحدٍ جديد بين الجامعات",
    "Create a New University Challenge"
  ],
  [
    "عنوان التحدي *",
    "Challenge Title *"
  ],
  [
    "المحور الهندسي",
    "Engineering Topic"
  ],
  [
    "نقاط التحدي",
    "Challenge Points"
  ],
  [
    "وصف التحدي ومعايير التقييم",
    "Challenge Description and Scoring Criteria"
  ],
  [
    "نشر التحدي",
    "Publish Challenge"
  ],
  [
    "جدول التنافس وفرق الجامعات",
    "Standings and University Teams"
  ],
  [
    "التحديات النشطة بين الجامعات",
    "Active University Challenges"
  ],
  [
    "مثال: جامعة الشطرة / جامعة بغداد",
    "Example: University of Al-Shatra / University of Baghdad"
  ],
  [
    "مثال: فريق الشطرة للأنظمة الحيوية",
    "Example: Al-Shatra Biosystems Team"
  ],
  [
    "اسم القائد أو الطالب الممثل...",
    "Name of team leader or student representative…"
  ],
  [
    "مثال: تحدي تصميم نظام فلترة إشارة ECG",
    "Example: ECG signal filtering design challenge"
  ],
  [
    "الأجهزة الطبية / معالجة الإشارات / الأطراف الصناعية",
    "Medical devices / signal processing / prosthetics"
  ],
  [
    "اشرح متطلبات التحدي وآلية التنافس...",
    "Explain the challenge requirements and competition process…"
  ]
])strings.set(ar,en);
  for(const [ar,en] of Object.entries({"اختصارات الموسوعة":"Encyclopedia Shortcuts","الإعدادات":"Settings","دليل الاستخدام المصوّر":"Illustrated User Guide","الإشعارات":"Notifications","التفضيلات والجولة التعريفية":"Preferences and introduction","إعادة الجولة":"Restart the tour","الوضع النهاري":"Light mode","الوضع الليلي":"Dark mode","محذوفات الملاحظات والمفضلة":"Deleted notes and favorites","اختر المكونات واستكشف النماذج التعليمية ضمن المصنع.":"Choose components and explore the educational models in the factory.","واجهات وتمارين إضافية":"Additional interfaces and exercises","سجّل الدخول للوصول إلى محتوى حسابك وحقيبتك الخاصة.":"Sign in to access your account and private study bag.","خدمة المحتوى الإضافي غير متصلة. الأدوات الأساسية متاحة.":"The additional content service is offline. The basic tools are available."}))if(!strings.has(ar))strings.set(ar,en);
  for(const [ar,en] of Object.entries({"دليل وصفحات الجامعات المسجلة": "Registered university directory and pages", "نتائج الدوري الرسمية وأرشيف المواسم": "Official league results and season archive", "دوري الجامعات": "University League", "إدارة المنافسات": "Manage Competitions", "مركز تحكم المالك": "Owner Control Center", "الأقسام والقوائم": "Sections and Menus", "الهوية والترحيب": "Identity and Welcome", "إعلان عام": "General Announcement", "طلبات المراجعة": "Review Requests", "سلة المحذوفات": "Trash", "إدارة الحسابات والصلاحيات": "Manage Accounts and Permissions", "جارٍ التحقق…": "Verifying…", "تم حفظ القرار وتحديث القائمة.": "Decision saved and list refreshed.", "تعذر تأكيد العملية. تحقق من الصلاحية والبيانات ثم أعد تحميل القائمة.": "The operation was not confirmed. Check permissions and data, then reload the list.", "جارٍ التحقق من جلسة المالك…": "Verifying the owner session…", "يلزم إعداد تحقق المالك بخطوتين في الحساب.": "Set up owner two-factor authentication in Account first.", "فتح الحساب وإعداد التحقق": "Open Account and Set Up Verification", "أدخل رمز التحقق من تطبيق المصادقة لهذه الجلسة.": "Enter the code from your authenticator app for this session.", "عامل التحقق": "Authenticator factor", "رمز مكوّن من 6 أرقام": "Six-digit code", "تحقق ثم افتح الصلاحيات": "Verify and Open Permissions", "لم يتم التحقق من جلسة المالك. لم يُنفّذ أي تعديل.": "The owner session was not verified. No change was made.", "تعذر تأكيد صلاحية المالك. لم يُنفّذ أي تعديل.": "Owner authorization could not be confirmed. No change was made.", "الرتب المخصصة": "Custom Roles", "اسم الرتبة": "Role name", "إنشاء رتبة": "Create Role", "الرتبة": "Role", "تغيير الاسم": "Rename", "حذف الرتبة": "Delete Role", "العضو": "Member", "إسناد الرتبة": "Assign Role", "سحب الرتبة": "Remove Role", "حالة الحساب والرتبة الأساسية": "Account Status and Base Role", "طالب": "Student", "مساهم": "Contributor", "مراجع علمي": "Scientific Reviewer", "محرر علمي": "Scientific Editor", "مدير المحتوى": "Content Manager", "المدير الرئيسي": "Super Administrator", "حساب مفعّل": "Active account", "حفظ حالة الحساب": "Save Account Status", "صلاحيات المحتوى حسب القسم": "Content Permissions by Section", "تطبيق على": "Apply to", "رتبة مخصصة": "Custom role", "فريق معتمد": "Approved team", "جامعة معتمدة": "Verified university", "الجهة": "Target", "القسم": "Section", "موروث": "Inherited", "سماح": "Allow", "منع": "Deny", "انتهاء المنح والمنع • اتركه فارغاً للدوام": "Permission expiry — leave blank for no expiry", "تطبيق الصلاحيات": "Apply Permissions", "إلغاء التخصيص": "Remove Customization", "حدد صلاحية واحدة أو استخدم إلغاء التخصيص.": "Choose at least one permission or remove the customization."}))strings.set(ar,en);
  for(const [ar,en] of Object.entries({"قاعاتي الدراسية • BIOMED Classroom": "My Classrooms • BIOMED Classroom", "قاعات خاصة بالدعوات والواجبات": "Invitation-only classrooms and assignments", "قاعات خاصة بالدعوات والواجبات والتقييم • تجريبي": "Private classrooms, assignments and grading • Pilot", "القاعات خاصة بأعضاء الموسوعة. سجّل الدخول ثم انضم إلى قاعة برمز الدعوة الذي يصلك من التدريسي. حساب المالك يحتاج جلسة التحقق المعتادة.": "Classrooms are for signed-in members. Join with an invitation code from your instructor. The owner must use the usual verified session.", "فتح الحساب وتسجيل الدخول": "Open account and sign in", "جارٍ تحميل القاعات…": "Loading classrooms…", "قاعاتي": "My classrooms", "لا توجد قاعات مرتبطة بحسابك بعد.": "No classrooms are linked to your account yet.", "الانضمام إلى قاعة": "Join a classroom", "رمز الدعوة من التدريسي": "Invitation code from instructor", "الانضمام إلى القاعة": "Join classroom", "إنشاء قاعة دراسية": "Create classroom", "المادة": "Subject", "الجامعة": "University", "القسم": "Department", "المرحلة": "Academic year", "إنشاء القاعة": "Create classroom", "إدارة التدريسيين • للمالك فقط": "Manage instructors • Owner only", "عرض الأعضاء وتعيين التدريسيين": "View members and appoint instructors", "مخوّل بالتدريس": "Authorized to teach", "غير مخوّل بالتدريس": "Not authorized to teach", "إيقاف صلاحية التدريس": "Revoke teaching access", "منح صلاحية التدريس": "Grant teaching access", "تحديث القاعات": "Refresh classrooms", "القاعات خاصة بالدعوة. تُحفظ الواجبات والتسليمات والتقييمات في الحساب، ولا تظهر درجات الطالب للطلاب الآخرين. هذه نسخة تعليمية تجريبية، وليست سجلاً جامعياً رسمياً.": "Classrooms are invitation-only. Assignments, submissions and grades are stored in your account, and other students cannot view your grades. This is an educational pilot, not an official university record.", "بيانات تعريفية يكتبها التدريسي، لا تُعد توثيقاً رسمياً للجامعة.": "Instructor-entered details are descriptive, not official university verification.", "منح صلاحية التدريس مستقل عن رتبة الموسوعة. لا يمنح صلاحيات إدارية عامة.": "Teaching access is independent of encyclopedia rank and grants no general administration rights.", "لا يوجد أعضاء مؤهلون حالياً.": "No eligible members yet.", "العودة إلى قاعاتي": "Back to my classrooms", "القاعة مغلقة للتسليم حالياً؛ السجلات السابقة محفوظة.": "Submissions are closed; earlier records are retained.", "رمز الدعوة الخاص بالقاعة": "Private classroom invitation code", "نسخ رمز الدعوة": "Copy invitation code", "تغيير رمز الدعوة": "Rotate invitation code", "إعادة فتح القاعة": "Reopen classroom", "إغلاق القاعة للتسليم": "Close submissions", "أعضاء هذه القاعة": "Classroom members", "عرض أعضاء القاعة": "View classroom members", "إيقاف العضوية في القاعة": "Suspend classroom membership", "إعادة العضوية": "Restore membership", "نشر واجب جديد": "Publish a new assignment", "نص الواجب": "Assignment text", "موعد التسليم بالتوقيت المحلي": "Due date and local time", "القسم المرتبط": "Related section", "نشر الواجب": "Publish assignment", "لا توجد واجبات بعد.": "No assignments yet.", "الحل النصي الخاص • حتى خمسة إصدارات": "Private text answer • Up to five versions", "تسليم الحل": "Submit answer", "إعادة تأكيد التسليم بنفس الطلب": "Retry confirmation with same request", "عرض تسليمات هذا الواجب وتقييمها": "View and grade submissions", "الدرجة من 100": "Grade out of 100", "ملاحظات التدريسي": "Instructor feedback", "حفظ التقييم": "Save grade", "إعادة تأكيد التقييم": "Retry grade confirmation", "إعادة المحاولة": "Retry", "تعذّر تأكيد الوصول إلى القاعات. سجّل الدخول أو تحقق من اتصال الإنترنت.": "Classroom access could not be confirmed. Sign in or check your internet connection.", "تعذّر تأكيد العملية. تحقق من الاتصال والصلاحية، ثم أعد المحاولة بنفس البيانات.": "Operation could not be confirmed. Check access and connection, then retry with the same data.", "يُؤكد التسليم بعد القراءة من الخادم؛ لا ترفع ملفات أو بيانات حساسة هنا.": "Submission is confirmed after server readback. Do not upload files or sensitive information here.", "تم إنشاء القاعة وحفظها فعلياً. افتحها للحصول على رمز الدعوة.": "Classroom saved. Open it to get the invitation code.", "تأكد حفظ إصدار الحل في سجل الواجب.": "Answer version confirmed in the assignment record.", "تأكد تسجيل الدرجة والملاحظات.": "Grade and feedback confirmed.", "تأكد الانضمام من قائمة قاعاتك.": "Membership confirmed in your classroom list.", "تأكد نشر الواجب.": "Assignment publication confirmed."}))if(!strings.has(ar))strings.set(ar,en);
  for(const [ar,en] of Object.entries({"المحاضرات والملفات الدراسية": "Lectures and study files", "العودة إلى القاعة": "Back to classroom", "الواجبات والتسليمات": "Assignments and submissions", "المحاضرات المكتوبة ومواعيدها والملفات النصية خاصة بأعضاء هذه القاعة. البث المباشر ورفع PDF الأصلي غير مفعّلين.": "Written lectures, schedules and text files are private to members of this classroom. Live broadcasts and original PDF uploads are not enabled.", "لا توجد محاضرات متاحة بعد.": "No lectures are available yet.", "محاضرة مكتوبة دون موعد محدد": "Written lecture without a scheduled time", "منشورة للأعضاء": "Published to members", "مسودة مخفية": "Hidden draft", "فتح المحاضرة": "Open lecture", "إضافة محاضرة جديدة": "Add lecture", "عنوان المحاضرة": "Lecture title", "شرح المحاضرة": "Lecture notes", "موعد المحاضرة الاختياري": "Optional lecture date and time", "المدة بالدقائق": "Duration in minutes", "نشر المحاضرة للأعضاء": "Publish lecture to members", "حفظ مسودة المحاضرة": "Save lecture draft", "تحديث المحاضرات": "Refresh lectures", "العودة إلى المحاضرات": "Back to lectures", "تنزيل نص المحاضرة": "Download lecture text", "طباعة المحاضرة أو حفظها PDF محلياً": "Print lecture or save locally as PDF", "تعديل المحاضرة": "Edit lecture", "حفظ تعديل المحاضرة": "Save lecture changes", "إخفاء المحاضرة عن الطلاب": "Hide lecture from students", "سجل إصدارات المحاضرة": "Lecture revision history", "عرض الإصدارات السابقة": "View previous versions", "ملفات المحاضرة": "Lecture files", "لا توجد ملفات مرتبطة بهذه المحاضرة.": "No files are attached to this lecture.", "قراءة الملف النصي": "Read text file", "تنزيل الملف TXT": "Download TXT file", "إخفاء الملف": "Hide file", "إعادة إظهار الملف": "Show file again", "إضافة ملف نصي للمحاضرة": "Attach text file", "اختر ملف TXT بترميز UTF-8": "Choose a UTF-8 TXT file", "حفظ الملف في المحاضرة": "Save file to lecture", "حتى ٦٤ كيلوبايت للملف، ١٠ ملفات للمحاضرة. يُحفظ النص فقط ببصمة SHA-256. ملفات PDF الأصلية والملفات الثنائية غير مفعّلة لحين ربط الفاحص.": "Up to 64 KB per file and 10 files per lecture. Only plain text is stored with a SHA-256 fingerprint. Original PDF and binary uploads are disabled pending scanner integration.", "استيراد حل من ملف TXT (اختياري)": "Import an answer from TXT (optional)", "قراءة نص الحل من الملف": "Read answer text from file", "تم تأكيد حفظ المحاضرة من الخادم.": "Lecture saved and verified by the server.", "تأكد حفظ إصدار المحاضرة.": "Lecture revision confirmed.", "تم تأكيد حالة المحاضرة.": "Lecture status confirmed.", "تمت قراءة النص والتحقق من بصمته.": "Text read and fingerprint verified.", "تأكد حفظ الملف النصي وبصمته في القاعة.": "Text file and fingerprint confirmed in classroom.", "تأكد تحديث حالة الملف.": "File status confirmed."}))if(!strings.has(ar))strings.set(ar,en);
  strings.set("قاعات خاصة • محاضرات وملفات وواجبات","Private classrooms • Lectures, files and assignments");
  strings.set("قاعات خاصة بالدعوات والمحاضرات والواجبات والملفات النصية • تجريبي","Invitation-only classrooms with lectures, assignments and text files • Pilot");
  strings.set("القاعات والشبكة الجامعية","Classrooms and the University Network");
  strings.set("القاعات الدراسية خاصة بالدعوة. سجّل الدخول وانضم برمز من التدريسي، أو استكشف التحديات من الشبكة الجامعية.","Classrooms are invitation-only. Sign in and join using a code from your instructor, or explore challenges in the University Network.");
  strings.set("جامعتي وفريقي — تسجيل الانتساب","My university and team — affiliation");
  strings.set("كن سفير جامعتك","Become your university ambassador");
  strings.set('اختبر معلوماتك • التحديات الأسبوعية والامتحانات','Test your knowledge • Weekly challenges and exams');
  strings.set('المنافسات الشهرية وترتيب المواسم','Monthly competitions and season standings');
  strings.set('دوري الجامعات • التحديات الشهرية وترتيب الموسم','University league • Monthly challenges and season standings');
  strings.set("إدارة دليل الجامعات وتوثيق البريد الجامعي","Manage university directory and verify email domains");
  for(const [ar,en] of Object.entries({"أدوات المعاينة المحلية":"Local Preview Tools","القراءة والأدوات المحلية":"Offline Reading and Local Tools","استيراد حزمة علمية محلية (JSON) — أداة متقدمة":"Import a local science bundle (JSON) — advanced tool","القراءة التعليمية دون إنترنت":"Offline educational reading","جامعتي وفريقي — الانتساب والتوثيق":"My university and team — affiliation and verification","طلب رتبة جامعية أو ترشيح سفير":"Request a university role or apply as an ambassador","دليل وصفحات الجامعات المسجلة (بحساب مؤكد)":"Registered university directory and pages (verified account)","التحقق من شهادة جامعية":"Verify a university certificate","شهاداتي الجامعية":"My university certificates","مشاريع الفريق وموافقات المؤلفين":"Team projects and author approvals","لوحة إدارة الجامعة والفريق":"Manage university and team","الرتب الإدارية للجامعة":"University administrative roles","تحديات الجامعات والتحكيم":"University challenges and judging","تُعرض النتائج الرسمية المؤكدة فقط. رفع البحث للحجر الخاص للطالب المستوفي للأهلية والموافقة؛ ربط الإيداعات وإقرارات الملكية والنشر متوقفة.":"Only verified official results are shown. Eligible consenting students may use private quarantine uploads; deposit links, ownership and publication remain closed.","أعضاء الفريق المعتمدين فقط":"Approved team members only"}))strings.set(ar,en);
  for(const [ar,en] of Object.entries({"حسابي والمشاركة في فريق الموسوعة":"My account and participation in the encyclopedia team","قائمة تجهيز التدريب الميداني (محلية)":"Field training checklist (local)","قائمة تجهيز ملف التوظيف (محلية)":"Job application checklist (local)"}))strings.set(ar,en);
  const key = "biomedapp-interface-language-v1";
  const targets = [
    "title", "#bioWelcome", ".top-header :is(.brand-title,.brand-sub,.menu-btn,.header-account-btn)",
    "#atlasBoot :is(h2,p,button,a)", "#drawerBackdrop :is(.drawer-head,.drawer-items,.drawer-footer-credit,#mainRoutes)",
    ".bioHomeWelcome", ".bioHomeNewsBrand", ".bioAcademicNewsAdmin", ".bioHomeNewsFeed > summary", ".bioNewsTickerTag", ".bioNewsTickerPause", ".bioNewsTickerEditor", ".bioNewsTickerFeedback",
    ".bioTools", "#bioAtlas .ownerPanel :is(h3,small,button,summary,label,output)", "#bioAtlas [data-biomed-mfa-ui]", "#bioAtlas > nav", "#bioAtlas > article > :is(h2,.intro,.bioAtlasBack,.toolFind,small)",
    "#bioAtlas :is(.bioShelfLabel,.bioShelfLead,.bioSectionNotice,[data-city-group],[data-ward-exercise])", "#bioAtlas .bioHomeCard", "#bioAtlas .tiles > button",
    "#bioAtlas article .tiles > [data-classroom-access]", "#bioAtlas .studio > [data-classroom-access]", "#bioAtlas #bio-account-study-scope", "#bioAtlas .studio > .bioConnectivityNotice", "#atlasSearch > input", "#atlasSearch > div > button",
    "#atlasSearch > div > p", "#bioArchive > :is(h3,p)", "#dictionarySection :is(.branch-main-title,.back-arrow-right,#dictSearchInput)", "#itemDetailSection .branch-bar .back-arrow-right", "#branchSection :is(.branch-bar button,.global-search-box button,#branchSearchInput)",
    ".app-footer",
    "#librarySection :is(.branch-main-title,.back-arrow-right,#libPushBtn,.perm-edit-block .info-box-title,.perm-edit-block label,#resCatInput option,.perm-edit-block > button)",
    "#bioAtlas .bioSectionEdit :is(button,label,form > p,div > p)",
    ".university-gallery-controls", ".university-gallery-frame > p",
    "#arabUniversitiesSection :is(.branch-bar,.info-box-title:not(#uniInspectorTitle),#studentUniLinkBox label,#universityRepsBox label,#studentUniLinkBox input,#universityRepsBox input,#studentUniLinkBox button,#universityRepsBox button,#universityProfileInspector button,#universityRepsBox > p,#arabUnivSearchInput,#uniCountrySelect option[value=''],#uniGovernorateSelect option[value=''],#repKindSelect option,#arabUnivCountryFilter option[value=ALL],#arabUnivGovFilter option[value=ALL])",
    "#universityChallengesSection :is(.branch-bar,.info-box-title,.field label,.field input,.field textarea,.info-box > button)"
  ].join(",");
  const textState = new WeakMap(), attrState = new WeakMap();
  const attrs = ["aria-label","title","placeholder"];
  const reverse = new Map();
  for(const [ar,en] of strings)reverse.set(en,[...(reverse.get(en)??[]),ar]);
  let locale = "ar", queued = false;
  const translate = source => {
    if (strings.has(source)) return strings.get(source);
    const factor=source.match(/^عامل التحقق (\d+)$/u);if(factor)return "Authenticator factor "+factor[1];
    const prefix = "العودة إلى ";
    if (source.startsWith(prefix) && strings.has(source.slice(prefix.length))) {
      const to = strings.get(source.slice(prefix.length));
      return "Back to " + (to === "Home" ? "Home" : to);
    }
    return source;
  };
  function localized(raw, states, identity) {
    const old = states.get(identity);
    const source = old?.shown === raw ? old.source : raw;
    const trimmed = source.trim();
    const word = locale === "en" ? translate(trimmed) : trimmed;
    const shown = word === trimmed ? source : source.replace(trimmed, word);
    states.set(identity, {source,shown});
    return shown;
  }
  function scan() {
    queued = false;
    const unique = new Set();
    for (const root of document.querySelectorAll(targets)) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for(let node=walker.nextNode();node;node=walker.nextNode()){
        if(unique.has(node)||!node.data.trim()||node.parentElement.closest("script,style,textarea,.bioSectionEdit option,[data-no-ui-translation]"))continue;
        unique.add(node);
        const next=localized(node.data,textState,node);
        if(next!==node.data)node.data=next;
      }
      for (const el of [root,...root.querySelectorAll("[aria-label],[title],[placeholder]")]) {
        if(unique.has(el)||el.closest(".bioSectionEdit option,[data-no-ui-translation]"))continue;
        unique.add(el);
        let records=attrState.get(el);
        if(!records){records=new Map();attrState.set(el,records);}
        for(const attr of attrs){
          const raw=el.getAttribute(attr);
          if(raw===null){records.delete(attr);continue;}
          const next=localized(raw,records,attr);
          if(next!==raw)el.setAttribute(attr,next);
        }
      }
    }
    const dialog=document.querySelector?.("#bioWelcome");
    if(dialog&&dialog.dir!==document.documentElement.dir)dialog.dir=document.documentElement.dir;
    const notice=document.getElementById("biomed-language-note");
    if(notice)notice.hidden=locale!=="en";
  }
  function queue() {
    if(queued)return;
    queued=true;
    requestAnimationFrame(scan);
  }
  function apply(next) {
    locale=next==="en"?"en":"ar";
    document.documentElement.lang=locale;
    document.documentElement.dir=locale==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-biomed-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.biomedLang===locale)));
    scan();
  }
  // Atlas clones its navigation into the drawer. Keep the untranslated source with the clone.
  function originalClone(source,clone) {
    if(source.nodeType===3){
      const state=textState.get(source);
      if(state?.shown===source.data)clone.data=state.source;
      return;
    }
    const records=attrState.get(source);
    if(records)for(const [attr,state] of records)if(source.getAttribute(attr)===state.shown)clone.setAttribute(attr,state.source);
    for(let i=0;i<source.childNodes.length;i++)if(clone.childNodes[i])originalClone(source.childNodes[i],clone.childNodes[i]);
  }
  function choose(button){ setLanguage(button.dataset.biomedLang); const picker=button.closest?.(".bioLanguagePicker"); if(picker){picker.open=false;picker.querySelector("summary")?.focus();} }
  function setLanguage(next){
    if(next!=="ar"&&next!=="en")return;
    try{localStorage.setItem(key,next);}catch{}
    const changed=locale!==next;
    apply(next);
    if(changed&&typeof Event==='function')window.dispatchEvent?.(new Event('biomed-language-change'));
  }
  const observed=new WeakSet();
  function addToWelcome(dialog,host){
    if(!observed.has(dialog)){observe(dialog);observed.add(dialog);}
    const group=document.createElement("div");
    group.className="biomed-language";
    group.dir="ltr";group.setAttribute("role","group");
    group.setAttribute("aria-label","اللغة / Language");
    for(const [code,label] of [["ar","عربي"],["en","English"]]){
      const button=document.createElement("button");
      button.type="button";button.lang=code;button.dataset.biomedLang=code;button.textContent=label;
      button.setAttribute("aria-pressed",String(code===locale));
      button.addEventListener("click",()=>choose(button));
      group.append(button);
    }
    host.prepend(group);
    queue();
  }
  function refreshDialog(dialog){if(dialog?.id!=='bioWelcome')return;if(!observed.has(dialog)){observe(dialog);observed.add(dialog);}queue();}
  window.BiomedLanguage=Object.freeze({originalClone,addToWelcome,refreshDialog,setLanguage,searchText(value){
    const s=String(value??"").trim();
    const en=translate(s);
    return [...new Set([s,en,...(reverse.get(s)??[])])].join(" ");
  }});
  let initial="ar";
  try{initial=localStorage.getItem(key)??"ar";}catch{}
  document.querySelectorAll("[data-biomed-lang]").forEach(button=>button.addEventListener("click",()=>choose(button)));
  apply(initial);
  window.addEventListener?.("pageshow",()=>{
    let saved;
    try{saved=localStorage.getItem(key)==="en"?"en":"ar";}catch{return;}
    if(saved!==locale)setLanguage(saved);
  });
  const observer=new MutationObserver(queue);
  function observe(zone){observer.observe(zone,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});}
  for(const zone of document.querySelectorAll(".top-header,#homeSection,#drawerBackdrop,#librarySection,#arabUniversitiesSection,#universityChallengesSection"))observe(zone);
})();
