/* UI-only localization; user note, profile and team values are never translated. */
(() => {
 'use strict';
 const pairs = {
 "جامعتي وفريقي — تسجيل الانتساب":"My university and team — affiliation",
 "طلب رتبة جامعية":"Request a university rank",
 "التسجيل بالبريد الجامعي لا يمنح عضوية أو رتبة تلقائياً. اختر جامعتك ووافق على الطلب، ثم انتظر التوثيق من الإدارة.":"University email registration does not automatically grant membership or rank. Choose your university, consent, and await verification by the administration.",
 "ابدأ أو حدّث انتسابي الجامعي":"Start or refresh university affiliation",
 "اعرض خيارات فريق جامعتي":"View my university team options",
 "بعد توثيق انتسابك يمكنك طلب ترشيح السفارة. تعيين قائد الفريق ونائبه من اختصاص السفير بعد اعتماد الفريق.":"After affiliation verification you may apply for ambassador nomination. The ambassador appoints the team leader and deputy after team approval.",
 "طلب رتبة جامعية (ترشيح السفير)":"Request a university rank (ambassador nomination)",
 "سجّل دخولك أولاً لتتابع تسجيل انتسابك الجامعي وطلب رتبتك.":"Sign in first to continue university affiliation and rank applications.",
 "مسار البحث الخاص":"Private research workflow",
 "١. التحقق من الأهلية، ٢. موافقة المعالجة والرفع للحجر، ٣. حالة الفحص؛ لكل خطوة إذن مستقل من الخادم.":"1. Check eligibility, 2. Consent and quarantine upload, 3. Scan status; each step has separate server authorization.",
 "سجل العضوية المباشر":"Direct membership record",
 "التجربة الطلابية • تسجيل الدخول بالحساب المؤكد. الرفع للطالب المستوفي للأهلية فقط، إلى الحجر الخاص دون فتح الملفات أو نشرها.": "Student pilot • Sign in with your confirmed account. Only eligible students may upload to private quarantine; files cannot be opened or published.",
 "أدوات الجامعة حسب صلاحية الحساب المؤكد. الطالب المستوفي للأهلية والموافقة يتحقق من إتاحة الرفع للحجر الخاص؛ ربط الملفات وإقرارات الملكية والنشر تبقى متوقفة.": "University tools are scoped to confirmed accounts. Eligible consenting students check availability for private quarantine upload; file links, ownership attestations and publication remain closed.",
 "إنشاء حساب طالب": "Create student account",
 "ليس لدي حساب — اختر طريقة التسجيل": "No account? Choose how to register",
 "حساب المشاركة بالموسوعة": "Encyclopedia participation account",
 "بدون حاجة إلى بريد جامعي": "No university email required",
 "حساب جامعي للمشاركة بالفريق": "University account for team participation",
 "بالبريد الجامعي الرسمي": "Use your official university email",
 "مساحة المحتوى والإدارة حسب الرتبة": "Content and administration by rank",
 "نتائج تدريبي": "My training results",
 "أدوات الجامعة والشهادات ورفع الأبحاث متوقفة مؤقتاً في هذه التجربة. حسابك ونتائج التدريب متاحان.": "University tools, certificates and research uploads are temporarily closed in this trial. Your account and training results are available.",
 "الدخول للحسابات المهيأة في بيئة ما قبل الإطلاق. التسجيل العام غير مفتوح من هذه الصفحة. استخدم حساباً مخصّصاً لهذه البيئة.": "Sign in with an account configured for the pre-launch environment. Public registration is unavailable on this page. Use an account designated for this environment.",
 "استعادة كلمة المرور": "Recover password",
 "جارٍ التحقق من خادم التحديات…": "Verifying with the challenges server…",
 "لم يتأكد الحفظ من الخادم. حدّث الحالة أولاً قبل إعادة المحاولة.": "The server did not confirm the save. Refresh the status before trying again.",
 "إدارة التحديات غير متاحة لهذا الحساب أو لم تُفعَّل خدمة الإعداد بعد.": "Challenge management is unavailable for this account, or the setup service is not enabled yet.",
 "تحقّق الخادم من صلاحية المالك.": "The server verified owner authorization.",
 "تحقق من الاسم ورتّب التسجيل والتسليم والتحكيم وموعد الإعلان.": "Check the name and put registration, submission, judging, and announcement dates in order.",
 "حدّد تواريخ ضمن حدود الموسم الحالية وبداية تسجيل مستقبلية.": "Keep the dates within the current season and start registration at a future time.",
 "يوجد تحدٍّ بالاسم نفسه وبداية التحكيم نفسها في سجل الخادم. لم يُرسل طلب جديد.": "The server already lists a challenge with the same name and judging start time. No new request was sent.",
 "تأكد حفظ إعداد التحدّي من الخادم.": "The server confirmed that the challenge settings were saved.",
 "هذا المحكّم معيّن بالفعل. لم يُرسل طلب جديد.": "This judge is already assigned. No new request was sent.",
 "تأكد تعيين المحكّم من الخادم.": "The server confirmed the judge assignment.",
 "تغيّر الاختيار. اقرأ سجل الفريق أو الموسم المحدد من جديد.": "Selection changed. Reload the selected team or season.",
 "جاري التحقق من خادم الحساب…": "Verifying with the account server…",
 "جارٍ التحقق من خادم الحساب…": "Verifying with the account server…",
 "قُرئت خيارات العضوية من الخادم.": "Membership options loaded from the server.",
 "قُرئت حالة عضويتك من الخادم.": "Your membership status was read from the server.",
 "قُرئت عضوية الفريق من الخادم.": "Team membership was read from the server.",
 "ما عندك طلب عضوية بهذا الموسم.": "You have no membership request for this season.",
 "ظهر طلب العضوية في سجلك الخاص.": "Your membership request appears in your private record.",
 "تأكد إعداد عدد الأعضاء من الخادم.": "Team size settings confirmed by the server.",
 "المنصب مسجّل بالفعل في هذا الفريق.": "This role is already filled on this team.",
 "لم يتأكد السماح بترشيح هذا العضو.": "Nomination permission for this member could not be confirmed.",
 "تأكد قرار العضوية من سجل الفريق.": "Membership decision confirmed in the team record.",
 "تعذّر تأكيد حالة العضوية. حدّث القائمة قبل إعادة المحاولة.": "Could not confirm membership status. Refresh before retrying.",
 "الحد الأدنى من ٢ إلى ٣٠، والأعلى من الحد الأدنى إلى ٥٠.": "Minimum: 2–30. Maximum: at least the minimum and no more than 50.",
 "بانتظار الموافقة": "Pending approval",
 "عضو مقبول": "Accepted member",
 "طلب مرفوض": "Request rejected",
 "قائد الفريق": "Team leader",
 "نائب القائد": "Deputy leader",
 "نائب قائد الفريق": "Deputy team leader",
 "عضو في الفريق": "Team member",
 "الأعضاء المؤهلون:": "Eligible members:",
 "قبول": "Approve",
 "رفض": "Reject",
 "ترشيح قائد": "Nominate leader",
 "ترشيح نائب": "Nominate deputy",
 "جاري إرسال الترشيح والتحقق من سجله…": "Submitting your nomination and checking the record…",
 "ظهر الترشيح في سجلك الخاص. الموافقة ليست فورية.": "Your nomination is in your private record. Approval is not immediate.",
 "هذا ترشيحك من سجل الحساب الخاص.": "This is your nomination from your private account record.",
 "لم يظهر تأكيد للترشيح. زر التحديث يقرأ سجلك فقط ولا يكرر الإرسال.": "The nomination was not confirmed. Refresh reads your record without resubmitting.",
 "تقدر ترسل ترشيحك الخاص بعد الموافقة.": "You can submit your private nomination after consenting.",
 "ماكو انتساب جامعي مثبّت على حسابك. راجع إدارة الموسوعة لتوثيقه.": "No verified university affiliation is on this account. Ask the encyclopedia administration to verify it.",
 "تعذّر تأكيد حالة الترشيح من الخادم. لا يوجد حفظ محلي.": "The server could not confirm your nomination status. Nothing is saved locally.",
 "الجامعة المثبتة:": "Verified university:",
 "حالة الترشيح:": "Nomination status:",
 "حالة التكليف:": "Appointment status:",
 "انتهاء التكليف:": "Appointment expires:",
 "قيد المراجعة": "Under review",
 "تم التكليف": "Appointed",
 "مقبول": "Accepted",
 "غير مقبول": "Not accepted",
 "مسحوب": "Withdrawn",
 "نشط": "Active",
 "مُلغى": "Revoked",
 "منتهي": "Expired",
 "مسجّل على الخادم": "Recorded on the server",
 "تعذّر تأكيد سجل فريقك. قد تكون الخدمة غير مفعّلة؛ حدّث الحالة لاحقاً.": "Could not confirm your team record. The service may be unavailable; refresh later.",
 "جارٍ تأكيد إكمال المهمة…": "Confirming task completion…",
 "أكّد الخادم إكمال المهمة.": "The server confirmed task completion.",
 "تعذّر تأكيد الإكمال. حدّث الحالة أولاً حتى تتأكد من سجل المهمة.": "Completion could not be confirmed. Refresh the task record first.",
 "جارٍ قراءة مهامك…": "Loading your tasks…",
 "مكتملة": "Complete",
 "قيد الإنجاز": "In progress",
 "إكمال المهمة": "Complete task",
 "الموعد:": "Due:",
 "لا توجد مهام مسندة إليك في هذا الفريق.": "No tasks are assigned to you on this team.",
 "تعذّر قراءة مهامك من الخادم.": "Could not read your tasks from the server.",
 "لم يؤكّد الخادم وجود عضوية لهذا الموسم.": "The server did not confirm membership for this season.",
 "طلب انضمامك بانتظار الموافقة.": "Your request to join is pending.",
 "طلب انضمامك مرفوض.": "Your request to join was rejected.",
 "عضويتك مقبولة كما أكدها الخادم.": "Your membership was confirmed by the server.",
 "لم يُظهر الخادم عضوية أو طلب انضمام لحسابك.": "The server found no membership or join request for your account.",
 "اختر عرض فريقي لقراءة سجلك بهذا الموسم.": "Choose Show My Team to view your record for this season.",
 "حساب الموسوعة | BIOMEDAPP": "Encyclopedia Account | BIOMEDAPP",
 "العودة إلى الموسوعة": "Back to the encyclopedia",
 "حساب الموسوعة": "Encyclopedia Account",
 "الدخول للحسابات المهيأة في بيئة ما قبل الإطلاق. التسجيل العام واستعادة كلمة المرور غير مفتوحين من هذه الصفحة. استخدم حساباً مخصّصاً لهذه البيئة.": "Sign in with an account configured for the pre-launch environment. Public registration and password recovery are unavailable on this page. Use an account designated for this environment.",
 "سجّل الدخول حتى تعرض ملفك.": "Sign in to view your profile.",
 "جارٍ فتح حسابك المحفوظ…": "Opening your saved account…",
 "الاتصال بطيء. جارٍ التحقق من جلستك، لا حاجة لإدخال البريد من جديد.": "Connection is slow. Still verifying your session; no need to enter your email again.",
 "تعذر تأكيد الجلسة المحفوظة الآن. استعدها دون إعادة إدخال الرمز أو اختر حساباً آخر.": "Could not verify your saved session yet. Retry it without entering your password again or choose another account.",
 "استعادة جلستي المحفوظة": "Restore my saved session",
 "تسجيل الدخول بحساب آخر": "Sign in with another account",
 "تسجيل الدخول": "Sign in",
 "البريد الإلكتروني": "Email address",
 "كلمة المرور": "Password",
 "سجّل الدخول": "Sign in",
 "ملفي الشخصي": "My profile",
 "حقيبتي": "My toolkit",
 "جامعتي وفريقي": "My university and team",
 "التحديات": "Challenges",
 "لوحة أدوات الحساب": "Account tools",
 "تظهر الاختصارات بعد تأكيد الخادم لإتاحة الأدوات. ميزات الاختبار منفصلة عن هذه اللوحة.": "Shortcuts appear after the server confirms access. Test features are separate from this dashboard.",
 "أدواتي وفريقي": "My tools and team",
 "حقيبتي الشخصية": "My personal toolkit",
 "عضويتي الجامعية": "My university membership",
 "مهامي المسندة": "My assigned tasks",
 "أدوار الجامعة": "University roles",
 "مسودة فريق الجامعة": "University team draft",
 "فريقي كسفير": "My team as ambassador",
 "إسناد مهام الفريق": "Assign team tasks",
 "تحكيم المشاريع المؤهلة": "Judge eligible projects",
 "إدارة المالك": "Owner administration",
 "إدارة سفراء الجامعات": "Manage university ambassadors",
 "إدارة المواسم": "Manage seasons",
 "حدود عدد أعضاء الفرق": "Team membership limits",
 "إعداد التحديات والتحكيم": "Challenge and judging setup",
 "بياناتي الدراسية وصورتي": "My academic details and photo",
 "المرحلة والتخصص معلومات شخصية وليست إثباتاً للانتساب أو الرتبة. صورتك تظهر في ملف حسابك الخاص.": "Stage and specialty are personal details, not verified affiliation or rank. Your photo is displayed in your private account.",
 "المرحلة الدراسية": "Academic year",
 "التخصص": "Specialty",
 "اختيار أفتار": "Choose an avatar",
 "رفع صورة شخصية": "Choose profile photo",
 "JPG أو PNG أو WebP حتى 3 ميغابايت. تُصغّر الصورة وتُحفظ بعد الضغط على الحفظ.": "JPG, PNG or WebP up to 3 MB. The image is resized and stored after Save.",
 "الاسم الظاهر": "Display name",
 "النبذة": "Bio",
 "احفظ الملف الشخصي": "Save profile",
 "تحقّق من الحفظ": "Verify save",
 "حقيبة الطالب": "Student toolkit",
 "فتح حقيبتي": "Open my toolkit",
 "ملاحظاتي ومفضّلاتي": "My notes and favorites",
 "ملاحظة جديدة": "New note",
 "أضف الملاحظة للمسودة": "Add note to draft",
 "قسم مفضّل": "Favorite section",
 "اختر القسم": "Choose a section",
 "أضف القسم للمفضّلة": "Add section to favorites",
 "احفظ الملاحظات والمفضّلات": "Save notes and favorites",
 "تحقّق من آخر حفظ": "Verify last save",
 "تجاهل المسودة وحمّل النسخة الأحدث": "Discard draft and load latest version",
 "كن سفير جامعتك": "Become your university ambassador",
 "الترشيح يتطلب انتساباً مثبتاً. طلبك لا ينشئ صفحة عامة ولا ينشر اسمك أو بياناتك. التكليف بعد مراجعة.": "Nomination requires verified affiliation. Your request does not create a public page or publish your name or data. Appointment requires review.",
 "سجّل الدخول حتى تعرض ترشيحك.": "Sign in to view your nomination.",
 "أوافق على إرسال ترشيحي الخاص إلى الإدارة للمراجعة.": "I agree to submit my private nomination to the administration for review.",
 "إرسال الترشيح": "Submit nomination",
 "تحديث حالة الترشيح": "Refresh nomination status",
 "مواسم الجامعات والفرق": "University seasons and teams",
 "عرض المواسم والفرق يتطلب حساباً مؤكداً.": "Viewing seasons and teams requires a verified account.",
 "تحديث المواسم والفرق": "Refresh seasons and teams",
 "المواسم": "Seasons",
 "فرقي": "My teams",
 "الموسم": "Season",
 "اسم الفريق": "Team name",
 "أرسل مسودة الفريق": "Submit team draft",
 "إدارة المواسم للمالك": "Owner season management",
 "عنوان الموسم": "Season title",
 "بداية الموسم (توقيت جهازك)": "Season start (device time)",
 "نهاية التسجيل (توقيت جهازك)": "Registration closes (device time)",
 "إنشاء الموسم": "Create season",
 "فرق للمراجعة": "Teams awaiting review",
 "إدارة سفراء الجامعات للمالك": "Owner ambassador management",
 "هذه مراجعة خاصة. تحقق من الانتساب خارج الموسوعة أولاً، ولا تدخل أسماء أو مستندات أو معلومات شخصية في مرجع التحقق.": "This is a private review. Verify affiliation outside the encyclopedia first. Do not enter names, documents or personal data in the verification reference.",
 "معرّف حساب المرشّح": "Nominee account ID",
 "معرّف الجامعة المسجّلة": "Registered university ID",
 "رمز تحقق داخلي غير شخصي": "Nonpersonal internal verification reference",
 "تحققت من الانتساب خارج الموسوعة.": "I verified affiliation outside the encyclopedia.",
 "توثيق الانتساب": "Record verified affiliation",
 "الترشيحات بانتظار القرار": "Nominations awaiting a decision",
 "تحديث القائمة": "Refresh list",
 "عضوية فرق الجامعات": "University team membership",
 "سجّل الدخول حتى تعرض عضويتك.": "Sign in to view your membership.",
 "تحديث خيارات العضوية": "Refresh membership options",
 "فرق جامعتك المتاحة": "Available teams at your university",
 "طلب الانضمام": "Request to join",
 "فريقي الجامعي": "My university team",
 "يعرض سجلّك الخاص لهذا الموسم فقط. لا يعرض بيانات بقية الأعضاء.": "Shows only your own record for this season. Other members' personal data is not displayed.",
 "مواسمي الجامعية": "My university seasons",
 "عرض فريقي": "View my team",
 "الفريق": "Team",
 "دورك": "Your role",
 "المهام المسندة إليّ": "Tasks assigned to me",
 "إسناد مهمة لأحد أعضاء الفريق": "Assign a task to a team member",
 "عضو الفريق": "Team member",
 "عنوان المهمة": "Task title",
 "موعد التسليم بتوقيت جهازك": "Deadline in your device time",
 "إسناد المهمة": "Assign task",
 "متابعة مهام الفريق": "Track team tasks",
 "حدّث سجل المهام": "Refresh task log",
 "عرض سجل الفريق": "View team roster",
 "عدد أعضاء الفرق للمالك": "Owner team-size settings",
 "الحد الأدنى": "Minimum",
 "الحد الأقصى": "Maximum",
 "حفظ حدود الأعضاء": "Save membership limits",
 "تحديات الجامعات": "University challenges",
 "سجّل الدخول وتحقق من إتاحة التحديات لحسابك.": "Sign in and check whether challenges are available to your account.",
 "تحديث حالة التحديات": "Refresh challenge status",
 "تحقّق من إيداع الملخص": "Verify summary submission",
 "تحقّق من تسجيل التقييم": "Verify score submission",
 "معايير التقييم من ١٠٠": "Assessment criteria out of 100",
 "الابتكار: ٢٥": "Innovation: 25",
 "الدقة: ٢٥": "Accuracy: 25",
 "التنفيذ الهندسي: ٢٠": "Engineering implementation: 20",
 "المراجع: ١٥": "References: 15",
 "العرض: ١٠": "Presentation: 10",
 "الالتزام بالموعد: ٥": "On-time submission: 5",
 "التحدي": "Challenge",
 "سجّل فريقي في التحدي": "Register my team",
 "ملخص المشروع (لا تدرج بيانات شخصية)": "Project summary (do not include personal data)",
 "أرسل الملخص النهائي": "Submit final summary",
 "اعرض المشاريع المخصصة": "View assigned projects",
 "المشروع": "Project",
 "الدرجة حسب المعيار": "Score by criterion",
 "سجّل الدرجة النهائية": "Submit final score",
 "إعداد تحديات الجامعات": "University challenge setup",
 "أدوات الإعداد تتطلب تحقق الخادم من حساب المالك.": "Setup tools require the server to verify the owner account.",
 "تحقّق من إتاحة إدارة التحديات": "Check challenge-management access",
 "إعداد تحدٍّ": "Set up a challenge",
 "اسم التحدي": "Challenge name",
 "الأوقات بتوقيت جهازك، وتُرسل إلى الخادم بالتوقيت العالمي.": "Times use your device time zone and are sent to the server in UTC.",
 "بداية التسجيل": "Registration opens",
 "نهاية التسجيل": "Registration closes",
 "نهاية التسليم": "Submission closes",
 "بداية التحكيم": "Judging opens",
 "نهاية التحكيم": "Judging closes",
 "أقرب وقت مسموح لإعلان النتائج (لا ينشرها تلقائياً)": "Earliest permitted results announcement (does not publish automatically)",
 "احفظ إعداد التحدّي": "Save challenge setup",
 "تعيين محكّم": "Appoint a judge",
 "محكّم مؤهل من سجل الخادم": "Eligible judge from server records",
 "عيّن المحكّم": "Appoint judge",
 "مسوّدة الترتيب للمالك": "Owner standings draft",
 "مراجعة خاصة بعد انتهاء التحكيم، لا تنشر النتائج ولا تمنح جوائز.": "Private review after judging ends. Does not publish results or award prizes.",
 "تحميل التحديات للمراجعة": "Load challenges for review",
 "اعرض المسوّدة": "View draft",
 "سجّل الخروج": "Sign out",
 "أقسام حسابي / My account sections": "My account sections",
 "الملاحظات المحفوظة": "Saved notes",
 "الأقسام المفضّلة": "Favorite sections",
 "حالة ترتيب مشروعات التحدي": "Challenge project standings",
 "جلسة مؤكدة في بيئة المعاينة": "Verified session in the preview environment",
 "خدمة الحساب غير مهيأة لهذا الإصدار.": "Account service is not configured for this release.",
 "خدمة الحساب غير مهيأة لهذه المعاينة.": "Account service is not configured for this preview.",
 "قُرئ ملفك من الخادم.": "Your profile was retrieved from the server.",
 "تعذّر تسجيل الدخول أو تأكيد ملف الحساب.": "Could not sign in or verify the account profile.",
 "تحقّق من طول الاسم والنبذة.": "Check your name and bio length.",
 "جارٍ حفظ الملف والتحقق منه…": "Saving and verifying your profile…",
 "تأكد حفظ ملفك بقراءته من الخادم.": "Profile save confirmed by reading it back from the server.",
 "تعذّر تأكيد الحفظ. تحقّق من النتيجة قبل ما ترسل التعديل مرة ثانية.": "Could not confirm the save. Check the result before submitting again.",
 "تعذّر تأكيد جلسة الحساب. لم يُرسل التعديل.": "Could not verify the session. Your changes were not sent.",
 "جارٍ قراءة الحالة من الخادم دون إعادة الحفظ…": "Reading server state without resubmitting…",
 "تأكد حفظ التعديل السابق. التغييرات اللي كتبتها بعده باقية بالمسودة وما انحفظت.": "The previous edit was saved. Your newer changes remain in the unsaved draft.",
 "الملف المقروء من الخادم لا يطابق التعديل. مسودتك باقية؛ راجعها قبل الحفظ من جديد.": "The server profile does not match your edit. Your draft remains; review it before saving again.",
 "تعذّر التحقق من الحفظ. المسودة باقية، والحفظ ما أُعيد تلقائياً.": "Could not verify the save. Your draft remains and the save was not retried automatically.",
 "أُزيلت بيانات الجلسة من الصفحة.": "Session data was removed from this page.",
 "تم تسجيل الخروج.": "Signed out.",
 "أُزيلت الجلسة من الصفحة؛ لم يؤكد الخادم تسجيل الخروج.": "Session cleared from this page; the server did not confirm sign-out.",
 "ملاحظات ومفضّلات خاصة بحسابك. المحتوى المحفوظ على هذا الجهاز ما ينتقل تلقائياً.": "Private notes and favorites for your account. Content stored only on this device is not transferred automatically.",
 "قُرئت حقيبة حسابك من الخادم.": "Your toolkit was retrieved from the server.",
 "ما قدرنا نفتح الحقيبة من الخادم. المحتوى المحلي ما تغيّر.": "Could not open your toolkit from the server. Local content is unchanged.",
 "أدخل نص الملاحظة، بحد أقصى ٨٠ ملاحظة.": "Enter a note. Maximum 80 notes.",
 "تحقّق من طول الملاحظات واحذف الملاحظات الفارغة قبل الحفظ.": "Check note lengths and remove empty notes before saving.",
 "تحقّق حفظ الحقيبة بقراءتها من الخادم.": "Toolkit save confirmed by reading it back from the server.",
 "انحفظت نسخة أحدث على جهاز آخر. انسخ تعديلاتك قبل تحميل النسخة الأحدث.": "A newer version was saved elsewhere. Copy your edits before loading it.",
 "ما تأكد الحفظ. افحص آخر نسخة من الخادم بدون إعادة إرسال التعديلات.": "Save not confirmed. Check the latest server version without resubmitting edits.",
 "تعذّر تأكيد الجلسة؛ ما أرسلنا تعديلاتك.": "Could not confirm the session; your edits were not sent.",
 "تأكد الحفظ من الخادم من دون إعادة إرسال التعديلات.": "Save confirmed from the server without resubmitting edits.",
 "التعديلات مو موجودة على الخادم. تقدر تحاول الحفظ مرة ثانية.": "Your edits are not on the server. You can try saving again.",
 "الخادم عليه نسخة مختلفة. انسخ تعديلاتك قبل تحميل النسخة الأحدث.": "The server has a different version. Copy your edits before loading the latest.",
 "ما أمكن تأكيد النسخة الحالية من الخادم.": "Could not verify the current server version."
};
 const key='biomedapp-interface-language-v1';
 const toggle=document.createElement('button');
 toggle.type='button';toggle.className='biomed-lab-language';toggle.id='oa-language';
 const host=document.querySelector('header');if(!host)return;
 host.append(toggle);
 const norm=s=>String(s).trim().replace(/\s+/gu,' ');
 const labels=[...document.querySelectorAll('[data-account-label]')].map(node=>({node,ar:node.textContent}));
 const title=document.title;
 const back=document.getElementById('oa-back'),backText=back?.querySelector('[data-account-back-label]');
 function localizeBack(){
  if(!back||!backText)return;
  const university=back.dataset.destination==='university';
  const study=back.dataset.destination==='study';
  const label=english?(study?'Back to Student Toolkit':university?'Back to Universities':'Back to the encyclopedia'):(study?'العودة إلى حقيبة الطالب':university?'العودة إلى قسم الجامعات':'العودة إلى الموسوعة');
  backText.textContent=label;back.setAttribute('aria-label',label);
 }
 const aria=[...document.querySelectorAll('[aria-label]')].map(node=>({node,ar:node.getAttribute('aria-label')})).filter(x=>Object.hasOwn(pairs,norm(x.ar)));
 const statuses=[...document.querySelectorAll('[role=status],#oa-signed')];
 const runtimeRoots=[...document.querySelectorAll('#atm-roster,#amt-task-list,#amb-state')];
 const duty=document.getElementById('amt-duty'), rosterMeta=document.getElementById('atm-roster-meta'), mineStatus=document.getElementById('atm-mine-status');
 for(const node of [duty,rosterMeta,mineStatus])if(node&&!statuses.includes(node))statuses.push(node);
 const runtimeSelector='[data-account-runtime]';
 const statusState=new WeakMap();
 let english=false;
 try{english=localStorage.getItem(key)==='en'}catch{}
 function status(node){
  const raw=node.textContent,state=statusState.get(node);
  const ar=state?.shown===raw?state.ar:raw;
  let translated=pairs[norm(ar)];
  if(!translated&&node===rosterMeta){
   const meta=norm(ar).match(/^الأعضاء المؤهلون: (\d+) · الحد الأدنى (\d+) · الحد الأقصى (\d+)$/u);
   if(meta)translated='Eligible members: '+meta[1]+' · Minimum '+meta[2]+' · Maximum '+meta[3];
  }
  if(!translated&&node===mineStatus){
   const parts=norm(ar).split(' · ');
   if(parts.every(x=>Object.hasOwn(pairs,x)))translated=parts.map(x=>pairs[x]).join(' · ');
  }
  const shown=english?(translated??ar):ar;
  statusState.set(node,{ar,shown});
  if(raw!==shown)node.textContent=shown;
  const taskTitle=node.getAttribute?.('data-account-task-title');
  if(taskTitle!==null&&taskTitle!==undefined)node.setAttribute('aria-label',(english?'Complete task: ':'إكمال المهمة: ')+taskTitle);
 }
 function apply(){
  document.documentElement.lang=english?'en':'ar-IQ';
  document.documentElement.dir=english?'ltr':'rtl';
  document.title=english?(pairs[norm(title)]??title):title;
  toggle.textContent=english?'عربي':'English';toggle.lang=english?'ar':'en';
  for(const {node,ar} of labels)node.textContent=english?(pairs[norm(ar)]??ar):ar;
  for(const {node,ar} of aria)node.setAttribute('aria-label',english?(pairs[norm(ar)]??ar):ar);
  statuses.forEach(status);runtimeRoots.forEach(root=>root.querySelectorAll(runtimeSelector).forEach(status));localizeBack();
  if(typeof window.dispatchEvent==='function'&&typeof Event==='function')window.dispatchEvent(new Event('biomed:account-language'));
 }
 back?.addEventListener('biomed:account-return',localizeBack);
 toggle.addEventListener('click',()=>{english=!english;try{localStorage.setItem(key,english?'en':'ar')}catch{}apply()});
 window.addEventListener('pageshow',()=>{try{const en=localStorage.getItem(key)==='en';if(en!==english){english=en;apply()}}catch{}});
 const observer=new MutationObserver(records=>{
  for(const node of statuses)if(records.some(x=>node===x.target||node.contains(x.target)))status(node);
  for(const root of runtimeRoots)if(records.some(x=>root===x.target||root.contains(x.target)))root.querySelectorAll(runtimeSelector).forEach(status);
 });
 for(const node of [...statuses,...runtimeRoots])observer.observe(node,{childList:true,subtree:true,characterData:true});
 apply();
})();
