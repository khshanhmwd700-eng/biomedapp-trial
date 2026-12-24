(function () {
  const BEST_SCORE_KEY = "biomedapp_quiz_best_reference_matches_v2";
  let currentQuestions = [];
  let userAnswers = Object.create(null);
  let revealed = false;
  const en=()=>document.documentElement?.lang==='en';
  const tr=(ar,english)=>en()?english:ar;
  const deptName=(key,title)=>en()&&typeof biomedContentDepartmentsEN!=='undefined'&&Object.hasOwn(biomedContentDepartmentsEN,key) ? biomedContentDepartmentsEN[key] : title;
  const copy = {
    quizBankHeading:['بنك الأسئلة والاختبارات التفاعلية','Question Bank'],
    quizBankNew:['توليد أسئلة جديدة','New questions'],
    quizBankReveal:['عرض الإجابات والتفسير','Show answers and explanations'],
    quizBankIntro:['تدريب للتعلّم الذاتي. نعرض نموذج الإجابة للمقارنة؛ عدد المطابقات ليس درجة امتحان.','Self-study practice. Compare your answers with the examples; the number of matches is not an exam grade.']
  };

  function esc(str) {
    if (typeof escapeText === "function") return escapeText(str || "");
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeReference(value) {
    return String(value || "")
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[\u0640\u064B-\u065F\u0670]/g, "")
      .replace(/[،,؛;؟?!]+/g, " ")
      .replace(/\.($|\s)/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function resolveDbSources() {
    const sources = [];
    if (window.db && typeof window.db === "object") sources.push(window.db);

    for (const k of Object.keys(window)) {
      try {
        const v = window[k];
        if (v && typeof v === "object" && v !== window.db && (v.departments || v.dictionary || v.items)) {
          sources.push(v);
        }
      } catch (_) {}
    }

    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        const raw = localStorage.getItem(key);
        if (!raw || raw.length > 2500000) continue;
        if (raw.includes('"departments"') || raw.includes('"items"')) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") sources.push(parsed);
        }
      }
    } catch (_) {}

    return sources;
  }

  function canReadArchive() {
    try { return window.biomedQuizCanReadArchive?.() === true; }
    catch (_) { return false; }
  }

  function archiveEligible(row) {
    return /^archive-addition-[a-z]+-[0-9]+$/.test(row?.id || "") &&
      (row.workflowStatus === "pending_review" || String(row.approvedBy || "").includes("لم يُعتمد")) &&
      [row.quizQ,row.quizA].every(s=>typeof s==="string" && s.trim());
  }

  function publishedOrLegacy(row) {
    if (!row || typeof row !== "object" || String(row.id || "").startsWith("archive-addition-")) return false;
    const status = String(row.workflowStatus || row.workflow_status || row.status || row.state || "").toLowerCase();
    return row.hidden !== true && row.isPublished !== false && row.public !== false &&
      (!status || ["published","approved","public","active","verified"].includes(status));
  }

  function getDepartments() {
    const map = new Map();
    const sources = resolveDbSources();
    if (canReadArchive() && typeof loadStore === "function") { try { sources.unshift(loadStore()); } catch (_) {} }

    sources.forEach((src) => {
      // 1) store.items ككائن: { devices: [...], imaging: [...] }
      if (src.items && typeof src.items === "object" && !Array.isArray(src.items)) {
        const deptsArr = Array.isArray(src.departments) ? src.departments : [];
        const deptTitleByKey = {};
        deptsArr.forEach((d) => {
          if (d && d.key) deptTitleByKey[d.key] = d.title || d.key;
        });

        Object.keys(src.items).forEach((deptKey) => {
          const list = src.items[deptKey];
          if (!Array.isArray(list)) return;
          const title = deptTitleByKey[deptKey] || deptKey;
          if (!map.has(deptKey)) {
            map.set(deptKey, { key: deptKey, title, items: [] });
          }
          const entry = map.get(deptKey);
          const existingTitles = new Set(entry.items.map((x) => x.title || x.name || ""));
          list.forEach((it) => {
            if (!publishedOrLegacy(it)) return;
            const t = it.title || it.name || it.arTitle || it.enTitle || "";
            if (!existingTitles.has(t)) {
              existingTitles.add(t);
              entry.items.push(it);
            }
          });
        });
      }

      // 2) src.departments ككائن يحتوي items/devices (شكل قديم)
      const depts = src?.departments;
      if (depts && typeof depts === "object" && !Array.isArray(depts)) {
        Object.keys(depts).forEach((key) => {
          const dept = depts[key];
          const items = Array.isArray(dept?.items)
            ? dept.items
            : Array.isArray(dept?.devices)
            ? dept.devices
            : [];
          const title = dept?.title || dept?.name || dept?.label || key;
          if (!map.has(key)) {
            map.set(key, { key, title, items: [] });
          }
          const entry = map.get(key);
          const existingTitles = new Set(entry.items.map((x) => x.title || x.name || ""));
          items.forEach((it) => {
            if (!publishedOrLegacy(it)) return;
            const t = it.title || it.name || it.arTitle || it.enTitle || "";
            if (!existingTitles.has(t)) {
              existingTitles.add(t);
              entry.items.push(it);
            }
          });
        });
      }
    });

    if (canReadArchive()) {
      const visible = new Map();
      if (typeof DEFAULT_DEPARTMENTS !== "undefined") for (const d of DEFAULT_DEPARTMENTS) visible.set(d.key,d.title);
      for (const d of window.BIOMEDAPP_BRANCH_FALLBACK || []) visible.set(d.key,d.title);
      for (const [key,rows] of Object.entries(window.BIOMEDAPP_BRANCH_ENTRIES || {})) {
        if (!visible.has(key) || !Array.isArray(rows)) continue;
        if (!map.has(key)) map.set(key,{key,title:visible.get(key),items:[]});
        const entry=map.get(key);
        for (const row of rows) if (archiveEligible(row)) entry.items.push(row);
      }
    }
    return Array.from(map.values()).filter(d=>d.items.length);
  }

  function buildQuestions(deptKey) {
    const depts = getDepartments();
    const targetDepts =
      deptKey && deptKey !== "ALL"
        ? depts.filter((d) => d.key === deptKey)
        : depts;

    const pool = [];
    const usedIds = new Set();
    const usedQuestions = new Set();
    const token=value=>Array.from(String(value),c=>c.codePointAt(0).toString(16)).join("_");

    targetDepts.forEach((d) => {
      d.items.forEach((it) => {
        const title = it.title || it.name || it.arTitle || it.enTitle || "جهاز طبي";
        const complete=(q,a)=>[q,a].every(s=>typeof s==="string"&&s.trim().length>0);
        const [authoredQuestion,authoredAnswer]=complete(it.quizQ,it.quizA)?[it.quizQ,it.quizA]:complete(it.question,it.answer)?[it.question,it.answer]:["",""];
        const qText =
          authoredQuestion ||
          `ما مبدأ العمل أو الوظيفة الأساسية لـ (${title})؟`;
        const aText =
          authoredAnswer ||
          it.physics ||
          it.purpose ||
          it.desc ||
          it.description ||
          "يعتمد على قياس أو معالجة الإشارات والظواهر الطبية الحيوية بدقة وأمان.";

        const id = "db_"+token(d.key)+":"+token(it.id || title);
        const questionKey=d.key+":"+normalizeReference(qText);
        if (usedIds.has(id) || usedQuestions.has(questionKey)) return;
        usedIds.add(id); usedQuestions.add(questionKey);
        const draft = archiveEligible(it);
        const english = authoredQuestion ? window.BiomedQuizContent?.forRecord(it,d.key) : null;
        const titleEn = it.enTitle || title;
        const deptEn = typeof biomedContentDepartmentsEN!=='undefined' && Object.hasOwn(biomedContentDepartmentsEN,d.key) ? biomedContentDepartmentsEN[d.key] : d.title;
        pool.push({
          id,
          english: english && {...english,deptTitle:deptEn,explanation:`Encyclopedia reference: ${deptEn} • ${titleEn}. Compare your response to the engineering principle and its scientific use in this topic.`},
          draft,
          deptTitle: d.title,
          question: qText,
          modelAnswer: aText,
          explanation: `المرجع داخل الموسوعة: قسم (${d.title}) — موضوع (${title}). ركّز في إجابتك على الفكرة الفيزيائية/الهندسية والوظيفة السريرية.`,
          referenceComparable: Boolean(authoredQuestion && authoredAnswer)
        });
      });
    });

    const broadBank = [
      {
        id: "fb_ecg",
        deptTitle: "الأجهزة الطبية",
        question: "ما وظيفة المضخم التفاضلي (Differential Amplifier) في أجهزة قياس الإشارات الحيوية مثل ECG؟",
        modelAnswer: "تكبير فرق الجهد بين الأقطاب وتقليل الضوضاء المشتركة مثل تداخل شبكة الكهرباء.",
        explanation: "الإشارات الحيوية ضعيفة جداً وترافقها ضوضاء مشتركة، لذا يُعد المضخم التفاضلي أساسياً لتحسين نسبة الإشارة إلى الضوضاء.",
        referenceComparable: true
      },
      {
        id: "fb_us",
        deptTitle: "أجهزة التصوير الطبي",
        question: "كيف يؤثر رفع تردد الموجات فوق الصوتية (MHz) على الصورة الطبية؟",
        modelAnswer: "يزيد الدقة المكانية للتفاصيل السطحية ولكنه يقلل عمق الاختراق داخل الأنسجة.",
        explanation: "التردد الأعلى يعني طولاً موجياً أقصر (دقة أفضل) وامتصاصاً أعلى في الأنسجة (عمق أقل).",
        referenceComparable: true
      },
      {
        id: "fb_cal",
        deptTitle: "السلامة والمعايرة",
        question: "لماذا تُعد المعايرة الدورية والسلامة الكهربائية ضروريتين في الأجهزة الطبية؟",
        modelAnswer: "لضمان دقة القراءات التشخيصية وحماية المريض والمشغل من المخاطر الكهربائية.",
        explanation: "انحراف المعايرة قد يؤدي لقراءة غير دقيقة، والسلامة الكهربائية تمنع تسرب التيار للمريض.",
        referenceComparable: true
      },
      {
        id: "fb_eeg",
        deptTitle: "الإشارات الحيوية",
        question: "ما الفارق الأساسي في سعة وتردد إشارة تخطيط الدماغ (EEG) مقارنة بإشارة القلب (ECG)؟",
        modelAnswer: "إشارة EEG أصغر بكثير من حيث السعة (بالميكروفولت مقابل الميلي فولت) وذات نطاق ترددي منخفض غالباً.",
        explanation: "صغر سعة EEG يجعلها أكثر عرضة للتأثر بالضوضاء العضلية (EMG) والرمش وحركة الأقطاب.",
        referenceComparable: true
      },
      {
        id: "fb_spo2",
        deptTitle: "الأجهزة الطبية",
        question: "على أي مبدأ بصري يعتمد مقياس التأكسج النبضي (Pulse Oximeter - SpO2)؟",
        modelAnswer: "قياس اختلاف امتصاص الهيموغلوبين المؤكسج وغير المؤكسج لطولين موجيين غالباً أحمر (660nm) وأشعة تحت حمراء (940nm).",
        explanation: "تغير نسبة الامتصاص مع النبض الشرياني يسمح بحساب تشبع الأكسجين في الدم دون سحب عينة.",
        referenceComparable: true
      },
      {
        id: "fb_xray",
        deptTitle: "أجهزة التصوير الطبي",
        question: "كيف يؤثر جهد الأنبوب الأقصى (kVp) وحاصل ضرب تيار الأنبوب في زمن التعريض (mAs) في إنتاج الأشعة السينية؟",
        modelAnswer: "يؤثر kVp في طاقة الفوتونات وقدرة الحزمة على الاختراق؛ وعند ثبات جهد الأنبوب تزداد كمية الأشعة مع زيادة mAs.",
        explanation: "وحدة mAs هي ميلي أمبير·ثانية، وليست وحدة تيار. تُقارَن كمية الأشعة عند ثبات جهد الأنبوب وسائر العوامل.",
        referenceComparable: true
      },
      {
        id: "fb_vent",
        deptTitle: "أجهزة العناية والإنعاش",
        question: "ما المقصود بضغط نهاية الزفير الإيجابي (PEEP) في أجهزة التنفس الاصطناعي (Ventilator)؟",
        modelAnswer: "إبقاء ضغط إيجابي في المسالك والحويصلات الهوائية بنهاية الزفير لمنع انطباقها وتحسين التبادل الغازي.",
        explanation: "منع انغلاق الحويصلات يحافظ على مساحة التبادل الغازي ويقلل الجهد التنفسي.",
        referenceComparable: true
      },
      {
        id: "fb_sensor",
        deptTitle: "المتحسسات والقياسات",
        question: "ما الفرق العام بين المتحسس (Sensor) والمحول (Transducer) في القياسات الطبية؟",
        modelAnswer: "المتحسس يستشعر متغيراً فيزيائياً أو حيوياً، والمحول يحوّل الطاقة أو الإشارة من شكل إلى آخر.",
        explanation: "في كثير من التطبيقات الهندسية يُستخدم المصطلحان للدلالة على عنصر التحويل الأولي في منظومة القياس.",
        referenceComparable: true
      }
    ];

    const shuffledPool = shuffleArray(pool);
    if (deptKey && deptKey !== "ALL") return shuffledPool.slice(0,5);
    const shuffledFallback = shuffleArray(broadBank.filter(q=>!shuffledPool.some(p=>normalizeReference(p.question)===normalizeReference(q.question))));

    const combined = [...shuffledPool];
    for (const fb of shuffledFallback) {
      if (combined.length >= 6) break;
      combined.push({...fb,english:window.BiomedQuizContent?.forFallback(fb.id)});
    }

    return shuffleArray(combined).slice(0, 5);
  }

  function ensureQuizModal() {
    if (!document.getElementById("quizBankModal")) {
      const modal = document.createElement("div");
      modal.id = "quizBankModal";
      modal.className = "modal-backdrop";
      modal.innerHTML = `
        <div class="modal" style="max-width:760px;">
          <div class="modal-top">
            <h3 id="quizBankHeading">بنك الأسئلة والاختبارات التفاعلية</h3>
            <button type="button" class="themed-btn" id="quizBankLanguage" onclick="window.BiomedQuizContent?.toggleLanguage()">English</button>
            <button type="button" id="quizBankClose" aria-label="إغلاق" class="themed-btn" style="padding:5px 10px;" onclick="closeBox('quizBankModal')">✕</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:12px;">
            <select id="quizDeptFilter" aria-label="اختيار التخصص" onchange="startQuizBankSession()" style="flex:1; min-width:180px; padding:8px 10px; border-radius:10px; border:1px solid var(--card-border);">
              <option value="ALL">كل الأقسام العلمية</option>
            </select>
            <button type="button" id="quizBankNew" class="themed-btn" onclick="startQuizBankSession()">توليد أسئلة جديدة</button>
            <span id="quizBestBadge" class="pulse-pill">أعلى عدد مطابقات: 0</span>
          </div>
          <p id="quizBankIntro">تدريب للتعلّم الذاتي. نعرض نموذج الإجابة للمقارنة؛ عدد المطابقات ليس درجة امتحان.</p>
          <div id="quizBankQuestionsBox" class="specs-list"></div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
            <button type="button" id="quizBankReveal" class="themed-btn" onclick="gradeQuizBankSession()">عرض الإجابات والتفسير</button>
          </div>
          <div id="quizBankResultBox" style="margin-top:12px;"></div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener("click", (e) => {
        if (e.target.id === "quizBankModal" && typeof closeBox === "function") {
          closeBox("quizBankModal");
        }
      });
    }

    refreshQuizChrome();

    if (!document.getElementById("openQuizBankBtn")) {
      const welcomeActions = document.querySelector("#smartWelcomeBanner > div:last-child");
      if (welcomeActions) {
        const btn = document.createElement("button");
        btn.id = "openQuizBankBtn";
        btn.type = "button";
        btn.className = "themed-btn";
        btn.style.padding = "5px 10px";
        btn.style.fontSize = "0.77rem";
        btn.textContent = tr("بنك الأسئلة","Question Bank");
        btn.onclick = () => window.openQuizBank();
        welcomeActions.appendChild(btn);
      }
    }
  }

  function refreshQuizChrome(){
    for(const [id,pair] of Object.entries(copy)){
      const node=document.getElementById(id);
      if(node)node.textContent=tr(...pair);
    }
    const toggle=document.getElementById("quizBankLanguage");
    if(toggle){toggle.textContent=tr("English","عربي");toggle.lang=tr("en","ar");toggle.setAttribute("aria-label",tr("English","عربي"));}
    document.getElementById("quizBankClose")?.setAttribute("aria-label",tr("إغلاق","Close"));
    const welcomeBtn=document.getElementById("openQuizBankBtn");
    if(welcomeBtn)welcomeBtn.textContent=tr("بنك الأسئلة","Question Bank");
    const select = document.getElementById("quizDeptFilter");
    if (select) {
      const prev = select.value || "ALL";
      const depts = getDepartments();
      select.setAttribute("aria-label",tr("اختيار التخصص","Choose a discipline"));
      select.innerHTML =
        `<option value="ALL">${tr("كل الأقسام العلمية","All disciplines")}</option>` +
        depts.map((d) => `<option value="${esc(d.key)}">${esc(deptName(d.key,d.title))}</option>`).join("");
      select.value = prev === "ALL" || depts.some(d=>d.key===prev) ? prev : "ALL";
    }

    updateBestBadge();
  }

  function updateBestBadge() {
    const badge = document.getElementById("quizBestBadge");
    if (!badge) return;
    let best=0;
    try{best=Number.parseInt(localStorage.getItem(BEST_SCORE_KEY),10)||0;}catch{}
    badge.textContent = tr(`أعلى عدد مطابقات: ${best}`,`Best match count: ${best}`);
  }

  window.startQuizBankSession = function () {
    const deptKey = document.getElementById("quizDeptFilter")?.value || "ALL";
    currentQuestions = buildQuestions(deptKey);
    userAnswers = Object.create(null);
    revealed = false;
    renderRound();
  };

  function renderRound() {
    const resultBox = document.getElementById("quizBankResultBox");
    if (resultBox) resultBox.innerHTML = "";
    const box = document.getElementById("quizBankQuestionsBox");
    if (!box) return;
    if (!currentQuestions.length) {box.textContent=tr("لا توجد أسئلة متاحة لهذا القسم.","No questions are available for this discipline.");return}
    box.innerHTML = currentQuestions.map((q, idx) => {
      const shown=en()&&q.english?q.english:q;
      const untranslated=en()&&!q.english;
      return `
        <div class="spec-item">
          <strong>${tr("سؤال","Question")} ${idx + 1} (${esc(shown.deptTitle)}): <bdi lang="${shown===q?'ar':'en'}">${esc(shown.question)}</bdi></strong>
          ${untranslated?'<p lang="en">This question is available in Arabic only.</p>':''}
          ${q.draft ? `<p class="clinical-tag">${tr("مسودة تعليمية قيد المراجعة العلمية • لا تدخل في عدد المطابقات","Educational draft • Pending scientific review • Not counted toward matches")}</p>` : ""}
          <div class="field" style="margin-top:8px; margin-bottom:0;">
            <textarea id="quiz_entry_${esc(q.id)}" rows="2" dir="auto"
              aria-label="${tr("إجابتك عن السؤال","Your answer to question")} ${idx+1}"
              placeholder="${tr("اكتب إجابتك المختصرة هنا...","Write your short answer here…")}"
              oninput="window.__setQuizAnswer('${esc(q.id)}', this.value)"
            ></textarea>
          </div>
          <div id="quiz_fb_${esc(q.id)}" style="margin-top:6px; font-size:0.82rem;"></div>
        </div>
      `;
    }).join("");
    for(const q of currentQuestions){
      const field=document.getElementById(`quiz_entry_${q.id}`);
      if(field)field.value=userAnswers[q.id]||"";
    }
    if(revealed)renderFeedback(false);
  }

  window.__setQuizAnswer = function (qid, val) {
    if(currentQuestions.some(q=>q.id===qid))userAnswers[qid]=val||"";
  };

  window.gradeQuizBankSession = function () {
    if (!currentQuestions.length) return;
    revealed = true;
    renderFeedback(true);
  };

  function renderFeedback(saveBest) {
    let matches = 0;
    let comparableCount = 0;

    currentQuestions.forEach((q) => {
      const ans = normalizeReference(userAnswers[q.id]);
      const reference = q.referenceComparable && !q.draft ? normalizeReference(q.modelAnswer) : "";
      if (reference) comparableCount += 1;
      const referenceEn = reference ? normalizeReference(q.english?.modelAnswer) : "";
      const matchesReference = Boolean(ans && reference && (ans === reference || ans === referenceEn));
      if (matchesReference) matches += 1;
      const shown=en()&&q.english?q.english:q;
      const feedback = !ans
        ? tr("لم تكتب إجابة.","No answer entered.")
        : matchesReference
          ? tr("تطابق العبارة النموذجية بعد توحيد الكتابة.","Your wording matches a reference answer after normalization.")
          : tr("قارن إجابتك بالنموذج. قد تكون صياغتك صحيحة دون أن تطابقه.","Compare your answer with the example. Different wording can still be correct.");

      const fbEl = document.getElementById(`quiz_fb_${q.id}`);
      if (fbEl) {
        fbEl.innerHTML = `
          <div style="padding:8px; border-radius:8px; background:rgba(25,184,176,0.08);">
            <strong>${feedback}</strong><br/>
            <span>${q.draft ? tr("نموذج إجابة مسودة للمراجعة","Draft example answer") : reference ? tr("الإجابة النموذجية","Example answer") : tr("شرح للمراجعة","Review explanation")}: <bdi lang="${shown===q?'ar':'en'}">${esc(shown.modelAnswer)}</bdi></span><br/>
            <em>${tr("التفسير","Explanation")}: <bdi lang="${shown===q?'ar':'en'}">${esc(shown.explanation)}</bdi></em>
          </div>
        `;
      }
    });

    if(saveBest)try {
      const prevBest=Number.parseInt(localStorage.getItem(BEST_SCORE_KEY),10)||0;
      if(matches>prevBest){localStorage.setItem(BEST_SCORE_KEY,String(matches));updateBestBadge();}
    }catch{}

    const resultBox = document.getElementById("quizBankResultBox");
    if (resultBox) {
      resultBox.innerHTML = `
        <div class="spec-item">
          <strong>${comparableCount ? tr(`مطابقات الإجابات النموذجية: ${matches} من ${comparableCount}`,`Reference answer matches: ${matches} of ${comparableCount}`) : tr("لا توجد إجابات مرجعية للمطابقة في هذه الجولة.","No questions have reference answers eligible for matching in this round.")}</strong>
          <p>${tr("راجع الإجابات والتفسيرات. المطابقة النصية لا تقيس صحة كل الصياغات ولا تُعد درجة امتحان. أسئلة المسودات للتعلّم ولا تدخل في المطابقات.","Review the answers and explanations. Wording matches are not an exam grade and cannot check all valid phrasing. Draft questions are not counted.")}</p>
        </div>
      `;
    }
  }

  window.openQuizBank = function () {
    ensureQuizModal();
    if (typeof closeBox === "function") {closeBox("drawerBackdrop");closeBox("quickQuizModal");}
    const modal = document.getElementById("quizBankModal");
    if (!modal) return;
    modal.classList.add("open");
    window.startQuizBankSession();
  };

  window.addEventListener("DOMContentLoaded", ensureQuizModal);
  window.addEventListener("biomed-language-change",()=>{
    if(!document.getElementById("quizBankModal"))return;
    refreshQuizChrome();
    if(document.getElementById("quizBankModal").classList.contains("open"))renderRound();
  });
})();
