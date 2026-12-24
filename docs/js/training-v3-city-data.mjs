// Fixed eight existing Atlas evidence cases; not real patient content.
export const cityCases=[
  {
    "id": "emergency",
    "title": [
      "قناة العرض الغائبة",
      "Missing display channel"
    ],
    "evidence": [
      "سجّل مولّد الاختبار ثلاث موجات افتراضية. ملف القياس المحفوظ يحوي القنوات الثلاث، لكن واجهة العرض تعرض الأولى والثالثة فقط.",
      "The test generator recorded three simulated waveforms. The saved measurement file contains all three channels, but the display only shows the first and third."
    ],
    "choices": [
      [
        "أفترض أن المولّد لم ينتج القناة الثانية",
        "Assume the generator never produced channel two."
      ],
      [
        "أقارن ربط القناة الثانية بواجهة العرض",
        "Check how channel two is mapped to the display."
      ]
    ]
  },
  {
    "id": "operating",
    "title": [
      "إنذار ظاهر بلا صوت",
      "Visible alarm with no sound"
    ],
    "evidence": [
      "محاكي محطة العمليات يعرض حدث الإنذار ويسجّله في وقت واحد. سجل خرج الصوت الافتراضي لا يحوي الحدث.",
      "The simulated operating station displays an alarm and records it simultaneously. The simulated audio-output log does not contain the event."
    ],
    "choices": [
      [
        "أقارن سجل الحدث مع خرج الصوت الافتراضي",
        "Compare the event log with the simulated audio-output log."
      ],
      [
        "أعامل غياب الصوت كدليل على غياب الحدث",
        "Treat silence as evidence that the event did not happen."
      ]
    ]
  },
  {
    "id": "intensive-care",
    "title": [
      "طابع زمني غير متطابق",
      "Mismatched timestamps"
    ],
    "evidence": [
      "أعاد المحاكي تشغيل الملف نفسه على لوحتين. تطابقت العينات، لكن طوابع اللوحة الثانية تقدّمت خمس ثوانٍ في كامل السجل.",
      "The simulator replayed the same file on two panels. The samples match, but the second panel’s timestamps are five seconds ahead throughout the record."
    ],
    "choices": [
      [
        "أستنتج أن قيم العينات تغيرت",
        "Conclude that the sample values changed."
      ],
      [
        "أقارن طريقة تحويل المرجع الزمني في اللوحتين",
        "Compare how both panels convert the time reference."
      ]
    ]
  },
  {
    "id": "imaging",
    "title": [
      "تباين العرض والبيانات الخام",
      "Display contrast and raw data"
    ],
    "evidence": [
      "عرضت محطتان ملف مجسم تدريبي واحداً. تطابقت مصفوفة البكسلات الخام، لكن التباين المرئي اختلف.",
      "Two stations displayed the same training phantom file. The raw pixel arrays match, but the visible contrast differs."
    ],
    "choices": [
      [
        "أقارن تحويل السطوع والتباين في العرض",
        "Compare how brightness and contrast are mapped for display."
      ],
      [
        "أستنتج أن ملف البيانات الخام تبدّل",
        "Conclude that the raw image file changed."
      ]
    ]
  },
  {
    "id": "laboratory",
    "title": [
      "أعمدة تغيّرت عند التصدير",
      "Columns changed during export"
    ],
    "evidence": [
      "سجل عينات صناعية من عشرة صفوف يطابق الشاشة. بعد التصدير ظهر عنوان العمود B فوق قيم العمود C.",
      "A synthetic ten-row sample log matches the display. After export, the header for column B appears above the values of column C."
    ],
    "choices": [
      [
        "أعتبر كل قراءة في سجل العينات خاطئة",
        "Assume every reading in the sample log is wrong."
      ],
      [
        "أقارن أسماء الحقول وترتيبها عند التصدير",
        "Compare field names and their order during export."
      ]
    ]
  },
  {
    "id": "dialysis",
    "title": [
      "مرجع وإشارة بوحدتين افتراضيتين",
      "Reference and signal in different simulated units"
    ],
    "evidence": [
      "شاشة تدريب رقمية تعرض قيمة بواحدة مختبرية، وملف المحاكي يحمل القيمة نفسها بعد التحويل إلى وحدة أصغر. الأعداد وحدها مختلفة.",
      "A digital training display shows a value in one laboratory unit. The simulator file reports the same quantity converted to a smaller unit. Only the numbers differ."
    ],
    "choices": [
      [
        "أوحّد وحدة المقارنة قبل تقييم الفرق",
        "Use the same unit before judging the difference."
      ],
      [
        "أعلن وجود اختلاف في القياس من الأعداد فقط",
        "Report a measurement discrepancy based only on the numbers."
      ]
    ]
  },
  {
    "id": "workshop",
    "title": [
      "معرّف ثابت بعد النقل",
      "An identifier that stays the same when moved"
    ],
    "evidence": [
      "سجل الجرد الافتراضي يضم عنصراً واحداً بمعرّف ثابت، موثقاً في حدثين: كان في المختبر ثم ظهر في الورشة.",
      "A virtual inventory contains one item with a stable identifier and two events: it was in the lab, then appeared in the workshop."
    ],
    "choices": [
      [
        "أعد الحدثين أصلين مستقلين",
        "Count each event as a separate asset."
      ],
      [
        "أربط الحدثين بالأصل نفسه وأحفظ التاريخ",
        "Link both events to the same asset and retain its history."
      ]
    ]
  },
  {
    "id": "rehab",
    "title": [
      "إزاحة مرئية في الرسم",
      "Apparent movement on the display"
    ],
    "evidence": [
      "تغيّر موضع علامة في فيديو محاكى بعد تبديل زاوية الكاميرا الافتراضية، بينما ظلت إحداثيات العلامة في المشهد نفسه.",
      "A marker appears to shift in a simulated video after the camera angle changes, although its coordinates in the scene are unchanged."
    ],
    "choices": [
      [
        "أفرّق بين إسقاط الصورة وحركة العلامة في المشهد",
        "Distinguish image projection from movement within the scene."
      ],
      [
        "أعد تغير البكسل دليلاً على حركة العلامة نفسها",
        "Treat the pixel shift as evidence of actual motion."
      ]
    ]
  }
];
