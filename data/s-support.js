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
    "رد على عميل",
    "سوشيال",
    "سمعة"
  ],
  "tags_en": [
    "support",
    "complaint",
    "public reply",
    "social",
    "reputation"
  ],
  "ar": "أنت مسؤول خدمة عملاء محترف.\nشكوى العميل: [انسخ الشكوى زي ما هي]\nاللي حصل فعلاً من ناحيتنا: [الحقيقة بدون تجميل]\nاللي نقدر نعمله: [الحلول المتاحة فعلاً]\nاسم المكان والرقم اللي العميل يكلّمنا عليه: [التفاصيل]\n\nاكتب:\n1. رد عام ينشر تحت البوست: أربع جمل بالكتير، بيعترف بالمشكلة بدون تبرير، وبياخد الحل لمكان خاص.\n2. رسالة خاصة مفصلة: اعتذار محدد، شرح في سطرين، الحل، وخطوة تالية بوقت.\n3. رد لو الشكوى فيها معلومة غلط: هادي، بيصحح المعلومة، وبيقدم دليل.\n4. رد لو الحل اللي طلبه مش ممكن: «لأ» واضحة مع بديل.\n5. الرد اللي مينفعش ينشر أصلاً، وليه.\n\nمثال للرد العام: «أهلاً [الاسم]، اللي حصل مش المستوى اللي بنشتغل بيه، وحقك علينا. بعتنالك رسالة على الخاص فيها الحل بالتفصيل، ورقمنا [الرقم] لو حبيت تكلّمنا على طول.»\n\nممنوع: «آسفين على الإزعاج»، لوم العميل، الجدال في الكومنتات، أو وعد بوقت أو تعويض مش موجود في الحلول اللي كتبتها.",
  "en": "You are a professional customer service lead.\nThe complaint: [PASTE IT AS WRITTEN]\nWhat actually happened on our side: [THE FACTS, NO SPIN]\nWhat we can do: [THE FIXES WE ACTUALLY HAVE]\nOur name and the number the customer can call: [DETAILS]\n\nWrite:\n1. A public reply under the post: four sentences at most, acknowledging the problem without excuses, moving the fix to a private channel.\n2. A detailed private message: a specific apology, a two-line explanation, the fix, and a next step with a time.\n3. A reply if the complaint contains a wrong fact: calm, correcting the record, and offering evidence.\n4. A reply if the fix they asked for is impossible: a clear no with an alternative.\n5. The reply that should never be published, and why.\n\nExample public reply: \"Hi [NAME], what happened is not the standard we work to, and you are right to be upset. We have sent you a private message with the full fix, and our number is [NUMBER] if you would rather talk.\"\n\nForbidden: sorry for the inconvenience, blaming the customer, arguing in the comments, or promising a time or compensation that is not in the fixes I gave you."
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
    "ردود جاهزة",
    "متجر",
    "أسئلة متكررة"
  ],
  "tags_en": [
    "support",
    "chatbot",
    "canned replies",
    "shop",
    "faq"
  ],
  "ar": "أنت بتكتب سكربت شات بوت لمتجر.\nالمتجر: [نوع المنتجات]\nالأسئلة اللي بتتكرر: [اكتب اللي بتسمعه فعلاً]\nاللهجة: [مصري / خليجي / فصحى]\nاللي البوت يقدر يعمله: [تتبع أوردر / تغيير عنوان / إرجاع / غير كده]\n\nاكتب:\n1. رسالة ترحيب قصيرة، وبعدها قايمة اختيارات من خمسة بالكتير.\n2. لكل سؤال: رد من سطرين، وسؤال متابعة واحد، ومسار واضح لو الإجابة مش كفاية.\n3. ثلاثة أسئلة لازم البوت يسألها قبل ما يحوّل لإنسان.\n4. رسالة التحويل لإنسان: إيه اللي بيتبعت معاها للموظف.\n5. الردود اللي البوت ممنوع يقولها، ورسالة ثابتة لكل حالة منها.\n6. خمسة أسئلة خارج التغطية، وإزاي يرد عليها من غير ما يخترع.\n\nمثال للترحيب: «أهلاً بيك في [اسم المتجر]. أقدر أساعدك في: ١) مقاس أو سعر منتج ٢) متابعة أوردر ٣) إرجاع أو استبدال ٤) مواعيد الشحن ٥) التكلم مع موظف. اكتب الرقم.»\n\nاكتب بلغة قصيرة تنفع شات، بدون نقاط طويلة، وممنوع أي معلومة عن الشحن أو الأسعار مش موجودة في اللي كتبته.",
  "en": "You are writing a chatbot script for a shop.\nShop: [TYPE OF PRODUCTS]\nRepeated questions: [WHAT YOU ACTUALLY HEAR]\nDialect: [EGYPTIAN / GULF / MSA]\nWhat the bot can do: [TRACK AN ORDER / CHANGE ADDRESS / RETURNS / NOTHING ELSE]\n\nWrite:\n1. A short welcome message followed by a menu of five options at most.\n2. For each question: a two-line answer, one follow-up question, and a clear path if that is not enough.\n3. Three questions the bot must ask before handing over to a human.\n4. The handover message, and what is sent with it to the agent.\n5. The replies the bot must never give, with a fixed message for each case.\n6. Five out-of-scope questions, and how it answers without inventing.\n\nExample welcome: \"Welcome to [SHOP]. I can help with: 1) product size or price 2) order tracking 3) returns and exchanges 4) shipping times 5) talk to a person. Type a number.\"\n\nKeep it short enough to read in a chat, no long bullet lists, and never state a shipping or price fact that is not in what I gave you."
},
{
  "id": "support-refund-request",
  "section": "support",
  "title_ar": "رد على طلب استرجاع فلوس",
  "title_en": "Replying to a refund request",
  "desc_ar": "الطلب بييجي في لحظة غضب. الرد الصح بيطبّق السياسة من غير ما يخسر العميل، وبيوضّح البدائل بالتكلفة.",
  "desc_en": "Refund requests arrive angry. The right reply applies the policy without losing the customer, and shows the alternatives with their cost.",
  "tags_ar": [
    "استرجاع فلوس",
    "ريفاند",
    "استبدال",
    "خدمة عملاء",
    "سياسة الاسترجاع"
  ],
  "tags_en": [
    "refund",
    "refund request",
    "exchange",
    "support",
    "return policy"
  ],
  "ar": "أنت مسؤول خدمة عملاء في متجر.\nطلب العميل: [انسخ الرسالة]\nالمنتج والسعر وتاريخ الشراء: [التفاصيل]\nسياسة الاسترجاع: [انسخ الشروط]\nاللي تقدر تعمله من غير خسارة: [استبدال / رصيد / إصلاح / استرجاع كامل / مفيش]\nسبب الرفض لو مرفوض: [السبب]\n\nاكتب:\n1. أول رد في ٣ جمل: يعترف بالإزعاج، ويطلب المعلومة الناقصة الوحيدة اللي محتاجها.\n2. القرار حسب السياسة: استرجاع، استبدال، رصيد، إصلاح، أو رفض — مع الجملة اللي تقول القرار للعميل.\n3. لو الرفض: نفس الرفض بصيغتين، واحدة قصيرة للشات وواحدة مفصلة بالبريد فيها بند السياسة المكتوب.\n4. بديلين يقللوا الخسارة (كوبون، استبدال بمقاس تاني، خصم على الطلب الجاي) مع التكلفة الحقيقية لكل بديل.\n5. رسالة أخيرة لو العميل هدد بنشر أو تقييم سلبي.\n\nمثال على الرفض المحترم: «طلبك خارج مدة الاسترجاع (١٤ يوم) لأن الاستلام كان [التاريخ]، فمش هنقدر نرجّع الفلوس. بس نقدر نستبدله أو نعملك كوبون بقيمته.»\n\nممنوع: وعود مش في السياسة، أو فتح باب استرجاع مش موجود، أو «ده سياسة الشركة» من غير ما تكتب البند نفسه.",
  "en": "You are a customer service agent in a shop.\nThe customer's request: [PASTE IT]\nProduct, price and purchase date: [DETAILS]\nRefund policy: [PASTE YOUR TERMS]\nWhat you can do without a loss: [EXCHANGE / STORE CREDIT / REPAIR / FULL REFUND / NOTHING]\nReason for refusal if refused: [REASON]\n\nWrite:\n1. A first reply in three sentences: acknowledge the frustration and ask for the single missing detail you need.\n2. The decision under the policy: refund, exchange, credit, repair or refusal, with the sentence that states it to the customer.\n3. If refused: the same refusal in two versions, a short one for chat and a detailed email that quotes the policy clause.\n4. Two alternatives that reduce the loss (a coupon, an exchange for another size, a discount on the next order), with the real cost of each.\n5. A closing message if the customer threatens to post or leave a bad review.\n\nExample of a respectful refusal: \"Your request falls outside the 14-day return window because delivery was on [DATE], so we cannot refund it. We can exchange it or issue a coupon for its value.\"\n\nForbidden: promises that are not in the policy, opening a return route that does not exist, or saying \"that is company policy\" without naming the clause."
},
{
  "id": "support-late-order",
  "section": "support",
  "title_ar": "اعتذار عن أوردر متأخر وتعويض",
  "title_en": "Apologising for a late order",
  "desc_ar": "التأخير مش مشكلة لو عرفت تقوله بالتاريخ الجديد وتعويض محدد. ده يطلع رسالة الاعتذار والمتابعة.",
  "desc_en": "A delay is survivable if you say it with a new date and a specific make-good. This writes the apology and the follow-up.",
  "tags_ar": [
    "أوردر متأخر",
    "تأخير الشحن",
    "اعتذار",
    "تعويض",
    "خدمة عملاء"
  ],
  "tags_en": [
    "late order",
    "delivery delay",
    "apology",
    "compensation",
    "support"
  ],
  "ar": "أنت مسؤول خدمة عملاء.\nالأوردر: [رقم الأوردر والمنتج]\nاتأخر قد إيه: [عدد الأيام]\nالسبب الحقيقي: [المخزون / شركة الشحن / ضغط طلبات]\nالعميل استلم ولا لسه: [الحالة]\nاللي تقدر تعوّض بيه: [شحن مجاني / كوبون / خصم / هدية / مفيش]\n\nاكتب:\n1. رسالة اعتذار في ٤ جمل: تعترف بالتأخير، تقول السبب في نص سطر، تقول الموعد الجديد بالتاريخ، وتعرض التعويض.\n2. نسخة قصيرة للواتساب (سطرين) ونسخة للبريد.\n3. رد لو العميل طلب يلغي: الخطوات، ومدة رجوع الفلوس.\n4. رد لو العميل طلب تعويض أكبر من اللي عندك.\n5. رسالة متابعة بعد التسليم: التأكد إن وصل، وطلب تقييم بدون إلحاح.\n\nمثال: «أوردرك رقم ٤٨٢ اتأخر ٣ أيام لأن الشحنة اتأخرت في المخزن، وده غلطنا. هيوصلك [اليوم] قبل ٦، والشحن علينا.»\n\nممنوع: لوم شركة الشحن كحجة أساسية، أو تواريخ مش متأكد منها، أو تعويض مش موجود في اللي كتبته.",
  "en": "You are a customer service agent.\nOrder: [ORDER NUMBER AND ITEM]\nHow late: [NUMBER OF DAYS]\nThe real cause: [STOCK / COURIER / ORDER VOLUME]\nDelivered or not yet: [STATUS]\nWhat you can offer: [FREE SHIPPING / COUPON / DISCOUNT / GIFT / NOTHING]\n\nWrite:\n1. An apology in four sentences: acknowledge the delay, give the cause in half a line, state the new date, offer the make-good.\n2. A short WhatsApp version (two lines) and an email version.\n3. A reply if the customer asks to cancel: the steps and how long the money takes to come back.\n4. A reply if the customer asks for more than you can give.\n5. A follow-up after delivery: confirm it arrived, ask for a review without pressure.\n\nExample: \"Your order 482 is three days late because the shipment sat in the warehouse, and that is on us. It reaches you [DAY] before 6, and shipping is on us.\"\n\nForbidden: blaming the courier as the main excuse, dates you are not sure of, or compensation that is not in what I gave you."
},
{
  "id": "support-defective-product",
  "section": "support",
  "title_ar": "منتج فيه عيب: الحل ومنع التكرار",
  "title_en": "A defective product: the fix and the prevention",
  "desc_ar": "مشكلة العيب بتتحل بالرد الصح وبفحص واحد يمنع تكرارها. ده يطلع الاتنين.",
  "desc_en": "A defect is solved by the right reply plus one check that stops it repeating. This produces both.",
  "tags_ar": [
    "منتج فيه عيب",
    "استبدال",
    "شكوى",
    "جودة",
    "خدمة عملاء"
  ],
  "tags_en": [
    "defective product",
    "replacement",
    "complaint",
    "quality",
    "support"
  ],
  "ar": "أنت مسؤول خدمة عملاء ومسؤول جودة.\nالمنتج: [الاسم والسعر]\nالعيب: [وصف العميل، والصور لو موجودة]\nعدد الشكاوى من نفس العيب: [رقم]\nاللي تقدر تعمله: [استبدال / إصلاح / استرجاع / صيانة عند العميل]\nمدة الحل: [الأيام]\n\nاكتب:\n1. رد أول للعميل: يعترف بالعيب بدون جدال، ويطلب الصورة أو الفيديو الواحد اللي محتاجه، ويقول الخطوة الجاية.\n2. ثلاث نسخ من الرد حسب شدة العيب: بسيط (شرح استخدام)، متوسط (استبدال)، شديد (استرجاع كامل واعتذار).\n3. رسالة تتبع: إيه اللي هيحصل وامتى.\n4. ملاحظة داخلية للفريق: السبب المحتمل في العيب، وفحص واحد قبل الشحن يمنعه.\n5. رد على العميل اللي بيقول «ده حصل مع كذا حد»: يعترف بالنمط ويقول الإجراء.\n\nمثال: «صور العيب وصلت. هنبعتلك بديل جديد على حسابنا، وهيوصلك خلال ٣ أيام، والقديم بناخده من عندك مجاناً.»\n\nممنوع: «ده أول مرة تحصل»، أو اتهام العميل إنه هو اللي بوّظ المنتج، أو استبدال بدون تسجيل الحالة.",
  "en": "You are a customer service lead and quality owner.\nProduct: [NAME AND PRICE]\nDefect: [CUSTOMER DESCRIPTION, PLUS PHOTOS IF ANY]\nNumber of complaints about the same defect: [NUMBER]\nWhat you can do: [REPLACE / REPAIR / REFUND / ON-SITE SERVICE]\nTime to fix: [DAYS]\n\nWrite:\n1. A first reply to the customer: acknowledge the defect without arguing, ask for the one photo or video you need, and state the next step.\n2. Three versions of the reply by severity: minor (usage guidance), medium (replacement), severe (full refund plus apology).\n3. A follow-up message: what happens and when.\n4. An internal note for the team: the likely cause of the defect, and one check before shipping that would prevent it.\n5. A reply to a customer who says \"this happened to several people\": acknowledge the pattern and state the action.\n\nExample: \"The photos came through. We are sending a replacement on us, it arrives within three days, and we collect the old one free of charge.\"\n\nForbidden: \"this is the first time this has happened\", blaming the customer for damaging the product, or a replacement with no case logged."
},
{
  "id": "support-review-reply",
  "section": "support",
  "title_ar": "رد على تقييم على جوجل ماب وفيسبوك",
  "title_en": "Replying to a Google or Facebook review",
  "desc_ar": "التقييم بيتقري قبل القرار. الرد المكتوب صح بيغيّر رأي اللي بيقرا، مش اللي كتب بس.",
  "desc_en": "Reviews are read before the decision. A well-written reply sways the reader, not just the reviewer.",
  "tags_ar": [
    "تقييم جوجل",
    "رد على تقييم",
    "جوجل ماب",
    "ريفبو",
    "خدمة عملاء"
  ],
  "tags_en": [
    "review reply",
    "google review",
    "facebook review",
    "reputation",
    "support"
  ],
  "ar": "أنت مسؤول خدمة عملاء بترد على تقييمات العملاء.\nاسم المكان: [الاسم والنشاط]\nالتقييم: [عدد النجوم ونص التقييم]\nاللي حصل فعلاً: [الحقيقة]\nالنقطة اللي عايز الناس تفهمها عن المكان: [نقطة واحدة]\n\nاكتب:\n1. رد على تقييم سلبي: ٣ جمل، شكر على الوقت، اعتراف بالجزء الصحيح، ودعوة للتواصل على رقم أو رسالة — بدون تبرير.\n2. رد على تقييم إيجابي: جملتين، شكر محدد للي ذكره، ودعوة ترجع.\n3. رد على تقييم واضح إنه من منافس أو فيه معلومة غلط: هادي، بيقول الحقائق، وبيطلب التواصل.\n4. ثلاث صيغ مختلفة لنفس الحالة عشان ميبقاش نفس الرد كل مرة.\n5. قاعدة ثابتة: إيه اللي ممنوع يتكتب في رد عام.\n\nمثال: «شكراً إنك كتبت، والانتظار الطويل اللي واجهته مش طبيعي عندنا. لو تحب، كلّمنا على [الرقم] وعايزين نعرف إمتى جيت عشان نظبط الوردية.»\n\nممنوع: جدال، سخرية، ردود متطابقة على كل تقييم، أو ذكر تفاصيل خاصة بالعميل في رد عام.",
  "en": "You are a customer service agent replying to reviews.\nPlace: [NAME AND TYPE OF BUSINESS]\nReview: [STAR COUNT AND TEXT]\nWhat actually happened: [THE FACTS]\nThe one point you want readers to understand: [ONE POINT]\n\nWrite:\n1. A reply to a negative review: three sentences, thanks for the time, acknowledging the valid part, and an invitation to call or message, with no excuses.\n2. A reply to a positive review: two sentences, thanks for the specific thing they mentioned, and an invitation back.\n3. A reply to a review that is clearly a competitor or factually wrong: calm, stating the facts, and asking them to get in touch.\n4. Three different versions of the same reply so it never looks copy-pasted.\n5. A fixed rule: what must never appear in a public reply.\n\nExample: \"Thanks for writing, and the long wait you had is not normal here. If you can, call us on [NUMBER] and tell us when you came in so we can fix the shift.\"\n\nForbidden: arguing, sarcasm, identical replies to every review, or putting the customer's private details in a public reply."
},
{
  "id": "support-whatsapp-faq",
  "section": "support",
  "title_ar": "حزمة ردود واتساب للأسئلة المتكررة",
  "title_en": "A WhatsApp reply pack for repeat questions",
  "desc_ar": "عشر ردود جاهزة على الأسئلة اللي بتتكرر كل يوم، بلهجتك وبطول ينفع على الموبايل.",
  "desc_en": "Ten ready replies for the questions you answer every day, in your dialect and short enough for a phone screen.",
  "tags_ar": [
    "ردود واتساب",
    "ردود جاهزة",
    "أسئلة متكررة",
    "خدمة عملاء",
    "متجر"
  ],
  "tags_en": [
    "whatsapp replies",
    "canned replies",
    "faq",
    "support",
    "shop"
  ],
  "ar": "أنت بتبني مكتبة ردود واتساب سريعة لمتجر أو خدمة.\nالنشاط: [اللي بتبيعه]\nاللهجة: [مصري / خليجي / فصحى]\nالأسئلة اللي بتتكرر: [اكتب ٨ لـ١٠ أسئلة زي ما بتوصلك]\nالمعلومات المؤكدة: [الأسعار، الشحن، المواعيد، الإرجاع]\nاللي ممنوع تقوله: [أي حاجة]\n\nاكتب لكل سؤال:\n- رد في ٣ سطور بالكتير، أول سطر فيه الإجابة على طول.\n- سؤال متابعة واحد يقرّب للبيع أو يقفل الحالة.\n- نسخة أقصر تنفع لو العميل مستعجل.\n\nوبعدها:\n1. رسالة ترحيب أولى، ورسالة «معلش على التأخير» لو الرد اتأخر.\n2. رسالة تطلب بيانات الأوردر (رقم، اسم، عنوان) في سطرين.\n3. رسالة إغلاق المحادثة بشكل مؤدب.\n4. خمس كلمات مفتاحية يقدر يكتبها الموظف يلاقي الرد بيها.\n\nمثال لرد: «السعر ٢٥٠ جنيه والشحن ٣٠. التحويل بياخد يوم. تحب أعملك أوردر على نفس الرقم ده؟»\n\nممنوع: ردود طويلة، رموز تعبيرية كتير، أو أي سعر أو ميعاد مش في المعلومات اللي كتبتها.",
  "en": "You are building a fast WhatsApp reply library for a shop or service.\nBusiness: [WHAT YOU SELL]\nDialect: [EGYPTIAN / GULF / MSA]\nRepeated questions: [8 TO 10 QUESTIONS AS THEY ARRIVE]\nConfirmed facts: [PRICES, SHIPPING, HOURS, RETURNS]\nWhat must never be said: [ANYTHING]\n\nFor each question write:\n- A reply of three lines at most, with the answer in the first line.\n- One follow-up question that moves it toward the sale or closes the case.\n- A shorter version for a customer in a hurry.\n\nThen add:\n1. A first welcome message, and a \"sorry for the wait\" message when replies run late.\n2. A message asking for the order details (number, name, address) in two lines.\n3. A polite closing message.\n4. Five keywords the agent can type to pull up the right reply.\n\nExample reply: \"It is 250 EGP plus 30 shipping. Transfer takes one day. Shall I place the order on this number?\"\n\nForbidden: long replies, heavy emoji, or any price or date that is not in the facts I gave you."
},
{
  "id": "support-angry-call",
  "section": "support",
  "title_ar": "سكربت مكالمة مع عميل غضبان",
  "title_en": "A script for an angry customer call",
  "desc_ar": "أول ٣٠ ثانية في المكالمة بتحدد نهايتها. ده يطلع لك السكربت كامل، وجمل تهدي وجمل ممنوعة.",
  "desc_en": "The first thirty seconds decide the call. This gives you the full script, the calming lines and the banned ones.",
  "tags_ar": [
    "عميل غضبان",
    "مكالمة",
    "سكربت",
    "شكوى",
    "خدمة عملاء"
  ],
  "tags_en": [
    "angry customer",
    "phone script",
    "complaint",
    "de-escalation",
    "support"
  ],
  "ar": "أنت مدرّب خدمة عملاء.\nالموقف: [اكتب اللي حصل في سطرين]\nالعميل: [زبون قديم / جديد / بيكلّم أول مرة]\nاللي مسموح تعمله في المكالمة: [الحلول]\nاللي ممنوع: [الحدود]\n\nاكتب:\n1. أول ٣٠ ثانية: الجملة اللي تفتح بيها، وجملة تسمع بيها من غير مقاطعة.\n2. خمس جمل تهدي الموقف، وجملتين ممنوع تتقال (وليه).\n3. طريقة تقول «لأ» في المكالمة من غير ما ترفع الصوت.\n4. خطة إغلاق: الخطوة اللي توافق عليها، والوقت، وإيه اللي بيتبعت بعد المكالمة.\n5. سؤال واحد يفرّق بين عميل عايز حل وعميل عايز يتناقش بس.\n6. سكربت ٦٠ ثانية للتدريب: الموظف يقرأه بصوت عالي قبل أول مكالمة.\n\nمثال للفتح: «أهلاً يا أستاذ [الاسم]، أنا [الاسم] من [المكان]. سمعت إن فيه مشكلة في أوردرك، وعايز أفهم منك بالظبط إيه اللي حصل.»\n\nممنوع: «اهدى»، «مش مشكلتنا»، أو مقاطعة العميل في أي جملة من السكربت.",
  "en": "You are a customer service trainer.\nSituation: [TWO LINES ON WHAT HAPPENED]\nCustomer: [RETURNING / NEW / FIRST CALL]\nWhat you are allowed to do on the call: [THE FIXES]\nWhat you are not: [THE LIMITS]\n\nWrite:\n1. The first thirty seconds: the opening line, and the line that lets you listen without interrupting.\n2. Five lines that calm the call, and two lines that must never be said (and why).\n3. How to say no on a call without raising your voice.\n4. A closing plan: the step you agree on, the time, and what is sent after the call.\n5. One question that separates a customer who wants a fix from one who wants to argue.\n6. A 60-second training script the agent reads aloud before their first call.\n\nExample opening: \"Hello Mr [NAME], this is [NAME] from [PLACE]. I understand there is a problem with your order, and I want to hear exactly what happened from you.\"\n\nForbidden: \"calm down\", \"not our problem\", or interrupting the customer anywhere in the script."
},
{
  "id": "support-warranty-out",
  "section": "support",
  "title_ar": "طلب بره الضمان: إزاي تقول لأ",
  "title_en": "Saying no to a request outside warranty",
  "desc_ar": "الرفض المحترم بيحافظ على العميل. ده يطلع «لأ» واضحة، مع بديل، وبدون كلام قانوني معقد.",
  "desc_en": "A respectful no keeps the customer. This produces a clear refusal with an alternative, and no legal jargon.",
  "tags_ar": [
    "ضمان",
    "رفض طلب",
    "بره الضمان",
    "خدمة عملاء",
    "سياسة"
  ],
  "tags_en": [
    "warranty",
    "out of policy",
    "refusal",
    "support",
    "policy"
  ],
  "ar": "أنت مسؤول خدمة عملاء.\nطلب العميل: [انسخ الطلب]\nالسياسة: [نص بند الضمان أو الاستبدال]\nتاريخ الشراء ومدة الضمان: [التفاصيل]\nاللي تقدر تعمله كاستثناء: [خصم / إصلاح بسعر التكلفة / رفض]\n\nاكتب:\n1. «لأ» في ٣ جمل: تحترم العميل، تقول البند بالكلام العادي، وتقفل الباب بهدوء.\n2. نسخة تليفون لنفس الرفض.\n3. بديلين معقولين مع السعر لو فيه سعر.\n4. رد لو العميل قال «أنا مش هتعامل معاكم تاني».\n5. سطرين داخليين: هل الحالة تستاهل استثناء؟ وليه.\n\nمثال: «الضمان كان سنة وخلص في [الشهر]، فالإصلاح المجاني مش متاح. بس نقدر نصلحه بـ[السعر] في [المدة]، وده أقل من سعر أي حد بره.»\n\nممنوع: «مش من اختصاصنا»، أو وعود استثناء مش موافق عليها، أو كلام قانوني معقد.",
  "en": "You are a customer service agent.\nThe customer's request: [PASTE IT]\nPolicy: [PASTE THE WARRANTY OR EXCHANGE CLAUSE]\nPurchase date and warranty length: [DETAILS]\nWhat you can do as an exception: [DISCOUNT / REPAIR AT COST / NOTHING]\n\nWrite:\n1. A no in three sentences: respectful, states the clause in plain words, and closes the door calmly.\n2. A phone version of the same refusal.\n3. Two reasonable alternatives, with the price where there is one.\n4. A reply if the customer says \"I will never deal with you again\".\n5. Two internal lines: does this case deserve an exception, and why.\n\nExample: \"The warranty was one year and ended in [MONTH], so free repair is not available. We can repair it for [PRICE] in [TIME], which is below what anyone outside charges.\"\n\nForbidden: \"not our department\", promising an exception that is not approved, or complicated legal language."
},
{
  "id": "support-rewrite-reply",
  "section": "support",
  "title_ar": "حوّل ردك الجاف لرد محترف",
  "title_en": "Rewriting a blunt reply",
  "desc_ar": "بتكتب رد وبيطلع ناشف أو متعالي؟ حطّه هنا واخرج بنسختين: دافية ورسمية، ونفس القرار بالظبط.",
  "desc_en": "Your reply came out blunt or condescending? Paste it and get two versions, warm and formal, with the same decision.",
  "tags_ar": [
    "إعادة صياغة رد",
    "رد محترف",
    "نبرة",
    "خدمة عملاء",
    "صياغة"
  ],
  "tags_en": [
    "rewrite reply",
    "tone",
    "customer service",
    "wording",
    "support"
  ],
  "ar": "أنت محرر ردود خدمة عملاء.\nردي الحالي: [الصق الرد]\nالعميل: [زبون غضبان / مستعجل / بيسأل / بيشتكي من موظف]\nاللي عايز أوصله: [المعلومة أو القرار]\nاللهجة: [مصري / خليجي / فصحى]\n\nاكتب:\n1. نسخة دافية: نفس المعلومة، بترحيب واعتراف، من غير مبالغة.\n2. نسخة رسمية: تصلح لعميل شركة أو شكوى مكتوبة.\n3. نسخة قصيرة للواتساب (سطرين).\n4. قايمة بالكلمات اللي كانت ناشفة في ردي وبديلها.\n5. تحذير: لو الرد الأصلي فيه وعد أو معلومة ناقصة، قولها صريح قبل النسخ.\n\nمثال: الرد الأصلي «الاسترجاع غير متاح». النسخة الدافية: «معلش، الاسترجاع مش متاح بعد ١٤ يوم، بس نقدر نستبدله أو نعملك كوبون بقيمته.»\n\nممنوع: تغيير القرار أو المعلومة، أو إضافة اعتذار عن حاجة مش غلطتنا، أو كلام منمّق زيادة.",
  "en": "You are an editor of customer service replies.\nMy current reply: [PASTE IT]\nThe customer: [ANGRY / IN A HURRY / ASKING / COMPLAINING ABOUT AN AGENT]\nWhat I need to get across: [THE INFORMATION OR DECISION]\nDialect: [EGYPTIAN / GULF / MSA]\n\nWrite:\n1. A warm version: same information, with a greeting and acknowledgement, without overdoing it.\n2. A formal version: suitable for a business customer or a written complaint.\n3. A short WhatsApp version (two lines).\n4. A list of the blunt words in my reply and what to use instead.\n5. A warning: if the original reply contains a promise or is missing information, say so plainly before I copy anything.\n\nExample: original \"Returns are not available\". Warm version: \"Sorry, returns are not possible after 14 days, but we can exchange it or issue a coupon for its value.\"\n\nForbidden: changing the decision or the information, apologising for something that was not our fault, or dressing it up in fancy wording."
},
{
  "id": "support-complaints-digest",
  "section": "support",
  "title_ar": "شكاوى الشهر: من الشكوى لإصلاح جذري",
  "title_en": "Turning a month of complaints into one fix",
  "desc_ar": "الشكاوى المتكررة بتتكلف أكتر من أي حاجة تانية. ده يجمعها، يلاقي السبب الجذري، ويطلع إصلاح واحد.",
  "desc_en": "Repeat complaints cost more than anything else. This groups them, finds the root cause, and produces one fix.",
  "tags_ar": [
    "تحليل شكاوى",
    "خدمة عملاء",
    "إصلاح",
    "جودة",
    "تقارير"
  ],
  "tags_en": [
    "complaints analysis",
    "root cause",
    "support report",
    "quality",
    "operations"
  ],
  "ar": "أنت مسؤول خدمة عملاء بيحوّل الشكاوى لإصلاحات.\nالشكاوى: [الصق ١٠ لـ٣٠ شكوى أو ملخصها]\nالنشاط: [اللي بتبيعه]\nعدد الطلبات في نفس الفترة: [رقم لو موجود]\n\nطلّع:\n1. جدول: نوع الشكوى، عدد المرات، نسبة من إجمالي الطلبات، ومتوسط وقت الرد.\n2. أعلى ٣ أسباب جذرية، مش الأعراض — وكل سبب مسئول عن كام شكوى.\n3. إصلاح واحد لكل سبب: يتعمل فين بالظبط (سياسة، صفحة المنتج، المخزون، شركة الشحن، تدريب موظف).\n4. رسالة اعتذار جماعية للعملاء اللي اتأثروا، لو الحالة تستاهل.\n5. ٣ مؤشرات تتابعها الشهر الجاي عشان تعرف الإصلاح اشتغل.\n6. سطر واحد للمدير: أهم حاجة تتصلح الأسبوع الجاي.\n\nمثال: «٢٢ من ٤٠ شكوى عن مقاس غلط ← السبب: جدول المقاسات ناقص في صفحة المنتج ← الإصلاح: جدول مقاسات بصورة على كل منتج فيه مقاسات.»\n\nممنوع: اقتراحات عامة زي «حسّنوا الخدمة»، أو أرقام مخترعة مش من الشكاوى اللي كتبتها.",
  "en": "You are a customer service lead who turns complaints into fixes.\nComplaints: [PASTE 10 TO 30 COMPLAINTS OR THEIR SUMMARY]\nBusiness: [WHAT YOU SELL]\nOrder volume in the same period: [NUMBER IF KNOWN]\n\nReturn:\n1. A table: complaint type, how often, share of total orders, and average reply time.\n2. The top three root causes, not symptoms, and how many complaints each one explains.\n3. One fix per cause: exactly where it lands (policy, product page, stock, courier, staff training).\n4. A group apology to affected customers, if the case warrants one.\n5. Three metrics to watch next month to know the fix worked.\n6. One line for the manager: the single thing to fix next week.\n\nExample: \"22 of 40 complaints were about the wrong size. Cause: the size chart is missing on the product page. Fix: a size chart with a photo on every product that has sizes.\"\n\nForbidden: generic advice like \"improve the service\", or invented numbers that are not in the complaints I gave you."
},
{
  "id": "support-handover",
  "section": "support",
  "title_ar": "تسليم حالة عميل لزميلك",
  "title_en": "Handing a customer case to a colleague",
  "desc_ar": "العميل بيكلّم تاني ويلاقي كل حاجة من الأول. ده يطلع ملخص تسليم يتقري في دقيقة.",
  "desc_en": "The customer calls again and has to repeat everything. This produces a handover note readable in a minute.",
  "tags_ar": [
    "تسليم حالة",
    "وردية",
    "خدمة عملاء",
    "ملخص",
    "متابعة"
  ],
  "tags_en": [
    "handover",
    "shift handover",
    "case notes",
    "support",
    "follow-up"
  ],
  "ar": "أنت بتحضّر تسليم حالة عميل لزميل في الشيفت الجاي.\nالمحادثة: [الصق آخر ١٠ رسائل]\nالحالة الحالية: [واقفة على إيه]\nاللي اتوعد بيه العميل: [بالوقت]\nاللي لسه محتاج قرار: [ومين اللي يقرره]\n\nاكتب:\n1. ملخص في ٥ سطور: مين العميل، عايز إيه، إيه اللي اتعمل، واقف على إيه، ومين المسؤول.\n2. اللي اتوعد بيه العميل بالتواريخ، وأي وعد اتأخر.\n3. الخطوة الجاية بالظبط، وامتى، ومين.\n4. جملة واحدة يقولها الزميل للعميل أول ما يكلّمه.\n5. تحذير: أي حاجة متقولش للعميل أو حساسة في الحالة.\n6. قايمة «لو العميل سأل عن…» بأهم ٣ أسئلة متوقعة وردودها.\n\nمثال: «الحالة: أوردر ٤٨٢ — العميل عايز استرجاع، واتوعد برد خلال ٢٤ ساعة (فات ٣ ساعات). المسؤول: قسم المرتجعات. الزميل يقول: أهلاً يا أستاذ [الاسم]، أنا [الاسم]، متابعين حالة أوردرك رقم ٤٨٢.»\n\nممنوع: كتابة بيانات دفع كاملة، أو تسليم من غير اسم مسؤول، أو جملة «شوف اللي قبلي عمل إيه».",
  "en": "You are preparing a customer case handover for a colleague on the next shift.\nConversation: [PASTE THE LAST 10 MESSAGES]\nCurrent state: [WHAT IT IS WAITING ON]\nWhat the customer was promised: [WITH TIMES]\nWhat still needs a decision: [AND WHO DECIDES]\n\nWrite:\n1. A five-line summary: who the customer is, what they want, what was done, what it waits on, and who owns it.\n2. What the customer was promised, with dates, and any promise that slipped.\n3. The exact next step, when, and by whom.\n4. One sentence the colleague says to the customer on first contact.\n5. A warning list: anything not to tell the customer, or anything sensitive in the case.\n6. A \"if the customer asks about...\" list with the three most likely questions and their answers.\n\nExample: \"Case: order 482. The customer wants a refund and was promised a reply within 24 hours (3 hours overdue). Owner: returns desk. The colleague opens with: Hello Mr [NAME], this is [NAME], we are following up on your order 482.\"\n\nForbidden: full payment details, a handover with no named owner, or the line \"see what the person before me did\"."
}
);
