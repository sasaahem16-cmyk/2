/* =====================================================================
   ملف الملفات — هنا بتضيف الملفات والروابط اللي تظهر في المربعات.

   1) ارفع الملف داخل فولدر الصفحة:
        files/survey/   files/pdf/   files/presentation/   files/project/
   2) انسخ واحد من الأمثلة تحت وحطه جوه القايمة بتاعة الصفحة
      (وشيل علامة // من قدامه).

   ملف محلي:
     { file: "files/pdf/دليل-الطوارئ.pdf",
       title: { ar: "دليل الطوارئ", en: "Emergency guide" },
       desc:  { ar: "دليل مختصر للإسعافات الأولية.", en: "A short first-aid guide." } },

   رابط خارجي (Google Form / Drive / يوتيوب):
     { href: "https://forms.gle/xxxxxxxx",
       title: { ar: "استبيان الوعي بالمخاطر", en: "Risk awareness survey" },
       desc:  { ar: "اضغط للإجابة على الأسئلة.", en: "Click to answer the questions." },
       label: { ar: "فتح الاستبيان", en: "Open survey" },   // اختياري: نص الزرار
       badge: "FORM" },                                      // اختياري: الكلمة اللي في المربع

   ملحوظات:
   - title و desc اختياريين. لو مفيش title بيتاخد اسم الملف.
   - ممكن تكتب title كنص عادي: title: "دليل الطوارئ"
   - الصور (png/jpg/webp) بتظهر كمعاينة داخل المربع.
   - لو القايمة فاضية بتظهر رسالة "أضف المحتوى هنا".
   ===================================================================== */

window.SITE_FILES = {
  survey: [
    // { href: "https://forms.gle/xxxxxxxx", title: { ar: "الاستبيان", en: "Survey" }, label: { ar: "فتح الاستبيان", en: "Open survey" }, badge: "FORM" },
  ],

  pdf: [
    // { file: "files/pdf/guide.pdf", title: { ar: "دليل الطوارئ", en: "Emergency guide" } },
  ],

  presentation: [
    // { file: "files/presentation/presentation.pptx", title: { ar: "عرض المشروع", en: "Project presentation" } },
  ],

  project: [
    { file: "files/project/fire-safety.png", title: { ar: "السلامة من الحريق", en: "Fire safety" }, desc: { ar: "اعرف مخارج الطوارئ ومكان طفاية الحريق.", en: "Know your exits and where the extinguisher is." } },
    { file: "files/project/first-aid.png", title: { ar: "الإسعافات الأولية", en: "First aid" }, desc: { ar: "حقيبة بسيطة قد تنقذ حياة.", en: "A simple kit that can save a life." } },
    { file: "files/project/evacuation.png", title: { ar: "خطة الإخلاء", en: "Evacuation plan" }, desc: { ar: "اتبع علامات الخروج بهدوء ونظام.", en: "Follow exit signs calmly and in order." } },
    { file: "files/project/emergency-kit.png", title: { ar: "حقيبة الطوارئ", en: "Emergency kit" }, desc: { ar: "ماء وكشاف وراديو وأدوية أساسية.", en: "Water, flashlight, radio and essential medicine." } },
    { file: "files/project/call-for-help.png", title: { ar: "اطلب المساعدة", en: "Call for help" }, desc: { ar: "122 الشرطة · 123 الإسعاف · 180 المطافئ", en: "122 Police · 123 Ambulance · 180 Fire" } },
    { file: "files/project/response-team.png", title: { ar: "فريق الاستجابة", en: "Response team" }, desc: { ar: "الإسعاف والمطافئ والشرطة يعملون معًا.", en: "Ambulance, fire and police working together." } },
  ],
};
