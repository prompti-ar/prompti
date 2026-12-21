/* قسم: ops */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "ops-written-procedure",
  "section": "ops",
  "title_ar": "دليل تشغيل مكتوب لعملية متكررة",
  "title_en": "A written procedure for a repeat task",
  "desc_ar": "أي شغل بيكبر بيموت لو صاحبه الوحيد عارف يعمله. ده يكتب العملية خطوة خطوة لحد جديد ينفذها.",
  "desc_en": "Work dies when only one person can do it. This writes the process so a newcomer can run it.",
  "tags_ar": [
    "عمليات",
    "إجراء",
    "تشغيل",
    "فريق"
  ],
  "tags_en": [
    "operations",
    "sop",
    "procedure",
    "team"
  ],
  "ar": "أنت بتكتب إجراء تشغيل لعملية متكررة.\nالعملية: [وصف العملية]\nمين هينفذها: [الشخص أو الفريق]\nكل قد إيه: [التكرار]\nالأدوات المستخدمة: [الأدوات]\n\nاكتب الإجراء في:\n- الهدف من العملية ومتى تتنفذ.\n- الخطوات مرقمة، وكل خطوة تبدأ بفعل، ومكتوب جنبها مين ينفذها وقد إيه وقتها.\n- نقاط القرار: لو حصل كذا اعمل كذا.\n- الأخطاء الشائعة وإزاي تتجنب.\n- قايمة تحقق نهائية قبل التسليم.\n- مقياس إن العملية اتنفذت صح.\n\nاكتبه بشكل يخلي حد جديد ينفذه من غير ما يسأل حد. كل خطوة لازم تكون قابلة للتنفيذ مش وصف عام.",
  "en": "You are writing a procedure for a repeated task.\nProcess: [DESCRIPTION]\nWho runs it: [PERSON OR TEAM]\nHow often: [FREQUENCY]\nTools used: [TOOLS]\n\nWrite the procedure with:\n- The purpose and when it runs.\n- Numbered steps, each starting with a verb, with the owner and the time it takes beside it.\n- Decision points: if this happens, do that.\n- Common mistakes and how to avoid them.\n- A final checklist before handover.\n- A measure that shows it was done right.\n\nWrite it so a new person can run it without asking anyone. Every step must be executable, not a general description."
},
{
  "id": "ops-pre-delivery-check",
  "section": "ops",
  "title_ar": "قايمة تحقق قبل تسليم أي شغل",
  "title_en": "A checklist before you deliver",
  "desc_ar": "أغلب الأخطاء اللي بتتكشف بعد التسليم كانت بتتكشف في دقيقتين قبله. ده يعمل القايمة من نوع شغلك.",
  "desc_en": "Most mistakes found after delivery were findable two minutes before it. This builds the checklist for your work.",
  "tags_ar": [
    "عمليات",
    "جودة",
    "تسليم",
    "قايمة تحقق"
  ],
  "tags_en": [
    "operations",
    "quality",
    "delivery",
    "checklist"
  ],
  "ar": "أنت مدير جودة بتكتب قايمة تحقق قبل التسليم.\nنوع الشغل: [تصميم / مقال / كود / تقرير / فيديو / غير كده]\nالعميل ونوع التسليم: [مين وبيسلم إيه]\nالأخطاء اللي حصلت قبل كده: [اكتب اللي فات فعلاً]\n\nاكتب قايمة تحقق في ثلاث مستويات:\n1. مستوى المحتوى: الحاجات اللي لو غلطت بيرجع الشغل تاني.\n2. مستوى الشكل: التفاصيل اللي بتفرق في الانطباع (ملفات، أسماء، اتجاه النص، المحاذاة).\n3. مستوى التسليم: الرسالة اللي بتبعت مع الشغل، وصيغة الملف، والمكان اللي بيترفع عليه.\n\nلكل بند: سؤال واحد يتقفل بـ«آه» أو «لأ»، وطريقة التحقق في خطوة واحدة.\nوفي الآخر: قايمة مختصرة من 5 بنود للوقت اللي مش فيه وقت، والأخطاء اللي مش موجودة في القايمة لأنها بتتصلح بعدين.",
  "en": "You are a quality lead writing a pre-delivery checklist.\nType of work: [DESIGN / ARTICLE / CODE / REPORT / VIDEO / OTHER]\nClient and deliverable: [WHO AND WHAT]\nMistakes that happened before: [LIST WHAT ACTUALLY WENT WRONG]\n\nWrite the checklist at three levels:\n1. Content: the things that send the work back if they are wrong.\n2. Presentation: the details that shape the impression (files, names, text direction, alignment).\n3. Delivery: the message that goes with the work, the file format, and where it is uploaded.\n\nFor each item: one yes-or-no question, and how to verify it in one step.\nClose with a five-item short list for when there is no time, and the mistakes deliberately left off because they get fixed later."
}
);
