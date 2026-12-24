/* Exact bundled legacy scientific content translations. Editorial translation only; no independent scientific approval. */
(()=>{
 "use strict";
 const fields=["title","enTitle","subBranch","clinicalRole","description","history","physics","purpose","signalFlow","versions","prosCons","faults","companies","manufacturing","capability","labNote","careTip","quizQ","quizA","source","relatedTerms"];
 const rows=[
  {
    "dept": "devices",
    "id": "seed-devices",
    "original": {
      "title": "جهاز مراقبة العلامات الحيوية (Patient Monitor)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "مراقبة مستمرة",
      "description": "عنصر تجريبي: قياس النبض والتنفس وضغط الدم وتشبع الأكسجين بشكل مستمر.",
      "history": "",
      "physics": "SpO2 بصري (أحمر وأشعة تحت الحمراء) + ECG كهربائي",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "انقطاع قراءة الحساسات أو ضعف البطارية، ويعالج بفحص الكوابل ومعايرة المستشعرات.",
      "companies": "Mindray, Philips, GE HealthCare",
      "manufacturing": "",
      "capability": "",
      "labNote": "ملاحظة عملية: مراقبة شكل الموجة على الشاشة والتحقق من إنذارات الحدود العليا والدنيا.",
      "careTip": "التأكد من سلامة كوابل الأقطاب وتنظيف حساس الإصبع بانتظام.",
      "quizQ": "ما فائدة حساس SpO2 في جهاز المراقبة؟",
      "quizA": "قياس نسبة تشبع الأكسجين في الدم ومعدل النبض بصرياً.",
      "source": "مبادئ الأجهزة الطبية السريرية",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Patient Monitor",
      "clinicalRole": "Continuous monitoring",
      "description": "Example record: continuous monitoring of pulse, respiratory rate, blood pressure and oxygen saturation.",
      "physics": "Optical SpO₂ (red and infrared light) and electrical ECG.",
      "faults": "Sensor readings may be interrupted or battery power may be low; the original describes cable inspection and sensor calibration as maintenance checks.",
      "companies": "Mindray, Philips, GE HealthCare",
      "labNote": "Teaching note: observe the waveform display and examine upper- and lower-limit alarms.",
      "careTip": "The original notes inspection of electrode cables and regular cleaning of the finger sensor.",
      "quizQ": "What is the purpose of the SpO₂ sensor in a patient monitor?",
      "quizA": "Optical estimation of blood oxygen saturation and pulse rate.",
      "source": "Principles of clinical medical instrumentation",
      "parts": []
    }
  },
  {
    "dept": "prosthetics",
    "id": "seed-prosthetics",
    "original": {
      "title": "طرف علوي إلكتروني (Myoelectric Arm)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "تأهيل وتعويض حركي",
      "description": "عنصر تجريبي: طرف تعويضي يتحكم بحركته عبر الإشارات العضلية الكهربائية.",
      "history": "",
      "physics": "إشارة تخطيط العضلات الكهربائي (EMG) السطحية",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "تصنيع هجين بألياف الكربون والبوليمرات خفيفة الوزن مع مشغلات دقيقة.",
      "capability": "إمكانية الفتح والقبض وتعديل قوة المسك مع تدريب تأهيلي للمستخدم.",
      "labNote": "تحديد نقاط انقباض العضلات بدقة قبل تثبيت الأقطاب داخل السوكت.",
      "careTip": "فحص تماس الأقطاب مع الجلد وتجنب الرطوبة العالية على الأجزاء الإلكترونية.",
      "quizQ": "ما نوع الإشارة التي يعتمد عليها الطرف العلوي الإلكتروني؟",
      "quizA": "إشارة EMG العضلية السطحية.",
      "source": "تصميم الأطراف التعويضية",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Myoelectric Arm",
      "clinicalRole": "Rehabilitation and mobility assistance",
      "description": "Example record: a prosthetic limb whose movements are controlled by electrical muscle signals.",
      "physics": "Surface electromyography (EMG) signals.",
      "manufacturing": "Hybrid construction using carbon fibers and lightweight polymers with precision actuators.",
      "capability": "Opening, grasping and adjusting grip force with user rehabilitation training.",
      "labNote": "The original describes identifying muscle contraction sites before positioning electrodes inside the socket.",
      "careTip": "The original notes electrode-to-skin contact and avoidance of high humidity around electronics.",
      "quizQ": "What type of signal does a myoelectric upper-limb prosthesis use?",
      "quizA": "Surface EMG signals from muscles.",
      "source": "Prosthetic design",
      "parts": []
    }
  },
  {
    "dept": "robotics",
    "id": "seed-robotics",
    "original": {
      "title": "روبوت المساعدة الجراحية",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "علاج وتدخل",
      "description": "عنصر تجريبي: ذراع روبوتية دقيقة لدعم العمليات والتدخلات الدقيقة.",
      "history": "",
      "physics": "تحكم مؤازر (Servo Control) واستشعار عزم وحركة",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "هياكل معدنية عالية الدقة مع محركات مؤازرة وأنظمة تحكم مؤمنة.",
      "capability": "تقليل الاهتزاز اليدوي وزيادة دقة الحركة في المساحات الضيقة.",
      "labNote": "فهم محاور الحركة ومناطق الأمان قبل تشغيل أي حركة تجريبية.",
      "careTip": "معايرة المفاصل وفحص أنظمة الأمان والطوارئ قبل التشغيل.",
      "quizQ": "كيف يرفع الروبوت الجراحي من دقة العمل؟",
      "quizA": "عبر تقليل الاهتزاز وتوفير تحكم حركي دقيق ومستقر.",
      "source": "الروبوتات في المجال الطبي",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Surgical Assistance Robot",
      "clinicalRole": "Treatment and intervention",
      "description": "Example record: a precision robotic arm designed to support surgery and delicate interventions.",
      "physics": "Servo control and sensing of torque and movement.",
      "manufacturing": "High-precision metal structures, servo motors and secured control systems.",
      "capability": "Reduction of manual tremor and increased movement precision in confined spaces.",
      "labNote": "Teaching note: understand motion axes and safety zones before any experimental movement.",
      "careTip": "The original describes joint calibration and checking safety and emergency systems before operation.",
      "quizQ": "How can a surgical robot improve precision?",
      "quizA": "By reducing tremor and providing precise, stable movement control.",
      "source": "Robotics in medicine",
      "parts": []
    }
  },
  {
    "dept": "orthotics",
    "id": "seed-orthotics",
    "original": {
      "title": "مسند مفصل الركبة (Knee Orthosis)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "تأهيل وتعويض حركي",
      "description": "عنصر تجريبي: تقويم داعم لمفصل الركبة لتخفيف الحمل وتثبيت الحركة.",
      "history": "",
      "physics": "توزيع الأحمال الميكانيكية وتحديد زوايا المفصل",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "تشكيل حراري أو طباعة ثلاثية الأبعاد مع أربطة مرنة ومفصل محوري.",
      "capability": "تحديد مدى الانثناء والامتداد وتوفير دعم مريح أثناء المشي.",
      "labNote": "مطابقة محور المفصل الميكانيكي مع محور حركة الركبة التشريحي.",
      "careTip": "التأكد من عدم الضغط المفرط على الجلد ومطابقة محور المفصل لمفصل الركبة.",
      "quizQ": "لماذا نضبط زاوية المفصل في المسند الطبي؟",
      "quizA": "لتحديد مدى الحركة وتخفيف الضغط غير المرغوب على المفصل.",
      "source": "المساند وتقويم العظام",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Knee Orthosis",
      "clinicalRole": "Rehabilitation and mobility assistance",
      "description": "Example record: an orthotic support for the knee joint to reduce loading and stabilize movement.",
      "physics": "Mechanical load distribution and control of joint angles.",
      "manufacturing": "Thermoforming or 3D printing with flexible straps and a hinged joint.",
      "capability": "Limiting flexion and extension range and supporting movement during walking.",
      "labNote": "Teaching note: the original discusses alignment of the mechanical joint axis with the anatomical axis of knee motion.",
      "careTip": "The original notes avoiding excessive skin pressure and checking alignment with the knee joint.",
      "quizQ": "Why is joint angle adjusted in a medical orthosis?",
      "quizA": "To establish a range of movement and reduce unwanted joint pressure.",
      "source": "Orthotics and orthopedic supports",
      "parts": []
    }
  },
  {
    "dept": "biosignals",
    "id": "seed-biosignals",
    "original": {
      "title": "تخطيط القلب الكهربائي (ECG)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "تشخيص وفحص",
      "description": "عنصر تجريبي: التقاط النشاط الكهربائي للقلب وتحليل نبضاته.",
      "history": "",
      "physics": "جهود كهربائية قلبية دقيقة (mV) مع تضخيم تفاضلي",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "أقطاب سطحية موصلة ودوائر تضخيم وتصفية منخفضة الضجيج.",
      "capability": "رصد إيقاع القلب بدقة وتصفية التشويش الناتج عن الحركة.",
      "labNote": "ملاحظة موجات P وQRS وT وتأثير مرشحات التردد على شكل الإشارة.",
      "careTip": "تقليل مقاومة التلامس وتفعيل مرشحات التشويش (50/60 Hz).",
      "quizQ": "لماذا نستخدم التضخيم التفاضلي في إشارة ECG؟",
      "quizA": "لتقليل الضجيج المشترك وتوضيح فرق الجهد القلبي المطلوب.",
      "source": "معالجة الإشارات الحيوية",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Electrocardiography (ECG)",
      "clinicalRole": "Diagnosis and examination",
      "description": "Example record: capturing the electrical activity of the heart and analyzing its beats.",
      "physics": "Small cardiac electrical voltages (mV) with differential amplification.",
      "manufacturing": "Conductive surface electrodes and low-noise amplification and filtering circuits.",
      "capability": "Monitoring cardiac rhythm and filtering movement-related interference.",
      "labNote": "Teaching note: observe the P, QRS and T waveforms and how frequency filters alter the signal.",
      "careTip": "The original discusses reducing contact resistance and using interference filters (50/60 Hz).",
      "quizQ": "Why is differential amplification used in an ECG signal?",
      "quizA": "To reduce common-mode noise and emphasize the cardiac voltage difference of interest.",
      "source": "Biosignal processing",
      "parts": []
    }
  },
  {
    "dept": "imaging",
    "id": "seed-imaging",
    "original": {
      "title": "التصوير بالموجات فوق الصوتية (Ultrasound)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "تشخيص وفحص",
      "description": "عنصر تجريبي: تصوير مقطعي فوري للأنسجة والأعضاء دون أشعة مؤينة.",
      "history": "",
      "physics": "موجات صوتية عالية التردد (MHz) والتأثير الكهرضغطي",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "تلف غلاف المسبار أو خلل في لوحة المعالجة، ويعالج بالفحص الدوري وتبديل القطع.",
      "companies": "Siemens, Canon Medical, Samsung Medison",
      "manufacturing": "",
      "capability": "",
      "labNote": "التدرب على وضع الجل وضبط العمق والكسب (Gain) للحصول على صورة واضحة.",
      "careTip": "عدم إسقاط المسبار وتنظيفه بالمواد الموصى بها من الشركة.",
      "quizQ": "ما الظاهرة الفيزيائية المسؤولة عن توليد الموجات فوق الصوتية في المسبار؟",
      "quizA": "التأثير الكهرضغطي (Piezoelectric effect).",
      "source": "أنظمة التصوير الطبي",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Ultrasound Imaging",
      "clinicalRole": "Diagnosis and examination",
      "description": "Example record: real-time sectional imaging of tissues and organs without ionizing radiation.",
      "physics": "High-frequency sound waves (MHz) and the piezoelectric effect.",
      "faults": "The original describes damage to the probe housing or a processing-board fault, with periodic inspection and component replacement as maintenance topics.",
      "companies": "Siemens, Canon Medical, Samsung Medison",
      "labNote": "The original describes training with coupling gel, depth and gain controls to obtain a clear image.",
      "careTip": "The original notes protecting the probe from drops and using manufacturer-recommended cleaning materials.",
      "quizQ": "What physical effect is responsible for generating ultrasound waves in a transducer?",
      "quizA": "The piezoelectric effect.",
      "source": "Medical imaging systems",
      "parts": []
    }
  },
  {
    "dept": "biomaterials",
    "id": "seed-biomaterials",
    "original": {
      "title": "سبائك التيتانيوم الطبية (Ti-6Al-4V)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "علاج وتدخل",
      "description": "عنصر تجريبي: مادة معدنية عالية المتانة ومقاومة للتآكل للغرسات الطبية.",
      "history": "",
      "physics": "مقاومة عالية للتآكل وتوافق حيوي مع العظام (Osseointegration)",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "تآكل سطحي أو إجهاد ميكانيكي في حالات التحميل الزائد، ويعالج بتحسين المعالجة السطحية.",
      "companies": "Stryker, Zimmer Biomet, Carpenter",
      "manufacturing": "",
      "capability": "",
      "labNote": "مقارنة خصائص السطح والخشونة ودورها في الالتحام العظمي.",
      "careTip": "مراعاة شروط التعقيم والمعالجة السطحية قبل الزرع.",
      "quizQ": "ما أبرز ما يميز سبائك التيتانيوم في الغرسات العظمية؟",
      "quizA": "التوافق الحيوي العالي، المتانة، ومقاومة التآكل.",
      "source": "المواد الحيوية الطبية",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Medical Titanium Alloy (Ti-6Al-4V)",
      "clinicalRole": "Treatment and intervention",
      "description": "Example record: a durable, corrosion-resistant metal material used for medical implants.",
      "physics": "High corrosion resistance and biocompatibility with bone (osseointegration).",
      "faults": "The original describes surface corrosion or mechanical stress under overload, and improved surface treatment as a materials topic.",
      "companies": "Stryker, Zimmer Biomet, Carpenter",
      "labNote": "Teaching note: compare surface properties and roughness in relation to osseointegration.",
      "careTip": "The original notes sterilization and surface treatment requirements before implantation.",
      "quizQ": "What are the main characteristics of titanium alloys in bone implants?",
      "quizA": "High biocompatibility, durability and corrosion resistance.",
      "source": "Medical biomaterials",
      "parts": []
    }
  },
  {
    "dept": "rehab",
    "id": "seed-rehab",
    "original": {
      "title": "جهاز إعادة التأهيل الحركي للأطراف",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "تأهيل وتعويض حركي",
      "description": "عنصر تجريبي: مساعدة المرضى على استعادة المرونة والقوة العضلية تدريجياً.",
      "history": "",
      "physics": "حركة منتظمة موجهة مع تحكم بالعزم والسرعة",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "إطار معدني ثابت مع محركات تحكم بالسرعة والعزم وأنظمة أمان.",
      "capability": "برمجة جلسات تدريجية تناسب حالة المريض ومراقبة الأداء الحركي.",
      "labNote": "مراجعة إعدادات السرعة والمدى الحركي قبل بدء الجلسة التأهيلية.",
      "careTip": "البدء بمدى حركة مريح للمريض ومراقبة أي ألم مفاجئ.",
      "quizQ": "ما أهمية ضبط السرعة والعزم في أجهزة التأهيل؟",
      "quizA": "ضمان أمان المريض وتدرج التمرين حسب حالته.",
      "source": "هندسة التأهيل الطبي",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Limb Motor Rehabilitation Device",
      "clinicalRole": "Rehabilitation and mobility assistance",
      "description": "Example record: a device intended to assist gradual recovery of flexibility and muscle strength.",
      "physics": "Guided, regular movement with torque and speed control.",
      "manufacturing": "A fixed metal frame with speed- and torque-controlled motors and safety systems.",
      "capability": "Programming gradual sessions in relation to patient condition and monitoring movement performance.",
      "labNote": "The original discusses checking speed and range-of-motion settings before rehabilitation sessions.",
      "careTip": "The original describes starting within a comfortable range of movement and observing sudden pain.",
      "quizQ": "Why are speed and torque control important in rehabilitation equipment?",
      "quizA": "For patient safety and gradual exercise according to the person’s condition.",
      "source": "Medical rehabilitation engineering",
      "parts": []
    }
  },
  {
    "dept": "devices",
    "id": "entry-1797017788397",
    "original": {
      "title": "Mechanical Ventilator جهاز التنفس الاصطناعي",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "علاج وتدخل",
      "description": "جهاز طبي يدعم أو يعوّض عملية التنفس للمرضى المصابين بقصور تنفسي أو أثناء التخدير، عبر دفع مزيج محكوم من الهواء والأكسجين إلى الرئتين وطرح ثاني أكسيد الكربون وفق أنماط ضغط أو حجم محددة.",
      "history": "",
      "physics": "ضغط وتدفق الغازات الطبية (هواء وأكسجين) مع حساسات ضغط وتدفق وحجم",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "أبرز الأعطال: تسرب أو انسداد الدائرة التنفسية، خطأ قراءة حساسات التدفق أو الأكسجين، تعطل صمامات التحكم، أو ضعف البطارية الداخلية\nالتصليح والصيانة: فحص إحكام الدائرة والمرشحات، معايرة حساسات التدفق والأكسجين، اختبار الصمامات والمنبهات، وإجراء الصيانة الوقائية الدورية.",
      "companies": "Dräger, Hamilton Medical, Medtronic (Puritan Bennett), Maquet / Getinge, Philips Respironics",
      "manufacturing": "",
      "capability": "",
      "labNote": "فحص الدائرة التنفسية، والتدرب على ضبط أنماط التهوية (حجم/ضغط)، ومراقبة إنذارات الضغط والحجم في المختبر",
      "careTip": "فحص التسرب في الدائرة والمرشحات، والتأكد من معايرة حساسات التدفق والأكسجين وسلامة البطارية الاحتياطية",
      "quizQ": "ما الفرق الأساسي بين التهوية بالتحكم بالحجم (Volume Control) والتهوية بالتحكم بالضغط (Pressure Control",
      "quizA": "في التحكم بالحجم يُثبّت حجم الشهيق ويتغير الضغط حسب مطاوعة ومقاومة الرئة، بينما في التحكم بالضغط يُثبّت الضغط ويتغير الحجم تبعاً لحالة الرئة",
      "source": "Webster, J. G. — Medical Instrumentation: Application and Design / محاضرات أجهزة العناية المركزة",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Mechanical Ventilator",
      "clinicalRole": "Treatment and intervention",
      "description": "A medical device that supports or replaces breathing in patients with respiratory insufficiency or during anesthesia, delivering a controlled air–oxygen mixture to the lungs and supporting carbon-dioxide elimination according to specified pressure or volume modes.",
      "physics": "Medical-gas pressure and flow (air and oxygen), measured with pressure, flow and volume sensors.",
      "faults": "The original lists leaks or obstruction in the breathing circuit, inaccurate flow or oxygen sensor readings, control-valve malfunction, and low internal battery power. Maintenance topics in the original include circuit and filter integrity, flow and oxygen sensor calibration, valve and alarm tests, and scheduled preventive maintenance.",
      "companies": "Dräger, Hamilton Medical, Medtronic (Puritan Bennett), Maquet / Getinge, Philips Respironics",
      "labNote": "The original describes inspection of a breathing circuit and laboratory training on volume/pressure ventilation modes and pressure/volume alarms.",
      "careTip": "The original lists circuit leak and filter checks, sensor calibration and backup-battery condition as maintenance considerations.",
      "quizQ": "What is the fundamental difference between volume-controlled and pressure-controlled ventilation?",
      "quizA": "In volume control, inspiratory volume is held constant while pressure varies with lung compliance and resistance; in pressure control, pressure is held constant while the resulting volume varies with lung conditions.",
      "source": "Webster, J. G. — Medical Instrumentation: Application and Design / Intensive care equipment lectures",
      "parts": []
    }
  },
  {
    "dept": "devices",
    "id": "seed-devices",
    "original": {
      "title": "جهاز مراقبة العلامات الحيوية (Patient Monitor)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: قياس النبض والتنفس وضغط الدم وتشبع الأكسجين بشكل مستمر.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "انقطاع قراءة الحساسات أو ضعف البطارية، ويعالج بفحص الكوابل ومعايرة المستشعرات.",
      "companies": "Mindray, Philips, GE HealthCare",
      "manufacturing": "",
      "capability": "",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Patient Monitor",
      "description": "Example record: continuous monitoring of pulse, respiratory rate, blood pressure and oxygen saturation.",
      "faults": "Sensor readings may be interrupted or battery power may be low; the original describes cable inspection and sensor calibration as maintenance checks.",
      "companies": "Mindray, Philips, GE HealthCare",
      "parts": []
    }
  },
  {
    "dept": "prosthetics",
    "id": "seed-prosthetics",
    "original": {
      "title": "طرف علوي إلكتروني (Myoelectric Arm)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: طرف تعويضي يتحكم بحركته عبر الإشارات العضلية الكهربائية.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "تصنيع هجين بألياف الكربون والبوليمرات خفيفة الوزن مع مشغلات دقيقة.",
      "capability": "إمكانية الفتح والقبض وتعديل قوة المسك مع تدريب تأهيلي للمستخدم.",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Myoelectric Arm",
      "description": "Example record: a prosthetic limb whose movements are controlled by electrical muscle signals.",
      "manufacturing": "Hybrid construction using carbon fibers and lightweight polymers with precision actuators.",
      "capability": "Opening, grasping and adjusting grip force with user rehabilitation training.",
      "parts": []
    }
  },
  {
    "dept": "robotics",
    "id": "seed-robotics",
    "original": {
      "title": "روبوت المساعدة الجراحية",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: ذراع روبوتية دقيقة لدعم العمليات والتدخلات الدقيقة.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "هياكل معدنية عالية الدقة مع محركات مؤازرة وأنظمة تحكم مؤمنة.",
      "capability": "تقليل الاهتزاز اليدوي وزيادة دقة الحركة في المساحات الضيقة.",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Surgical Assistance Robot",
      "description": "Example record: a precision robotic arm designed to support surgery and delicate interventions.",
      "manufacturing": "High-precision metal structures, servo motors and secured control systems.",
      "capability": "Reduction of manual tremor and increased movement precision in confined spaces.",
      "parts": []
    }
  },
  {
    "dept": "orthotics",
    "id": "seed-orthotics",
    "original": {
      "title": "مسند مفصل الركبة (Knee Orthosis)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: تقويم داعم لمفصل الركبة لتخفيف الحمل وتثبيت الحركة.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "تشكيل حراري أو طباعة ثلاثية الأبعاد مع أربطة مرنة ومفصل محوري.",
      "capability": "تحديد مدى الانثناء والامتداد وتوفير دعم مريح أثناء المشي.",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Knee Orthosis",
      "description": "Example record: an orthotic support for the knee joint to reduce loading and stabilize movement.",
      "manufacturing": "Thermoforming or 3D printing with flexible straps and a hinged joint.",
      "capability": "Limiting flexion and extension range and supporting movement during walking.",
      "parts": []
    }
  },
  {
    "dept": "biosignals",
    "id": "seed-biosignals",
    "original": {
      "title": "تخطيط القلب الكهربائي (ECG)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: التقاط النشاط الكهربائي للقلب وتحليل نبضاته.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "أقطاب سطحية موصلة ودوائر تضخيم وتصفية منخفضة الضجيج.",
      "capability": "رصد إيقاع القلب بدقة وتصفية التشويش الناتج عن الحركة.",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Electrocardiography (ECG)",
      "description": "Example record: capturing the electrical activity of the heart and analyzing its beats.",
      "manufacturing": "Conductive surface electrodes and low-noise amplification and filtering circuits.",
      "capability": "Monitoring cardiac rhythm and filtering movement-related interference.",
      "parts": []
    }
  },
  {
    "dept": "imaging",
    "id": "seed-imaging",
    "original": {
      "title": "التصوير بالموجات فوق الصوتية (Ultrasound)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: تصوير مقطعي فوري للأنسجة والأعضاء دون أشعة مؤينة.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "تلف غلاف المسبار أو خلل في لوحة المعالجة، ويعالج بالفحص الدوري وتبديل القطع.",
      "companies": "Siemens, Canon Medical, Samsung Medison",
      "manufacturing": "",
      "capability": "",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Ultrasound Imaging",
      "description": "Example record: real-time sectional imaging of tissues and organs without ionizing radiation.",
      "faults": "The original describes damage to the probe housing or a processing-board fault, with periodic inspection and component replacement as maintenance topics.",
      "companies": "Siemens, Canon Medical, Samsung Medison",
      "parts": []
    }
  },
  {
    "dept": "biomaterials",
    "id": "seed-biomaterials",
    "original": {
      "title": "سبائك التيتانيوم الطبية (Ti-6Al-4V)",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: مادة معدنية عالية المتانة ومقاومة للتآكل للغرسات الطبية.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "تآكل سطحي أو إجهاد ميكانيكي في حالات التحميل الزائد، ويعالج بتحسين المعالجة السطحية.",
      "companies": "Stryker, Zimmer Biomet, Carpenter",
      "manufacturing": "",
      "capability": "",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Medical Titanium Alloy (Ti-6Al-4V)",
      "description": "Example record: a durable, corrosion-resistant metal material used for medical implants.",
      "faults": "The original describes surface corrosion or mechanical stress under overload, and improved surface treatment as a materials topic.",
      "companies": "Stryker, Zimmer Biomet, Carpenter",
      "parts": []
    }
  },
  {
    "dept": "rehab",
    "id": "seed-rehab",
    "original": {
      "title": "جهاز إعادة التأهيل الحركي للأطراف",
      "enTitle": "",
      "subBranch": "",
      "clinicalRole": "",
      "description": "عنصر تجريبي: مساعدة المرضى على استعادة المرونة والقوة العضلية تدريجياً.",
      "history": "",
      "physics": "",
      "purpose": "",
      "signalFlow": "",
      "versions": "",
      "prosCons": "",
      "faults": "",
      "companies": "",
      "manufacturing": "إطار معدني ثابت مع محركات تحكم بالسرعة والعزم وأنظمة أمان.",
      "capability": "برمجة جلسات تدريجية تناسب حالة المريض ومراقبة الأداء الحركي.",
      "labNote": "",
      "careTip": "",
      "quizQ": "",
      "quizA": "",
      "source": "",
      "relatedTerms": "",
      "parts": []
    },
    "english": {
      "title": "Limb Motor Rehabilitation Device",
      "description": "Example record: a device intended to assist gradual recovery of flexibility and muscle strength.",
      "manufacturing": "A fixed metal frame with speed- and torque-controlled motors and safety systems.",
      "capability": "Programming gradual sessions in relation to patient condition and monitoring movement performance.",
      "parts": []
    }
  },
  {
    "dept": "devices",
    "id": "dev-ecg-1",
    "original": {
      "title": "جهاز تخطيط القلب الكهربائي",
      "enTitle": "Electrocardiograph",
      "subBranch": "أجهزة التشخيص القلبي",
      "clinicalRole": "تشخيص وفحص",
      "description": "جهاز طبي يسجل النشاط الكهربائي لعضلة القلب خلال كل نبضة عبر أقطاب توضع على سطح الجلد لتقييم نظم القلب وكشف الاضطرابات القلبية.",
      "history": "تطور تخطيط القلب العملي على يد العالم الهولندي ويليم أينتهوفن في مطلع القرن العشرين باستخدام الجلفانومتر الخيطي، وتطور لاحقاً إلى أجهزة رقمية متعددة القنوات.",
      "physics": "يقيس فروق الجهد الكهربائي الدقيقة (بحدود 0.5 إلى 4 ملي فولت) الناتجة عن إزالة واستقطاب خلايا عضلة القلب عبر أقطاب سطحية.",
      "purpose": "تشخيص اضطرابات نظم القلب، نقص التروية القلبية، تضخم حجرات القلب، ومتابعة تأثير الأدوية.",
      "signalFlow": "استقبال الإشارة من الأقطاب ← دائرة الحماية ← المضخم التفاضلي ← مرشح تمرير النطاق ومرشح 50Hz ← ADC ← المعالجة والعرض.",
      "versions": "جهاز 3 قنوات، جهاز 12 قناة قياسي، جهاز هولتر المحمول (Holter Monitor)، وأجهزة مراقبة الجهد.",
      "prosCons": "المميزات: غير باضع، سريع، منخفض التكلفة، ودقيق في كشف اضطراب النظم. المحددات: حساس لتشويش حركة المريض وضعف تماس الأقطاب.",
      "faults": "أبرز الأخطاء: تداخل 50Hz بسبب ضعف التأريض أو جفاف جل الأقطاب، وانجراف خط الأساس بسبب التنفس والحركة. السلامة: التأكد من سلامة العزل الكهربائي (CF Type).",
      "companies": "GE HealthCare, Philips, Schiller, Nihon Kohden, Mindray",
      "manufacturing": "",
      "capability": "",
      "labNote": "",
      "careTip": "",
      "quizQ": "لماذا يشترط وجود نسبة رفض وضع مشترك عالية (CMRR) في مضخم جهاز ECG؟",
      "quizA": "للتخلص من التشويش الكهربائي المشترك القادم من الشبكة المحيطة بالجسم وتكبير فرق الجهد القلبي الدقيق فقط.",
      "source": "Webster, J. G. — Medical Instrumentation: Application and Design (Ch. 7)",
      "relatedTerms": "Electrode, Bio-amplifier, Sensor, Calibration",
      "parts": [
        {
          "id": "p1",
          "name": "الأقطاب الكهربائية (Electrodes)",
          "role": "تحويل التيار الأيوني على سطح الجلد إلى تيار إلكتروني عبر طبقة جل موصلة لتقليل المقاومة."
        },
        {
          "id": "p2",
          "name": "دائرة الحماية ومحدد الجهد (Protection Circuit)",
          "role": "حماية الدوائر الإلكترونية الحساسة والمريض من التيارات العالية أو نبضات جهاز الصدمات."
        },
        {
          "id": "p3",
          "name": "المضخم الحيوي التفاضلي (Instrumentation Amplifier)",
          "role": "تكبير الإشارة القلبية الضعيفة بمقدار يقارب 1000 مرة مع رفض الضجيج المشترك (High CMRR)."
        },
        {
          "id": "p4",
          "name": "المرشحات (Filters)",
          "role": "إزالة تداخل تردد الشبكة الكهربائية (50/60 Hz) وتمرير الترددات القلبية المفيدة (0.05 – 150 Hz)."
        },
        {
          "id": "p5",
          "name": "المحول التناظري الرقمي والمعالج (ADC & MCU)",
          "role": "تحويل الإشارة التناظرية إلى بيانات رقمية لحساب معدل النبض واكتشاف موجة QRS."
        },
        {
          "id": "p6",
          "name": "الشاشة والطابعة الحرارية",
          "role": "عرض الموجات القلبية (P, QRS, T) بشكل فوري أو طباعتها على ورق تخطيط قياسي."
        }
      ]
    },
    "english": {
      "title": "Electrocardiograph",
      "enTitle": "Electrocardiograph",
      "subBranch": "Cardiac Diagnostic Devices",
      "clinicalRole": "Diagnosis and examination",
      "description": "A medical device that records electrical activity of the heart muscle during each heartbeat via electrodes placed on the skin, for assessing heart rhythm and detecting cardiac abnormalities.",
      "history": "Practical electrocardiography was developed by Dutch scientist Willem Einthoven in the early twentieth century using a string galvanometer; later systems became digital and multichannel.",
      "physics": "Measures small electrical potential differences (on the order of 0.5 to 4 mV in the original text) arising from depolarization and repolarization of heart muscle cells via surface electrodes.",
      "purpose": "Evaluation of heart rhythm abnormalities, cardiac ischemia, heart chamber enlargement and medication effects.",
      "signalFlow": "Electrode signal reception → protection circuit → differential amplifier → band-pass and 50 Hz filter → ADC → processing and display.",
      "versions": "Three-channel devices, standard 12-channel devices, portable Holter monitors and voltage monitoring devices.",
      "prosCons": "Advantages in the original: noninvasive, rapid, low cost, and accurate for detecting rhythm abnormalities. Limitations: susceptible to movement interference and poor electrode contact.",
      "faults": "Common issues described in the original include 50 Hz interference associated with poor grounding or dry electrode gel, and baseline drift from breathing and movement. Electrical isolation (CF type) is noted as a safety consideration.",
      "companies": "GE HealthCare, Philips, Schiller, Nihon Kohden, Mindray",
      "quizQ": "Why is a high common-mode rejection ratio (CMRR) required in an ECG amplifier?",
      "quizA": "To suppress common electrical interference from the power network around the body and amplify the small cardiac voltage difference of interest.",
      "source": "Webster, J. G. — Medical Instrumentation: Application and Design (Ch. 7)",
      "relatedTerms": "Electrode, Bio-amplifier, Sensor, Calibration",
      "parts": [
        {
          "id": "p1",
          "name": "Electrodes",
          "role": "Convert ionic current at the skin surface into electronic current through a conductive gel layer that reduces resistance."
        },
        {
          "id": "p2",
          "name": "Protection circuit and voltage limiter",
          "role": "Protect sensitive electronics and the patient from high currents or defibrillator pulses."
        },
        {
          "id": "p3",
          "name": "Differential instrumentation amplifier",
          "role": "Amplifies the weak cardiac signal by approximately 1,000 times in the original example while rejecting common-mode interference (high CMRR)."
        },
        {
          "id": "p4",
          "name": "Filters",
          "role": "Reduce mains interference (50/60 Hz) and pass useful cardiac frequencies (0.05–150 Hz in the original example)."
        },
        {
          "id": "p5",
          "name": "Analog-to-digital converter and microcontroller (ADC & MCU)",
          "role": "Convert the analog signal to digital data for pulse-rate calculation and QRS detection."
        },
        {
          "id": "p6",
          "name": "Screen and thermal printer",
          "role": "Display cardiac waveforms (P, QRS and T) in real time or print them on standard ECG paper."
        }
      ]
    }
  }
];
 function translate(dept,item){
  if(!item||typeof item.id!=="string")return null;
  const current=Object.fromEntries(fields.map(k=>[k,typeof item[k]==="string"?item[k]:""]));
  current.parts=Array.isArray(item.parts)?item.parts.map(p=>({id:p.id,name:p.name,role:p.role})):[];
  const original=JSON.stringify(current);
  const found=rows.find(r=>r.dept===dept&&r.id===item.id&&JSON.stringify(r.original)===original);
  return found?{...found.english,parts:found.english.parts.map(p=>({...p}))}:null;
 }
 // Only shipped source records enter the local assistant; account records do not.
 function bundled(){
  const seen=new Set(),result=[];
  for(const row of rows){
   if(seen.has(row.id))continue;seen.add(row.id);
   result.push({dept:row.dept,id:row.id,original:{...row.original,parts:row.original.parts.map(p=>({...p}))},english:{...row.english,parts:row.english.parts.map(p=>({...p}))}});
  }
  return result;
 }
 window.BiomedLegacyContentEN=Object.freeze({translate,bundled});
})();
