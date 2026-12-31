/* ============================================================================
   موسوعة الطب الحياتي — الأقسام، الأجهزة والمواضيع، القاموس، المشاريع، والمختبر
   File: js/sections.js
   ============================================================================ */

const QUALITY_REPORTS_STORAGE_KEY = "biomedapp_scientific_quality_reports_v1";
const COMPLETED_TOPICS_STORAGE_KEY = "biomedapp_completed_topics_v1";

function safeSectionsEscapeText(str) {
  if (typeof escapeText === "function") return escapeText(str);
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeSectionsEscapeAttr(str) {
  if (typeof escapeJsAttr === "function") return escapeJsAttr(str);
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function safeSectionsHttpUrl(value) {
  const raw = String(value || "").trim();
  if (!raw || /[\u0000-\u0020\\]/.test(raw)) return "";
  try {
    const parsed = new URL(raw, typeof location !== "undefined" ? location.href : "https://biomedapp.invalid/");
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : "";
  } catch (_) { return ""; }
}

function safeSectionsImageUrl(value) {
  const raw = String(value || "").trim();
  if (/^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/=]+$/i.test(raw)) return raw;
  return safeSectionsHttpUrl(raw);
}

function safeSectionsAttachmentUrl(value) {
  const raw = String(value || "").trim();
  return /^data:(?:application\/pdf|image\/(?:png|jpeg|gif|webp|svg\+xml)|text\/(?:plain|csv));base64,[a-z0-9+/=]+$/i.test(raw) ? raw : "";
}

function safeSectionsToast(msg) {
  if (typeof showToast === "function") {
    showToast(msg);
  } else if (msg) {
    console.log(msg);
  }
}

function loadQualityReportsStore() {
  try {
    const raw = localStorage.getItem(QUALITY_REPORTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveQualityReportsStore(list) {
  try {
    localStorage.setItem(QUALITY_REPORTS_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {}
}

function loadCompletedTopicsSet() {
  try {
    const raw = localStorage.getItem(scopedLocalStudentKey(COMPLETED_TOPICS_STORAGE_KEY));
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    return new Set();
  }
}

function saveCompletedTopicsSet(setObj) {
  try {
    const key=scopedLocalStudentKey(COMPLETED_TOPICS_STORAGE_KEY);
    const prior=JSON.parse(localStorage.getItem(key)||"[]");
    if(!Array.isArray(prior))return false;
    localStorage.setItem(key, JSON.stringify(Array.from(setObj)));return true;
  } catch (e) {return false;}
}

function getCurrentUserUniversityName() {
  if (typeof currentProfile !== "undefined" && (currentProfile?.university_name || currentProfile?.university)) {
    return String(currentProfile.university_name || currentProfile.university).trim();
  }
  if (
    typeof extractUniversityFromEmail === "function" &&
    typeof currentSessionUser !== "undefined" &&
    currentSessionUser?.email
  ) {
    const extracted = extractUniversityFromEmail(currentSessionUser.email);
    if (extracted) return String(extracted).trim();
  }
  const badgeUni = document.getElementById("userUniversityBadge")?.textContent?.trim() || "";
  if (badgeUni) return badgeUni.split("•")[0].trim();
  const headerUni = document.getElementById("headerUniText")?.textContent?.trim() || "";
  return headerUni;
}

function getIconSvg(type) {
  const svgs = {
    device: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10a6 6 0 0 0 12 0V4"/><path d="M10 16a6 6 0 0 0 12 0v-3"/><circle cx="22" cy="11" r="2"/></svg>`,
    limb: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h6l2-7 4-3-2-3-5 2-2-5H7v16z"/></svg>`,
    robot: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4"/><circle cx="9" cy="13" r="1.5"/><circle cx="15" cy="13" r="1.5"/></svg>`,
    brace: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 4c2 3 2 5 0 8s-2 5 0 8"/><path d="M16 4c-2 3-2 5 0 8s2 5 0 8"/><path d="M8 12h8"/></svg>`,
    wave: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h4l2-6 4 12 2-6h8"/></svg>`,
    scan: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18"/></svg>`,
    mat: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 20 8 20 16 12 21 4 16 4 8"/></svg>`,
    rehab: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>`
  };
  return svgs[type] || svgs.device;
}

// Original local illustrations for known seed records and scientific categories.
const biomedArchiveArt = new Map(Object.entries({"seed-devices":["جهاز مراقبة العلامات الحيوية (Patient Monitor)","devices/device-09"],"seed-prosthetics":["طرف علوي إلكتروني (Myoelectric Arm)","devices/device-27"],"seed-robotics":["روبوت المساعدة الجراحية","sections/archive-robotics"],"seed-orthotics":["مسند مفصل الركبة (Knee Orthosis)","sections/archive-orthotics"],"seed-biosignals":["تخطيط القلب الكهربائي (ECG)","devices/device-13"],"seed-imaging":["التصوير بالموجات فوق الصوتية (Ultrasound)","devices/device-12"],"seed-biomaterials":["سبائك التيتانيوم الطبية (Ti-6Al-4V)","sections/archive-metals"],"seed-rehab":["جهاز إعادة التأهيل الحركي للأطراف","sections/archive-rehab"],"dev-ecg-1":["جهاز تخطيط القلب الكهربائي","devices/device-13"]}));
const biomedDepartmentArt = new Map(Object.entries({"devices":"sections/medical-devices","imaging":"devices/device-21","prosthetics":"sections/prosthetics-factory","electronics":"devices/device-29","biosignals":"devices/device-13","imgproc":"sections/archive-imaging-analysis","labequip":"devices/device-23","clinical":"sections/career-center","biomaterials":"sections/archive-metals","biomechanics":"devices/device-28","informatics":"sections/archive-data","robotics":"sections/archive-robotics","orthotics":"sections/archive-orthotics","rehab":"sections/archive-rehab"}));
// Bundled preview drafts are a read-only view, never part of the synced store.
function biomedArchiveDepartments(store) {
  const original = store.departments?.length ? store.departments :
    (typeof DEFAULT_DEPARTMENTS === 'undefined' ? [] : DEFAULT_DEPARTMENTS);
  const seen = new Set(original.map((d) => d.key));
  return [...original, ...(window.BIOMEDAPP_BRANCH_FALLBACK || []).filter((d) => !seen.has(d.key))];
}

function biomedArchiveEntries(store, deptKey) {
  const original = store.items?.[deptKey] || [];
  const drafts = window.BIOMEDAPP_BRANCH_ENTRIES?.[deptKey] || [];
  const seen = new Set(original.map((item) => item.id));
  return [...original, ...drafts.filter((item) => !seen.has(item.id))];
}

function biomedContentIsEnglish() {
  return document.documentElement?.lang === 'en';
}

const biomedContentDepartmentsEN = {
  devices:'Medical Devices',imaging:'Medical Imaging',prosthetics:'Prosthetics',electronics:'Medical Electronics',
  biosignals:'Biosignals',imgproc:'Medical Image Processing',labequip:'Laboratory Equipment',
  clinical:'Clinical Engineering',biomaterials:'Biomaterials',biomechanics:'Biomechanics',
  informatics:'Health Informatics',robotics:'Medical Robotics',orthotics:'Orthotics',rehab:'Rehabilitation Engineering'
};
const biomedContentDepartmentNotesEN = {
  devices:['ECG, EEG, EMG, ventilators and defibrillators','Study clinical, diagnostic and therapeutic devices, their components, operating principles and maintenance.'],
  imaging:['X-ray, CT, MRI, ultrasound, PET and endoscopy','Explore diagnostic imaging technologies, image formation, key components and limitations.'],
  prosthetics:['Upper and lower limbs, smart systems and EMG','Study prosthetic design and fabrication, movement mechanisms, sensors and control principles.'],
  electronics:['Biopotential amplifiers, filters, sensors and data acquisition','Explore analog and digital circuits, biopotential amplifiers, filters and data acquisition systems.'],
  biosignals:['ECG, EEG, EMG, blood pressure and respiration','Explore the sources and characteristics of biosignals, how they are recorded, filtered and processed.'],
  imgproc:['Enhancement, noise reduction, segmentation and quantitative measurements','Study medical image analysis, edge detection, segmentation and quantitative measurements.'],
  labequip:['Centrifuges, microscopes, spectrophotometers and pH meters','Explore equipment for sample analysis, hematology and clinical chemistry, as well as incubators.'],
  clinical:['Equipment management, calibration, safety and maintenance','Study medical-device lifecycle management, inventory, technical documentation, risk assessment and calibration.'],
  biomaterials:['Metals, polymers, ceramics and biocompatibility','Explore materials compatible with body tissues and their applications in implants and repair.'],
  biomechanics:['Forces, moments, stress and gait mechanics','Analyze body movement, joints and mechanical forces, and relate them to prosthetic and orthotic design.'],
  informatics:['Electronic medical records, databases and information security','Explore digital hospital systems, electronic medical records and health-data analysis.'],
  robotics:['Robotics and medical control systems',''],
  orthotics:['Orthoses for limbs and trunk',''],
  rehab:['Mobility, positioning, communication and movement training','Study assistive devices and movement feedback first; then explore accessible interface design through interaction exercises.']
};
function biomedDepartmentTitle(dept) {
  return dept && ((biomedContentIsEnglish() && biomedContentDepartmentsEN[dept.key]) || (dept.key === "orthotics" && dept.title === "المساند الطبية" ? "الأجهزة التقويمية" : dept.title));
}
function biomedDepartmentNote(dept, overview = false) {
  const local=biomedContentIsEnglish() && biomedContentDepartmentNotesEN[dept.key];
  return (local && ((overview && local[1]) || local[0])) || (overview && dept.overview) || dept.note || '';
}

function biomedScienceLabel(ar,en) { return biomedContentIsEnglish() ? en : ar; }

function biomedArchiveTranslation(deptKey, item) {
  // A local edit with the same ID must not inherit a translation of different text.
  if (!item) return null;
  if ((window.BIOMEDAPP_BRANCH_ENTRIES?.[deptKey] || []).includes(item))
    return window.BiomedContentEN?.archive?.[item.id] || null;
  return window.BiomedLegacyContentEN?.translate(deptKey,item) || null;
}

function biomedArchiveDraft(item) {
  return item && typeof item.id === 'string' && item.id.startsWith('archive-addition-');
}

// Original educational concept map; deliberately not a device photograph, scale drawing or assembly guide.
function biomedArchiveConceptMap(item, english = null, compact = false) {
  if (!biomedArchiveDraft(item)) return "";
  const parts = (english?.parts || item.parts || []).filter(p => p && p.name).slice(0,4);
  if (!parts.length) return "";
  const label = english ? "Concept map • educational illustration" : "مخطط مفاهيمي تعليمي";
  const note = english ? "Names identify concepts or components, not their physical positions or connections." : "يوضح أسماء المفاهيم أو الأجزاء، وليس مواضعها الفعلية أو توصيلاتها.";
  const esc = safeSectionsEscapeText;
  return `<figure class="bioConceptMap${compact ? ' bioConceptCompact' : ''}" aria-label="${esc(label)}">
    <div class="bioConceptCore">${esc(english ? item.enTitle || item.title : item.title)}</div>
    <div class="bioConceptNodes">${parts.map(p => `<span>${esc(p.name)}</span>`).join('')}</div>
    <figcaption>${esc(label)}${compact?'':` · ${esc(note)}`}</figcaption></figure>`;
}
// Exact bundled reference display translations; all identifiers and source URLs remain unchanged.

function biomedArchiveDisplaySource(item, english=false) {
  const canonical=Object.values(window.BIOMEDAPP_BRANCH_ENTRIES||{}).some(rows=>rows.includes(item));
  return english&&canonical&&Object.hasOwn(window.BiomedArchiveReferencesEN||{},item.source) ? window.BiomedArchiveReferencesEN[item.source] : item.source;
}
function biomedArchivePhotoNotice(art, english=false) {
  const notice=art?.notice;
  return notice && english ? (window.BiomedAtlasDeviceEN?.photoName(notice)||notice) : notice;
}
function biomedArchiveReferenceNote(item, english = false) {
  if (!biomedArchiveDraft(item)) return "";
  const text = item.sourceUrl
    ? (english ? "Reference link recorded; exact passage and scientific accuracy require reviewer confirmation." : "رابط مرجعي مسجّل؛ يحتاج موضع الاستشهاد ودقة المحتوى تحقق المراجع.")
    : (english ? "Reference named; exact edition, passage and DOI/ISBN or stable URL still need verification." : "اسم المرجع مسجّل؛ يلزم التحقق من الطبعة والموضع ومعرّف DOI/ISBN أو الرابط الثابت.");
  return `<p class="bioReferenceStatus">${safeSectionsEscapeText(text)}</p>`;
}

function biomedReviewedPhotoCaption(art, english=false) {
  const p=art?.reviewedPhoto;
  if (!p) return "";
  const license=p.license==="CC0-1.0" ? "CC0 1.0" : (english?"Public domain dedication":"إهداء إلى الملكية العامة");
  return safeSectionsEscapeText((english?p.captionEn:p.captionAr)+" • "+p.author+" • "+(english?"License recorded in source: ":"الترخيص المسجّل في المصدر: ")+license+" • "+(english?"Source: ":"المصدر: ")+p.source);
}
function biomedArchiveCardPhotoCaption(art, english=false) {
  if (art?.reviewedPhoto) return biomedReviewedPhotoCaption(art,english);
  if (!art?.referencePhoto) return "";
  const credited=window.BiomedDevicePhotoCredit?.(art.devicePhoto,english);if(credited)return safeSectionsEscapeText(credited);
  const qualification=english ? "Reference photograph; redistribution rights not independently verified." : "صورة فوتوغرافية مرجعية؛ حقوق إعادة النشر غير متحققة بصورة مستقلة.";
  return safeSectionsEscapeText(qualification+(art.notice ? " "+biomedArchivePhotoNotice(art,english) : ""));
}
function biomedLegacyImage(item, detail=false) {
  // A local edit with the same ID cannot inherit an unrelated reference photograph.
  const isCanonical = Object.values(window.BIOMEDAPP_BRANCH_ENTRIES || {}).some(rows => rows.includes(item));
  const reviewedPhoto = isCanonical && window.BIOMEDAPP_ARCHIVE_REVIEW_PHOTOS?.[item.id];
  if (reviewedPhoto && /^\.\/assets\/photos\/review\/[a-z-]+\.jpg$/.test(reviewedPhoto.file) && ['PD-self','CC0-1.0'].includes(reviewedPhoto.license))
    return {url:reviewedPhoto.file,drawing:false,referencePhoto:true,reviewedPhoto};
  if (isCanonical && biomedArchiveDraft(item) && item.photoId) {
    const photo = window.BIOMEDAPP_PHOTOS?.devices?.[item.photoId];
    if (typeof photo?.url === 'string' && /^\.\/assets\/photos\/(?:v[0-9]{1,4}-)?device-[0-9]{2}\.webp$/.test(photo.url)) return { url: photo.url, drawing: false, referencePhoto: true, notice: photo.notice || '', devicePhoto:photo };
  }
  const attached = safeSectionsImageUrl(item.image);
  const source = biomedArchiveArt.get(item.id);
  if (attached && (detail || attached.startsWith('data:image/'))) return { url: attached, drawing: false };
  return source?.[0] === item.title ? { url: './assets/'+source[1]+'.svg', drawing: true } : null;
}

function renderDepartmentsGrid(storeData) {
  const store = storeData || (typeof loadStore === "function" ? loadStore() : null);
  const grid = document.getElementById("departmentsGrid");
  if (!grid || !store) return;
  const depts = biomedArchiveDepartments(store);
  if(grid.dataset)grid.dataset.language=biomedContentIsEnglish()?"en":"ar";

  grid.innerHTML = depts.map((d) => {
    const count = biomedArchiveEntries(store,d.key).length;
    const art = biomedDepartmentArt.get(d.key);
    const cover = window.BIOMEDAPP_BRANCH_COVER_PHOTOS?.[d.key];
    const photo = window.BIOMEDAPP_PHOTOS?.archive?.[d.key];
    const imageURL=cover?.file||photo?.url||(art?'./assets/'+art+'.svg':'');
    const language=biomedContentIsEnglish();
    const credit=cover?`<details class="bioBranchPhotoCredit"><summary>${language?'Photo and license':'الصورة والترخيص'}</summary><p>${safeSectionsEscapeText(language?cover.captionEn:cover.captionAr)}</p><p dir="auto">${safeSectionsEscapeText(cover.title+" • "+cover.author+" • "+cover.license)}</p><p dir="ltr">${safeSectionsEscapeText(cover.source)}</p><p dir="ltr">${safeSectionsEscapeText(cover.licenseUrl)}</p><p>${language?'Modified: resized and re-encoded; metadata removed; no crop to file.':'التعديل: تغيير الحجم وترميز الصورة وحذف البيانات الوصفية، بدون قص الملف.'}</p></details>`:'';
    const visual = imageURL
      ? `<img class="bioDeptArt${cover?' photoCover':''}" src="${safeSectionsEscapeText(imageURL)}" alt="${cover?safeSectionsEscapeText(language?cover.captionEn:cover.captionAr):''}" width="480" height="270" loading="lazy" decoding="async">`
      : `<div class="icon-circle">${getIconSvg(d.icon)}</div>`;
    return `<div class="bioDeptTile"><div class="dept-card" role="button" tabindex="0" onkeydown="if(!event.repeat &amp;&amp; (event.key==='Enter'||event.key===' ')){event.preventDefault();this.click();}" onclick="openDepartment('${safeSectionsEscapeAttr(d.key)}')">${visual}<h3>${safeSectionsEscapeText(biomedDepartmentTitle(d))}</h3><p>${safeSectionsEscapeText(biomedDepartmentNote(d,true))}</p><span class="dept-count-chip">${count} ${biomedContentIsEnglish() ? "topics / devices" : "موضوع / جهاز"}</span></div>${credit}</div>`;
  }).join("");
}

function openDepartment(deptKey) {
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const dept = biomedArchiveDepartments(store).find((d) => d.key === deptKey);
  if (!dept) return;
  if (typeof activeDeptKey !== "undefined") activeDeptKey = deptKey;
  if (typeof activeItemId !== "undefined") activeItemId = null;
  if (typeof editingItemId !== "undefined") editingItemId = null;
  if (typeof filterMode !== "undefined") filterMode = "all";
  if (typeof activeClinicalFilter !== "undefined") activeClinicalFilter = "";
  if (typeof activeSubBranchFilter !== "undefined") activeSubBranchFilter = "";
  if (typeof sortEssentialFirst !== "undefined") sortEssentialFirst = false;

  clearBranchForm();
  if (typeof hideAllSections === "function") hideAllSections();
  const sec = document.getElementById("branchSection");
  if (sec) sec.style.display = "block";
  const titleEl = document.getElementById("branchPageTitle");
  if (titleEl) titleEl.textContent = biomedDepartmentTitle(dept);
  const subEl = document.getElementById("branchSubNote");
  if (subEl) subEl.textContent = biomedDepartmentNote(dept);
  const searchEl = document.getElementById("branchSearchInput");
  if (searchEl) searchEl.value = "";
  renderSubBranchChips(deptKey);
  renderBranch(deptKey);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderSubBranchChips(deptKey) {
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const list = biomedArchiveEntries(store,deptKey);
  const subs = [...new Set(list.map((x) => (x.subBranch || "").trim()).filter(Boolean))];
  const box = document.getElementById("subBranchFilterChips");
  if (!box) return;
  if (!subs.length) { box.innerHTML = ""; return; }
  const curSub = typeof activeSubBranchFilter !== "undefined" ? activeSubBranchFilter : "";
  const english = biomedContentIsEnglish();
  const subLabel = sub => english ? list.map(item => item.subBranch === sub ? biomedArchiveTranslation(deptKey,item)?.subBranch : null).find(Boolean) || sub : sub;
  box.innerHTML = `<button type="button" class="chip-btn ${curSub === "" ? "active" : ""}" onclick="setSubBranchFilter('')">${english ? "All topics" : "كل الفروع"}</button>` +
    subs.map((s) => `<button type="button" class="chip-btn ${curSub === s ? "active" : ""}" onclick="setSubBranchFilter('${safeSectionsEscapeAttr(s)}')">${safeSectionsEscapeText(subLabel(s))}</button>`).join("");
}

function setSubBranchFilter(sub) {
  if (typeof activeSubBranchFilter !== "undefined") activeSubBranchFilter = sub;
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (dk) {
    renderSubBranchChips(dk);
    renderBranch(dk);
  }
}

function selectFilterChip(mode, role, btn) {
  if (typeof filterMode !== "undefined") filterMode = mode;
  if (typeof activeClinicalFilter !== "undefined") activeClinicalFilter = role;
  document.querySelectorAll("#clinicalFilterChips .chip-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (dk) renderBranch(dk);
}

function toggleEssentialSort() {
  if (typeof sortEssentialFirst !== "undefined") sortEssentialFirst = !sortEssentialFirst;
  const flag = typeof sortEssentialFirst !== "undefined" ? sortEssentialFirst : false;
  document.getElementById("sortEssentialBtn")?.classList.toggle("active-sort", flag);
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (dk) renderBranch(dk);
}

function renderBranch(deptKey) {
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const q = (document.getElementById("branchSearchInput")?.value || "").trim().toLowerCase();
  const completedSet = loadCompletedTopicsSet();
  const fMode = typeof filterMode !== "undefined" ? filterMode : "all";
  const cFilter = typeof activeClinicalFilter !== "undefined" ? activeClinicalFilter : "";
  const sFilter = typeof activeSubBranchFilter !== "undefined" ? activeSubBranchFilter : "";
  const sortEss = typeof sortEssentialFirst !== "undefined" ? sortEssentialFirst : false;

  let list = biomedArchiveEntries(store,deptKey);
  if (fMode === "essential") list = list.filter((x) => Boolean(x.essential));
  if (fMode === "role" && cFilter) list = list.filter((x) => x.clinicalRole === cFilter);
  if (sFilter) list = list.filter((x) => (x.subBranch || "").trim() === sFilter);
  if (q) {
    list = list.filter((x) =>
      [
        x.title,
        biomedArchiveTranslation(deptKey,x)?.title,
        x.enTitle,
        x.acronym,
        x.subBranch,
        x.publishedByUni,
        x.description,
        x.physics,
        biomedArchiveTranslation(deptKey,x)?.description,
        biomedArchiveTranslation(deptKey,x)?.physics,
        biomedArchiveTranslation(deptKey,x)?.subBranch,
        biomedArchiveTranslation(deptKey,x)?.purpose,
        biomedArchiveTranslation(deptKey,x)?.parts?.map(p => `${p.name} ${p.role}`).join(" "),
        (x.parts || []).map((p) => `${p.name} ${p.role}`).join(" ")
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }
  if (sortEss) list.sort((a, b) => Number(Boolean(b.essential)) - Number(Boolean(a.essential)));
  const container = document.getElementById("branchItemsContainer");
  if (!container) return;
  if (!list.length) {
    container.innerHTML = `<div class="info-box" style="text-align:center; color:var(--text-muted);">${biomedScienceLabel("لا توجد عناصر مطابقة حالياً في هذا القسم.","No matching items in this section.")}</div>`;
    return;
  }
  let previousGroup="";
  container.innerHTML = list.map((item) => {
    const canonicalIndex=(window.BIOMEDAPP_BRANCH_ENTRIES?.[deptKey] || []).indexOf(item);
    const group=canonicalIndex<0?"recorded":canonicalIndex<5?"foundation":"applied";
    const groupLabels={
      recorded:biomedScienceLabel("مواد الموسوعة المضافة","Added encyclopedia materials"),
      foundation:biomedScienceLabel("المفاهيم والأجهزة الأساسية","Foundations and core devices"),
      applied:deptKey==="rehab"?biomedScienceLabel("تطبيقات تصميم الواجهات الميسّرة","Accessible interface design exercises"):biomedScienceLabel("تطبيقات وتمارين تحليلية","Applied and analytical exercises")
    };
    const heading=(!q&&!sFilter&&!sortEss&&fMode==="all"&&group!==previousGroup)?`<h3 class="bioArchiveGroupHeading">${safeSectionsEscapeText(groupLabels[group])}</h3>`:"";
    previousGroup=group;
    const done = completedSet.has(window.BiomedFavoriteIdentity?.id('archive',deptKey,item.id));
    const selectedEnglish=biomedContentIsEnglish();
    const english = selectedEnglish && biomedArchiveTranslation(deptKey,item);
    const art = biomedLegacyImage(item);
    const photoCaption = biomedArchiveCardPhotoCaption(art,selectedEnglish);
    const pubUni = (item.publishedByUni || "").trim();
    return `
      ${heading}<div class="item-title-card bioLegacyItem" role="button" tabindex="0" onkeydown="if(!event.repeat &amp;&amp; (event.key==='Enter'||event.key===' ')){event.preventDefault();this.click();}" onclick="openItemDetail('${safeSectionsEscapeAttr(item.id)}')">
        ${art ? `<img class="bioLegacyImage" src="${safeSectionsEscapeText(art.url)}" alt="" width="480" height="270" loading="lazy" decoding="async">${photoCaption ? `<small class="bioPhotoCaption">${photoCaption}</small>`:""}` : biomedArchiveDraft(item) ? biomedArchiveConceptMap(item, english || null, true) : ""}
        <div class="item-title-main"${english ? ' lang="en" dir="ltr"' : ""}>
          <h3 class="item-card-heading">${safeSectionsEscapeText(english ? (english.title || item.enTitle || item.title) : item.title)} ${item.acronym ? `<span style="color:var(--accent-dark);">(${safeSectionsEscapeText(item.acronym)})</span>` : ""}</h3>
          ${biomedArchiveDraft(item) ? `<span class="clinical-tag">${selectedEnglish ? "Pending scientific review" : "قيد المراجعة العلمية"}</span>` : ""}
          ${item.essential ? `<span class="essential-tag">${biomedScienceLabel("أساسي","Essential")}</span>` : ""}
          ${item.clinicalRole ? `<span class="clinical-tag">${safeSectionsEscapeText(english?.clinicalRole||item.clinicalRole)}</span>` : ""}
          ${item.subBranch ? `<span class="clinical-tag">${safeSectionsEscapeText(english?.subBranch || item.subBranch)}</span>` : ""}
          ${pubUni ? `<span class="pulse-pill">${biomedScienceLabel("الجهة المسجّلة:","Recorded contributor:")} <bdi>${safeSectionsEscapeText(pubUni)}</bdi></span>` : ""}
          ${done ? `<span class="clinical-tag">${biomedScienceLabel("✓ مكتمل","✓ Completed")}</span>` : ""}
          ${selectedEnglish&&!english ? `<p lang="en" dir="ltr">Original text; no verified English translation for this record.</p>` : ""}
          ${item.description ? `<p class="bioLegacySummary">${safeSectionsEscapeText(english?.description || item.description)}</p>` : ""}
        </div>
        <span class="open-badge">${selectedEnglish ? "Open lesson →" : "فتح الملف ←"}</span>
      </div>
    `;
  }).join("");
}

function startEditingItem(itemId) {
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (typeof canEditContent !== "function" || !canEditContent() || !dk || typeof loadStore !== "function") return;
  const store = loadStore();
  const item = ((store.items && store.items[dk]) || []).find((x) => x.id === itemId);
  if (!item) return;
  if (typeof editingItemId !== "undefined") editingItemId = item.id;
  if (typeof hideAllSections === "function") hideAllSections();
  const branchSec = document.getElementById("branchSection");
  if (branchSec) branchSec.style.display = "block";
  const headingEl = document.getElementById("branchFormHeading");
  if (headingEl) headingEl.textContent = `تعديل: ${item.title}`;
  const saveBtn = document.getElementById("saveBranchItemBtn");
  if (saveBtn) saveBtn.textContent = typeof canReview === "function" && canReview() ? "حفظ التعديلات" : "إرسال التعديل للمراجعة";
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };
  setVal("fTitle", item.title || "");
  setVal("fEnTitle", item.enTitle || "");
  setVal("fAcronym", item.acronym || "");
  setVal("fSubBranch", item.subBranch || "");
  setVal("fPublishedByUni", item.publishedByUni || getCurrentUserUniversityName() || "");
  const essEl = document.getElementById("fEssential");
  if (essEl) essEl.checked = Boolean(item.essential);
  setVal("fClinicalRole", item.clinicalRole || "");
  setVal("fDesc", item.description || "");
  setVal("fHistory", item.history || "");
  setVal("fPhysics", item.physics || "");
  setVal("fPurpose", item.purpose || "");
  setVal("fParts", (item.parts || []).map((p) => `${p.name}: ${p.role}`).join("\n"));
  setVal("fSignalFlow", item.signalFlow || "");
  setVal("fVersions", item.versions || "");
  setVal("fProsCons", item.prosCons || "");
  setVal("fFaults", item.faults || "");
  setVal("fCompanies", item.companies || "");
  setVal("fRelatedTerms", item.relatedTerms || "");
  setVal("fVideoUrl", item.videoUrl || "");
  setVal("fQuizQ", item.quizQ || "");
  setVal("fQuizA", item.quizA || "");
  setVal("fSource", item.source || "");
  if (typeof currentPhotoBase64 !== "undefined") currentPhotoBase64 = item.image || "";
  const prevImg = document.getElementById("fPreviewImg");
  const prevBox = document.getElementById("fPreviewBox");
  if (item.image) {
    if (prevImg) prevImg.src = item.image;
    if (prevBox) prevBox.style.display = "block";
  } else if (prevBox) {
    prevBox.style.display = "none";
  }
  if (typeof currentAttachmentName !== "undefined") currentAttachmentName = item.attachmentName || "";
  if (typeof currentAttachmentData !== "undefined") currentAttachmentData = item.attachmentData || "";
  const attInfo = document.getElementById("fAttachmentInfo");
  if (attInfo) attInfo.textContent = item.attachmentName ? `الملف المرفق الحالي: ${item.attachmentName}` : "";
  document.getElementById("branchItemFormBox")?.scrollIntoView({ behavior: "smooth" });
}

function openItemDetail(itemId) {
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (!dk) return;
  if (typeof activeItemId !== "undefined") activeItemId = itemId;
  if (typeof activePartIdx !== "undefined") activePartIdx = 0;
  if (typeof hideAllSections === "function") hideAllSections();
  const detailSec = document.getElementById("itemDetailSection");
  if (detailSec) detailSec.style.display = "block";
  renderItemDetail(dk, itemId);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToBranchFromDetail() {
  if (typeof activeItemId !== "undefined") activeItemId = null;
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (!dk) {
    if (typeof goHome === "function") goHome();
    return;
  }
  if (typeof hideAllSections === "function") hideAllSections();
  const branchSec = document.getElementById("branchSection");
  if (branchSec) branchSec.style.display = "block";
  renderSubBranchChips(dk);
  renderBranch(dk);
}

function selectInteractivePart(idx) {
  if (typeof activePartIdx !== "undefined") activePartIdx = idx;
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  const iid = typeof activeItemId !== "undefined" ? activeItemId : null;
  if (dk && iid) renderItemDetail(dk, iid);
}

function toggleTopicCompletion(itemId,deptKey=typeof activeDeptKey!=="undefined"?activeDeptKey:null) {
  if(!deptKey||!window.BiomedFavoriteIdentity)return false;
  const id=window.BiomedFavoriteIdentity.id("archive",deptKey,itemId);
  const set=loadCompletedTopicsSet();
  if(set.has(id))set.delete(id);else set.add(id);
  if(!saveCompletedTopicsSet(set)){safeSectionsToast("تعذّر حفظ تقدم الدراسة على هذا المتصفح.");return false;}
  const dk=typeof activeDeptKey!=="undefined"?activeDeptKey:null;
  const iid=typeof activeItemId!=="undefined"?activeItemId:null;
  if(dk===deptKey&&String(iid)===String(itemId))renderItemDetail(dk,iid,true);
  if(typeof updateStatsAndCounters==="function"&&typeof loadStore==="function")updateStatsAndCounters(loadStore());
  safeSectionsToast(set.has(id)?"تم تحديد الموضوع كمدروس على هذا المتصفح":"تمت إزالة علامة الدراسة");
  return true;
}

function archiveFavoriteEntry(item,deptKey){
  return {id:window.BiomedFavoriteIdentity?.id('archive',deptKey,item.id),title:item.title,type:'جهاز/موضوع',deptKey};
}
function addArchiveFavoriteControl(container,item,deptKey){
  if(typeof makeFavoriteButton!=="function")return;
  const card=container.querySelector(".detail-card");if(!card)return;
  const holder=document.createElement("div");holder.style.cssText="margin:6px 0";
  card.prepend(holder);makeFavoriteButton(holder,archiveFavoriteEntry(item,deptKey));
  const studied=document.createElement("button"),id=window.BiomedFavoriteIdentity.id("archive",deptKey,item.id),done=loadCompletedTopicsSet().has(id);
  studied.type="button";studied.className="themed-btn";studied.style.minHeight="40px";
  studied.textContent=biomedScienceLabel(done?"✓ مكتمل الدراسة":"تحديد كمدروس",done?"✓ Study complete":"Mark as studied");
  studied.setAttribute("aria-pressed",String(done));studied.setAttribute("data-no-ui-translation","");
  studied.addEventListener("click",()=>toggleTopicCompletion(item.id,deptKey));holder.append(studied);
}
function toggleFavoriteForCurrentItem(itemId, deptKey) {
  if (typeof toggleFavorite !== "function" || typeof loadStore !== "function") return;
  const item = biomedArchiveEntries(loadStore(),deptKey).find(x=>String(x.id)===String(itemId));
  if (item) toggleFavorite(archiveFavoriteEntry(item,deptKey));
}

async function rateScientificItem(itemId, ratingVal) {
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (!dk || typeof loadStore !== "function") return;
  const score = Math.max(1, Math.min(5, Number(ratingVal || 5)));
  const store = loadStore();
  const arr = (store.items && store.items[dk]) || [];
  const idx = arr.findIndex((x) => x.id === itemId);
  if (idx < 0) return;
  const item = arr[idx];
  const prevVotes = Number(item.qualityVotes || 0);
  const prevAvg = Number(item.qualityRating || 0);
  const nextVotes = prevVotes + 1;
  const nextAvg = Number(((prevAvg * prevVotes + score) / nextVotes).toFixed(1));
  item.qualityRating = nextAvg;
  item.qualityVotes = nextVotes;
  if (typeof saveLocalStore !== "function" || !saveLocalStore(store)) {safeSectionsToast('لم يتأكد حفظ التقييم المحلي.');return;}
  renderItemDetail(dk, itemId);
  safeSectionsToast(`تقييم على هذا المتصفح فقط (${score}/5) — متوسط التقييمات المحلية: ${nextAvg}/5`);
}

function reportScientificError(itemId) {
  const action=document.querySelector('#itemDetailContainer [data-archive-report="true"]');
  if(action&&!action.disabled){action.click();return true;}
  safeSectionsToast(biomedScienceLabel('إرسال البلاغ يحتاج حساباً مخولاً. لم يُرسل أو يُحفظ بلاغ.','Reporting requires an authorized account. No report was submitted or saved.'));
  return false;
}

function renderItemQualityAndRatingHtml(item) {
  const avg = Number(item.qualityRating || 0);
  const votes = Number(item.qualityVotes || 0);
  const L=biomedScienceLabel;
  const reviewedBy = item.reviewerName || item.approvedBy || L("بانتظار التدقيق","Pending review");
  const rawReviewedAt = typeof formatQualityDateLabel === "function" ? formatQualityDateLabel(item.reviewedAt) : "غير مسجّل";
  const reviewedAt=rawReviewedAt==="غير مسجّل"?L("غير مسجّل","Not recorded"):rawReviewedAt;
  const versionStr = Array.isArray(item.revisionHistory) && item.revisionHistory.length
    ? item.revisionHistory[item.revisionHistory.length - 1].version
    : "v1.0";

  return `
    <div class="spec-item">
      <strong>${L('الجودة العلمية والمراجعة والتوثيق','Scientific quality, review and documentation')}</strong>
      <p>
        ${L('الإصدار:','Version:')} <strong>${safeSectionsEscapeText(versionStr)}</strong> •
        ${L('تاريخ المراجعة العلمية:','Review date:')} <strong>${safeSectionsEscapeText(reviewedAt)}</strong> •
        ${L('المراجع:','Reviewer:')} <strong>${safeSectionsEscapeText(reviewedBy)}</strong><br/>
        ${L('تقييمات هذا المتصفح (ليست تقييماً عاماً):','Ratings on this browser (not a public rating):')} <strong>${votes ? `${avg} / 5 (${votes} ${L("تقييم","ratings")})` : L("لم يُقيّم بعد","Not rated yet")}</strong>
      </p>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px; align-items:center;">
        <span style="font-size:0.78rem; color:var(--text-muted);">${L('قيّم الموضوع محلياً:','Rate locally:')}</span>
        ${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="chip-btn" style="padding:3px 8px; font-size:0.75rem;" onclick="rateScientificItem('${safeSectionsEscapeAttr(item.id)}', ${n})">${n} ★</button>`).join("")}
        <small>${L('يظهر زر إرسال البلاغ للمخولين ضمن أدوات المادة.','Authorized accounts can report using the item tools.')}</small>
      </div>
    </div>
  `;
}

// Supplemental English material is optional; the full card keeps its Arabic default.
function biomedArchiveEnglishHtml(item) {
  if (!biomedArchiveDraft(item)) return "";
  const supplied = (key) => typeof item[key] === "string" ? item[key].trim() : "";
  const summary = supplied("enSummary"), question = supplied("enQuizQ"), answer = supplied("enQuizA");
  if (!summary && !question) return "";
  const esc = safeSectionsEscapeText;
  return `<details class="spec-item bioArchiveEnglish">
    <summary>${summary && question ? "ملخص ومراجعة بالإنجليزية" : summary ? "ملخص بالإنجليزية" : "سؤال مراجعة بالإنجليزية"} <span lang="en" dir="ltr">(English)</span></summary>
    <div lang="en" dir="ltr" style="text-align:start">
      ${summary ? `<p><strong>English summary</strong></p><p>${esc(summary)}</p>` : ""}
      ${question ? `<p><strong>Review question</strong></p><p>${esc(question)}</p>${answer ? `<details><summary>Show answer</summary><p>${esc(answer)}</p></details>` : ""}` : ""}
    </div>
  </details>`;
}

function biomedArchiveTranslatedDetail(item,english,store) {
  const esc = safeSectionsEscapeText;
  const out = (key,label) => english[key] ? `<div class="spec-item"><strong>${label}</strong><p>${esc(english[key])}</p></div>` : '';
  const idx = typeof activePartIdx === 'number' ? activePartIdx : 0;
  const parts = english.parts || [];
  const selected = parts[idx] || parts[0];
  const quizShown = typeof revealedQuizIds !== 'undefined' && revealedQuizIds.has(item.id);
  const art = biomedLegacyImage(item,true);
  const related = typeof renderRelatedLinksHtml === 'function' ? renderRelatedLinksHtml(item.relatedTerms,store,true) : '';
  return `<article class="detail-card" lang="en" dir="ltr">
    <span class="clinical-tag">Pending scientific review</span>
    <h2>${esc(item.enTitle || item.title)}</h2>
    <p lang="ar" dir="rtl">${esc(item.title)}</p>
    ${art ? `<figure class="bioLegacyFigure"><img src="${esc(art.url)}" alt="${esc(item.enTitle || item.title)}" width="480" height="270" decoding="async">
      ${art.reviewedPhoto ? `<figcaption>${biomedReviewedPhotoCaption(art,true)}</figcaption>` : art.drawing ? '<figcaption>Educational illustration</figcaption>' : art.referencePhoto ? `<figcaption>${biomedArchiveCardPhotoCaption(art,true)}</figcaption>` : ''}</figure>` : ''}
    ${biomedArchiveConceptMap(item, english)}
    <div class="specs-list">
      ${out('description','Scientific definition')}${out('history','History')}${out('physics','How it works')}${out('purpose','Purpose and applications')}
      ${selected ? `<div class="spec-item"><strong>Parts or stages</strong>
        <div class="parts-interactive-wrap">${parts.map((p,i)=>`<button type="button" class="part-pill-btn ${p===selected?'active':''}" aria-pressed="${p===selected}" onclick="selectInteractivePart(${i})">${esc(p.name)}</button>`).join('')}</div>
        <div class="part-detail-drawer"><strong>${esc(selected.name)}</strong><p>${esc(selected.role)}</p></div></div>` : ''}
      ${out('signalFlow','Process or signal flow')}${out('versions','Common types or forms')}${out('prosCons','Strengths and limitations')}${out('faults','Common errors and safety notes')}${out('companies','Manufacturers or materials')}
      ${related || ''}
      ${english.quizQ ? `<div class="spec-item"><strong>Review question</strong><p>${esc(english.quizQ)}</p>
      ${english.quizA ? `<button type="button" class="themed-btn" aria-expanded="${quizShown}" onclick="toggleQuiz('${safeSectionsEscapeAttr(item.id)}')">${quizShown?'Hide answer':'Show answer'}</button>
      <div class="quiz-answer-box ${quizShown?'shown':''}" ${quizShown?'':'hidden'}>${esc(english.quizA)}</div>` : ''}</div>` : ''}
      ${item.source ? `<div class="spec-item"><strong>Sources and references</strong><p dir="auto">${esc(biomedArchiveDisplaySource(item,true))}</p>${item.sourceUrl?`<p style="overflow-wrap:anywhere">${esc(item.sourceUrl)}</p>`:''}${biomedArchiveReferenceNote(item,true)}</div>` : ''}
      <div class="spec-item"><strong>Scientific record</strong><p>Added by: <bdi>${esc(item.createdBy==='فريق محتوى BIOMEDAPP'?'BIOMEDAPP content team':item.createdBy || item.contributor || 'Not recorded')}</bdi></p><p>Scientific approval: not yet recorded.</p></div>
    </div>
    <p class="disclaimer-note"><strong>Educational use only.</strong> This material is for engineering education. Real clinical equipment must be used and maintained under qualified supervision and applicable safety procedures.</p>
    <button type="button" class="back-arrow-right" onclick="backToBranchFromDetail()" aria-label="Back to the branch topics" title="Back to the branch topics"><span aria-hidden="true">←</span></button>
  </article>`;
}

function renderItemDetail(deptKey, itemId, languageRefresh = false) {
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const dept = biomedArchiveDepartments(store).find((d) => d.key === deptKey);
  const originalItem = biomedArchiveEntries(store,deptKey).find((x) => x.id === itemId);
  let item=originalItem;
  const container = document.getElementById("itemDetailContainer");
  const deptLabel = document.getElementById("detailDeptLabel");
  if (deptLabel) deptLabel.textContent = dept ? biomedDepartmentTitle(dept) : biomedScienceLabel("الملف العلمي","Science lesson");
  if (!container) return;
  if (!item) { container.innerHTML = `<div class="info-box">${biomedScienceLabel("العنصر غير موجود.","Item not found.")}</div>`; return; }

  if (!languageRefresh && typeof trackRecentView === "function") trackRecentView(item.title, deptKey, itemId);
  const english = biomedContentIsEnglish() && biomedArchiveTranslation(deptKey,item);
  if (english && biomedArchiveDraft(item)) {
    if (deptLabel) deptLabel.textContent = biomedDepartmentTitle(dept) || 'Science lesson';
    container.innerHTML = biomedArchiveTranslatedDetail(item,english,store);
    addArchiveFavoriteControl(container,originalItem,deptKey);
    window.biomedAtlasArchiveEditActions?.(container,deptKey,itemId,originalItem);
    return;
  }
  // Only exact bundled source content is projected for display; the original
  // record and metadata remain unchanged for actions, editing and storage.
  if(english) item={...originalItem,...english,enTitle:originalItem.title};
  const L=biomedScienceLabel;
  const pubUni = (item.publishedByUni || "").trim();
  const parts = Array.isArray(item.parts) ? item.parts : [];
  const pIdx = typeof activePartIdx !== "undefined" ? activePartIdx : 0;
  const currentPart = parts[pIdx] || parts[0];

  const partsHtml = parts.length
    ? `<div class="spec-item"><strong>${biomedArchiveDraft(item) ? L("الأجزاء أو مراحل العمل (اضغط لمعرفة وظيفة كل جزء)","Parts or stages (select a part)") : L("المكونات الداخلية الرئيسية (اضغط على أي جزء لمعرفة وظيفته)","Main internal components (select a part)")}</strong><div class="parts-interactive-wrap">${parts.map((p, i) => `<button type="button" class="part-pill-btn ${i === pIdx ? "active" : ""}" onclick="selectInteractivePart(${i})">${safeSectionsEscapeText(p.name)}</button>`).join("")}</div>${currentPart ? `<div class="part-detail-drawer"><strong style="color:var(--accent-dark); display:block; margin-bottom:3px;">${L('وظيفة الجزء:','Part function:')} ${safeSectionsEscapeText(currentPart.name)}</strong><div>${safeSectionsEscapeText(currentPart.role)}</div></div>` : ""}</div>`
    : "";

  const relatedHtml = typeof renderRelatedLinksHtml === "function" ? renderRelatedLinksHtml(item.relatedTerms, store) : "";
  const safeAttachmentUrl = safeSectionsAttachmentUrl(item.attachmentData);
  const attachmentHtml = safeAttachmentUrl && item.attachmentName ? `<div class="spec-item"><strong>${L('ملف / مخطط مرفق','Attachment or diagram')}</strong><a href="${safeSectionsEscapeText(safeAttachmentUrl)}" download="${safeSectionsEscapeText(item.attachmentName)}" class="themed-btn" style="margin-top:6px; text-decoration:none;">${L('تحميل المرفق:','Download attachment:')} ${safeSectionsEscapeText(item.attachmentName)} ↓</a></div>` : "";
  const quizSet = typeof revealedQuizIds !== "undefined" ? revealedQuizIds : new Set();
  const quizShown = quizSet.has(item.id);
  const quizHtml = item.quizQ ? `<div class="spec-item"><strong>${L('سؤال مراجعة للطلبة','Review question')}</strong><p dir="auto">${safeSectionsEscapeText(item.quizQ)}</p>${item.quizA ? `<button type="button" class="themed-btn" style="margin-top:8px; padding:4px 10px; font-size:0.77rem;" onclick="toggleQuiz('${safeSectionsEscapeAttr(item.id)}')">${quizShown ? L('إخفاء الإجابة','Hide answer') : L('إظهار الإجابة','Show answer')}</button><div class="quiz-answer-box ${quizShown ? "shown" : ""}">${safeSectionsEscapeText(item.quizA)}</div>` : ""}</div>` : "";
  const draft = biomedArchiveDraft(item);
  const qualityHtml = draft ? "" : renderItemQualityAndRatingHtml(item);

  const createdBy = item.createdBy || item.contributor || L("غير محدد","Not recorded");
  const updatedBy = item.updatedBy || createdBy;
  const approvedBy = item.approvedBy || L("غير مسجّل؛ لم يثبت الاعتماد العلمي","Not recorded; scientific approval is unverified");
  const deviceArt = biomedLegacyImage(originalItem,true);

  container.innerHTML = `
    ${biomedContentIsEnglish() ? (english ? '<p class="notice" lang="en" dir="ltr">English translation of the bundled original educational content. This translation does not establish independent scientific approval.</p>' : '<p class="notice" lang="en" dir="ltr">No verified full English translation is available for this record. The original content is shown below.</p>') : '' }
    <article class="detail-card" lang="${biomedContentIsEnglish()?"en":"ar"}" dir="${biomedContentIsEnglish()?"ltr":"rtl"}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${item.essential ? `<span class="essential-tag">${L('أساسي','Essential')}</span>` : ""}
          ${item.clinicalRole ? `<span class="clinical-tag">${safeSectionsEscapeText(item.clinicalRole)}</span>` : ""}
          ${item.subBranch ? `<span class="clinical-tag">${safeSectionsEscapeText(item.subBranch)}</span>` : ""}
          ${item.acronym ? `<span class="pulse-pill">${safeSectionsEscapeText(item.acronym)}</span>` : ""}
          ${pubUni ? `<span class="pulse-pill">${L('تم النشر من قبل:','Recorded publisher:')} ${safeSectionsEscapeText(pubUni)}</span>` : ""}
        </div>
        ${draft ? `<span class="clinical-tag">${L('قيد المراجعة العلمية','Pending scientific review')}</span>` : `<div style="display:flex; gap:6px; flex-wrap:wrap;">
          <!-- editing and proposals use the server-gated contextual action bar -->
        </div>`}
      </div>

      <h2 style="margin:0 0 4px; font-size:1.12rem;">${safeSectionsEscapeText(item.title)}</h2>
      ${item.enTitle ? `<div style="font-size:0.86rem; color:var(--accent-dark); font-weight:700; margin-bottom:10px;">${safeSectionsEscapeText(item.enTitle)} ${item.acronym ? `(${safeSectionsEscapeText(item.acronym)})` : ""}</div>` : ""}
      ${pubUni ? `<div style="font-size:0.82rem; color:var(--accent-dark); font-weight:700; margin-bottom:10px;">${L('تم النشر من قبل:','Recorded publisher:')} ${safeSectionsEscapeText(pubUni)}</div>` : ""}
      ${deviceArt ? `<figure class="bioLegacyFigure"><img src="${safeSectionsEscapeText(deviceArt.url)}" alt="${safeSectionsEscapeText(item.title)}" width="480" height="270" decoding="async" />${deviceArt.reviewedPhoto ? `<figcaption>${biomedReviewedPhotoCaption(deviceArt,biomedContentIsEnglish())}</figcaption>` : deviceArt.drawing ? `<figcaption>${L("رسم توضيحي تعليمي","Educational illustration")}</figcaption>` : deviceArt.referencePhoto ? `<figcaption>${biomedArchiveCardPhotoCaption(deviceArt,biomedContentIsEnglish())}</figcaption>` : ""}</figure>` : ""}
      ${draft ? biomedArchiveConceptMap(item) : ""}

      <div class="specs-list">
        ${item.description ? `<div class="spec-item"><strong>${L('التعريف العلمي','Scientific definition')}</strong><p dir="auto">${safeSectionsEscapeText(item.description)}</p></div>` : ""}
        ${item.history ? `<div class="spec-item"><strong>${L('تاريخ التطور','History')}</strong><p dir="auto">${safeSectionsEscapeText(item.history)}</p></div>` : ""}
        ${item.physics ? `<div class="spec-item"><strong>${L('مبدأ العمل','How it works')}</strong><p dir="auto">${safeSectionsEscapeText(item.physics)}</p></div>` : ""}
        ${item.purpose ? `<div class="spec-item"><strong>${draft ? L("الهدف والتطبيقات","Purpose and applications") : L("الهدف من الاستخدام والتطبيقات الطبية","Purpose and medical applications")}</strong><p dir="auto">${safeSectionsEscapeText(item.purpose)}</p></div>` : ""}
        ${partsHtml}
        ${item.signalFlow ? `<div class="spec-item"><strong>${draft ? L("مسار العمل أو الإشارة","Process or signal flow") : L("المخطط الوظيفي ومسار الإشارة","Functional diagram and signal flow")}</strong><p dir="auto">${safeSectionsEscapeText(item.signalFlow)}</p></div>` : ""}
        ${item.versions ? `<div class="spec-item"><strong>${draft ? L("الأنواع والصيغ الشائعة","Common types or forms") : L("أنواع الجهاز وإصداراته","Device types and versions")}</strong><p dir="auto">${safeSectionsEscapeText(item.versions)}</p></div>` : ""}
        ${item.prosCons ? `<div class="spec-item"><strong>${L('المميزات والمحددات والعيوب','Strengths and limitations')}</strong><p dir="auto">${safeSectionsEscapeText(item.prosCons)}</p></div>` : ""}
        ${item.faults ? `<div class="spec-item"><strong>${L('الأخطاء الشائعة والأعطال ومعلومات السلامة','Common issues and safety notes')}</strong><p dir="auto">${safeSectionsEscapeText(item.faults)}</p></div>` : ""}
        ${item.companies ? `<div class="spec-item"><strong>${L('الشركات المصنعة / المواد','Manufacturers or materials')}</strong><p dir="auto">${safeSectionsEscapeText(item.companies)}</p></div>` : ""}
        ${item.manufacturing ? `<div class="spec-item"><strong>${L("التصنيع","Manufacturing")}</strong><p dir="auto">${safeSectionsEscapeText(item.manufacturing)}</p></div>` : ""}
        ${item.capability ? `<div class="spec-item"><strong>${L("القدرات","Capabilities")}</strong><p dir="auto">${safeSectionsEscapeText(item.capability)}</p></div>` : ""}
        ${item.labNote ? `<div class="spec-item"><strong>${L("ملاحظة تعليمية من المصدر","Original educational note")}</strong><p dir="auto">${safeSectionsEscapeText(item.labNote)}</p></div>` : ""}
        ${item.careTip ? `<div class="spec-item"><strong>${L("ملاحظة صيانة تعليمية من المصدر","Original educational maintenance note")}</strong><p dir="auto">${safeSectionsEscapeText(item.careTip)}</p></div>` : ""}
        ${relatedHtml}
        ${attachmentHtml}
        ${safeSectionsHttpUrl(item.videoUrl) ? `<div class="spec-item"><strong>${L('رابط خارجي','External link')}</strong><p><a href="${safeSectionsEscapeText(safeSectionsHttpUrl(item.videoUrl))}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-dark); font-weight:700;">${L('فتح الرابط ↗','Open link ↗')}</a></p></div>` : ""}
        ${quizHtml}
        ${biomedArchiveEnglishHtml(item)}
        ${item.source ? `<div class="spec-item"><strong>${L('المصادر والمراجع العلمية','Sources and references')}</strong><p dir="auto">${safeSectionsEscapeText(item.source)}</p>${draft && item.sourceUrl ? `<p dir="ltr" style="overflow-wrap:anywhere"><bdi>${safeSectionsEscapeText(item.sourceUrl)}</bdi></p>` : ""}${biomedArchiveReferenceNote(item, biomedContentIsEnglish())}</div>` : ""}
        ${qualityHtml}
        <div class="spec-item">
          <strong>${L('سجل التتبع العلمي للموضوع','Scientific record tracking')}</strong>
          <p>${L('أضافه:','Added by:')} ${safeSectionsEscapeText(createdBy)} ${item.createdAt ? `(${safeSectionsEscapeText(item.createdAt)})` : ""}
${pubUni ? `${L("الجهة الجامعية الناشرة:","Recorded publishing university:")} ${safeSectionsEscapeText(pubUni)}` : ""}
${L('آخر تعديل بواسطة:','Last updated by:')} ${safeSectionsEscapeText(updatedBy)} ${item.updatedAt ? `(${safeSectionsEscapeText(item.updatedAt)})` : ""}
${draft ? L("الاعتماد العلمي: لم يُسجّل بعد.","Scientific approval: not yet recorded.") : L('المعتمد علمياً بواسطة:','Recorded scientific approver:') + " " + safeSectionsEscapeText(approvedBy)}</p>
        </div>
      </div>

      <div class="disclaimer-note"><strong>${L('تنويه علمي:','Educational-use notice:')}</strong> ${L("هذه المعلومات مخصصة لأغراض التعليم الهندسي والأكاديمي؛ تشغيل وصيانة الأجهزة الطبية السريرية الحقيقية يخضعان لإشراف المختصين ومعايير السلامة المعتمدة.","This material is for engineering education. Real clinical medical equipment must be operated and maintained under qualified supervision and applicable safety procedures.")}</div>
      <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <button type="button" class="back-arrow-right" onclick="backToBranchFromDetail()" aria-label="${L("العودة إلى موضوعات القسم","Back to branch topics")}" title="${L("العودة إلى موضوعات القسم","Back to branch topics")}"><span aria-hidden="true">→</span></button>
        <span class="pulse-pill">${L('أضافه:','Added by:')} ${safeSectionsEscapeText(createdBy)}</span>
      </div>
    </article>
  `;
  addArchiveFavoriteControl(container,originalItem,deptKey);
  window.biomedAtlasArchiveEditActions?.(container,deptKey,itemId,originalItem);
}

function toggleQuiz(id) {
  if (typeof revealedQuizIds !== "undefined") {
    if (revealedQuizIds.has(id)) revealedQuizIds.delete(id);
    else revealedQuizIds.add(id);
  }
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  const iid = typeof activeItemId !== "undefined" ? activeItemId : null;
  if (dk && iid) renderItemDetail(dk, iid);
}

function parsePartsLines(rawText) {
  return (rawText || "").split("\n").map((line) => line.trim()).filter(Boolean).map((line, i) => {
    const idx = line.indexOf(":");
    if (idx === -1) return { id: "p-" + i, name: line, role: "مكون رئيسي ضمن منظومة الجهاز." };
    return { id: "p-" + i, name: line.slice(0, idx).trim(), role: line.slice(idx + 1).trim() };
  });
}

async function saveBranchItem() {
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if (typeof canEditContent !== "function" || !canEditContent() || !dk || typeof loadStore !== "function") return;
  const titleEl = document.getElementById("fTitle");
  const title = (titleEl?.value || "").trim();
  if (!title) { alert("يرجى كتابة الاسم باللغة العربية."); return; }

  const store = loadStore();
  const actorName = typeof getActorDisplayName === "function" ? getActorDisplayName() : "عضو الفريق";
  const nowIso = new Date().toISOString();
  const nowStr = new Date().toLocaleString("ar-IQ");
  const arr = (store.items && store.items[dk]) || [];
  const editId = typeof editingItemId !== "undefined" ? editingItemId : null;
  const existingIdx = editId ? arr.findIndex((x) => x.id === editId) : -1;
  const prevItem = existingIdx >= 0 ? arr[existingIdx] : null;
  const isReviewer = typeof canReview === "function" && canReview();
  const publishedByUni =
    (document.getElementById("fPublishedByUni")?.value || "").trim() ||
    prevItem?.publishedByUni ||
    getCurrentUserUniversityName() ||
    "";

  const baseHistory = Array.isArray(prevItem?.revisionHistory) && prevItem.revisionHistory.length
    ? [...prevItem.revisionHistory]
    : [
        {
          version: "v1.0",
          date: prevItem?.createdAt || nowIso,
          by: prevItem?.createdBy || actorName,
          note: "إنشاء المادة العلمية"
        }
      ];

  const nextVersionNum = `v1.${baseHistory.length}`;
  const updatedHistory = existingIdx >= 0
    ? [
        ...baseHistory,
        {
          version: nextVersionNum,
          date: nowIso,
          by: actorName,
          note: isReviewer ? "تحديث ومراجعة المادة العلمية" : "إرسال تعديل للمراجعة العلمية"
        }
      ]
    : baseHistory;

  const sourceText = (document.getElementById("fSource")?.value || "").trim();
  const refsList = sourceText
    ? sourceText.split("\n").map((s) => s.trim()).filter(Boolean)
    : (Array.isArray(prevItem?.references) ? prevItem.references : []);

  const payload = {
    ...(prevItem || {}),
    id: editId || ("dev-" + Date.now()),
    title,
    enTitle: (document.getElementById("fEnTitle")?.value || "").trim(),
    acronym: (document.getElementById("fAcronym")?.value || "").trim(),
    subBranch: (document.getElementById("fSubBranch")?.value || "").trim(),
    publishedByUni,
    createdBy: prevItem?.createdBy || actorName,
    createdAt: prevItem?.createdAt || nowStr,
    updatedBy: actorName,
    updatedAt: nowStr,
    approvedBy: isReviewer ? actorName : (prevItem?.approvedBy || "بانتظار التدقيق"),
    reviewerName: isReviewer ? actorName : (prevItem?.reviewerName || ""),
    reviewedAt: isReviewer ? nowIso : (prevItem?.reviewedAt || ""),
    workflowStatus: isReviewer ? "approved" : "pending_review",
    references: refsList,
    revisionHistory: updatedHistory,
    qualityRating: Number(prevItem?.qualityRating || 0),
    qualityVotes: Number(prevItem?.qualityVotes || 0),
    essential: Boolean(document.getElementById("fEssential")?.checked),
    clinicalRole: document.getElementById("fClinicalRole")?.value || "",
    description: (document.getElementById("fDesc")?.value || "").trim(),
    history: (document.getElementById("fHistory")?.value || "").trim(),
    physics: (document.getElementById("fPhysics")?.value || "").trim(),
    purpose: (document.getElementById("fPurpose")?.value || "").trim(),
    parts: parsePartsLines(document.getElementById("fParts")?.value || ""),
    signalFlow: (document.getElementById("fSignalFlow")?.value || "").trim(),
    versions: (document.getElementById("fVersions")?.value || "").trim(),
    prosCons: (document.getElementById("fProsCons")?.value || "").trim(),
    faults: (document.getElementById("fFaults")?.value || "").trim(),
    companies: (document.getElementById("fCompanies")?.value || "").trim(),
    relatedTerms: (document.getElementById("fRelatedTerms")?.value || "").trim(),
    image: typeof currentPhotoBase64 !== "undefined" ? currentPhotoBase64 : "",
    attachmentName: typeof currentAttachmentName !== "undefined" ? currentAttachmentName : "",
    attachmentData: typeof currentAttachmentData !== "undefined" ? currentAttachmentData : "",
    videoUrl: (document.getElementById("fVideoUrl")?.value || "").trim(),
    quizQ: (document.getElementById("fQuizQ")?.value || "").trim(),
    quizA: (document.getElementById("fQuizA")?.value || "").trim(),
    source: sourceText
  };

  if (existingIdx >= 0 && !isReviewer) {
    if (typeof addQueueRequestToCloud === "function") {
      const queued = await addQueueRequestToCloud({
        id: "req-edit-" + Date.now(),
        reqType: "edit_item",
        deptKey: dk,
        targetItemId: payload.id,
        contributor: actorName,
        title: `تعديل على: ${title}`,
        description: payload.description || payload.physics || "تعديل معلومات ومراجع العنصر",
        draftPayload: payload
      });
      if (!queued?.success) { safeSectionsToast("تعذر إرسال التعديل إلى الخادم؛ بقيت البيانات دون اعتماد."); return false; }
    } else { safeSectionsToast("تعذر إرسال التعديل إلى الخادم؛ بقيت البيانات دون اعتماد."); return false; }
    if (typeof recordCloudActivity === "function") {
      await recordCloudActivity(`إرسال تعديل العنصر (${title}) إلى قائمة المراجعة`);
    }
    clearBranchForm();
    safeSectionsToast("تم إرسال التعديل إلى قائمة المراجعة");
    return;
  }

  if (typeof upsertItemToCloud === "function") {
    const saved = await upsertItemToCloud(dk, payload, "approved");
    if (!saved?.success) return false;
  } else { safeSectionsToast("تعذر حفظ الملف العلمي في الخادم."); return false; }
  if (typeof recordCloudActivity === "function") {
    await recordCloudActivity(existingIdx >= 0 ? `تعديل العنصر: ${title}` : `إضافة عنصر جديد: ${title}`);
  }
  if (typeof syncCloudNow === "function") {
    await syncCloudNow();
  }
  clearBranchForm();
  renderSubBranchChips(dk);
  renderBranch(dk);
  safeSectionsToast("تم حفظ الملف العلمي في السحابة");
}

function clearBranchForm() {
  if (typeof editingItemId !== "undefined") editingItemId = null;
  const headingEl = document.getElementById("branchFormHeading");
  if (headingEl) headingEl.textContent = "إضافة جهاز أو موضوع علمي متكامل في هذا القسم";
  const saveBtn = document.getElementById("saveBranchItemBtn");
  if (saveBtn) saveBtn.textContent = "حفظ العنصر";
  ["fTitle", "fEnTitle", "fAcronym", "fSubBranch", "fDesc", "fHistory", "fPhysics", "fPurpose", "fParts", "fSignalFlow", "fVersions", "fProsCons", "fFaults", "fCompanies", "fRelatedTerms", "fVideoUrl", "fQuizQ", "fQuizA", "fSource"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const pubUniEl = document.getElementById("fPublishedByUni");
  if (pubUniEl) pubUniEl.value = getCurrentUserUniversityName() || "";
  const essEl = document.getElementById("fEssential");
  if (essEl) essEl.checked = false;
  const roleEl = document.getElementById("fClinicalRole");
  if (roleEl) roleEl.value = "";
  const photoEl = document.getElementById("fPhoto");
  if (photoEl) photoEl.value = "";
  const attEl = document.getElementById("fAttachment");
  if (attEl) attEl.value = "";
  const attInfo = document.getElementById("fAttachmentInfo");
  if (attInfo) attInfo.textContent = "";
  if (typeof currentPhotoBase64 !== "undefined") currentPhotoBase64 = "";
  if (typeof currentAttachmentName !== "undefined") currentAttachmentName = "";
  if (typeof currentAttachmentData !== "undefined") currentAttachmentData = "";
  const prevBox = document.getElementById("fPreviewBox");
  if (prevBox) prevBox.style.display = "none";
}

async function deleteBranchItem(id) {
  const dk = typeof activeDeptKey !== "undefined" ? activeDeptKey : null;
  if ((!canManageDepts() && !canEditContent()) || !dk || typeof loadStore !== "function") return;
  const store = loadStore();
  const target = ((store.items && store.items[dk]) || []).find((x) => x.id === id);
  if (typeof deleteItemFromCloud === "function") {
    const deleted = await deleteItemFromCloud(dk, id);
    if (!deleted?.success) return false;
  } else { safeSectionsToast("تعذر حذف العنصر من الخادم."); return false; }
  if (typeof recordCloudActivity === "function") {
    await recordCloudActivity(`حذف العنصر: ${target?.title || id}`);
  }
  if (typeof syncCloudNow === "function") {
    await syncCloudNow();
  }
  safeSectionsToast("تم حذف العنصر من الخادم.");
  backToBranchFromDetail();
  return true;
}

let dictionaryExactFavorite="";
function clearDictionaryFavoriteFilter(){dictionaryExactFavorite="";}
function openDictionarySection(initialQuery) {
  dictionaryExactFavorite=typeof initialQuery==="object"&&initialQuery?.favoriteId?String(initialQuery.favoriteId):"";
  if(typeof initialQuery==="object")initialQuery=initialQuery?.query||"";
  if (typeof closeBox === "function") closeBox("drawerBackdrop");
  if (typeof hideAllSections === "function") hideAllSections();
  const sec = document.getElementById("dictionarySection");
  if (sec) sec.style.display = "block";
  if (typeof dictLetterFilter !== "undefined") dictLetterFilter = "ALL";
  const searchEl = document.getElementById("dictSearchInput");
  if (searchEl) searchEl.value = initialQuery || "";
  renderDictionaryAlpha();
  renderDictionary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderDictionaryAlpha() {
  const box = document.getElementById("dictAlphaFilter");
  if (!box) return;
  const curLetter = typeof dictLetterFilter !== "undefined" ? dictLetterFilter : "ALL";
  const letters = ["ALL", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
  box.innerHTML = letters.map((l) => `<button type="button" class="chip-btn ${curLetter === l ? "active" : ""}" onclick="setDictLetter('${l}')">${l === "ALL" ? (biomedContentIsEnglish() ? "All" : "الكل") : l}</button>`).join("");
}

function setDictLetter(l) {
  clearDictionaryFavoriteFilter();
  if (typeof dictLetterFilter !== "undefined") dictLetterFilter = l;
  renderDictionaryAlpha();
  renderDictionary();
}

function normalizeDictionaryQuery(value) {
  return String(value ?? "").normalize("NFKC").toLowerCase()
    .replace(/[\u0640\u064B-\u065F\u0670]/g, "")
    .replace(/\s+/g, " ").trim();
}

function renderDictionary() {
  const b=document.querySelector('#dictionarySection button[onclick="addDictionaryTerm()"]');if(b){b.textContent=biomedScienceLabel('حفظ المصطلح على هذا المتصفح فقط','Save term on this browser only');b.setAttribute('data-no-ui-translation','');}
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const listBox = document.getElementById("dictionaryListBox");
  if (!listBox) return;
  const q = normalizeDictionaryQuery(document.getElementById("dictSearchInput")?.value);
  const curLetter = typeof dictLetterFilter !== "undefined" ? dictLetterFilter : "ALL";
  const english = biomedContentIsEnglish();
  let list = window.BIOMEDAPP_DICTIONARY_V31?.merge(store.dictionary) || [...(store.dictionary || [])];
  if (curLetter !== "ALL") list = list.filter((t) => normalizeDictionaryQuery(t.en).startsWith(curLetter.toLowerCase()));
  if(dictionaryExactFavorite)list=list.filter(t=>window.BiomedFavoriteIdentity?.id("term",t.id)===dictionaryExactFavorite);
  else if (q) list = list.filter((t) => normalizeDictionaryQuery([t.en, t.ar, t.def, t.example, t.enDef, t.enExample, t.enCategory].join(" ")).includes(q));
  let counter=document.getElementById('bioDictionaryCount');
  if(!counter){counter=document.createElement('p');counter.id='bioDictionaryCount';counter.className='notice';counter.setAttribute('aria-live','polite');listBox.before(counter);}
  counter.textContent=english ? list.length+' matching terms • Educational engineering glossary.' : 'عدد المصطلحات المطابقة: '+list.length+' • قاموس تعليمي هندسي.';
  listBox.innerHTML = list.length
    ? list.map((t,index) => {
        const translated=english && t.enDef;
        const definition=translated ? t.enDef : t.def;
        const example=translated ? t.enExample : t.example;
        return `<div class="info-box"><div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:6px;"><div><strong style="font-size:1rem; color:var(--accent-dark);">${safeSectionsEscapeText(t.en)}</strong><span style="font-weight:800; margin-right:8px;">— ${safeSectionsEscapeText(t.ar)}</span>${t.pron ? `<span class="clinical-tag">${safeSectionsEscapeText(t.pron)}</span>` : ""}</div><span data-biomed-term-favorite-index="${index}"></span></div>
        ${english && !translated ? '<small lang="en" dir="ltr">Arabic definition (English not available)</small>' : ''}
        <div lang="${translated?'en':'ar'}" dir="${translated?'ltr':'rtl'}"><p style="margin:0 0 6px; font-size:0.9rem;">${safeSectionsEscapeText(definition)}</p>
        ${example ? `<div style="font-size:0.8rem; color:var(--text-muted);">${translated?'Example:':'مثال:'} ${safeSectionsEscapeText(example)}</div>` : ""}</div></div>`;
      }).join("")
    : `<div class="info-box" style="text-align:center; color:var(--text-muted);">${english ? "No matching terms." : "لا توجد مصطلحات مطابقة."}</div>`;
  for(const holder of listBox.querySelectorAll("[data-biomed-term-favorite-index]")){
    const t=list[Number(holder.dataset.biomedTermFavoriteIndex)];
    if(t?.id&&typeof makeFavoriteButton==="function")makeFavoriteButton(holder,{id:window.BiomedFavoriteIdentity?.id("term",t.id),title:t.en+" ("+t.ar+")",type:"مصطلح"});
  }
}

async function addDictionaryTerm() {
  if (typeof canEditContent !== "function" || !canEditContent() || typeof loadStore !== "function") return;
  const en = (document.getElementById("termEnInput")?.value || "").trim();
  const ar = (document.getElementById("termArInput")?.value || "").trim();
  if (!en || !ar) { alert("المصطلح الإنجليزي والترجمة العربية مطلوبان."); return; }
  const store = loadStore();
  store.dictionary = Array.isArray(store.dictionary) ? store.dictionary : [];
  store.dictionary.unshift({
    id: "term-" + Date.now(),
    en,
    ar,
    pron: (document.getElementById("termPronInput")?.value || "").trim(),
    def: (document.getElementById("termDefInput")?.value || "").trim(),
    example: (document.getElementById("termExampleInput")?.value || "").trim(),
    createdBy: typeof getActorDisplayName === "function" ? getActorDisplayName() : "عضو الفريق"
  });
  if (typeof saveLocalStore !== "function" || !saveLocalStore(store)) {
    safeSectionsToast("تعذّر حفظ المصطلح على هذا المتصفح.");
    return false;
  }
  // The local dictionary is not a cloud contribution.
  ["termEnInput", "termArInput", "termPronInput", "termDefInput", "termExampleInput"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  renderDictionary();
  safeSectionsToast("تم حفظ المصطلح على هذا المتصفح؛ لم يُنشر للمستخدمين الآخرين.");
}

function openProjectsSection(options={}) {
  if (typeof closeBox === "function") closeBox("drawerBackdrop");
  if (typeof hideAllSections === "function") hideAllSections();
  const sec = document.getElementById("projectsSection");
  if (sec) sec.style.display = "block";
  const uniInput = document.getElementById("projUniInput");
  if (uniInput && !uniInput.value.trim()) {
    const autoUni = getCurrentUserUniversityName();
    if (autoUni) uniInput.value = autoUni;
  }
  renderProjects();
  const found=[...(sec?.querySelectorAll('[data-project-key]')||[])].find(el=>el.dataset.projectKey===String(options?.id||options?.title||''));
  if(found){found.tabIndex=-1;found.focus({preventScroll:true});found.scrollIntoView({block:'center',behavior:'smooth'});}
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

// Project status is a known UI field; user-authored titles, names and descriptions are not auto-translated.
const biomedProjectStatusEN=Object.freeze({"فكرة":"Idea","قيد التنفيذ":"In progress","مكتمل":"Completed","مشروع":"Project"});
function biomedProjectDisplay(p,english=false){
  const seed=p.id==="pr1" && p.title==="نظام إنذار مبكر لعدم انتظام نبض القلب ومراقبة SpO2" &&
    p.author==="طلبة هندسة الطب الحياتي" && p.uni==="" && p.publishedByUni==="" &&
    p.status==="قيد التنفيذ" && p.problem==="الحاجة إلى وحدة محمولة منخفضة التكلفة لمراقبة النبض وتشبع الأكسجين وتنبيه المريض عند القيم الحرجة." &&
    p.tools==="Arduino Nano, MAX30102 Sensor, OLED Display, Buzzer";
  const rawStatus=p.status||"مشروع";
  return {seed,title:seed&&english?"Early warning system for irregular heart rhythm and SpO2 monitoring":p.title,
    author:seed&&english?"Biomedical engineering students":p.author,
    problem:seed&&english?"The proposed idea is a low-cost portable unit that monitors pulse and oxygen saturation and alerts the patient at critical values.":p.problem,
    status:english&&Object.hasOwn(biomedProjectStatusEN,rawStatus)?biomedProjectStatusEN[rawStatus]:rawStatus};
}
function biomedTranslateProjectForm() {
  const section=document.getElementById("projectsSection");
  if(!section?.querySelector)return;
  const L=biomedScienceLabel;
  const labels=[
    [".branch-main-title","المشاريع والابتكارات الطلابية","Student projects and innovations"],
    ["#projPushBtn","مزامنة سحابية","Cloud sync"],
    [".info-box-title","شارك مشروعك الجامعي أو فكرتك الابتكارية","Share your university project or innovation"],
    [".info-box > p","المقترح النصي يُرسل للمراجعة فقط بعد تأكيد صلاحية الحساب؛ ليس إيداع بحث أو إثبات ملكية.","A text proposal goes for review only after account authorization; not a research deposit or proof of ownership."],
    ['label[for="projTitleInput"]',"اسم المشروع *","Project title *"],
    ['label[for="projAuthorInput"]',"صاحب المشروع أو الفريق *","Project author or team *"],
    ['label[for="projUniInput"]',"الجامعة / القسم (يُملأ تلقائياً من الإيميل الجامعي إن وُجد)","University / department (filled from the university email if available)"],
    ['label[for="projStatusInput"]',"حالة المشروع","Project status"],
    ['#projStatusInput option[value="فكرة"]',"فكرة قابلة للتطوير","Idea to develop"],
    ['#projStatusInput option[value="قيد التنفيذ"]',"قيد التنفيذ","In progress"],
    ['#projStatusInput option[value="مكتمل"]',"مكتمل","Completed"],
    ['label[for="projProblemInput"]',"وصف المشكلة وفكرة الحل","Problem description and proposed solution"],
    ['label[for="projToolsInput"]',"الأدوات والتقنيات المستخدمة","Tools and technologies used"],
    ['button[onclick="submitStudentProject()"]',"إرسال المقترح للمراجعة","Submit proposal for review"]
  ];
  for(const [selector,ar,en] of labels){
    const node=section.querySelector(selector);
    if(node){node.setAttribute("data-no-ui-translation","");node.textContent=L(ar,en);}
  }
}
function renderProjects() {
  if (typeof loadStore !== "function") return;
  const store=loadStore(),box=document.getElementById("projectsListBox");
  if(!box)return;
  biomedTranslateProjectForm();
  const submit=document.querySelector('#projectsSection button[onclick="submitStudentProject()"]');
  if(submit){
    submit.disabled=!window.biomedAtlasCanSubmitProject?.()||biomedProjectSubmitting||biomedProjectUncertain;
    if(submit.disabled)submit.title=biomedScienceLabel('تحتاج صلاحية إضافة مشروع مؤكدة وحالة إرسال واضحة.','Verified project contribution permission and a resolved submission state are required.');else submit.removeAttribute('title');
  }
  const english=biomedContentIsEnglish(),L=biomedScienceLabel,esc=safeSectionsEscapeText;
  const rows=Array.isArray(store.projects)?store.projects:[];
  box.innerHTML=rows.length?rows.map(p=>{
    const pubUni=String(p.publishedByUni||p.uni||"").trim(),display=biomedProjectDisplay(p,english);
    return `<div class="info-box" data-project-key="${safeSectionsEscapeAttr(String(p.id||p.title))}" data-no-ui-translation><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;"><strong dir="auto" style="font-size:0.98rem;">${esc(display.title)}</strong><div style="display:flex;gap:6px;flex-wrap:wrap;">${pubUni?`<span class="pulse-pill">${L("الجهة المسجّلة:","Recorded institution:")} <bdi>${esc(pubUni)}</bdi></span>`:""}<span class="pulse-pill" dir="auto">${esc(display.status)}</span></div></div><div style="font-size:0.8rem;color:var(--accent-dark);font-weight:700;margin-bottom:6px;" dir="auto">${esc(display.author)} ${p.uni?`• ${esc(p.uni)}`:""}</div><p dir="auto" style="margin:0 0 6px;font-size:0.9rem;">${esc(display.problem||"")}</p>${p.tools?`<div style="font-size:0.8rem;color:var(--text-muted);">${L("الأدوات والتقنيات:","Tools and technologies:")} <bdi>${esc(p.tools)}</bdi></div>`:""}${display.seed?`<p class="notice">${L("مثال تعليمي من بيانات الموسوعة الأولية؛ ليس مشروعاً منشوراً أو جهازاً معتمداً للاستخدام الطبي.","Bundled educational example; not a published student project or a clinically validated device.")}</p>`:english?`<small lang="en" dir="ltr">Original project text; no verified full English translation supplied.</small>`:""}</div>`;
  }).join(""):`<div class="info-box" data-no-ui-translation>${L("لا توجد مشاريع في المعرض المحلي بعد.","No local gallery projects yet.")}</div>`;
}

let biomedProjectSubmitting=false,biomedProjectUncertain=false;
async function submitStudentProject() {
  if(biomedProjectSubmitting||biomedProjectUncertain||!window.biomedAtlasCanSubmitProject?.()||typeof window.biomedAtlasSubmitProject!=='function')return false;
  const value=id=>(document.getElementById(id)?.value||'').trim();
  const title=value('projTitleInput'),author=value('projAuthorInput'),uni=value('projUniInput');
  const problem=value('projProblemInput'),tools=value('projToolsInput'),status=value('projStatusInput');
  if(!title||!author||!problem||title.length>180){alert(biomedScienceLabel('اسم المشروع وصاحبه ووصفه مطلوبة؛ العنوان حتى 180 حرفاً.','Project title, author and description required; title up to 180 characters.'));return false;}
  const body=['اسم صاحب المقترح كما أدخله المرسل: '+author,'الجامعة/القسم كما أدخله المرسل: '+(uni||'غير محدد'),'الحالة: '+status,'الوصف: '+problem,'الأدوات: '+(tools||'غير محددة')].join('\n');
  if(body.length>12000)return false;
  const fields=['projTitleInput','projAuthorInput','projUniInput','projProblemInput','projToolsInput'];
  const before=fields.map(value),button=document.querySelector('#projectsSection button[onclick="submitStudentProject()"]');
  biomedProjectSubmitting=true;if(button)button.disabled=true;
  try {
    const response=await window.biomedAtlasSubmitProject({title,body});
    if(response?.status==='confirmed'){
      if(fields.every((id,i)=>value(id)===before[i]))fields.forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
      safeSectionsToast(biomedScienceLabel('تأكد وصول المقترح للمراجعة على الخادم. لم يُنشر.','Proposal verified on the server, pending review. Not published.'));
      return true;
    }
    if(response?.status==='denied'){safeSectionsToast(biomedScienceLabel('لا توجد صلاحية إرسال مؤكدة. بقيت مدخلاتك محفوظة في النموذج.','Submission permission not verified. Your inputs remain.'));return false;}
    throw Error();
  }catch{
    // Never retry a possibly committed mutation automatically.
    biomedProjectUncertain=true;safeSectionsToast(biomedScienceLabel('لم يتأكد الاستلام. بقيت المدخلات؛ تحقق من سجل المساهمات قبل إعادة الإرسال.','Receipt uncertain. Inputs retained; check your contribution log before trying again.'));return false;
  }finally{biomedProjectSubmitting=false;if(button)button.disabled=biomedProjectUncertain||!window.biomedAtlasCanSubmitProject?.();}
}

function openLibrarySection(options = {}) {
  if (typeof closeBox === "function") closeBox("drawerBackdrop");
  if (typeof hideAllSections === "function") hideAllSections();
  const sec = document.getElementById("librarySection");
  if (sec) sec.style.display = "block";
  renderLibrary();
  let research=document.getElementById('legacyResearchBibliography');
  const includeBibliography = options?.includeBibliography !== false;
  if(!research&&includeBibliography&&sec&&window.BIOMEDAPP_RESEARCH_LIBRARY){
    research=document.createElement('section');research.id='legacyResearchBibliography';
    document.getElementById('libraryListBox')?.before(research);
  }
  if(research){
    research.hidden = !includeBibliography;
    if(includeBibliography)window.BIOMEDAPP_RESEARCH_LIBRARY?.render(research);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function biomedLegacyLibraryDisplay(row) {
  const english=biomedContentIsEnglish();
  const category=Object.freeze({"كتاب مرجعي":"Reference book","محاضرة":"Lecture","بحث علمي":"Research paper","فيديو تعليمي":"Teaching video","مخطط هندسي":"Engineering diagram"});
  // Match all seed fields: an edited or user-created record must not inherit unrelated translated text.
  const seed=row.id==="lib1"&&row.title==="Medical Instrumentation: Application and Design — John G. Webster"&&
    row.cat==="كتاب مرجعي"&&row.desc==="المرجع الأساسي في مبادئ تصميم الأجهزة الطبية والحساسات والمضخمات الحيوية وأنظمة القياس السريري."&&row.url==="";
  return {
    title:row.title,
    category:english&&Object.hasOwn(category,row.cat)?category[row.cat]:row.cat,
    description:english&&seed?"A reference on medical instrument design, sensors, biopotential amplifiers and clinical measurement systems.":row.desc,
    original:english&&!seed
  };
}

function renderLibrary() {
  const b=document.querySelector('#librarySection button[onclick="addLibraryResource()"]');if(b){b.textContent=biomedScienceLabel('حفظ المصدر على هذا المتصفح فقط','Save source on this browser only');b.setAttribute('data-no-ui-translation','');}
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const box = document.getElementById("libraryListBox");
  if (!box) return;
  const rows = window.BIOMEDAPP_RESEARCH_LIBRARY?.distinctLegacy(store.library) ?? (Array.isArray(store.library) ? store.library : []);
  box.innerHTML = rows.map((r,index) => {
    const url=safeSectionsHttpUrl(r.url),display=biomedLegacyLibraryDisplay(r),esc=safeSectionsEscapeText;
    return `<div class="info-box" data-no-ui-translation><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;"><strong dir="auto" style="font-size:0.95rem;">${esc(display.title)}</strong><span dir="auto" class="clinical-tag">${esc(display.category)}</span></div><p dir="auto" style="margin:0;font-size:0.88rem;">${esc(display.description)}</p>${display.original?`<p lang="en" dir="ltr">Original reference entry; English content not independently supplied.</p>`:""}${url?`<p style="overflow-wrap:anywhere;margin-top:8px"><strong>${biomedScienceLabel("عنوان المرجع (للتوثيق فقط)","Reference address (citation only)")}:</strong> <bdi dir="ltr">${esc(url)}</bdi></p>`:""}<span data-biomed-library-favorite-index="${index}"></span></div>`;
  }).join("");
  for(const holder of box.querySelectorAll("[data-biomed-library-favorite-index]")){
    const entry=rows[Number(holder.dataset.biomedLibraryFavoriteIndex)];
    if(entry?.id&&typeof makeFavoriteButton==="function")makeFavoriteButton(holder,{id:window.BiomedFavoriteIdentity?.id("library",entry.id),title:entry.title,type:"مورد المكتبة"});
  }
}

// The legacy form is device-local only. Never use a cloud activity write as
// proof that a library resource was saved. Do not retry an uncertain write.
let biomedPendingLibraryWrite=null;
const biomedLibraryFields=["title","cat","desc","url"];
function biomedSameLibraryFields(a,b) {
  return a&&b&&biomedLibraryFields.every(k=>a[k]===b[k]);
}
function biomedReadLocalLibrarySnapshot(){
  const key=typeof STORAGE_KEY!=="undefined"?STORAGE_KEY:"biomed_encyclopedia_v25";
  const raw=localStorage.getItem(key);
  const data=raw===null?loadStore():JSON.parse(raw);
  // A corrupted or incompatible stored snapshot must not be replaced by seed data.
  if(!data||typeof data!=="object"||Array.isArray(data)||!Array.isArray(data.departments)||
      !data.departments.length||!Array.isArray(data.library))throw Error("unreadable local store");
  if(data.library.some(x=>!x||typeof x!=="object"||Array.isArray(x)))throw Error("unreadable library");
  return {key,raw,data};
}
async function addLibraryResource() {
  if(typeof canEditContent!=="function"||!canEditContent()||typeof loadStore!=="function")return false;
  const value=id=>(document.getElementById(id)?.value||"").trim();
  const entry={title:value("resTitleInput"),cat:value("resCatInput")||"كتاب مرجعي",desc:value("resDescInput"),url:value("resUrlInput")};
  if(!entry.title)return false;
  const notify=(ar,en)=>safeSectionsToast(biomedScienceLabel(ar,en));
  const uncertain=()=>{notify("لم يتأكد الحفظ المحلي. احتفظنا بمدخلاتك؛ أعد قراءة الحالة. إذا بقيت غير مؤكدة فأعد فتح الصفحة للتحقق قبل أي محاولة جديدة.","Local saving could not be confirmed. Your inputs are retained; verify the result. If still uncertain, reopen the page before trying again.");return false;};
  function finish(message,english){
    if(biomedSameLibraryFields(entry,{title:value("resTitleInput"),cat:value("resCatInput")||"كتاب مرجعي",desc:value("resDescInput"),url:value("resUrlInput")})){
      for(const id of ["resTitleInput","resDescInput","resUrlInput"]){const el=document.getElementById(id);if(el)el.value="";}
    }
    try{renderLibrary();}catch{}
    try{if(typeof updateStatsAndCounters==="function")updateStatsAndCounters(loadStore());}catch{}
    notify(message,english);return true;
  }
  try{
    const snapshot=biomedReadLocalLibrarySnapshot();
    const storedList=snapshot.data.library;
    if(biomedPendingLibraryWrite){
      const pending=biomedPendingLibraryWrite;
      const sameId=storedList.filter(x=>x.id===pending.id);
      // The previous write is still uncertain. A click must only recheck it,
      // never create a new ID or replace potentially newer data.
      if(snapshot.key!==pending.key||sameId.length!==1||!biomedSameLibraryFields(sameId[0],pending.entry))return uncertain();
      biomedPendingLibraryWrite=null;
      if(!biomedSameLibraryFields(entry,pending.entry)){
        notify("تأكد وجود المصدر السابق محلياً. بقيت المدخلات الجديدة كما هي؛ اضغط مجدداً لحفظها محلياً.","Previous entry verified locally. New inputs are unchanged; press again to save them locally.");
        return false;
      }
      return finish("تأكد وجود المصدر على هذا الجهاز فقط. لم يُرسل إلى الخادم ولم يُكرر.","Entry verified on this device only. Not sent to the server or duplicated.");
    }
    // Do not claim a seed-only fallback to be a record saved on this device.
    if(snapshot.raw!==null&&storedList.some(x=>biomedSameLibraryFields(x,entry)))
      return finish("المصدر موجود مسبقاً على هذا الجهاز فقط؛ لم يُنشأ سجل مكرر ولم يُرسل إلى الخادم.","Entry already exists on this device only; no duplicate was created or sent to the server.");
    // An empty stored array may display bundled library entries via loadStore.
    // Preserve those visible entries on the first local addition.
    const fallback=storedList.length?storedList:loadStore().library;
    if(!Array.isArray(fallback)||fallback.some(x=>!x||typeof x!=="object"||Array.isArray(x)))return uncertain();
    const list=fallback;
    if(list.some(x=>biomedSameLibraryFields(x,entry))){
      notify("المصدر موجود ضمن البيانات الأساسية للموسوعة؛ لم يُنشأ سجل جديد.","The entry exists in the encyclopedia's bundled data; no new record was created.");return false;
    }
    const ids=new Set(list.map(x=>x.id));let id="lib-"+Date.now(),suffix=0;
    while(ids.has(id))id="lib-"+Date.now()+"-"+(++suffix);
    const record={id,...entry};
    // Change only the library key in the raw store; preserve every unrelated
    // property and refuse to overwrite a snapshot that changed meanwhile.
    const next=JSON.stringify({...snapshot.data,library:[record,...list]});
    if(localStorage.getItem(snapshot.key)!==snapshot.raw)return uncertain();
    biomedPendingLibraryWrite={key:snapshot.key,id,entry};
    try{localStorage.setItem(snapshot.key,next);}catch{return uncertain();}
    const stored=biomedReadLocalLibrarySnapshot();
    const matches=stored.data.library.filter(x=>x.id===id);
    if(stored.raw!==next||matches.length!==1||!biomedSameLibraryFields(matches[0],record))return uncertain();
    biomedPendingLibraryWrite=null;
    return finish("تم التحقق من حفظ المصدر على هذا الجهاز فقط. لم يُرسل إلى الخادم.","Verified saved on this device only. Not sent to the server.");
  }catch{return uncertain();}
}

function openVirtualLabsSection() {
  if (typeof closeBox === "function") closeBox("drawerBackdrop");
  if (typeof hideAllSections === "function") hideAllSections();
  const sec = document.getElementById("virtualLabsSection");
  if (sec) sec.style.display = "block";
  renderVirtualLabs();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateLabParamLive(which, val) {
  const num = Number(val);
  if (which === "A" && typeof labParamA !== "undefined") labParamA = num;
  if (which === "B" && typeof labParamB !== "undefined") labParamB = num;

  const store = typeof loadStore === "function" ? loadStore() : null;
  const labs = store?.virtualLabs || [];
  const curLabId = typeof activeLabId !== "undefined" ? activeLabId : null;
  const cur = labs.find((l) => l.id === curLabId) || labs[0];
  const isEcg = (cur?.simType || "ecg") === "ecg";
  const pA = typeof labParamA !== "undefined" ? labParamA : 70;
  const pB = typeof labParamB !== "undefined" ? labParamB : 20;

  const lblA = document.getElementById("labParamALabel");
  const lblB = document.getElementById("labParamBLabel");
  if (lblA) lblA.textContent = `${isEcg ? "معدل النبض (HR)" : "العمق (Depth)"} (${pA})`;
  if (lblB) lblB.textContent = `${isEcg ? "تشويش 50Hz" : "الكسب (Gain)"} (${pB})`;

  drawLabCanvas(cur?.simType || "ecg");
}

function renderVirtualLabs() {
  if (typeof loadStore !== "function") return;
  const store = loadStore();
  const labs = store.virtualLabs || [];
  const curLabId = typeof activeLabId !== "undefined" ? activeLabId : null;
  const tabsEl = document.getElementById("virtualLabTabs");
  if (tabsEl) {
    tabsEl.innerHTML = labs.map((l) => `<button type="button" class="chip-btn ${l.id === curLabId ? "active" : ""}" onclick="selectLab('${safeSectionsEscapeAttr(l.id)}')">${safeSectionsEscapeText(l.title)}</button>`).join("");
  }
  const cur = labs.find((l) => l.id === curLabId) || labs[0];
  if (!cur) return;
  const setText = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };
  setText("activeLabTitle", cur.title);
  setText("activeLabGoal", cur.goal);
  setText("activeLabSteps", cur.steps);
  setText("activeLabSafety", cur.safety);
  const isEcg = (cur.simType || "ecg") === "ecg";
  const pA = typeof labParamA !== "undefined" ? labParamA : 70;
  const pB = typeof labParamB !== "undefined" ? labParamB : 20;
  const controlsEl = document.getElementById("labSimControls");
  if (controlsEl) {
    controlsEl.innerHTML = `
      <div class="lab-slider-box"><label id="labParamALabel" style="font-size:0.8rem; font-weight:700; display:block; margin-bottom:5px;">${isEcg ? "معدل النبض (HR)" : "العمق (Depth)"} (${pA})</label><input type="range" min="10" max="100" value="${pA}" oninput="updateLabParamLive('A', this.value)" style="width:100%;" /></div>
      <div class="lab-slider-box"><label id="labParamBLabel" style="font-size:0.8rem; font-weight:700; display:block; margin-bottom:5px;">${isEcg ? "تشويش 50Hz" : "الكسب (Gain)"} (${pB})</label><input type="range" min="0" max="100" value="${pB}" oninput="updateLabParamLive('B', this.value)" style="width:100%;" /></div>
    `;
  }
  drawLabCanvas(cur.simType || "ecg");
}

function selectLab(id) {
  if (typeof activeLabId !== "undefined") activeLabId = id;
  renderVirtualLabs();
}

function drawLabCanvas(type) {
  const c = document.getElementById("labSimCanvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const pA = typeof labParamA !== "undefined" ? labParamA : 70;
  const pB = typeof labParamB !== "undefined" ? labParamB : 20;
  const w = c.width, h = c.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#20C5B5";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (type === "ecg") {
    const spacing = Math.max(45, 130 - pA * 0.65);
    const noise = (pB / 100) * 14;
    for (let x = 0; x < w; x++) {
      const p = x % spacing;
      let yOff = 0;
      if (p > 8 && p < 16) yOff = -8;
      else if (p >= 16 && p < 22) yOff = -52;
      else if (p >= 22 && p < 28) yOff = 18;
      else if (p >= 34 && p < 44) yOff = -12;
      const y = h / 2 + yOff + Math.sin(x * 0.7) * noise;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
  } else {
    const echoX = 100 + (pA / 100) * (w - 180);
    const echoH = 18 + (pB / 100) * 55;
    ctx.moveTo(20, h / 2); ctx.lineTo(echoX, h / 2); ctx.lineTo(echoX, h / 2 - echoH); ctx.lineTo(echoX, h / 2 + echoH); ctx.lineTo(echoX, h / 2); ctx.lineTo(w - 20, h / 2);
  }
  ctx.stroke();
}

function openOverviewPage(key) {
  if (typeof closeBox === "function") closeBox("drawerBackdrop");
  if (typeof hideAllSections === "function") hideAllSections();
  const sec = document.getElementById("overviewSection");
  if (sec) sec.style.display = "block";
  const store = typeof loadStore === "function" ? loadStore() : null;
  const depts = store?.departments || [];
  if (!depts.length) return;
  const picker = document.getElementById("overviewDeptPicker");
  const chosenKey = key || depts[0].key;
  if (typeof activeOverviewKey !== "undefined") activeOverviewKey = chosenKey;
  if (picker) {
    picker.innerHTML = depts.map((d) => `<option value="${safeSectionsEscapeText(d.key)}">${safeSectionsEscapeText(d.title)}</option>`).join("");
    picker.value = chosenKey;
  }
  switchOverviewDept(chosenKey);
}

function switchOverviewDept(key) {
  const store = typeof loadStore === "function" ? loadStore() : null;
  const depts = store?.departments || [];
  const dept = depts.find((d) => d.key === key) || depts[0];
  if (!dept) return;
  const headingEl = document.getElementById("overviewDeptHeading");
  if (headingEl) headingEl.textContent = dept.title;
  const textEl = document.getElementById("overviewPageText");
  if (textEl) textEl.textContent = dept.overview || dept.note;
}

// Change language in place, keeping the route, current filter, and selected lesson.
window.addEventListener?.('biomed-language-change',()=>{
  const visible=id=>document.getElementById(id)?.style.display==='block';
  const dept=typeof activeDeptKey==='undefined'?null:activeDeptKey;
  const item=typeof activeItemId==='undefined'?null:activeItemId;
  if(visible('dictionarySection')){renderDictionaryAlpha();renderDictionary();}
  if(visible('librarySection'))renderLibrary();
  if(visible('projectsSection'))renderProjects();
  if(dept&&item&&visible('itemDetailSection'))renderItemDetail(dept,item,true);
  else if(dept&&visible('branchSection')){
    const title=document.getElementById('branchPageTitle');
    const record=typeof loadStore==='function'&&biomedArchiveDepartments(loadStore()).find(d=>d.key===dept);
    if(title&&record)title.textContent=biomedDepartmentTitle(record);
    const note=document.getElementById('branchSubNote');
    if(note&&record)note.textContent=biomedDepartmentNote(record);
    renderSubBranchChips(dept);
    renderBranch(dept);
  }
  const archive=document.getElementById('bioArchive');
  if(archive && !archive.hidden)renderDepartmentsGrid();
});
