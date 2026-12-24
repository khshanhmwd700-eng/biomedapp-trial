window.BiomedLabLanguage?.mount([
  [
    "التنقل",
    "Navigation"
  ],
  [
    "العودة إلى المختبرات الهندسية",
    "Back to Engineering Labs"
  ],
  [
    "العودة إلى القسم السابق",
    "Back to the previous section"
  ],
  [
    "اختَر توقّعك أولاً.",
    "Choose your prediction first."
  ],
  [
    "١",
    "1"
  ],
  [
    "٢",
    "2"
  ],
  [
    "٣",
    "3"
  ],
  [
    "٤",
    "4"
  ],
  [
    "٥",
    "5"
  ],
  [
    "٨",
    "8"
  ],
  [
    "١٢",
    "12"
  ],
  [
    "١٦",
    "16"
  ],
  [
    "٢٤",
    "24"
  ],
  [
    "BIOMEDAPP | مختبر التكميم والقص",
    "BIOMEDAPP · Quantization and Clipping Lab"
  ],
  [
    "مختبر التكميم والقصّ",
    "Quantization and Clipping Lab"
  ],
  [
    "محاكاة تعليمية بقيم مصطنعة بلا وحدات طبية.",
    "An educational simulation using synthetic values with no medical units."
  ],
  [
    "ليست توصية لأخذ بيانات أو اختبار جهاز أو معايرة مستشعر فعلي.",
    "This is not a recommendation for collecting data, testing a device, or calibrating an actual sensor."
  ],
  [
    "تجربة مجال ضيّق ومجال واسع",
    "Comparing a narrow range and a wide range"
  ],
  [
    "في النموذج نفسه يتساوى عدد المستويات، لكن يتغير المجال. توقّع أيهما يعطي خطأ أقل إذا كان الدخل داخل المجالين، ثم خارج المجال الضيّق فقط.",
    "Both ranges use the same number of levels in this model. Predict which gives less error when the input is inside both ranges, and then when it is outside only the narrow range."
  ],
  [
    "الدخل المصطنع",
    "Synthetic input"
  ],
  [
    "عدد البتات",
    "Number of bits"
  ],
  [
    "عدد مستويات النموذجين:",
    "Number of levels in both models:"
  ],
  [
    "مثال: داخل المجالين",
    "Example: inside both ranges"
  ],
  [
    "مثال: خارج المجال الضيّق",
    "Example: outside the narrow range"
  ],
  [
    "أخضر متصل ودائرة: أ. برتقالي متقطّع ومربع: ب. الخط الرمادي القطري يوضح الخرج المثالي إذا ساوى الدخل. خط العمود هو الدخل المحدد. المحور الأفقي: الدخل؛ العمودي: الخرج.",
    "Solid green and circle: A. Dashed orange and square: B. The gray diagonal shows the ideal output when it equals the input. The vertical line marks the selected input. Horizontal axis: input; vertical axis: output."
  ],
  [
    "رسم التكميم المدرج للنطاقين",
    "Quantization staircase plot for both ranges"
  ],
  [
    "أ، مجال ضيّق ±١",
    "A: narrow range, ±1"
  ],
  [
    "ب، مجال واسع ±٢",
    "B: wide range, ±2"
  ],
  [
    "عرض الخطوة",
    "Step size"
  ],
  [
    "الخرج",
    "Output"
  ],
  [
    "الحالة",
    "Status"
  ],
  [
    "أثر القصّ الموقّع",
    "Signed clipping error"
  ],
  [
    "أثر التقريب الموقّع",
    "Signed rounding error"
  ],
  [
    "القيمة المطلقة للخطأ الكلي",
    "Absolute total error"
  ],
  [
    "أيّ مجال أعطى خطأ مطلقاً أقل؟",
    "Which range gave the smaller absolute error?"
  ],
  [
    "اختر",
    "Choose"
  ],
  [
    "أ",
    "A"
  ],
  [
    "ب",
    "B"
  ],
  [
    "متساويان",
    "Equal"
  ],
  [
    "تحقّق من الجواب",
    "Check the answer"
  ],
  [
    "كيف حُسبت القراءات؟",
    "How were the readings calculated?"
  ],
  [
    "يُحصر الدخل في المجال ثم يقرّب إلى أقرب مستوى من مستويات متساوية تشمل الطرفين. عدد المستويات ٢ مرفوعة لعدد البتات، والفواصل أقل بواحد. أثر القصّ = الدخل المحصور ناقص الدخل الأصلي، وأثر التقريب = الخرج ناقص الدخل المحصور. يجمع الأثران لإيجاد الخطأ الكلي قبل أخذ قيمته المطلقة.",
    "The input is clamped to the range and then rounded to the closest of equally spaced levels, including both endpoints. The number of levels is 2 raised to the number of bits, with one fewer interval. Clipping error equals the clamped input minus the original input. Rounding error equals the output minus the clamped input. Add the two errors before taking the absolute value of the total."
  ],
  [
    "هذه اتفاقية محوّل مثالي مبسّط؛ لا تعبّر عن طريقة الترميز أو إجراءات الضبط في جهاز محدد. القيم تعرض مقربة، بينما المقارنة تعتمد الحساب قبل تقريب العرض.",
    "This is a convention for a simplified ideal converter, not the encoding method or adjustment procedure of any particular device. Displayed values are rounded, but the comparison uses unrounded results."
  ],
  [
    "حصل قصّ",
    "Clipped"
  ],
  [
    "لا قصّ",
    "Not clipped"
  ],
  [
    "دخل $1؛ خرج النطاق أ $2، وب $3.",
    "Input $1; range A output $2 and range B output $3."
  ],
  [
    "توقّع مطابق. أقل خطأ مطلق هنا: أضيق (أ).",
    "Correct prediction. Smaller absolute error: narrow range (A)."
  ],
  [
    "توقّع مطابق. أقل خطأ مطلق هنا: أوسع (ب).",
    "Correct prediction. Smaller absolute error: wide range (B)."
  ],
  [
    "توقّع مطابق. أقل خطأ مطلق هنا: متساويان.",
    "Correct prediction. The absolute errors are equal."
  ],
  [
    "توقّع مختلف. أقل خطأ مطلق هنا: أضيق (أ).",
    "Not quite. Smaller absolute error: narrow range (A)."
  ],
  [
    "توقّع مختلف. أقل خطأ مطلق هنا: أوسع (ب).",
    "Not quite. Smaller absolute error: wide range (B)."
  ],
  [
    "توقّع مختلف. أقل خطأ مطلق هنا: متساويان.",
    "Not quite. The absolute errors are equal."
  ]
]);
