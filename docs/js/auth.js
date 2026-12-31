/* ============================================================================
   موسوعة الطب الحياتي — المصادقة، الجامعات، الملف الشخصي، والصلاحيات
   File: js/auth.js  (نسخة نهائية معدّلة — try/catch + retry + owner فقط)
   ============================================================================ */

let isPasswordRecoveryMode = false;
const LOCAL_PROFILE_BACKUP_KEY = "biomed_saved_profile_override_v1";
const LOCAL_TEAM_MEMBERS_BACKUP_KEY = "biomed_team_members_cache_v1";
const GUEST_JOIN_SKIPPED_KEY = "biomed_guest_join_skipped_v1";

const UNIVERSITY_DOMAINS = {
  "shu.edu.iq": "جامعة الشطرة",
  "uosh.edu.iq": "جامعة الشطرة",
  "utq.edu.iq": "جامعة ذي قار",
  "uot.edu.iq": "الجامعة التكنولوجية",
  "uobaghdad.edu.iq": "جامعة بغداد",
  "uomosul.edu.iq": "جامعة الموصل",
  "uobasrah.edu.iq": "جامعة البصرة",
  "uokufa.edu.iq": "جامعة الكوفة",
  "uoanbar.edu.iq": "جامعة الأنبار",
  "uodiyala.edu.iq": "جامعة ديالى",
  "uokerbala.edu.iq": "جامعة كربلاء",
  "uobabylon.edu.iq": "جامعة بابل",
  "uomustansiriyah.edu.iq": "الجامعة المستنصرية"
};

function getOwnerEmailNormalized() {
  return (typeof OWNER_EMAIL === "string" ? OWNER_EMAIL : "").trim().toLowerCase();
}

function isOwnerAccount(emailOrUserOrProfile) {
  const ownerEmail = getOwnerEmailNormalized();
  const candidate =
    typeof emailOrUserOrProfile === "string"
      ? emailOrUserOrProfile
      : (
          emailOrUserOrProfile?.email ||
          emailOrUserOrProfile?.username ||
          emailOrUserOrProfile?.user?.email ||
          ""
        );
  return Boolean(candidate && String(candidate).trim().toLowerCase() === ownerEmail);
}

// Do not restore a personal profile or a role from a shared browser cache.
let sessionProfilePatch = null;
let canonicalOwnerPresentationId = null;

function readPersistedProfileOverride() {
  const id = getSessionUserSafe()?.id;
  return id && sessionProfilePatch?.id === id ? sessionProfilePatch : null;
}

function writePersistedProfileOverride(patchObj) {
  const id = getSessionUserSafe()?.id;
  if (!id || !patchObj || typeof patchObj !== "object" || (patchObj.id && patchObj.id !== id)) return null;
  const allowed = ["full_name", "stage", "bio", "university", "university_name",
    "university_id", "academic_email", "country_ar", "governorate_ar", "avatar_url", "avatar"];
  const fields = Object.fromEntries(allowed.filter(key => Object.hasOwn(patchObj, key)).map(key => [key, patchObj[key]]));
  sessionProfilePatch = { ...readPersistedProfileOverride(), ...fields, id };
  return sessionProfilePatch;
}

function clearPersistedProfileOverride() {
  sessionProfilePatch = null;
  if (typeof window !== "undefined") window.__lastSavedProfilePatch = null;
  try { localStorage.removeItem(LOCAL_PROFILE_BACKUP_KEY); } catch (_) {}
}

// The legacy global roster was private account data. Never persist or restore it.
function clearLegacyTeamMembersCache() {
  try { localStorage.removeItem(LOCAL_TEAM_MEMBERS_BACKUP_KEY); } catch (_) {}
}
function saveTeamMembersCache() { clearLegacyTeamMembersCache(); }
function readTeamMembersCache() { return []; }
function restoreTeamMembersIfMissing() { clearLegacyTeamMembersCache(); }
function getSessionUserSafe() {
  if (typeof currentSessionUser !== "undefined" && currentSessionUser) return currentSessionUser;
  if (typeof window !== "undefined" && window.currentSessionUser) return window.currentSessionUser;
  return typeof currentSessionUser !== "undefined" ? currentSessionUser : null;
}

function setSessionUserSafe(val) {
  const previousId = getSessionUserSafe()?.id ?? null;
  if (typeof currentSessionUser !== "undefined") {
    currentSessionUser = val;
  }
  if (typeof window !== "undefined") {
    window.currentSessionUser = val;
  }
  if (previousId !== (val?.id ?? null)) {
    canonicalOwnerPresentationId = null;
    const memberShortcut = document.getElementById("owner-member-shortcut");
    if (memberShortcut) memberShortcut.hidden = true;
    clearPersistedProfileOverride();
    if (!authRecoveryGrant || authRecoveryGrant.userId !== val?.id) clearRecoveryAuthorization();
    if (typeof resetLegacyPrivateStore === "function") resetLegacyPrivateStore();
    if (typeof currentProfile !== "undefined") currentProfile = null;
    if (typeof window !== "undefined") window.currentProfile = null;
    if (typeof profAvatarBase64 !== "undefined") profAvatarBase64 = "";
    if (typeof window !== "undefined") window.profAvatarBase64 = "";
    if (typeof onLocalStudentSessionChanged === "function") onLocalStudentSessionChanged();
  }
}

function getProfileSafe() {
  if (typeof currentProfile !== "undefined" && currentProfile) return currentProfile;
  if (typeof window !== "undefined" && window.currentProfile) return window.currentProfile;
  return typeof currentProfile !== "undefined" ? currentProfile : null;
}

function setProfileSafe(val) {
  const id = getSessionUserSafe()?.id;
  const merged = id && val?.id === id ? applySavedProfileOverride(val) : null;
  if (typeof currentProfile !== "undefined") {
    currentProfile = merged;
  }
  if (typeof window !== "undefined") {
    window.currentProfile = merged;
  }
}

function saveLastProfilePatch(patchObj) {
  return writePersistedProfileOverride(patchObj);
}

function applySavedProfileOverride(profObj) {
  const patch = readPersistedProfileOverride();
  if (!profObj || typeof profObj !== "object") {
    return patch ? { ...patch } : profObj;
  }
  if (!patch || typeof patch !== "object") return profObj;
  if (patch.id && profObj.id && String(patch.id) !== String(profObj.id)) return profObj;

  const avatarFinal = patch.avatar_url || patch.avatar || profObj.avatar_url || profObj.avatar || "";
  const merged = {
    ...profObj,
    full_name: patch.full_name || profObj.full_name || profObj.fullName || "",
    fullName: patch.full_name || profObj.fullName || profObj.full_name || "",
    email: patch.email || profObj.email || "",
    username: patch.username || patch.email || profObj.username || "",
    stage: patch.stage !== undefined ? patch.stage : (profObj.stage || ""),
    bio: patch.bio !== undefined ? patch.bio : (profObj.bio || ""),
    university: patch.university || profObj.university || "",
    university_name: patch.university_name || patch.university || profObj.university_name || "",
    university_id: patch.university_id !== undefined ? patch.university_id : profObj.university_id,
    academic_email: patch.academic_email || profObj.academic_email || "",
    country_ar: patch.country_ar !== undefined ? patch.country_ar : (profObj.country_ar || ""),
    governorate_ar: patch.governorate_ar !== undefined ? patch.governorate_ar : (profObj.governorate_ar || ""),
    avatar_url: avatarFinal,
    avatar: avatarFinal
  };

  return merged;
}

function resolveEffectiveProfileData() {
  const sessionUser = getSessionUserSafe();
  const liveProfile = getProfileSafe();
  let profile = sessionUser?.id && liveProfile?.id === sessionUser.id ? liveProfile : null;

  if (profile) {
    profile = applySavedProfileOverride(profile);
    if (!profile.avatar_url && profile.avatar) {
      profile = { ...profile, avatar_url: profile.avatar };
    }
    setProfileSafe(profile);
  }

  return { sessionUser, profile };
}
function getEffectiveUserState() {
  const { sessionUser, profile } = resolveEffectiveProfileData();
  const isSuspended = Boolean(profile?.is_suspended || profile?.isSuspended || profile?.active === false || profile?.is_active === false);
  const isAuthenticated = Boolean(sessionUser?.id && profile?.id === sessionUser.id && !profile.profile_sync_failed && !isSuspended);
  const isOwner = Boolean(isAuthenticated && profile.role === "owner" && canonicalOwnerPresentationId === sessionUser.id);
  const roleMap = typeof ROLE_META === "object" && ROLE_META ? ROLE_META : {};
  const candidateRole = isOwner ? "owner" : (profile?.role === "owner" ? "student" : profile?.role);
  const roleKey = isAuthenticated && Object.hasOwn(roleMap, candidateRole) ? candidateRole : "student";

  const meta = roleMap[roleKey] || roleMap.contributor || roleMap.student || {
    label: isAuthenticated ? "عضو الفريق" : "الطالب",
    canEditContent: isAuthenticated,
    canManageDepts: isOwner,
    canReview: isOwner,
    canSuperAdmin: isOwner,
    canOwner: isOwner
  };

  return {
    user: sessionUser,
    profile,
    isAuthenticated,
    isSuspended,
    isOwner,
    roleKey,
    meta
  };
}

function isTeamOwner() {
  return Boolean(getEffectiveUserState().isOwner);
}

function isCurrentUserOwner() {
  return Boolean(getEffectiveUserState().isOwner);
}

function canSendGlobalBroadcast() {
  return Boolean(isCurrentUserOwner());
}

async function guardGlobalBroadcast() {
  if (!await verifyCanonicalOwnerSession()) {
    const msg = "إرسال الإشعارات العامة للجميع متاح لصاحب صلاحية المالك (Owner) فقط.";
    if (typeof showToast === "function") showToast(msg);
    else alert(msg);
    return false;
  }
  return true;
}

function hasPermission(permissionName) {
  const { isAuthenticated, isOwner, meta } = getEffectiveUserState();
  if (!isAuthenticated || !permissionName) return false;
  if (permissionName === "canBroadcast" || permissionName === "canOwner") {
    return isOwner;
  }
  if (permissionName === "canSuperAdmin") {
    return isOwner || Boolean(meta && meta.canSuperAdmin);
  }
  return Boolean(meta && meta[permissionName]);
}

function hasAnyRole(allowedRoles = []) {
  const { isAuthenticated, roleKey } = getEffectiveUserState();
  if (!isAuthenticated) return false;
  return Array.isArray(allowedRoles) && allowedRoles.includes(roleKey);
}

async function guardAction(permissionName, denyMessage = "لا تملك الصلاحية المطلوبة لتنفيذ هذا الإجراء.") {
  if (permissionName === "canBroadcast") {
    return await guardGlobalBroadcast();
  }
  if (!await verifyLiveSessionAndRole(permissionName)) {
    if (typeof showToast === "function") {
      showToast(denyMessage);
    } else {
      alert(denyMessage);
    }
    return false;
  }
  return true;
}

// Presentation hints are not authority. Recheck server canonical owner on each protected action.
async function verifyCanonicalOwnerSession(expectedUserId = null) {
  if (typeof sbClient === "undefined" || !sbClient?.auth || typeof sbClient.rpc !== "function") return null;
  try {
    const before = await sbClient.auth.getUser();
    const user = before.data?.user;
    if (before.error || !user?.id || (expectedUserId !== null && expectedUserId !== user.id)) return null;
    const verdict = await sbClient.rpc("biomedapp_is_current_user_owner");
    if (verdict.error || verdict.data !== true) return null;
    const after = await sbClient.auth.getUser();
    return !after.error && after.data?.user?.id === user.id ? user : null;
  } catch {
    return null;
  }
}

async function verifyLiveSessionAndRole(requiredFlag = "") {
  if (requiredFlag === "canBroadcast" || requiredFlag === "canOwner") return Boolean(await verifyCanonicalOwnerSession());
  if (typeof sbClient === "undefined" || !sbClient) return false;
  try {
    const { data: authData, error: authError } = await sbClient.auth.getUser();
    const activeUser = authData?.user;
    if (authError || !activeUser?.id) return false;
    const { data: freshProfile, error: profErr } = await sbClient.from("profiles").select("role, is_active, is_suspended").eq("id", activeUser.id).maybeSingle();
    if (profErr || !freshProfile || freshProfile.is_active === false || freshProfile.is_suspended === true) return false;
    const roleKey = freshProfile.role === "owner" && !await verifyCanonicalOwnerSession(activeUser.id)
      ? "student" : freshProfile.role;
    const roleMap = typeof ROLE_META === "object" && ROLE_META ? ROLE_META : {};
    const meta = roleMap[roleKey];
    if (!meta) return false;
    return requiredFlag ? Boolean(meta[requiredFlag]) : true;
  } catch (error) {
    console.warn("Live session permission check failed:", error?.message || error);
    return false;
  }
}

function showRedAlertBanner(messageText) {
  const cleanMsg = String(messageText || "").trim();
  const modalBody = document.querySelector("#accountModal .modal-body") || document.getElementById("accountModal");
  let banner = document.getElementById("authRedAlertBanner");

  if (!cleanMsg) {
    if (banner) banner.style.display = "none";
    return;
  }

  if (!banner && modalBody) {
    banner = document.createElement("div");
    banner.id = "authRedAlertBanner";
    banner.style.cssText = [
      "background:#fef2f2",
      "color:#b91c1c",
      "border:1px solid #ef4444",
      "border-radius:10px",
      "padding:10px 12px",
      "margin:10px 0",
      "font-size:13px",
      "font-weight:700",
      "line-height:1.5"
    ].join(";");
    modalBody.prepend(banner);
  }

  if (banner) {
    banner.textContent = "⚠️ " + cleanMsg;
    banner.style.display = "block";
  }
}

function showProfileSaveFeedback(msg, isError = false) {
  const profTab =
    document.getElementById("accTabProfile") ||
    document.getElementById("profileDetailsBox")?.parentElement ||
    document.querySelector("#accountModal .modal-body");
  let statusBox = document.getElementById("profileSaveStatusBanner");

  if (!statusBox && profTab) {
    statusBox = document.createElement("div");
    statusBox.id = "profileSaveStatusBanner";
    statusBox.style.cssText = [
      "border-radius:10px",
      "padding:10px 12px",
      "margin:10px 0",
      "font-size:0.86rem",
      "font-weight:800",
      "line-height:1.5"
    ].join(";");
    profTab.prepend(statusBox);
  }

  if (statusBox) {
    statusBox.style.background = isError ? "#fef2f2" : "#ecfdf5";
    statusBox.style.color = isError ? "#b91c1c" : "#047857";
    statusBox.style.border = isError ? "1px solid #ef4444" : "1px solid #10b981";
    statusBox.textContent = (isError ? "⚠️ " : "✅ ") + String(msg || "");
    statusBox.style.display = "block";
  }

  if (typeof showToast === "function") {
    showToast(msg);
  } else {
    alert(msg);
  }
}

function extractArabDomainFromEmail(email = "") {
  const clean = String(email || "").trim().toLowerCase();
  const atIdx = clean.indexOf("@");
  if (atIdx <= 0 || atIdx === clean.length - 1) return "";
  return clean.slice(atIdx + 1).trim();
}

function extractUniversityFromEmail(email = "") {
  const clean = String(email || "").trim().toLowerCase();
  const parts = clean.split("@");
  if (parts.length !== 2) return "";
  const domain = parts[1];

  if (UNIVERSITY_DOMAINS[domain]) {
    return UNIVERSITY_DOMAINS[domain];
  }

  for (const [dom, uniName] of Object.entries(UNIVERSITY_DOMAINS)) {
    if (domain.endsWith("." + dom)) return uniName;
  }

  if (domain.includes(".edu")) {
    const rootPart = domain.split(".edu")[0].split(".").pop() || "university";
    return `جامعة (${rootPart.toUpperCase()})`;
  }

  return "";
}

function getDetectedUniversityLabel(userObj, profileObj) {
  const effectiveProf = applySavedProfileOverride(profileObj);
  if (effectiveProf?.university_name) return String(effectiveProf.university_name).trim();
  if (effectiveProf?.university) return String(effectiveProf.university).trim();
  const mail = userObj?.email || effectiveProf?.email || effectiveProf?.username || effectiveProf?.academic_email || "";
  return extractUniversityFromEmail(mail);
}

function hasUniversityEmail(userOrEmail) {
  const sessionUser = getSessionUserSafe();
  const email = typeof userOrEmail === "string"
    ? userOrEmail
    : (userOrEmail?.email || sessionUser?.email || "");
  return Boolean(extractUniversityFromEmail(email));
}

// URL markers indicate a requested callback, never proof of a recovery session.
function hasRecoveryParamsInUrl() {
  const search = new URLSearchParams(window.location.search || "");
  const hash = new URLSearchParams((window.location.hash || "").replace(/^#/, ""));
  return search.get("type") === "recovery" || hash.get("type") === "recovery";
}
function clearRecoveryUrl() {
  if (!hasRecoveryParamsInUrl()) return;
  if (window.history?.replaceState) {
    window.history.replaceState(null, "", `${window.location.origin}${window.location.pathname}`);
  }
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

function isAllowedRoleKey(role) {
  return Boolean(role && typeof ROLE_META === "object" && Object.prototype.hasOwnProperty.call(ROLE_META, role));
}

function applyResetPasswordUiState() {
  const resetBox = document.getElementById("resetPasswordBox");
  const requestBox = document.getElementById("recoverEmailRequestBox");
  if (resetBox) resetBox.style.display = "block";
  if (requestBox) requestBox.style.display = "none";
}

function openResetPasswordScreen() {
  if (!authRecoveryGrant || recoveryVerifiedGrant !== authRecoveryGrant ||
      !isAuthSessionCurrent(authRecoveryGrant.revision, {id:authRecoveryGrant.userId})) return false;
  isPasswordRecoveryMode = true;
  openAccountModal("recover");
  applyResetPasswordUiState();
}

function syncMemberInLocalStores(userId, patch) {
  if (!patch || typeof patch !== "object") return;
  if (typeof loadStore === "function" && typeof saveLocalStore === "function") {
    const store = loadStore();
    if (store && Array.isArray(store.users)) {
      store.users = store.users.map((u) => {
        const sameId = userId && u.id && String(u.id) === String(userId);
        const sameMail = patch.email && u.email && String(u.email).toLowerCase() === String(patch.email).toLowerCase();
        return sameId || sameMail ? { ...u, ...patch } : u;
      });
      saveTeamMembersCache(store.users);
      saveLocalStore(store);
    }
  }
  if (typeof db === "object" && db && Array.isArray(db.users)) {
    db.users = db.users.map((u) => {
      const sameId = userId && u.id && String(u.id) === String(userId);
      const sameMail = patch.email && u.email && String(u.email).toLowerCase() === String(patch.email).toLowerCase();
      return sameId || sameMail ? { ...u, ...patch } : u;
    });
    saveTeamMembersCache(db.users);
    if (typeof saveLocal === "function") {
      try { saveLocal(); } catch (_) {}
    }
  }
} async function ensureUserProfile(user, extraFields) {
  const safeFallback = { id: user?.id || null, full_name: user?.user_metadata?.full_name || user?.email || "", email: user?.email || "", role: "student", is_active: false, is_suspended: false, profile_sync_failed: true };
  if (typeof sbClient === "undefined" || !sbClient?.auth || !user?.id) return safeFallback;
  try {
    const { data: authData, error: authError } = await sbClient.auth.getUser();
    const liveUser = authData?.user;
    if (authError || !liveUser?.id || liveUser.id !== user.id) throw authError || new Error("انتهت جلسة الدخول.");
    // The server Auth trigger provisions a student; clients never write profile roles or university identity.
    const { data: existing, error: fetchError } = await sbClient.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (fetchError || !existing || existing.id !== user.id || existing.is_active !== true || existing.is_suspended !== false) throw fetchError || new Error("Profile unavailable");
    const after = await sbClient.auth.getUser();
    if (after.error || after.data?.user?.id !== user.id) throw Error("Profile session changed");
    return {...existing, email:liveUser.email || ""};
  } catch (error) {
    console.error("Profile persistence failed:", error);
    if (typeof showToast === "function") showToast("تعذرت مزامنة الملف الشخصي مع الخادم. ستُقيّد الصلاحيات حتى نجاح المزامنة.", "error");
    return safeFallback;
  }
}
async function syncProfileWithArabUniversityRpc(payload = {}) {
  const sessionUser = getSessionUserSafe();
  const activeProf = getProfileSafe();
  if (!sessionUser?.id || typeof sbClient === "undefined" || !sbClient) {
    const message = "يرجى تسجيل الدخول والاتصال بالخادم قبل ربط الجامعة.";
    if (typeof showToast === "function") showToast(message);
    throw new Error(message);
  }

  const { data: authData, error: authError } = await sbClient.auth.getUser();
  const liveUser = authData?.user;
  if (authError || !liveUser?.id || liveUser.id !== sessionUser.id) {
    const message = "انتهت جلسة الدخول أو تعذر التحقق منها؛ لم تُحفظ بيانات الجامعة.";
    if (typeof showToast === "function") showToast(message);
    throw new Error(message);
  }

  const cleanEmail = String(payload.academic_email || payload.email ||
    document.getElementById("uniAcademicEmailInput")?.value ||
    document.getElementById("academicEmailInput")?.value || liveUser.email || "").trim().toLowerCase();
  const domain = extractArabDomainFromEmail(cleanEmail);
  if (!domain) throw new Error("يرجى إدخال بريد إلكتروني جامعي صحيح.");
  const uniNameInput = String(payload.university_name_ar || payload.university_name || payload.university ||
    document.getElementById("uniNameInput")?.value || document.getElementById("universityNameInput")?.value ||
    extractUniversityFromEmail(cleanEmail) || "").trim();
  const countryAr = String(payload.country_ar || payload.country || document.getElementById("uniCountryInput")?.value || "العراق").trim();
  const governorateAr = String(payload.governorate_ar || payload.governorate || document.getElementById("uniGovernorateInput")?.value || "").trim();

  let response;
  try {
    response = await sbClient.rpc("register_student_university", {
      p_user_id: liveUser.id,
      p_academic_email: cleanEmail,
      p_university_name_ar: uniNameInput,
      p_country_ar: countryAr,
      p_governorate_ar: governorateAr
    });
  } catch (error) {
    if (typeof showToast === "function") showToast("تعذر الاتصال بخادم تسجيل الجامعة؛ لم تُحفظ البيانات.");
    throw error;
  }
  if (response?.error) {
    if (typeof showToast === "function") showToast("تعذر ربط الجامعة: " + (response.error.message || "رفض الخادم العملية."));
    throw response.error;
  }

  const rawData = Array.isArray(response?.data) ? response.data[0] : response?.data;
  if (!rawData || typeof rawData !== "object" || !rawData.id || !rawData.name_ar) {
    const message = "لم يؤكد الخادم ربط الجامعة؛ لم تُحدّث البيانات المحلية.";
    if (typeof showToast === "function") showToast(message);
    throw new Error(message);
  }
  const rpcData = rawData;
  const uniName = rpcData.name_ar || uniNameInput;
  const uniPatch = {
    id: liveUser.id, university: uniName, university_name: uniName,
    university_id: rpcData.id || null, academic_email: cleanEmail,
    country_ar: countryAr, governorate_ar: governorateAr
  };
  saveLastProfilePatch(uniPatch);
  setProfileSafe({ ...(activeProf || {}), ...uniPatch });
  syncMemberInLocalStores(liveUser.id, uniPatch);
  if (typeof recordCloudActivity === "function") {
    try { await recordCloudActivity(`ربط الحساب بجامعة: ${uniName} (${countryAr} - ${governorateAr})`); } catch (_) {}
  }
  applyRolePermissions();
  renderProfileTab();
  if (typeof renderTeamHub === "function") renderTeamHub();
  return rpcData;
}

function skipGuestTeamJoin() {
  try {
    localStorage.setItem(GUEST_JOIN_SKIPPED_KEY, "1");
  } catch (_) {}
  const overlay = document.getElementById("guestTeamJoinOverlay");
  if (overlay) overlay.style.display = "none";
  if (typeof renderNewUserRedAlertBanner === "function") renderNewUserRedAlertBanner();
}

function openGuestTeamJoinModal() {
  const overlay = document.getElementById("guestTeamJoinOverlay");
  if (overlay) overlay.style.display = "flex";
}

// Supabase may hold its session lock while notifying listeners. Only capture
// state synchronously there; all SDK/DOM hydration runs after the callback.
let authEventRevision = 0;
let authSessionRevision = 0;
let authObserved = false;
let authObservedUser = null;
let authObservedSessionKey = null;
let authAppliedRevision = -1;
let authProfileWork = null;
// Recovery authorization is ephemeral, bound to the SDK event and the exact
// server-verified Auth session. A URL or an existing signed-in account never grants it.
let authRecoveryGrant = null;
let recoveryVerifiedGrant = null;
function recoverySessionClaims(session) {
  const token = typeof session?.access_token === "string" ? session.access_token : "";
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const claims = JSON.parse(atob(part.replace(/-/g,"+").replace(/_/g,"/")));
    return typeof claims.session_id === "string" && claims.sub === session?.user?.id
      ? claims : null;
  } catch (_) { return null; }
}
function recoverySessionFingerprint(session) {
  return recoverySessionClaims(session)?.session_id || null;
}
function authSessionContextKey(session) {
  const claims=recoverySessionClaims(session);
  // Parsed claims are used only to invalidate previous UI scope; server verification
  // remains necessary to grant any owner capability.
  return claims ? JSON.stringify([claims.session_id, claims.aal||null]) : null;
}
function clearRecoveryAuthorization() {
  authRecoveryGrant = null;
  recoveryVerifiedGrant = null;
  isPasswordRecoveryMode = false;
  const p=document.getElementById("newRecoveredPasswordInput"), c=document.getElementById("confirmRecoveredPasswordInput");
  if (p) p.value=""; if (c) c.value="";
  const reset = document.getElementById("resetPasswordBox");
  const request = document.getElementById("recoverEmailRequestBox");
  if (reset) reset.style.display = "none";
  if (request) request.style.display = "block";
}
async function verifyRecoveryAuthorization() {
  const grant = authRecoveryGrant;
  if (!grant || !isAuthSessionCurrent(grant.revision,{id:grant.userId}) || !sbClient?.auth) return null;
  const sessionResult = await sbClient.auth.getSession();
  const session = sessionResult.data?.session;
  if (sessionResult.error || recoverySessionFingerprint(session) !== grant.sessionId || session?.user?.id !== grant.userId) {
    if (authRecoveryGrant === grant) recoveryVerifiedGrant = null;
    return null;
  }
  const token = session.access_token;
  const result = await sbClient.auth.getUser(token);
  if (result.error || result.data?.user?.id !== grant.userId || authRecoveryGrant !== grant ||
      !isAuthSessionCurrent(grant.revision,{id:grant.userId})) return null;
  const latest = await sbClient.auth.getSession();
  if (latest.error || latest.data?.session?.user?.id !== grant.userId ||
      recoverySessionFingerprint(latest.data?.session) !== grant.sessionId || authRecoveryGrant !== grant) return null;
  recoveryVerifiedGrant = grant;
  return {grant, token};
}
async function openVerifiedRecoveryScreen() {
  try {
    if (!await verifyRecoveryAuthorization()) { clearRecoveryAuthorization(); clearRecoveryUrl(); return false; }
    openResetPasswordScreen();
    clearRecoveryUrl();
    return true;
  } catch (_) { clearRecoveryAuthorization(); clearRecoveryUrl(); return false; }
}

function observeAuthUser(user, signedOut = false, sessionKey = undefined) {
  const sessionChanged = sessionKey !== undefined && sessionKey !== authObservedSessionKey;
  if (!authObserved || signedOut || sessionChanged || (authObservedUser?.id || null) !== (user?.id || null)) {
    authSessionRevision++;
    clearRecoveryAuthorization();
    authProfileWork = null;
    canonicalOwnerPresentationId = null;
  }
  authObserved = true;
  authObservedUser = user || null;
  if (!user) authObservedSessionKey=null;
  else if (sessionKey!==undefined) authObservedSessionKey=sessionKey;
  return authSessionRevision;
}

function isAuthSessionCurrent(revision, user) {
  return revision === authSessionRevision && (authObservedUser?.id || null) === (user?.id || null);
}

function applyObservedAuthUser(revision, user) {
  if (!isAuthSessionCurrent(revision, user)) return false;
  if (authAppliedRevision !== revision) {
    authAppliedRevision = revision;
    setProfileSafe(null);
    if (typeof resetLegacyPrivateStore === "function") resetLegacyPrivateStore();
  }
  setSessionUserSafe(user);
  return true;
}

async function loadObservedAuthProfile(revision, user) {
  if (!isAuthSessionCurrent(revision, user) || !user?.id) return null;
  if (authProfileWork?.revision === revision) return authProfileWork.promise;
  const work = { revision };
  work.promise = Promise.resolve().then(() => {
    if (!isAuthSessionCurrent(revision, user)) return null;
    return ensureUserProfile(user);
  }).then(async profile => {
    if (!isAuthSessionCurrent(revision, user)) return null;
    const verified = profile?.id === user.id && profile.role === "owner" && profile.is_active === true && profile.is_suspended === false
      ? await verifyCanonicalOwnerSession(user.id) : null;
    if (!isAuthSessionCurrent(revision, user)) return null;
    canonicalOwnerPresentationId = verified?.id === user.id ? user.id : null;
    return profile;
  })
    .finally(() => { if (authProfileWork === work) authProfileWork = null; });
  authProfileWork = work;
  return work.promise;
}

function onDeferredAuthStateChange(event, session) {
  const eventRevision = ++authEventRevision;
  const user = event === "SIGNED_OUT" ? null : session?.user || null;
  const revision = observeAuthUser(user, event === "SIGNED_OUT", authSessionContextKey(session));
  const fingerprint = recoverySessionFingerprint(session);
  if (event === "PASSWORD_RECOVERY" && user?.id && fingerprint) {
    authRecoveryGrant = { revision, userId:user.id, sessionId:fingerprint };
  } else if (authRecoveryGrant && (!user?.id || authRecoveryGrant.userId !== user.id || authRecoveryGrant.sessionId !== fingerprint)) {
    clearRecoveryAuthorization();
  }
  setTimeout(async () => {
    if (eventRevision !== authEventRevision || !applyObservedAuthUser(revision, user)) return;
    if (!user) {
      restoreTeamMembersIfMissing();
    } else {
      const overlay = document.getElementById("guestTeamJoinOverlay");
      if (overlay) overlay.style.display = "none";
      try {
        const profile = await loadObservedAuthProfile(revision, user);
        if (eventRevision !== authEventRevision || !isAuthSessionCurrent(revision, user)) return;
        if (profile) setProfileSafe(profile);
      } catch (error) {
        if (eventRevision !== authEventRevision || !isAuthSessionCurrent(revision, user)) return;
        console.warn("ensureUserProfile (auth change) failed:", error?.message);
      }
    }
    if (event !== "SIGNED_OUT" && authRecoveryGrant?.revision === revision &&
        await openVerifiedRecoveryScreen()) return;
    if (user && window.BiomedSignup?.routeConfirmedUniversity?.(user)) return;
    applyRolePermissions();
    renderProfileTab();
    if (user && typeof renderTeamHub === "function") {
      try { renderTeamHub(); } catch (_) {}
    }
  }, 0);
}

async function initAuthSession() {
  clearPersistedProfileOverride();
  restoreTeamMembersIfMissing();

  if (typeof sbClient === "undefined" || !sbClient) {
    applyRolePermissions();
    renderProfileTab();
    return;
  }

  const recoveryFromUrl = hasRecoveryParamsInUrl();
  const before = authEventRevision;
  try {
    sbClient.auth.onAuthStateChange(onDeferredAuthStateChange);
    const { data, error } = await sbClient.auth.getSession();
    if (error) {
      console.warn("getSession error:", error.message);
      applyRolePermissions();
      renderProfileTab();
      return;
    }

    const currentEvent = authEventRevision;
    // A real event may have superseded the startup snapshot while it was awaited.
    const sessionUser = currentEvent === before ? data?.session?.user || null : authObservedUser;
    const revision = observeAuthUser(sessionUser,false,currentEvent===before ? authSessionContextKey(data?.session) : authObservedSessionKey);
    if (!applyObservedAuthUser(revision, sessionUser)) return;

    if (sessionUser) {
      try {
        const profile = await loadObservedAuthProfile(revision, sessionUser);
        if (!isAuthSessionCurrent(revision, sessionUser)) return;
        if (profile) setProfileSafe(profile);
      } catch (error) {
        if (!isAuthSessionCurrent(revision, sessionUser)) return;
        console.warn("ensureUserProfile failed:", error?.message);
      }
    }

    applyRolePermissions();
    renderProfileTab();

    if (authRecoveryGrant?.revision === revision && await openVerifiedRecoveryScreen()) return;
    // Invalid or incomplete recovery links must not turn a normal login into a password-reset flow.
    if (recoveryFromUrl) {
      clearRecoveryUrl();
      if (typeof showToast === "function") showToast("لم تثبت جلسة استعادة صالحة. اطلب رابطاً جديداً من صفحة الحساب.", "error");
    }
    if (sessionUser && window.BiomedSignup?.routeConfirmedUniversity?.(sessionUser)) {
      return;
    } else if (!sessionUser) {
      let skipped = false;
      try {
        skipped = localStorage.getItem(GUEST_JOIN_SKIPPED_KEY) === "1";
      } catch (_) {}
      const overlay = document.getElementById("guestTeamJoinOverlay");
      if (overlay && !skipped) {
        overlay.style.display = "flex";
        if (typeof renderNewUserRedAlertBanner === "function") renderNewUserRedAlertBanner();
      }
    }
  } catch (error) {
    console.warn("initAuthSession error:", error?.message);
    applyRolePermissions();
    renderProfileTab();
  }
}

function isValidAvatarSrc(src) {
  if (!src || typeof src !== "string") return false;
  const clean = src.trim();
  return clean.startsWith("data:image/") || /^https?:\/\//i.test(clean) || clean.startsWith("blob:") || clean.startsWith("./") || clean.startsWith("/");
}

function renderAvatarBadge(el, profileObj) {
  if (!el) return;
  const { sessionUser, profile } = resolveEffectiveProfileData();
  const effective = applySavedProfileOverride(profileObj || profile) || {};
  const name =
    effective?.full_name ||
    effective?.fullName ||
    sessionUser?.user_metadata?.full_name ||
    sessionUser?.email ||
    effective?.email ||
    "ط";
  const avatar = effective?.avatar_url || effective?.avatar || "";

  if (isValidAvatarSrc(avatar)) {
    el.innerHTML = `<img src="${escapeText(avatar)}" alt="${escapeText(name)}" style="width:100%; height:100%; border-radius:50%; object-fit:cover; display:block;" />`;
  } else {
    el.textContent = String(name).trim().charAt(0) || "ط";
  }
}

function renderProfileTab() {
  try {
    const { sessionUser, profile } = resolveEffectiveProfileData();
    const effective = applySavedProfileOverride(profile || {}) || {};
    const user = sessionUser || {};
    const fullName = String(effective.full_name || effective.fullName || user.user_metadata?.full_name || user.email || "الطالب");
    const email = String(user.email || effective.email || "");
    const { isAuthenticated, isOwner, meta } = getEffectiveUserState();
    const roleLabel = isOwner ? "المالك" : (meta?.label || String(effective.role || "الطالب") || "الطالب");
    const details = document.getElementById("profileDetailsBox");
    if (details) {
      details.textContent = isAuthenticated && sessionUser?.id ? `الحساب: ${fullName} • الرتبة: ${roleLabel}` : "لم تسجل الدخول. يمكنك تسجيل الدخول أو إنشاء حساب للانضمام إلى الموسوعة.";
    }
    const values = {
      profNameInput: fullName,
      profEmailInput: email,
      profStageInput: String(effective.stage || effective.specialty || ""),
      profBioInput: String(effective.bio || "")
    };
    for (const [id, value] of Object.entries(values)) {
      const field = document.getElementById(id);
      if (field && document.activeElement !== field) field.value = value;
    }
    const roleLabelEl = document.getElementById("modalActiveRoleLabel");
    if (roleLabelEl) roleLabelEl.textContent = isAuthenticated && sessionUser?.id ? roleLabel : "زائر";
    const roleDesc = document.getElementById("modalActiveRoleDesc");
    if (roleDesc) roleDesc.textContent = isAuthenticated && sessionUser?.id ? "تُحدد صلاحيات الحساب وفق بيانات الجلسة وسياسات الخادم." : "سجّل الدخول للوصول إلى ملفك ومزامنة بياناتك.";
    const avatar = document.getElementById("profAvatarPreview");
    if (avatar) renderAvatarBadge(avatar, effective);
    const save = document.getElementById("saveProfileSubmitBtn");
    if (save) save.disabled = !isAuthenticated;
  } catch (error) {
    console.warn("renderProfileTab error:", error?.message || error);
  }
}

function applyRolePermissions() {
  try {
    const { sessionUser, profile } = resolveEffectiveProfileData();
    const { isAuthenticated: active, isOwner, roleKey: rKey, meta } = getEffectiveUserState();
    const showSessionRole = Boolean(active && sessionUser?.id);

    if (profile) {
      setProfileSafe(profile);
    }
    restoreTeamMembersIfMissing();

    const isUniUser = Boolean(
      active && (hasUniversityEmail(sessionUser?.email || profile?.email) || getDetectedUniversityLabel(sessionUser, profile))
    );
    const detectedUni = active ? getDetectedUniversityLabel(sessionUser, profile) : "";

    document.body.classList.toggle("is-logged-in", active);
    document.body.classList.toggle("is-owner", isOwner);
    const memberShortcut = document.getElementById("owner-member-shortcut");
    if (memberShortcut) memberShortcut.hidden = !isOwner;
    document.body.classList.toggle("is-team-owner", isOwner);
    document.body.classList.toggle("can-edit-content", Boolean(meta.canEditContent));
    document.body.classList.toggle("can-manage-depts", Boolean(meta.canManageDepts));
    document.body.classList.toggle("can-review", Boolean(meta.canReview));
    document.body.classList.toggle("can-super-admin", Boolean(meta.canSuperAdmin || isOwner));
    document.body.classList.toggle("can-broadcast", isOwner);
    document.body.classList.toggle("has-uni-email", isUniUser);

    ["requestRankBtn", "drawerRequestRankBtn", "profileRequestRankBtn"].forEach((btnId) => {
      const b = document.getElementById(btnId);
      if (b) { b.hidden = true; b.style.display = "none"; } // superseded by the guarded rank links in the account
    });

    document.querySelectorAll(".owner-only-team-edit").forEach((el) => {
      el.style.display = isOwner ? "block" : "none";
    });

    const uniBadge = document.getElementById("userUniversityBadge");
    if (uniBadge) {
      uniBadge.textContent = detectedUni || "";
      uniBadge.style.display = detectedUni ? "inline-flex" : "none";
    }

    const headerUniBadge = document.getElementById("headerUniBadge");
    const headerUniText = document.getElementById("headerUniText");
    if (headerUniBadge && headerUniText) {
      headerUniText.textContent = detectedUni || "";
      headerUniBadge.style.display = detectedUni ? "inline-flex" : "none";
    }

    const effectiveProfile = profile || readPersistedProfileOverride() || null;

    renderAvatarBadge(document.getElementById("homeUserAvatar"), effectiveProfile);
    renderAvatarBadge(document.getElementById("welcomeUserAvatar"), effectiveProfile);

    const labelName =
      effectiveProfile?.full_name ||
      effectiveProfile?.fullName ||
      sessionUser?.user_metadata?.full_name ||
      sessionUser?.email ||
      effectiveProfile?.email ||
      "الطالب";

    const badge = document.getElementById("currentRoleBadge");
    if (badge) {
      badge.textContent = showSessionRole ? `${labelName} • ${isOwner ? "المالك (Owner)" : meta.label}` : "الحساب: زائر";
    }

    const drawerRole = document.getElementById("drawerRoleName");
    if (drawerRole) {
      drawerRole.textContent = showSessionRole ? `${labelName} (${isOwner ? "المالك (Owner)" : meta.label})` : "زائر";
    }

    if (!meta.canEditContent && typeof editingItemId !== "undefined") editingItemId = null;
    if (typeof renderSmartWelcome === "function") renderSmartWelcome();
    if (typeof renderNewUserRedAlertBanner === "function") renderNewUserRedAlertBanner();
    if (
      typeof activeDeptKey !== "undefined" &&
      typeof activeItemId !== "undefined" &&
      activeDeptKey &&
      activeItemId &&
      typeof renderItemDetail === "function"
    ) {
      renderItemDetail(activeDeptKey, activeItemId);
    }
    if (isPasswordRecoveryMode) {
      applyResetPasswordUiState();
    }
  } catch (e) {
    console.warn("applyRolePermissions error:", e?.message);
    document.body.classList.add("is-logged-in");
  }
}

function handleAvatarPick(e, mode) {
  const ownerId = getSessionUserSafe()?.id;
  const startedAt = authSessionRevision;
  if (mode !== "reg" && !ownerId) return;
  const file = e.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    showRedAlertBanner("يرجى اختيار ملف صورة صالح.");
    alert("يرجى اختيار ملف صورة صالح.");
    return;
  }
  if (file.size > 3 * 1024 * 1024) {
    showRedAlertBanner("حجم الصورة كبير جداً (الحد الأقصى 3 ميغابايت).");
    alert("حجم الصورة كبير جداً (الحد الأقصى 3 ميغابايت).");
    return;
  }

  showRedAlertBanner("");
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 160;
      c.height = 160;
      c.getContext("2d").drawImage(img, 0, 0, 160, 160);
      const dataUrl = c.toDataURL("image/jpeg", 0.72);
      if (mode === "reg") {
        if (typeof regAvatarBase64 !== "undefined") regAvatarBase64 = dataUrl;
        const el = document.getElementById("regAvatarPreview");
        if (el) el.textContent = "تم تجهيز الصورة الشخصية";
      } else {
        if (getSessionUserSafe()?.id !== ownerId || authSessionRevision !== startedAt) return;
        if (typeof profAvatarBase64 !== "undefined") profAvatarBase64 = dataUrl;
        if (typeof window !== "undefined") window.profAvatarBase64 = dataUrl;

        const el = document.getElementById("profAvatarPreview");
        if (el) el.textContent = "تم تجهيز الصورة الجديدة (اضغط حفظ الملف الشخصي لتثبيتها)";

        const liveThumb = document.getElementById("profileLiveAvatarThumb");
        if (liveThumb) {
          liveThumb.innerHTML = `<img src="${escapeText(dataUrl)}" alt="" style="width:100%; height:100%; border-radius:50%; object-fit:cover; display:block;"/>`;
        }
        applyRolePermissions();
      }
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function openAccountModal(defaultTab) {
  if(defaultTab==="register"&&getSessionUserSafe()?.id){openVerifiedAccountLogin();return;}
  if(defaultTab==="login"||defaultTab==="profile"){openVerifiedAccountLogin();return;}
  if (typeof closeBox === "function") closeBox("drawerBackdrop");
  const { sessionUser, profile } = resolveEffectiveProfileData();
  const { isAuthenticated: active, isOwner, meta } = getEffectiveUserState();
  const showSessionRole = Boolean(active && sessionUser?.id);
  const displayName = profile?.full_name || sessionUser?.user_metadata?.full_name || sessionUser?.email || profile?.email || "العضو";
  const roleTitle = isOwner ? "المالك (Owner)" : meta.label;

  const roleLabelEl = document.getElementById("modalActiveRoleLabel");
  const roleDescEl = document.getElementById("modalActiveRoleDesc");
  if (roleLabelEl) roleLabelEl.textContent = showSessionRole ? `${displayName} (${roleTitle})` : "زائر";
  if (roleDescEl) roleDescEl.textContent = showSessionRole ? (meta.desc || "") :
    (typeof sbClient !== "undefined" && sbClient
      ? "أنت تتصفح دون حساب. سجّل الدخول لمتابعة ملفك ومزامنة بياناتك."
      : "هذه معاينة خاصة للتصفّح؛ تسجيل الدخول الحقيقي غير متصل هنا.");

  const targetTab = defaultTab === "profile" && !showSessionRole
    ? "login"
    : (defaultTab || (showSessionRole ? "profile" : "login"));
  if(targetTab==="login"||targetTab==="profile"){openVerifiedAccountLogin();return;}
  switchAccountTab(targetTab);
  document.getElementById("accountModal")?.classList.add("open");
  showRedAlertBanner("");
  if (targetTab === "profile") renderProfileTab();
}

function switchAccountTab(tab) {
  if(tab==="register"&&getSessionUserSafe()?.id){openVerifiedAccountLogin();return;}
  if(tab==="login"||tab==="profile"){openVerifiedAccountLogin();return;}
  if(tab==="register")window.BiomedSignup?.choose("");
  ["login", "register", "recover", "profile"].forEach((t) => {
    const div = document.getElementById("accTab" + t.charAt(0).toUpperCase() + t.slice(1));
    const btn = document.getElementById("tabBtn" + t.charAt(0).toUpperCase() + t.slice(1));
    if (div) div.style.display = t === tab ? "block" : "none";
    if (btn) btn.classList.toggle("active", t === tab);
  });
  if (tab === "profile") renderProfileTab();
}

// Use the protected account route for every password login. It verifies the current
// user and its own profile through the scoped server RPC; no legacy sign-out on
// failed hydration and no credentials are transferred in URLs or local preferences.
function openVerifiedAccountLogin() {
  const pw=document.getElementById("loginPasswordInput");
  if(pw)pw.value="";
  window.location.assign("./account.html");
}
async function loginWithAccount() {
  openVerifiedAccountLogin();
}

async function registerNewAccount() {
  if(getSessionUserSafe()?.id){openVerifiedAccountLogin();return;}
  const mode=window.BiomedSignup;
  if(!mode?.selected()){mode?.feedback("اختر نوع الحساب أولاً.","Choose an account type first.");return;}
  const fullName = (document.getElementById("regFullNameInput")?.value || "").trim();
  const email = (document.getElementById("regUsernameInput")?.value || "").trim();
  const stage = (document.getElementById("regStageInput")?.value || "").trim();
  const password = document.getElementById("regPasswordInput")?.value || "";
  const bio = (document.getElementById("regBioInput")?.value || "").trim();

  if (fullName.length < 2 || fullName.length > 100 || !isValidEmail(email) || email.length > 254 || password.length < 6 || password.length > 1024) {
    mode.feedback("أدخل اسماً وبريداً صحيحين وكلمة مرور لا تقل عن 6 أحرف.","Enter a valid name, email, and password of at least six characters.");return;
  }
  if(!mode.validate(email))return;
  if (typeof sbClient === "undefined" || !sbClient) {
    showRedAlertBanner("خدمة قاعدة البيانات السحابية غير متاحة.");
    alert("خدمة قاعدة البيانات السحابية غير متاحة.");
    return;
  }

  if(!mode.begin())return;
  try {
  // Do not create a second account while an existing stored session is active.
  const saved=await sbClient.auth.getSession();
  if(saved.error)throw Error("Session status unavailable");
  if(saved.data?.session?.user?.id||getSessionUserSafe()?.id){openVerifiedAccountLogin();return;}
  if(!mode.reserve()){mode.feedback("انتظر قبل إرسال طلب بريد آخر.","Wait before requesting another email.");return;}
  mode.feedback("جارٍ إرسال طلب إنشاء الحساب…","Submitting account registration…");
  const { data, error } = await sbClient.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, ...(mode.selected()==='university'?{biomed_onboarding:'university-v1'}:{}) }, emailRedirectTo: `${window.location.origin}${window.location.pathname}` }
  });
  if (error) {
    if(error.status===429||["over_email_send_rate_limit","over_request_rate_limit"].includes(error.code)){mode.feedback("بلغت حد طلبات البريد. افحص أحدث رسالة، وانتظر دقيقة ونصف على الأقل أو مدة أطول إذا بقي الحد. استخدم إعادة إرسال رابط التفعيل من صفحة تسجيل الدخول، ولا تُنشئ الحساب نفسه مرة أخرى.","Email request limit reached. Check the latest message and wait at least 90 seconds or longer if the limit persists. Use resend on the sign-in page instead of registering the same account again.");return;}
    mode.feedback("تعذّر إرسال طلب إنشاء الحساب. راجع المدخلات أو جرّب بعد قليل.","Could not submit registration. Check your details or try again later.");
    return;
  }

  if (data.user && data.session) {
    showRedAlertBanner("");
    setSessionUserSafe(data.user);
    const overlay = document.getElementById("guestTeamJoinOverlay");
    if (overlay) overlay.style.display = "none";
    const avatarVal = typeof regAvatarBase64 !== "undefined" ? regAvatarBase64 : "";
    const prof = await ensureUserProfile(data.user, { fullName, stage, bio, avatar: avatarVal });
    if (prof?.profile_sync_failed) {
      await sbClient.auth.signOut({scope:"local"});
      setSessionUserSafe(null);
      setProfileSafe(null);
      applyRolePermissions();
      renderProfileTab();
      if (typeof closeBox === "function") closeBox("accountModal");
      showToast("تم إنشاء الحساب، لكن تعذرت مزامنة ملفه مع الخادم؛ أعد المحاولة بعد التحقق من الاتصال.");
      return;
    }
    setProfileSafe(prof);
    if (typeof regAvatarBase64 !== "undefined") regAvatarBase64 = "";
    restoreTeamMembersIfMissing();
    applyRolePermissions();
    renderProfileTab();
    if (typeof renderTeamHub === "function") {
      try { renderTeamHub(); } catch (_) {}
    }
    if (typeof recordCloudActivity === "function") {
      try { await recordCloudActivity(`تسجيل حساب جديد للعضو: ${fullName}`); } catch (_) {}
    }
    if (typeof closeBox === "function") closeBox("accountModal");
    showToast("تم إنشاء الحساب وتسجيل الدخول بنجاح");
    if(mode.selected()==='university'&&data.user?.email_confirmed_at)window.location.assign('./account.html#university-entry');
  } else {
    mode.markPending();
    mode.feedback(mode.selected()==="university"?"إذا وصلك رابط التأكيد على بريد الجامعة، افتحه ثم سجّل الدخول؛ يفتح مسار «جامعتي وفريقي» لتقديم طلب توثيق الانتساب.":"إذا وصلك رابط التأكيد على بريدك، افتحه ثم سجّل الدخول إلى حسابك.",mode.selected()==="university"?"If you receive a confirmation link at your university email, open it and sign in; My university and team opens to request affiliation verification.":"If you receive a confirmation link at your email address, open it and sign in.");
    showToast("بانتظار تأكيد البريد. افتح أحدث رسالة تأكيد (أو افحص البريد غير المرغوب فيه). إذا لم تصلك، افتح تسجيل الدخول واضغط إعادة إرسال رابط التفعيل.");
  }
  } catch {
    mode.feedback("تعذّر تأكيد الاتصال بخدمة الحساب الآن. أعد المحاولة لاحقاً ولا تعِد التسجيل إن وصلك بريد تأكيد.","Could not verify the account service. Try again later, and do not register again if you already received a confirmation email.");
  } finally {
    const input=document.getElementById("regPasswordInput");if(input)input.value="";mode.end();
  }
}

function passwordRecoveryFeedback(message) {
  showRedAlertBanner(message);
  alert(message);
}

let recoveryEmailBusy=false;
const recoveryMailGuard=window.BiomedMailGuard;
function updateRecoveryMailUi(){
  const b=document.getElementById("recSendRequest"), wait=recoveryMailGuard?.remaining("recovery")||0, note=document.getElementById("recRequestCooldown");
  if(b)b.disabled=recoveryEmailBusy||wait>0||!recoveryMailGuard;
  if(note){note.hidden=!wait;note.textContent=document.documentElement.lang?.startsWith("en")?"Wait at least 90 seconds after the last password recovery request.":"انتظر دقيقة ونصف على الأقل بعد آخر طلب استعادة.";}
}
function recoveryRequestFeedback(ar,en){
  const out=document.getElementById("recRequestStatus");if(!out)return;
  out.dataset.ar=ar;out.dataset.en=en;out.textContent=document.documentElement.lang?.startsWith("en")?en:ar;
}
recoveryMailGuard?.subscribe(updateRecoveryMailUi);
window.addEventListener("biomed-language-change",()=>{updateRecoveryMailUi();const out=document.getElementById("recRequestStatus");if(out?.dataset.ar)recoveryRequestFeedback(out.dataset.ar,out.dataset.en);});
updateRecoveryMailUi();
async function recoverAccountPassword() {
  const email=(document.getElementById("recUsernameInput")?.value||"").trim();
  if(recoveryEmailBusy)return;
  if(!isValidEmail(email)||email.length>254){recoveryRequestFeedback("يرجى إدخال بريد إلكتروني صحيح.","Enter a valid email address.");return;}
  if(typeof sbClient==="undefined"||!sbClient||!recoveryMailGuard){recoveryRequestFeedback("استعادة كلمة المرور غير متاحة الآن.","Password recovery is unavailable now.");return;}
  if(!recoveryMailGuard.begin("recovery")){recoveryRequestFeedback("انتظر قبل إعادة طلب الاستعادة.","Wait before requesting password recovery again.");return;}
  recoveryEmailBusy=true;updateRecoveryMailUi();
  recoveryRequestFeedback("جارٍ طلب إرسال رابط الاستعادة…","Requesting a password reset link…");
  const cleanRedirectUrl=window.location.origin+window.location.pathname;
  try{
    const {error}=await sbClient.auth.resetPasswordForEmail(email,{redirectTo:cleanRedirectUrl});
    if(error){if(error.status===429||["over_email_send_rate_limit","over_request_rate_limit"].includes(error.code)){recoveryRequestFeedback("بلغت حد طلبات البريد. انتظر دقيقة ونصف على الأقل أو مدة أطول إذا بقي الحد.","Email request limit reached. Wait at least 90 seconds or longer if the limit persists.");return;}throw error;}
    recoveryRequestFeedback("استُلم الطلب. إذا كان البريد مسجلاً، افحص أحدث رسالة استعادة والبريد غير المرغوب فيه. قبول الطلب لا يثبت وصول الرسالة.","Request accepted. If the email is registered, check the latest reset email and spam folder. Acceptance does not prove delivery.");
  }catch{recoveryRequestFeedback("تعذر تأكيد طلب الاستعادة الآن. افحص بريدك ثم جرّب لاحقاً؛ لا تكرر الطلب مباشرة.","Could not confirm the recovery request. Check your email and try later; do not immediately repeat the request.");}
  finally{recoveryEmailBusy=false;updateRecoveryMailUi();}
}

async function updateRecoveredPassword() {
  const passEl = document.getElementById("newRecoveredPasswordInput");
  const confirmEl = document.getElementById("confirmRecoveredPasswordInput");
  const newPassword = passEl?.value || "";
  const confirmPassword = confirmEl?.value || "";

  if (!newPassword.trim() || newPassword.length < 6) {
    passwordRecoveryFeedback("يرجى إدخال كلمة مرور جديدة لا تقل عن 6 أحرف.");
    return;
  }
  if (newPassword !== confirmPassword) {
    passwordRecoveryFeedback("كلمة المرور وتأكيدها غير متطابقين.");
    return;
  }
  if (typeof sbClient === "undefined" || !sbClient) {
    passwordRecoveryFeedback("استعادة كلمة المرور غير متاحة في المعاينة غير المتصلة.");
    return;
  }
  const sessionUser = getSessionUserSafe();
  const revision = authSessionRevision;
  const grant = authRecoveryGrant;
  const stillCurrent = () => Boolean(sessionUser?.id && isPasswordRecoveryMode && grant &&
    authRecoveryGrant === grant && grant.userId === sessionUser.id &&
    isAuthSessionCurrent(revision, sessionUser) && getSessionUserSafe()?.id === sessionUser.id);
  if (!stillCurrent()) {
    passwordRecoveryFeedback("جلسة الاستعادة غير متاحة. افتح رابط استعادة صالحاً من بريدك.");
    return;
  }
  try {
    const verified = await verifyRecoveryAuthorization();
    if (!verified || verified.grant !== grant || !stillCurrent()) {
      clearRecoveryAuthorization();
      passwordRecoveryFeedback("انتهت جلسة الاستعادة أو تغيرت. افتح رابطاً جديداً من بريدك.");
      return;
    }
    // Bind the mutation to this verified bearer, not to an SDK session that
    // another tab could switch between the verification and the mutation.
    const url = new URL("/auth/v1/user", SUPABASE_URL);
    if (url.protocol !== "https:") throw Error("Invalid Auth host");
    const response = await fetch(url.href, {
      method:"PUT", headers:{apikey:SUPABASE_ANON_KEY, Authorization:"Bearer "+verified.token, "Content-Type":"application/json"},
      body:JSON.stringify({password:newPassword}), credentials:"omit", redirect:"error"
    });
    if (!stillCurrent()) return;
    if (!response.ok) throw Error("Password update rejected");
    const data = {user:await response.json()};
    if (!stillCurrent() || data?.user?.id !== sessionUser.id) throw Error();
    try {
      const profile = await loadObservedAuthProfile(revision, data.user);
      if (!stillCurrent()) return;
      if (profile) setProfileSafe(profile);
    } catch {
      if (!stillCurrent()) return;
    }
    setSessionUserSafe(data.user);
    showRedAlertBanner("");
    if (passEl) passEl.value = "";
    if (confirmEl) confirmEl.value = "";
    clearRecoveryAuthorization();

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `${window.location.origin}${window.location.pathname}`);
    }
    const resetBox = document.getElementById("resetPasswordBox");
    const requestBox = document.getElementById("recoverEmailRequestBox");
    if (resetBox) resetBox.style.display = "none";
    if (requestBox) requestBox.style.display = "block";
    restoreTeamMembersIfMissing();
    applyRolePermissions();
    renderProfileTab();
    if (typeof closeBox === "function") closeBox("accountModal");
    showToast("تأكد تحديث كلمة المرور لحسابك الحالي.");
  } catch {
    if (stillCurrent()) passwordRecoveryFeedback("تعذّر تأكيد تحديث كلمة المرور. تحقق من رابط الاستعادة ثم أعد المحاولة.");
    if (!stillCurrent()) { if (passEl) passEl.value=""; if (confirmEl) confirmEl.value=""; }
  }
}
