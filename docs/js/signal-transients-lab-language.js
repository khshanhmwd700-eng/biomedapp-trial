window.BiomedLabLanguage?.mount([
  ["افتح سجل نتائج المرشحات (حساب الاختبار)","Open the filter result register (test account)"],
  ["أدخل نوع الإشارة وطول النافذة يدويًا؛ المختبر لا يرسل القياسات.","Enter the signal type and window length manually. This lab does not send measurements."],
  [
    "BIOMEDAPP | مختبر المتوسط والوسيط",
    "BIOMEDAPP | Mean and Median Lab"
  ],
  [
    "العودة إلى المختبرات الهندسية",
    "Back to Engineering Labs"
  ],
  [
    "مختبر BIOMEDAPP: المتوسط المتحرك والوسيط",
    "BIOMEDAPP Lab: Moving Mean and Median"
  ],
  [
    "تمرين هندسي بإشارة مصطنعة بلا وحدة، وليس تخطيطاً حيوياً أو اختبار جهاز أو دليل استخدام سريري.",
    "Engineering exercise with a synthetic, unitless signal. It is not a physiological recording, a device test, or a guide for clinical use."
  ],
  [
    "اختر النبضة المنفردة. توقّع أي مرشح سيترك أثراً أكبر للنبضة، ثم غيّر طول النافذة.",
    "Choose the single spike. Predict which filter will retain more of the spike, then change the window length."
  ],
  [
    "اختر القفزة المستمرة. لاحظ أن السلوك الذي يحدّ من أثر نبضة عابرة قد يؤخر ظهور تغيّر مستمر.",
    "Choose the sustained step. Notice that limiting the effect of a transient spike can delay the appearance of a sustained change."
  ],
  [
    "اقرأ الفهرس من الجدول أو النتيجة. قارن توقعك بالتفسير بعد المحاولة.",
    "Read the index from the table or result. After trying it, compare your prediction with the explanation."
  ],
  [
    "الإشارة",
    "Signal"
  ],
  [
    "نبضة منفردة",
    "Single spike"
  ],
  [
    "قفزة مستمرة",
    "Sustained step"
  ],
  [
    "طول النافذة (عينات)",
    "Window length (samples)"
  ],
  [
    "٣",
    "3"
  ],
  [
    "٥",
    "5"
  ],
  [
    "٧",
    "7"
  ],
  [
    "تستخدم كل نافذة العينة الحالية وما قبلها فقط. الشرطة «—» تعني أن النافذة لم تكتمل؛ ليست صفراً.",
    "Each window uses only the current and preceding samples. An em dash (—) means the window is incomplete, not zero."
  ],
  [
    "الرسم: الأصل خط رمادي متقطّع، المتوسط خط أزرق متصل، والوسيط خط بني منقّط. أفقي: فهرس العينة من ٠ إلى ٢٣، عمودي: القيمة.",
    "Plot: original signal, dashed gray line; mean, solid blue line; median, dotted brown line. Horizontal: sample index from 0 to 23. Vertical: value."
  ],
  [
    "رسم الإشارة الأصلية وناتج المرشحين",
    "Plot of the original signal and both filter outputs"
  ],
  [
    "عرض التفسير بعد المحاولة",
    "Show the explanation after trying"
  ],
  [
    "جدول قيم جميع العينات",
    "Table of all sample values"
  ],
  [
    "قيم بلا وحدة؛ يبدأ الفهرس من الصفر.",
    "Unitless values; indexing starts at zero."
  ],
  [
    "الفهرس",
    "Index"
  ],
  [
    "الأصل",
    "Original"
  ],
  [
    "المتوسط",
    "Mean"
  ],
  [
    "الوسيط",
    "Median"
  ],
  [
    "أعلى قيمة: الأصل $1، المتوسط $2، الوسيط $3.",
    "Peak: original $1, mean $2, median $3."
  ],
  [
    "فهرس أول وصول إلى ٨: الأصل $1، المتوسط $2، الوسيط $3.",
    "First index at which the value reaches 8: original $1, mean $2, median $3."
  ],
  [
    "تبقى النبضة مؤثرة في المتوسط بقدر حصتها من النافذة. في هذه التجربة، يظل وسيط النافذة عند القيمة الأصلية لأن أكثر من نصف العينات لم تتغيّر.",
    "The spike affects the mean in proportion to its share of the window. Here, the median stays at the original value because more than half of the samples are unchanged."
  ],
  [
    "لا يغيّر الوسيط قيمته حتى تشغل العينات الجديدة معظم النافذة. ويصل المتوسط إلى ٨ عندما تصبح كل العينات في النافذة من المستوى الجديد.",
    "The median does not change until the new samples make up most of the window. The mean reaches 8 once all samples in the window are at the new level."
  ]
]);
