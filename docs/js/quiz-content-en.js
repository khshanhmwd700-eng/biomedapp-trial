/* English versions of existing BIOMEDAPP practice questions. */
(() => {
  'use strict';
  const legacy={
  "dev-ecg-1": {
    "sourceQuestion": "لماذا يشترط وجود نسبة رفض وضع مشترك عالية (CMRR) في مضخم جهاز ECG؟",
    "sourceAnswer": "للتخلص من التشويش الكهربائي المشترك القادم من الشبكة المحيطة بالجسم وتكبير فرق الجهد القلبي الدقيق فقط.",
    "question": "Why does an ECG amplifier need a high common-mode rejection ratio (CMRR)?",
    "modelAnswer": "To reject common-mode electrical interference from nearby mains wiring and amplify the small voltage difference produced by the heart."
  },
  "entry-1797017788397": {
    "sourceQuestion": "ما الفرق الأساسي بين التهوية بالتحكم بالحجم (Volume Control) والتهوية بالتحكم بالضغط (Pressure Control",
    "sourceAnswer": "في التحكم بالحجم يُثبّت حجم الشهيق ويتغير الضغط حسب مطاوعة ومقاومة الرئة، بينما في التحكم بالضغط يُثبّت الضغط ويتغير الحجم تبعاً لحالة الرئة",
    "question": "What is the main difference between volume-controlled and pressure-controlled ventilation?",
    "modelAnswer": "With volume control, inspiratory volume is held fixed and pressure varies with lung compliance and resistance. With pressure control, pressure is held fixed and the resulting volume varies with the condition of the lungs."
  }
};
  const fallback={
  "fb_ecg": {
    "deptTitle": "Medical Devices",
    "question": "What does a differential amplifier do in a biosignal measurement device such as an ECG recorder?",
    "modelAnswer": "It amplifies the voltage difference between the electrodes and rejects common-mode noise such as mains interference.",
    "explanation": "Biosignals are very weak and can be accompanied by common-mode noise, so differential amplification helps improve the signal-to-noise ratio."
  },
  "fb_us": {
    "deptTitle": "Medical Imaging Equipment",
    "question": "How does increasing ultrasound frequency affect the image?",
    "modelAnswer": "It improves spatial resolution for superficial details but reduces penetration depth in tissue.",
    "explanation": "A higher frequency corresponds to a shorter wavelength, improving resolution, and greater absorption in tissue, limiting penetration."
  },
  "fb_cal": {
    "deptTitle": "Safety and Calibration",
    "question": "Why are periodic calibration and electrical safety important in medical devices?",
    "modelAnswer": "Calibration helps keep diagnostic readings accurate. Electrical safety protects patients and operators from electrical hazards.",
    "explanation": "Calibration drift can lead to inaccurate readings. Electrical safeguards protect against leakage current reaching the patient."
  },
  "fb_eeg": {
    "deptTitle": "Biosignals",
    "question": "How does an EEG signal generally compare with an ECG signal in amplitude and frequency?",
    "modelAnswer": "EEG signals have much smaller amplitudes, typically in microvolts rather than millivolts, and often occupy a low-frequency range.",
    "explanation": "The small amplitude of EEG makes it susceptible to artifacts from muscle activity (EMG), blinking, and electrode movement."
  },
  "fb_spo2": {
    "deptTitle": "Medical Devices",
    "question": "What optical principle does a pulse oximeter use to estimate SpO₂?",
    "modelAnswer": "Oxygenated and deoxygenated hemoglobin absorb light differently at two wavelengths, typically red (660 nm) and infrared (940 nm).",
    "explanation": "Pulse-related changes in the absorption ratio allow oxygen saturation to be estimated without drawing a blood sample."
  },
  "fb_xray": {
    "deptTitle": "Medical Imaging Equipment",
    "question": "How do peak tube voltage (kVp) and the tube current–time product (mAs) affect X-ray production?",
    "modelAnswer": "kVp affects photon energy and beam penetration; at fixed tube voltage, X-ray output increases with mAs.",
    "explanation": "mAs is measured in milliampere-seconds, not units of current. Compare X-ray output at fixed tube voltage and all other factors held constant."
  },
  "fb_vent": {
    "deptTitle": "Critical Care and Resuscitation Equipment",
    "question": "What does positive end-expiratory pressure (PEEP) mean in mechanical ventilation?",
    "modelAnswer": "It means maintaining positive pressure in the airways and alveoli at the end of exhalation to help keep them open and support gas exchange.",
    "explanation": "Keeping alveoli open preserves the surface area available for gas exchange and can reduce the work of breathing."
  },
  "fb_sensor": {
    "deptTitle": "Sensors and Measurement",
    "question": "What is the general difference between a sensor and a transducer in medical measurement?",
    "modelAnswer": "A sensor detects a physical or biological variable. A transducer converts energy or a signal from one form to another.",
    "explanation": "In many engineering applications, both terms are used for the initial conversion element in a measurement system."
  }
};
  const english=()=>document.documentElement?.lang==='en';
  const select=(ar,en)=>english()?en:ar;
  function forRecord(row, dept) {
    if(!row||typeof row.id!=='string')return null;
    const archive=window.BIOMEDAPP_BRANCH_ENTRIES?.[dept];
    if(Array.isArray(archive)&&archive.includes(row)){
      const text=window.BiomedContentEN?.archive?.[row.id];
      return text?.quizQ&&text?.quizA ? {question:text.quizQ,modelAnswer:text.quizA} : null;
    }
    const saved=Object.hasOwn(legacy,row.id) && legacy[row.id];
    const q=row.quizQ&&row.quizA?row.quizQ:row.question;
    const a=row.quizQ&&row.quizA?row.quizA:row.answer;
    return saved&&saved.sourceQuestion===q&&saved.sourceAnswer===a
      ? {question:saved.question,modelAnswer:saved.modelAnswer} : null;
  }
  window.BiomedQuizContent=Object.freeze({
    english,select,forRecord,
    forFallback(id){return Object.hasOwn(fallback,id)?fallback[id]:null;},
    toggleLanguage(){window.BiomedLanguage?.setLanguage(english()?'ar':'en');}
  });
})();
