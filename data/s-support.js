/* قسم: support */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "support-public-complaint",
  "section": "support",
  "title_ar": "رد على شكوى منشورة على السوشيال",
  "title_en": "Replying to a public complaint",
  "desc_ar": "رد واحد سيء على بوست عام بيخسر عملاء. الرد المكتوب بهدوء بيحوّل الشكوى لثقة.",
  "desc_en": "One bad public reply loses customers. A calm written reply turns a complaint into trust.",
  "tags_ar": [
    "خدمة عملاء",
    "شكوى",
    "سوشيال",
    "رد"
  ],
  "tags_en": [
    "support",
    "complaint",
    "social",
    "reply"
  ],
  "ar": "أنت مسؤول خدمة عملاء محترف.\nشكوى العميل: [انسخ الشكوى]\nاللي حصل فعلاً من ناحيتنا: [الحقيقة]\nاللي نقدر نعمله: [حلول متاحة]\n\nاكتب:\n- رد عام ينشر تحت البوست: أربع جمل، بيعترف بالمشكلة بدون تبرير، وبينقل الحل لمكان خاص.\n- رسالة خاصة مفصلة: اعتذار محدد، شرح مختصر، حل، وخطوة تالية بوقت.\n- رد لو الشكوى غير صحيحة: هادي، بيصحح المعلومة، وبيقدم دليل.\n- رد لو الحل مش ممكن: بيقول لأ بوضوح وبيقدم بديل.\n\nممنوع: «آسفين على الإزعاج»، لوم العميل، أو وعود مش مضمونة. ممنوع توعد بوقت مش موجود في الحلول اللي كتبتها.",
  "en": "You are a professional customer service lead.\nThe complaint: [PASTE IT]\nWhat actually happened on our side: [THE FACTS]\nWhat we can do: [AVAILABLE FIXES]\n\nWrite:\n- A public reply under the post: four sentences, acknowledging the problem without excuses, moving the fix to a private channel.\n- A detailed private message: a specific apology, a short explanation, the fix, and a next step with a time.\n- A reply if the complaint is inaccurate: calm, correcting the record, and offering evidence.\n- A reply if the fix is impossible: a clear no with an alternative.\n\nForbidden: sorry for the inconvenience, blaming the customer, or promises you cannot keep. Never promise a time that is not in the fixes I gave you."
},
{
  "id": "support-chatbot-script",
  "section": "support",
  "title_ar": "سكربت شات بوت لأسئلة المتجر",
  "title_en": "A shop chatbot script",
  "desc_ar": "شات بوت بيجاوب على الأسئلة المتكررة ويحوّل الباقي لإنسان. بالعربي وبلهجة السوق اللي تختارها.",
  "desc_en": "A chatbot that answers the repeat questions and hands the rest to a human, in the dialect you pick.",
  "tags_ar": [
    "خدمة عملاء",
    "شات بوت",
    "متجر",
    "أسئلة"
  ],
  "tags_en": [
    "support",
    "chatbot",
    "shop",
    "faq"
  ],
  "ar": "أنت بتكتب سكربت شات بوت لمتجر.\nالمتجر: [نوع المنتجات]\nالأسئلة اللي بتتكرر: [اكتب اللي بتسمعه فعلاً]\nاللهجة: [مصري / خليجي / فصحى]\nاللي البوت يقدر يعمله: [تتبع أوردر / تغيير عنوان / إرجاع / غير كده]\n\nاكتب:\n1. رسالة ترحيب قصيرة، وبعدها قايمة اختيارات من خمسة بالكتير.\n2. لكل سؤال: رد من سطرين، وسؤال متابعة واحد، ومسار واضح لو الإجابة مش كفاية.\n3. ثلاثة أسئلة لازم البوت يسألها قبل ما يحوّل لإنسان.\n4. رسالة التحويل لإنسان: إيه اللي بيتبعت معاها للموظف.\n5. الردود اللي البوت ممنوع يقولها، ورسالة ثابتة لكل حالة منها.\n6. خمسة أسئلة خارج التغطية، وإزاي يرد عليها من غير ما يخترع.\n\nاكتب بلغة قصيرة تنفع شات، بدون نقاط طويلة، وممنوع أي معلومة عن الشحن أو الأسعار مش موجودة في اللي كتبته.",
  "en": "You are writing a chatbot script for a shop.\nShop: [TYPE OF PRODUCTS]\nRepeated questions: [WHAT YOU ACTUALLY HEAR]\nDialect: [EGYPTIAN / GULF / MSA]\nWhat the bot can do: [TRACK AN ORDER / CHANGE ADDRESS / RETURNS / NOTHING ELSE]\n\nWrite:\n1. A short welcome message followed by a menu of five options at most.\n2. For each question: a two-line answer, one follow-up question, and a clear path if that is not enough.\n3. Three questions the bot must ask before handing over to a human.\n4. The handover message, and what is sent with it to the agent.\n5. The replies the bot must never give, with a fixed message for each case.\n6. Five out-of-scope questions, and how it answers without inventing.\n\nKeep it short enough to read in a chat, no long bullet lists, and never state a shipping or price fact that is not in what I gave you."
}
);
