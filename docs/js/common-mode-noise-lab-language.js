window.BiomedLabLanguage?.mount([
  [
    "مختبر التشويش المشترك | BIOMEDAPP",
    "Common-Mode Noise Lab | BIOMEDAPP"
  ],
  [
    "العودة إلى المختبرات الهندسية",
    "Return to engineering labs"
  ],
  [
    "مختبر إلغاء التشويش المشترك",
    "Common-Mode Noise Rejection Lab"
  ],
  [
    "اقرأ الفرق بين القناتين",
    "Compare the two channels"
  ],
  [
    "القناتان تستقبلان التشويش الاصطناعي نفسه، لكن نصف الإشارة المفيدة يدخل بعلامة موجبة في الأولى وسالبة في الثانية. جرّب طرح القناتين ثم غيّر معامل القناة الثانية.",
    "Both channels receive the same synthetic noise. Half of the desired signal enters the first channel with a positive sign and the second with a negative sign. Subtract the channels, then change the gain of the second channel."
  ],
  [
    "نموذج رياضي تعليمي بوحدات افتراضية. مو دائرة تُبنى أو تُوصل، ولا إشارات أو قياسات من أشخاص.",
    "This educational math model uses arbitrary units. It is not a circuit to build or connect, and uses no signals or measurements from people."
  ],
  [
    "سعة التشويش المشترك:",
    "Common-mode noise amplitude:"
  ],
  [
    "نقص معامل القناة الثانية:",
    "Second-channel gain reduction:"
  ],
  [
    "اختبر توقعي",
    "Check my prediction"
  ],
  [
    "أوقف التشويش",
    "Turn off noise"
  ],
  [
    "إعادة البداية",
    "Reset"
  ],
  [
    "المهمة: خَلّي التشويش مُشغّل، وخلّ مقدار ما تبقّى منه بعد الطرح",
    "Task: Keep noise on and make at least"
  ],
  [
    "وحدة على الأقل، ثم أعد توازن القناتين.",
    "units of noise remain after subtraction. Then balance the channels again."
  ],
  [
    "ابدأ بحالة التوازن: ارفع سعة التشويش وراقب ما يتبقّى بعد الطرح.",
    "Start with balanced channels: increase the noise amplitude and watch how much remains after subtraction."
  ],
  [
    "القناتان قبل الطرح",
    "The two channels before subtraction"
  ],
  [
    "رسم موجتي القناة الأولى والثانية؛ الزمن من اليسار إلى اليمين",
    "Plot of both channel waveforms; time runs from left to right"
  ],
  [
    "— القناة الأولى",
    "— Channel 1"
  ],
  [
    "╌ القناة الثانية",
    "╌ Channel 2"
  ],
  [
    "الناتج: القناة الأولى ناقص الثانية",
    "Output: Channel 1 minus Channel 2"
  ],
  [
    "رسم ناتج الطرح وموجة مرجعية من دون تشويش؛ الزمن من اليسار إلى اليمين",
    "Plot of the subtraction output and a noise-free reference waveform; time runs from left to right"
  ],
  [
    "— ناتج الطرح",
    "— Subtraction output"
  ],
  [
    "╌ النتيجة من دون تشويش عند التوازن",
    "╌ Noise-free output with balanced channels"
  ],
  [
    "قراءة النتيجة",
    "Reading the result"
  ],
  [
    "سعة التشويش قبل الطرح",
    "Noise amplitude before subtraction"
  ],
  [
    "سعة التشويش الباقية بعد الطرح",
    "Residual noise amplitude after subtraction"
  ],
  [
    "نسبة سعة الإشارة المفيدة المتبقية",
    "Fraction of the desired signal amplitude retained"
  ],
  [
    "في هذا المثال: التشويش الباقي = سعة التشويش × نسبة عدم التطابق. عند التوازن يتلاشى الجزء المشترك بالطرح؛ وعند اختلاف المعامل، يبقى جزء منه وقد تتغيّر سعة الإشارة المفيدة أيضًا.",
    "In this example, residual noise = noise amplitude × mismatch fraction. With balanced channels, subtraction cancels the shared component. When the gains differ, some shared noise remains and the desired signal amplitude can also change."
  ],
  [
    "تغيّر الرسم والقياس. تحقق من توقعك عندما تكون جاهز.",
    "The plot and measurements have changed. Check your prediction when you’re ready."
  ],
  [
    "التشويش أصلاً متوقف؛ ما تقدر تختبر إلغاءه من دون إشارة مشتركة.",
    "Noise is already off. You need a common signal to test its rejection."
  ],
  [
    "اكتمل التمرين: ظل التشويش موجودًا في القناتين لكنه اختفى من الناتج لما تساوى المعاملان.",
    "Exercise complete: noise remained in both channels but disappeared from the output once their gains matched."
  ],
  [
    "القناتان متوازنتان الآن. زد نقص معامل القناة الثانية أولًا حتى يظل أثر واضح.",
    "The channels are balanced. Increase the gain reduction on Channel 2 first so some noise clearly remains."
  ],
  [
    "الأثر الباقي أصغر من المطلوب. جرّب زيادة التشويش أو عدم التطابق.",
    "Too little noise remains. Increase the noise amplitude or the mismatch."
  ],
  [
    "ظهر أثر كافٍ بعد الطرح. خَلّ التشويش مُشغّل، وأعد نقص معامل القناة الثانية إلى صفر.",
    "Enough noise remains after subtraction. Keep the noise on and set the Channel 2 gain reduction back to zero."
  ]
]);
