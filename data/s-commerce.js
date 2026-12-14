/* قسم: commerce */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "commerce-product-desc",
  section: "commerce",
  title_ar: "وصف منتج يبيع",
  title_en: "A product description that sells",
  desc_ar: "فايدة قبل مواصفات، وإجابة على اعتراض واحد.",
  desc_en: "Benefit before spec, with one objection answered.",
  tags_ar: ["منتج", "وصف", "متجر", "كوبي"],
  tags_en: ["product", "description", "store", "copy"],
  ar: `اكتب وصف منتج لـ[المنتج].
المعطيات: [المواصفات، الخامة، المقاسات، السعر، لمين].
البنية:
1. سطر أول: الفايدة الأساسية في 10 كلمات، من غير اسم المنتج.
2. فقرة 40 كلمة: المشكلة اللي بيحلها وإزاي.
3. أربع نقاط: فايدة + مواصفة جنبها بين قوسين.
4. اعتراض واحد متوقع وإجابته في سطر.
5. سطر أخير: لمين المنتج ده مش مناسب (بصراحة).
القواعد: ممنوع كلمات زي "فاخر" و"عالي الجودة" من غير دليل ملموس، وممنوع ادعاءات مش في المواصفات.
في النهاية: نسخة مختصرة 30 كلمة للشبكة، وسطر واحد يصلح عنوان.`,
  en: `Write a product description for [PRODUCT].
Inputs: [SPECS, MATERIAL, SIZES, PRICE, WHO IT IS FOR].
Structure:
1. First line: the core benefit in 10 words, without naming the product.
2. A 40-word paragraph: the problem it solves and how.
3. Four bullets: a benefit plus the spec in parentheses.
4. One expected objection and its one-line answer.
5. A closing line: who this product is not for (honestly).
Rules: no words like "luxury" or "high quality" without concrete proof, and no claims beyond the specs.
Finally: a 30-word short version for the grid, and one line usable as a title.`
},
{
  id: "commerce-product-seo",
  section: "commerce",
  title_ar: "وصف منتج للبحث",
  title_en: "A product page that ranks",
  desc_ar: "نص بيخدم البحث من غير ما يبقى حشو كلمات.",
  desc_en: "Copy that serves search without keyword stuffing.",
  tags_ar: ["سيو", "منتج", "متجر", "بحث"],
  tags_en: ["seo", "product", "store", "search"],
  ar: `اكتب صفحة منتج [المنتج] تستهدف بحث [الكلمة المفتاحية] في [البلد].
المطلوب:
1. عنوان الصفحة 60 حرفاً كحد أقصى، فيه الكلمة المفتاحية بشكل طبيعي.
2. وصف ميتا 150 حرفاً، فيه الفايدة مش تكرار العنوان.
3. وصف كامل 250 كلمة، مقسم بعناوين صغيرة (الخامة، الاستخدام، المقاسات، العناية).
4. خمسة أسئلة شائعة، كل سؤال زي ما الناس بتكتبه في البحث.
5. الكلمة المفتاحية مستخدمة في أول 100 كلمة ومرة أو مرتين بعد كده بس.
ممنوع حشو كلمات، وممنوع وصف منسوخ من المصنع. وفي النهاية: قول أي جزء في الصفحة بيفيد التحويل مش البحث بس.`,
  en: `Write a product page for [PRODUCT] targeting the search term [KEYWORD] in [COUNTRY].
Deliver:
1. A page title of 60 characters max, containing the keyword naturally.
2. A 150-character meta description with the benefit, not a copy of the title.
3. A 250-word description split under small headings (material, use, sizes, care).
4. Five FAQs, each phrased the way people actually search.
5. The keyword used in the first 100 words and once or twice after that only.
No keyword stuffing and no copy taken from the manufacturer. Finally: which part of the page serves conversion rather than search.`
},
{
  id: "commerce-price-inquiry",
  section: "commerce",
  title_ar: "رد على استفسار سعر",
  title_en: "Answer a price question",
  desc_ar: "رد يعطي السعر بثقة ويفتح الخطوة اللي بعدها.",
  desc_en: "A reply that states the price confidently and opens the next step.",
  tags_ar: ["سعر", "واتساب", "عميل", "رد"],
  tags_en: ["price", "whatsapp", "customer", "reply"],
  ar: `عميل سأل: "بكام؟" عن [المنتج]، والسعر [السعر]، وفيه [خصم أو عرض أو لا].
اكتب ثلاث نسخ للرد:
1. مباشرة: السعر في أول سطر، ومعلومة واحدة تبرره.
2. مساعدة: السعر مع سؤال يحدد احتياجه (مقاس، كمية، استخدام).
3. عرض: السعر مع عرض محدود بشرط واضح.
القواعد: ممنوع "كلمني خاص" في الرد الأساسي، ممنوع تأخير السعر لفقرتين، وممنوع خصم غير موجود.
كل نسخة 50 كلمة كحد أقصى، وبعدها سطرين: إمتى أستخدم كل نسخة.
وفي النهاية: رد لو العميل قال "غالي".`,
  en: `A customer asked "how much?" about [PRODUCT]. The price is [PRICE] and there is [A DISCOUNT, AN OFFER, OR NOTHING].
Write three reply versions:
1. Direct: price in the first line, with one fact that justifies it.
2. Helpful: price plus a question that clarifies their need (size, quantity, use).
3. Offer: price with a limited offer on a clear condition.
Rules: no "DM me" in the main reply, no burying the price two paragraphs down, and no discount that does not exist.
Each version 50 words max, then two lines on when to use each.
Finally: a reply for when the customer says "too expensive".`
},
{
  id: "commerce-complaint",
  section: "commerce",
  title_ar: "رد على شكوى عميل",
  title_en: "Answer a customer complaint",
  desc_ar: "اعتراف سريع، حل واضح، وبدون تبريرات طويلة.",
  desc_en: "Fast acknowledgment, a clear fix, no long excuses.",
  tags_ar: ["شكوى", "خدمة عملاء", "حل", "تواصل"],
  tags_en: ["complaint", "support", "resolution", "communication"],
  ar: `عميل بيشتكي من [المشكلة]، وطلب [اللي طلبه].
الحقائق: [اللي حصل فعلاً، وإيه اللي نقدر نعمله].
اكتب رد من 5 أسطر:
1. اعتراف بالمشكلة في أول سطر، بدون "نأسف للإزعاج" المعلبة.
2. ما حدث من وجهة نظرنا في سطر، بدون لوم للعميل.
3. الحل المقترح بشكل محدد (استبدال، استرجاع، خصم، إصلاح) ومدة التنفيذ.
4. إجراء وقائي يمنع تكرار المشكلة.
5. سؤال واحد يتأكد إن الحل مقبول.
القواعد: ممنوع وعود مش قادرين ننفذها، وممنوع رد أطول من 100 كلمة.
في النهاية: نسخة أقصر للواتساب، ونسخة لو الحل رفضه العميل.`,
  en: `A customer is complaining about [PROBLEM] and asked for [WHAT THEY WANT].
Facts: [WHAT ACTUALLY HAPPENED, AND WHAT WE CAN DO].
Write a five-line reply:
1. Acknowledge the problem in the first line, without canned "sorry for the inconvenience".
2. What happened from our side in one line, without blaming the customer.
3. The specific fix (replacement, refund, discount, repair) and how long it takes.
4. One preventive step so it does not recur.
5. One question confirming the fix works for them.
Rules: no promises we cannot keep, and no reply longer than 100 words.
Finally: a shorter WhatsApp version, and a version for when they reject the fix.`
},
{
  id: "commerce-returns-policy",
  section: "commerce",
  title_ar: "سياسة إرجاع واستبدال",
  title_en: "A returns and exchange policy",
  desc_ar: "شروط واضحة تحمي المتجر وتفهمها العميل.",
  desc_en: "Clear terms that protect the store and stay readable.",
  tags_ar: ["سياسة", "إرجاع", "استبدال", "متجر"],
  tags_en: ["policy", "returns", "exchange", "store"],
  ar: `اكتب سياسة إرجاع واستبدال لمتجر [نوع المنتجات] بيبيع في [البلد].
المطلوب:
1. المدة المسموحة للإرجاع، ومن إمتى بتبدأ.
2. شروط القبول: حالة المنتج، التغليف، المستندات.
3. الاستثناءات: منتجات مخصصة، منتجات مفتوحة، عروض نهائية.
4. من يتحمل تكلفة الشحن في كل حالة.
5. الخطوات: العميل يعمل إيه بالترتيب، ومدة الرد.
6. مدة الاسترداد وطريقته.
7. نبرة واضحة ومحترمة، بدون تعقيد قانوني.
القواعد: اكتب بلغة يفهمها العميل العادي، وحط كل شرط في سطر، وممنوع بنود مفتوحة زي "للمتجر الحق في الرفض" بدون سبب محدد.
في النهاية: ملخص من 4 أسطر للعميل قبل الشراء.`,
  en: `Write a returns and exchange policy for a [PRODUCT TYPE] store selling in [COUNTRY].
Deliver:
1. The return window and when it starts.
2. Acceptance conditions: product condition, packaging, documents.
3. Exceptions: custom items, opened items, final-sale offers.
4. Who pays shipping in each case.
5. The steps: what the customer does in order, and the response time.
6. Refund timing and method.
7. A clear, respectful tone with no legal maze.
Rules: plain language for an ordinary customer, one condition per line, and no open-ended clauses like "the store may refuse" without a specific reason.
Finally: a four-line summary the customer can read before buying.`
},
{
  id: "commerce-shipping-policy",
  section: "commerce",
  title_ar: "سياسة شحن وتوصيل",
  title_en: "A shipping policy",
  desc_ar: "مواعيد ورسوم ومناطق، بدون وعود تسليم مش مضمونة.",
  desc_en: "Times, fees, and areas without unreliable delivery promises.",
  tags_ar: ["شحن", "توصيل", "سياسة", "متجر"],
  tags_en: ["shipping", "delivery", "policy", "store"],
  ar: `اكتب سياسة شحن لمتجر [نوع المنتجات] في [البلد].
المعطيات: مناطق التوصيل [المناطق]، مدة التجهيز [المدة]، شركة الشحن [الشركة]، رسوم الشحن [الرسوم أو "مجاني فوق مبلغ"].
المطلوب:
1. جدول: المنطقة، مدة التوصيل المتوقعة، الرسوم.
2. متى يتم التجهيز ومتى بيتحسب الطلب من يوم الشحن مش من يوم الطلب.
3. إيه اللي يحصل لو العميل مش موجود، أو العنوان غلط.
4. تتبع الطلب: إزاي العميل يتابع.
5. الحالات الاستثنائية: أعياد، ظروف، مناطق بعيدة.
القواعد: استخدم "متوقع" مش "مضمون" في المواعيد، وممنوع وعود تعويض من غير أساس.
في النهاية: 3 أسئلة شائعة عن الشحن مع إجابات قصيرة.`,
  en: `Write a shipping policy for a [PRODUCT TYPE] store in [COUNTRY].
Inputs: delivery areas [AREAS], handling time [TIME], carrier [CARRIER], shipping fees [FEES OR "free above X"].
Deliver:
1. A table: area, expected delivery time, fees.
2. When handling happens, and that timing counts from dispatch not from order.
3. What happens if the customer is unavailable or the address is wrong.
4. Order tracking: how the customer follows it.
5. Exceptions: holidays, disruptions, remote areas.
Rules: use "expected" rather than "guaranteed" for timings, and make no compensation promises without a basis.
Finally: three shipping FAQs with short answers.`
},
{
  id: "commerce-bad-review",
  section: "commerce",
  title_ar: "رد على تقييم سلبي",
  title_en: "Reply to a negative review",
  desc_ar: "رد عام يطمن الجايين، ويعالج المشكلة فعلاً.",
  desc_en: "A public reply that reassures future buyers and fixes the issue.",
  tags_ar: ["تقييم", "مراجعة", "سمعة", "رد"],
  tags_en: ["review", "reputation", "reply", "feedback"],
  ar: `عندي تقييم سلبي على [المنصة] بيقول:
[الصق التقييم].
الحقائق: [اللي حصل، وهل الشكوى صحيحة].
اكتب رد عام من 60 كلمة:
1. اعتراف محدد باللي حصل، بدون جدال.
2. إجراء تم فعلاً أو هيتعمل، بموعد.
3. دعوة لاستكمال النقاش على قناة خاصة، بدون إفشاء تفاصيل.
4. جملة تطمن القارئ الجديد إن المشكلة دي اتعالجت.
القواعد: ممنوع لوم العميل في العلن، ممنوع ردود متكررة، وممنوع اعتذار عام من غير فعل.
في النهاية: نسخة لو التقييم فيه معلومات غلط، وإزاي أصححها بدون مواجهة.`,
  en: `I have a negative review on [PLATFORM] saying:
[PASTE REVIEW].
Facts: [WHAT HAPPENED, AND WHETHER THE COMPLAINT IS VALID].
Write a 60-word public reply:
1. A specific acknowledgment of what happened, without arguing.
2. An action already taken or to be taken, with a date.
3. An invitation to continue privately, without exposing details.
4. A line that reassures a new reader that this was resolved.
Rules: never blame the customer publicly, no repeated canned replies, and no general apology without an action.
Finally: a version for when the review contains wrong facts, and how to correct them without confrontation.`
},
{
  id: "commerce-discount",
  section: "commerce",
  title_ar: "خصم أو باقة بتحافظ على الربح",
  title_en: "A discount that protects margin",
  desc_ar: "عرض بشرط واضح بدل خصم عشوائي بيأكل الربح.",
  desc_en: "An offer with a clear condition instead of a random cut.",
  tags_ar: ["خصم", "عرض", "ربح", "تسعير"],
  tags_en: ["discount", "offer", "margin", "pricing"],
  ar: `عايز أعمل عرض على [المنتج]، سعره [السعر]، وتكلفته [التكلفة]، والهدف [زيادة الطلبات / تصريف مخزون / جذب عملاء جدد].
اعطني:
1. ثلاث صيغ عرض أفضل من خصم مباشر: باقة، كمية، أو مكافأة.
2. لكل صيغة: الشرط، والسعر النهائي، وهامش الربح بعد العرض، والهدف اللي بيخدمه.
3. أي صيغة خطرها أكبر على الربح، وأي واحدة أبدأ بيها.
4. صياغة العرض للعميل في 30 كلمة.
5. إمتى يوقف العرض، وإزاي أمنع تعوّد العملاء على الخصم.
القواعد: احسب الهامش بالأرقام، ولو عرض معين بيخسر قول كده صريح. ممنوع اقتراح خصم من غير حساب.`,
  en: `I want to run an offer on [PRODUCT] priced at [PRICE] costing [COST], aiming to [MORE ORDERS / CLEAR STOCK / NEW CUSTOMERS].
Give me:
1. Three offer formats better than a flat discount: bundle, quantity, or bonus.
2. For each: the condition, final price, profit margin after the offer, and the goal it serves.
3. Which format is riskiest for margin, and which to start with.
4. Customer-facing wording for the offer in 30 words.
5. When to end the offer, and how to avoid training customers to wait for discounts.
Rules: compute margin in numbers, and say plainly if an offer loses money. Never suggest a discount without the math.`
},
{
  id: "commerce-abandoned-cart",
  section: "commerce",
  title_ar: "رسالة سلة متروكة",
  title_en: "An abandoned cart message",
  desc_ar: "تذكير مفيد بلا إلحاح، وبدون خصم فوري.",
  desc_en: "A useful reminder without pressure or an instant discount.",
  tags_ar: ["سلة", "تذكير", "متجر", "رسالة"],
  tags_en: ["cart", "reminder", "store", "message"],
  ar: `اكتب رسالتين لعميل ساب [المنتج] في السلة، والقناة [واتساب / إيميل].
الرسالة الأولى (بعد ساعة): تذكير محايد، بلا خصم، وبتوضح إن السلة محفوظة، وبتجاوب على سؤال واحد محتمل (الشحن، المقاس، الدفع).
الرسالة الثانية (بعد 24 ساعة): سؤال واحد يساعد، أو معلومة ناقصة، بلا إلحاح. ممنوع خصم في الرسالتين.
القواعد: 45 كلمة كحد أقصى لكل رسالة، بدون "نسيت حاجة؟" المعلبة، وبدون صور كتير.
في النهاية: قول إمتى الخصم يبقى مبرر، وإمتى يبقى تعليم العميل على الانتظار.`,
  en: `Write two messages to a customer who left [PRODUCT] in the cart, on [WHATSAPP / EMAIL].
Message one (after an hour): a neutral reminder with no discount, confirming the cart is saved, and answering one likely question (shipping, size, payment).
Message two (after 24 hours): one helpful question or a missing piece of information, no pressure. No discounts in either.
Rules: 45 words max each, no canned "forgot something?", and no image dump.
Finally: when a discount is justified, and when it just teaches customers to wait.`
},
{
  id: "commerce-new-product",
  section: "commerce",
  title_ar: "إعلان منتج جديد",
  title_en: "Announce a new product",
  desc_ar: "إعلان يقول الفايدة والسعر والخطوة في 3 أسطر.",
  desc_en: "An announcement with benefit, price, and next step in three lines.",
  tags_ar: ["إطلاق", "منتج", "إعلان", "متجر"],
  tags_en: ["launch", "product", "announcement", "store"],
  ar: `اكتب إعلان عن منتج جديد [المنتج] في [المتجر].
المعطيات: الفايدة الأساسية، السعر، العرض الافتتاحي، تاريخ التوفير.
اعطني:
1. رسالة واتساب/إيميل للعملاء الحاليين: 5 أسطر، الفايدة أولاً، والسعر في السطر الثالث.
2. منشور سوشيال: 40 كلمة + سؤال.
3. نص إشعار داخل الموقع (banner): 8 كلمات + زر.
4. عنوان للمنتج في المتجر: 60 حرفاً.
القواعد: ممنوع "أخيراً وصل" و"لا تفوّت الفرصة"، وممنوع مبالغة في الندرة لو المخزون كبير.
في النهاية: سطر واحد يقول الفرق بين المنتج ده والمنتج السابق.`,
  en: `Write an announcement for a new product [PRODUCT] in [STORE].
Inputs: the core benefit, price, launch offer, availability date.
Give me:
1. A WhatsApp/email message to existing customers: five lines, benefit first, price in the third line.
2. A social post: 40 words plus a question.
3. An in-site banner: 8 words plus a button label.
4. A store product title: 60 characters.
Rules: no "finally here" or "don't miss out", and no fake scarcity if stock is large.
Finally: one line on how this differs from the previous product.`
},
{
  id: "commerce-choose-between",
  section: "commerce",
  title_ar: "مساعدة العميل يختار",
  title_en: "Help a customer choose",
  desc_ar: "مقارنة صادقة تنتهي بترشيح واحد.",
  desc_en: "An honest comparison that ends with one recommendation.",
  tags_ar: ["مقارنة", "اختيار", "عميل", "منتجات"],
  tags_en: ["comparison", "choice", "customer", "products"],
  ar: `عميل محتار بين [منتج 1] و[منتج 2]، وبيستخدمه في [الاستخدام]، وميزانيته [الميزانية].
اعطني:
1. جدول مقارنة على 5 معايير تهم الاستخدام ده تحديداً، مش معايير عامة.
2. الفرق اللي هيحسه فعلاً في الاستخدام اليومي، مش الفرق على الورق.
3. لمين كل منتج أنسب، في سطرين.
4. ترشيح واحد صريح مع السبب، وسؤال واحد لو الإجابة تغيّر الترشيح.
5. الخيار الأرخص المعقول لو الميزانية مش كافية.
القواعد: ممنوع ترشيح الاتنين، وممنوع إخفاء عيب معروف في المنتج الموصى به.`,
  en: `A customer is torn between [PRODUCT 1] and [PRODUCT 2], for [USE CASE], with a budget of [BUDGET].
Give me:
1. A comparison table across 5 criteria that matter for this specific use, not generic ones.
2. The difference they will actually feel day to day, not the spec sheet difference.
3. Who each product suits better, in two lines each.
4. One clear recommendation with the reason, plus one question that would change it.
5. A sensible cheaper option if the budget does not stretch.
Rules: do not recommend both, and do not hide a known flaw in the recommended product.`
},
{
  id: "commerce-review-request",
  section: "commerce",
  title_ar: "طلب تقييم بعد الشراء",
  title_en: "Ask for a review after purchase",
  desc_ar: "طلب تقييم بيجيب كلام مفيد مش نجوم بس.",
  desc_en: "A review request that gets useful words, not just stars.",
  tags_ar: ["تقييم", "متابعة", "عميل", "متجر"],
  tags_en: ["review", "follow-up", "customer", "store"],
  ar: `اكتب رسالة طلب تقييم بعد [عدد] أيام من استلام [المنتج].
المطلوب:
1. رسالة من 40 كلمة، بسؤال محدد واحد (مثلاً: إيه أول حاجة لاحظتها؟).
2. سؤالين يساعدوا العميل يكتب تقييم مفيد، بدون إجبار.
3. صياغة لو التقييم كان إيجابي، وصياغة لو كان سلبي.
4. ممنوع تحفيز مالي مقابل التقييم، وممنوع طلب نجوم معينة.
5. إمتى نبعتها (اليوم والساعة) عشان تتحس طبيعية.
في النهاية: نسخة قصيرة جداً للواتساب، وسطر واحد يوضح ليه التقييم المفيد أهم من عدد النجوم.`,
  en: `Write a review request sent [N] days after the customer received [PRODUCT].
Deliver:
1. A 40-word message with one specific question (for example: what did you notice first?).
2. Two questions that help them write a useful review, without pressure.
3. Wording for a positive outcome, and wording for a negative one.
4. No financial incentive for a review, and no asking for a specific star rating.
5. When to send it (day and hour) so it feels natural.
Finally: a very short WhatsApp version, and one line on why a useful review matters more than star count.`
},
{
  "id": "commerce-size-guide",
  "section": "commerce",
  "title_ar": "دليل مقاسات يقلل الاستبدال",
  "title_en": "A size guide that cuts returns",
  "desc_ar": "جدول مقاسات وكلام يخلي العميل يختار صح من أول مرة.",
  "desc_en": "A size table and wording that helps the customer pick right once.",
  "tags_ar": [
    "مقاسات",
    "ملابس",
    "إرجاع",
    "متجر"
  ],
  "tags_en": [
    "sizes",
    "clothing",
    "returns",
    "store"
  ],
  "ar": "ببيع [نوع المنتج] ومشكلة المقاسات عندي إن [المشكلة: استبدال كتير / أسئلة كتير / مقاسات مختلفة من موردين].\nاعمل دليل مقاسات:\n1. الجدول: الأعمدة اللي محتاجة (المقاس، الصدر/الوسط/الطول بالسنتيمتر، ومحيط الكتف لو مهم)، وقولي إزاي تتأكد من الأرقام قبل النشر.\n2. طريقة القياس: 3 خطوات بسيطة للعميل يقيس بيها نفسه (فين يحط الشريط بالظبط)، ونصيحة عن الفرق بين القياس على الجسم والقياس على الهدوم.\n3. التوصية: لكل نوع جسم أو حالة (طويل، عريض شوية، بين مقاسين) — أنهي مقاس يختار وليه.\n4. الملابس الضيقة: تحذير واضح لو المنتج بيجي أصغر من المقاس، وقولي إزاي تتكتب بدون ما تخوف العميل.\n5. جدول الموردين: لو المقاسات بتختلف بين الموديلات، إزاي توضح ده في صفحة المنتج.\n6. الأسئلة: 5 أسئلة شائعة عن المقاسات بإجاباتها.\nالإخراج: الدليل كامل + نسخة مختصرة تحطها في صفحة المنتج + رسالة رد جاهزة على «أنا بين مقاسين، آخد إيه؟».",
  "en": "I sell [PRODUCT TYPE] and my size problem is [TOO MANY EXCHANGES / TOO MANY QUESTIONS / DIFFERENT SIZES FROM SUPPLIERS].\nBuild a size guide:\n1. The table: the columns needed (size, chest or waist, length in cm, shoulder if relevant), and how to confirm the numbers before publishing.\n2. How to measure: three simple steps for the customer (exactly where the tape goes), and the difference between body measurements and garment measurements.\n3. Recommendation: for each body type or case (tall, broader, between sizes), which size to pick and why.\n4. Runs small: a clear warning if the item runs small, worded so it does not scare the customer away.\n5. Supplier variation: if sizing differs between models, how to show that on the product page.\n6. Questions: five common size questions with answers.\nOutput: the full guide, a short version for the product page, and a ready reply to I am between two sizes, which one?"
},
{
  "id": "commerce-order-status",
  "section": "commerce",
  "title_ar": "رد على «فين أوردري»",
  "title_en": "Reply to where is my order",
  "desc_ar": "رد بيقول الحقيقة والموعد، وبيقلل الرسائل المتكررة.",
  "desc_en": "A reply with the real status and date that cuts repeat messages.",
  "tags_ar": [
    "طلبات",
    "شحن",
    "خدمة عملاء",
    "متابعة"
  ],
  "tags_en": [
    "orders",
    "shipping",
    "support",
    "follow-up"
  ],
  "ar": "العميل بيسأل عن أوردر متأخر: [تفاصيل الحالة: اتطلب امتى، اتبعت امتى، شركة الشحن، آخر تحديث].\n1. الرد: أول سطر يقول الحالة الحقيقية بدون لف، وبعده الموعد الجديد المتوقع (بتاريخ محدد، مش «قريباً»).\n2. المسؤولية: لو التأخير مننا، قول كده بوضوح؛ لو من شركة الشحن، قول كده بدون ما ترمي المسؤولية بالكامل.\n3. الخطوة: إيه اللي أنت بتعمله دلوقتي (تتبع، استفسار عند الشحن، بديل)، وإمتى هيرد عليه تاني.\n4. الخيارات: لو التأخير طويل، اعرض خيارين (استمرار بخصم بسيط / إلغاء واسترجاع) بشرط تكون قادر فعلاً على الاتنين.\n5. التوقعات: موعد محدد للرد الجاي، والتزام بيه.\n6. الوقاية: نص رسالة تأكيد الطلب اللي تقلل السؤال ده من الأول (بيقول إمتى يشحن، وإمتى يوصل، وإزاي يتتبع).\nممنوع: وعود بمواعيد مش متأكد منها، ولوم العميل.\nالإخراج: الرد كامل + نسخة واتساب قصيرة + رسالة تحديث لو الشحنة اتأخرت تاني.",
  "en": "The customer is asking about a delayed order: [DETAILS: ORDERED WHEN, SHIPPED WHEN, CARRIER, LAST UPDATE].\n1. Reply: the first line states the real status plainly, then the new expected date (a specific date, not soon).\n2. Responsibility: if the delay is ours, say so clearly; if it is the carrier's, say that without dumping all blame.\n3. Action: what you are doing right now (tracking, a carrier inquiry, a replacement), and when they hear from you again.\n4. Options: for a long delay, offer two (continue with a small discount, or cancel and refund), only if you can truly do both.\n5. Expectation: a specific date for the next update, and keep it.\n6. Prevention: the wording of the order confirmation that reduces this question (ships when, arrives when, how to track).\nForbidden: promising dates you are unsure of, and blaming the customer.\nOutput: the full reply, a short WhatsApp version, and an update message if the shipment slips again."
},
{
  "id": "commerce-whatsapp-catalog",
  "section": "commerce",
  "title_ar": "كتالوج واتساب مختصر",
  "title_en": "A WhatsApp catalog",
  "desc_ar": "وصف منتج في 3 أسطر ينفع للكتالوج وللرسالة، بلا حشو.",
  "desc_en": "A three-line product blurb for the catalog and the chat, no filler.",
  "tags_ar": [
    "واتساب",
    "كتالوج",
    "منتج",
    "وصف"
  ],
  "tags_en": [
    "whatsapp",
    "catalog",
    "product",
    "description"
  ],
  "ar": "عندي [عدد] منتج، وعايز أعمل كتالوج واتساب للعميل اللي بيسأل «عندك إيه؟».\nلكل منتج اكتب:\n1. سطر واحد: اسم المنتج + أهم فايدة (مش أهم مواصفة).\n2. سطر تاني: المقاس أو الكمية أو المكون الأساسي — الحاجة اللي بتفرق في القرار.\n3. سطر تالت: السعر + إيه اللي بياخده (الكمية/العلبة/الضمان).\n4. كلمة واحدة تصنيف للبحث في الكتالوج (زي: عناية، هدايا، مطبخ).\n5. صورة: إيه اللي لازم يبان في الصورة لهذا المنتج بالظبط.\nالقواعد: مفيش كلام تسويقي («جودة عالية»)، مفيش إيموجي أكتر من واحد في السطر، وكل رسالة تقف في 60 كلمة.\nالإخراج: الكتالوج كامل بصيغة تنسخها في واتساب + رسالة تعريف بالكتالوج + 3 قوالب رد على الأسئلة المتكررة (السعر، التوصيل، المقاس).",
  "en": "I have [NUMBER] products and want a WhatsApp catalog for the customer who asks what do you have.\nFor each product write:\n1. One line: product name plus the main benefit (not the main spec).\n2. Second line: size, quantity, or the key ingredient, the thing that decides the purchase.\n3. Third line: price plus what they get (quantity, box, warranty).\n4. One classification word for searching the catalog (like care, gifts, kitchen).\n5. Image: exactly what must be visible for this product.\nRules: no marketing talk (high quality), no more than one emoji per line, and each message under 60 words.\nOutput: the full catalog in a WhatsApp-ready format, an intro message for the catalog, and three reply templates (price, delivery, size)."
},
{
  "id": "commerce-preorder",
  "section": "commerce",
  "title_ar": "بيع بالطلب المسبق",
  "title_en": "Selling on preorder",
  "desc_ar": "شروط واضحة للطلب المسبق تحمي المتجر والعميل.",
  "desc_en": "Clear preorder terms that protect the store and the buyer.",
  "tags_ar": [
    "طلب مسبق",
    "إطلاق",
    "شروط",
    "متجر"
  ],
  "tags_en": [
    "preorder",
    "launch",
    "terms",
    "store"
  ],
  "ar": "هنفتح طلب مسبق لمنتج [الاسم]، والتسليم هيبدأ [التاريخ]، والكمية المتاحة [العدد].\nاكتب:\n1. صفحة الطلب المسبق: إيه اللي بيتحجز، إمتى يتسلم بالظبط، وإيه اللي يحصل لو التأخير حصل.\n2. الشروط: هل الدفع كامل ولا عربون؟ هل السعر ثابت ولا ممكن يتغير؟ إمتى يحق للعميل يلغي ويسترد؟ (اكتبها كقواعد واضحة).\n3. نص فوق زرار الشراء في 3 أسطر: إنه طلب مسبق، تاريخ التسليم، وإيه اللي لو اتأخر.\n4. رسالة تأكيد الطلب: بتعيد تأكيد التاريخ، وتقول إزاي يتابع، وإيه اللي يحصل لو حصل تأخير.\n5. رسالة التأخير: لو التسليم اتأخر، نص يوضح السبب، التاريخ الجديد، وحق العميل في الاسترداد.\n6. الحماية: إيه اللي لازم يكون جاهز قبل ما تاخد فلوس (شريك تصنيع، تاريخ مؤكد، سياسة استرداد).\nالإخراج: النصوص الستة + قائمة المخاطر اللي ممكن تخليك ملزم بحاجة مش قادر عليها + نسخة قصيرة للسوشيال.",
  "en": "We are opening a preorder for [PRODUCT], delivery starts [DATE], with [QUANTITY] available.\nWrite:\n1. The preorder page: what is being reserved, exactly when it ships, and what happens if it is delayed.\n2. Terms: full payment or deposit? Is the price locked? When may the customer cancel and get a refund? Write these as clear rules.\n3. A three-line note above the buy button: this is a preorder, the delivery date, and what happens if it slips.\n4. Order confirmation: restates the date, says how to follow up, and what happens on a delay.\n5. Delay message: the reason, the new date, and the customer's right to a refund.\n6. Protection: what must be in place before taking money (a manufacturer, a confirmed date, a refund policy).\nOutput: the six texts, a list of the risks that could leave you obligated to something you cannot deliver, and a short social version."
},
{
  "id": "commerce-out-of-stock",
  "section": "commerce",
  "title_ar": "رد لما المنتج يخلص",
  "title_en": "When the item is out of stock",
  "desc_ar": "تحوّل الرفض لطلب مسبق بدل ما تخسر العميل.",
  "desc_en": "Turns a no into a waitlist instead of losing the customer.",
  "tags_ar": [
    "مخزون",
    "قائمة انتظار",
    "بدائل",
    "متجر"
  ],
  "tags_en": [
    "stock",
    "waitlist",
    "alternatives",
    "store"
  ],
  "ar": "المنتج [الاسم] خلص من المخزون، والعميل بيسأل عنه.\nاكتب رد:\n1. أول سطر: إنه خلص فعلاً، والموعد المتوقع للتوفر (لو معروف ومؤكد، وإلا متقولش تاريخ).\n2. البديل: بديلين حقيقيين متوفرين (منتج تاني بنفس الفايدة، أو مقاس/لون مختلف)، مع فرق واحد واضح لكل بديل.\n3. قائمة الانتظار: إزاي العميل يسجل، وإيه اللي هيوصله (رسالة واحدة بس لما يتوفر، مش سلسلة تسويق).\n4. لو الكمية جاية قليلة: قول كده بصراحة، واقترح الحجز لو النظام بيسمح.\n5. الحفاظ على العلاقة: مفيش «للأسف غير متوفر» وينتهي الرد.\nالإخراج: الرد كامل + نص رسالة قائمة الانتظار + نص إشعار التوفر + نسخة لصفحة المنتج توضح حالة المخزون.",
  "en": "[PRODUCT] is out of stock and the customer is asking about it.\nWrite the reply:\n1. First line: it is genuinely out, and the expected restock date (only if known and confirmed, otherwise no date).\n2. Alternative: two real in-stock options (a different product with the same benefit, or another size or color), with one clear difference each.\n3. Waitlist: how to sign up, and what they get (one message when it lands, not a marketing sequence).\n4. Low incoming quantity: say so plainly and offer a reservation if the system allows.\n5. Keep the relationship: no sorry it is unavailable and nothing else.\nOutput: the full reply, the waitlist message, the restock notification, and product-page wording showing stock status."
},
{
  "id": "commerce-cod-followup",
  "section": "commerce",
  "title_ar": "متابعة طلبات الدفع عند الاستلام",
  "title_en": "Following up on cash-on-delivery orders",
  "desc_ar": "تأكيد الطلب قبل الشحن، وتقليل المرتجعات والرفض.",
  "desc_en": "Confirm before shipping and cut refusals and returns.",
  "tags_ar": [
    "دفع عند الاستلام",
    "شحن",
    "تأكيد",
    "متجر"
  ],
  "tags_en": [
    "cod",
    "shipping",
    "confirmation",
    "store"
  ],
  "ar": "ببيع بالدفع عند الاستلام، ونسبة الرفض عند التوصيل [النسبة].\nاعمل نظام متابعة:\n1. رسالة تأكيد قبل الشحن: 4 أسطر بتأكد المنتج والمقاس والعنوان والسعر الإجمالي، وبتطلب رد بـ«تأكيد» أو «تعديل».\n2. رسالة الشحن: رقم التتبع، الموعد المتوقع، وإيه اللي محتاج يكون معاه (المبلغ بالظبط، رقم للتواصل).\n3. رسالة قبل التوصيل بيوم: تذكير بسيط، وتأكيد إن حد موجود.\n4. لو العميل مردش على التأكيد: محاولة تانية بموعد، وبعدها إلغاء الطلب باحترام وبدون لوم.\n5. تقليل الرفض: 5 أسباب شائعة للرفض (السعر، المقاس، التوقع مختلف، التأخير، إنه اتغير رأيه) وإزاي تمنع كل واحد منهم من الأول.\n6. الممنوع: مكالمات كتير، رسائل تهديد، أو إرسال طلب غير مؤكد عشان «نجرب». \nالإخراج: الرسائل الأربعة + سيناريو القرار (إمتى تشحن وإمتى تلغي) + جدول يوضح النسبة المتوقعة بعد التطبيق.",
  "en": "I sell cash on delivery and my refusal rate on delivery is [PERCENT].\nBuild a follow-up system:\n1. Pre-ship confirmation: four lines confirming product, size, address, and total, asking for a reply of confirm or change.\n2. Shipping message: tracking number, expected date, and what they need on hand (the exact amount, a reachable number).\n3. Day-before message: a light reminder and a check that someone will be there.\n4. No reply to confirmation: one more attempt with a time, then cancel politely with no blame.\n5. Cutting refusals: five common reasons (price, size, different expectation, delay, changed their mind) and how to prevent each up front.\n6. Forbidden: too many calls, threatening messages, or shipping unconfirmed orders just to try.\nOutput: the four messages, the decision rule (when to ship, when to cancel), and the expected rate after applying it."
},
{
  "id": "commerce-warranty",
  "section": "commerce",
  "title_ar": "سياسة ضمان مفهومة",
  "title_en": "A warranty policy people understand",
  "desc_ar": "إيه اللي مغطى وإيه اللي لأ، وإزاي يطالب، في صفحة واحدة.",
  "desc_en": "What is covered, what is not, and how to claim, on one page.",
  "tags_ar": [
    "ضمان",
    "سياسة",
    "خدمة بعد البيع",
    "متجر"
  ],
  "tags_en": [
    "warranty",
    "policy",
    "after-sales",
    "store"
  ],
  "ar": "عندي متجر [نوع المنتجات]، وعايز سياسة ضمان.\n1. المدة: كام شهر/سنة، ومن إمتى تبدأ (من الشراء ولا من الاستلام)، وهل بتتجدد مع الاستبدال.\n2. المغطى: قائمة واضحة (عيوب تصنيع، مكون تالف من غير سبب)، مع أمثلة عملية لكل حالة.\n3. غير المغطى: استخدام خاطئ، تلف من السقوط، إصلاح عند حد تاني، الاستهلاك الطبيعي — بصياغة مفهومة مش قانونية.\n4. المطلوب للضمان: إيه اللي العميل يقدمه (فاتورة، صورة، رقم طلب)، وإزاي يقدمه (نموذج، واتساب، فرع).\n5. الخطوات: من الطلب للقرار في كام يوم، ومين بيفحص، وإيه الخيارات (إصلاح، استبدال، استرداد) وامتى كل واحد.\n6. الاستثناءات الزمنية: بعد كام يوم يتحول من استبدال لإصلاح، وبعد كام يوم يخلص الضمان.\nالإخراج: السياسة كاملة + نسخة مختصرة (5 نقاط) تحطها في صفحة المنتج + رسالة رد جاهزة على «هل في ضمان؟».",
  "en": "I have a [PRODUCT TYPE] store and want a warranty policy.\n1. Period: how many months or years, when it starts (purchase or delivery), and whether it renews on replacement.\n2. Covered: a clear list (manufacturing defects, a part failing with no cause), with a practical example per case.\n3. Not covered: misuse, drop damage, repair elsewhere, normal wear, worded plainly rather than legally.\n4. What to provide: invoice, photo, order number, and how to submit (form, WhatsApp, branch).\n5. Steps: from claim to decision in how many days, who inspects, and the options (repair, replace, refund) with when each applies.\n6. Time limits: after how many days replacement becomes repair, and when coverage ends.\nOutput: the full policy, a five-point short version for the product page, and a ready reply to is there a warranty?"
},
{
  "id": "commerce-loyalty",
  "section": "commerce",
  "title_ar": "برنامج نقاط للعملاء",
  "title_en": "A points program for regulars",
  "desc_ar": "نقاط بسيطة ومكافأة مفهومة، بتخلي العميل يرجع بدون خصم دائم.",
  "desc_en": "Simple points and a clear reward that brings people back without a permanent discount.",
  "tags_ar": [
    "ولاء",
    "نقاط",
    "عملاء",
    "مكافأة"
  ],
  "tags_en": [
    "loyalty",
    "points",
    "customers",
    "reward"
  ],
  "ar": "عندي متجر [النوع]، متوسط الطلب [المبلغ]، والهامش [النسبة]. اعمل برنامج نقاط.\n1. القاعدة: كام نقطة لكل [مبلغ]، وقيمة النقطة، بحيث التكلفة تفضل أقل من [نسبة] من الهامش — احسبها بأرقام.\n2. المكافأة: إيه اللي العميل ياخده (خصم، منتج صغير، شحن مجاني، خدمة)، وقولي أنهي واحد تكلفته أقل وإحساسه أكبر.\n3. المستويات: هل محتاج مستويات؟ لو أيوة، 3 بس، وكل مستوى: الشرط، الميزة، وكم عميل هيدخل فيه تقريباً.\n4. الشروط: مدة صلاحية النقاط، هل تنفع مع العروض التانية، وإيه اللي يحصل لو رجع طلب.\n5. التواصل: إمتى تقول للعميل رصيده (بعد الشراء، في عيد ميلاده، لما يقرب من مكافأة)، ورسالة لكل حالة.\n6. القياس: مؤشرين بس (نسبة التكرار، متوسط قيمة الطلب)، وإزاي تعرف إن البرنامج مش بيخسرك فلوس.\nالإخراج: البرنامج كامل + حساب التكلفة + 3 رسائل جاهزة + متى توقف البرنامج لو مش نافع.",
  "en": "I have a [TYPE] store, average order [AMOUNT], margin [PERCENT]. Build a points program.\n1. The rule: points per [AMOUNT] and the value of a point, keeping the cost under [PERCENT] of margin, with the numbers worked out.\n2. The reward: what they get (a discount, a small product, free shipping, a service), and which costs least while feeling biggest.\n3. Tiers: do we need them? If yes, three only, each with the condition, the benefit, and roughly how many customers land in it.\n4. Terms: points expiry, whether they stack with other offers, and what happens on a return.\n5. Communication: when to tell the customer their balance (after purchase, on their birthday, near a reward), with a message for each.\n6. Measurement: two metrics only (repeat rate, average order value), and how to tell the program is not losing money.\nOutput: the full program, the cost math, three ready messages, and when to shut it down if it does not work."
},
{
  "id": "commerce-wholesale-quote",
  "section": "commerce",
  "title_ar": "عرض سعر بالجملة",
  "title_en": "A wholesale quote",
  "desc_ar": "سعر بالكمية وشروط واضحة، بدل رد عائم على طلب الجملة.",
  "desc_en": "Tiered pricing and clear terms instead of a vague bulk reply.",
  "tags_ar": [
    "جملة",
    "عرض سعر",
    "B2B",
    "تسعير"
  ],
  "tags_en": [
    "wholesale",
    "quote",
    "b2b",
    "pricing"
  ],
  "ar": "عميل بيطلب [المنتج] بكمية كبيرة. سعر التجزئة [السعر]، وسعر التكلفة [التكلفة].\nاعمل عرض سعر:\n1. الشرائح: 3 شرائح كمية بأسعار مختلفة، بحيث السعر يقل مع الكمية لكن يفضل فوق التكلفة بـ[نسبة] على الأقل — احسبها.\n2. الشروط: أقل كمية، مدة صلاحية العرض، طريقة الدفع (مقدم/عند التسليم/تحويل)، ومدة التسليم من تاريخ الدفع.\n3. اللي مش داخل السعر: التوصيل، التركيب، التغليف الخاص، الضرائب — اذكرها بوضوح.\n4. المرونة: إيه اللي ممكن يتفاوض عليه (سعر، مدة دفع، كمية) وإيه اللي ثابت، عشان تعرف تقف فين.\n5. النص: عرض سعر مكتوب في صفحة واحدة (مقدمة، الشرائح، الشروط، الخطوة الجاية).\n6. الحدود: إمتى تقول لأ (كمية أقل من التكلفة، عميل بيسأل عن حاجات بره نطاقك).\nالإخراج: العرض + حساب الربح لكل شريحة + رسالة إيميل مختصرة + رد جاهز لو طلب خصم أكتر.",
  "en": "A customer wants [PRODUCT] in a large quantity. Retail price is [PRICE], cost is [COST].\nBuild a quote:\n1. Tiers: three quantity tiers at different prices, with price falling as quantity rises but staying at least [PERCENT] above cost, worked out.\n2. Terms: minimum quantity, quote validity, payment terms (deposit / on delivery / transfer), and lead time from payment.\n3. Not included: delivery, installation, custom packaging, taxes, all stated plainly.\n4. Room to move: what can be negotiated (price, payment terms, quantity) and what is fixed, so you know where to stand.\n5. The document: a one-page quote (intro, tiers, terms, next step).\n6. Limits: when to say no (quantity below cost, a buyer asking for things outside your scope).\nOutput: the quote, the profit per tier, a short email version, and a ready reply if they push for more discount."
},
{
  "id": "commerce-supplier-inquiry",
  "section": "commerce",
  "title_ar": "استفسار لمورد",
  "title_en": "A supplier inquiry",
  "desc_ar": "رسالة تجيب سعر وموعد وشروط من غير 10 إيميلات متبادلة.",
  "desc_en": "A message that gets price, timing, and terms without ten emails.",
  "tags_ar": [
    "موردين",
    "شراء",
    "استفسار",
    "B2B"
  ],
  "tags_en": [
    "suppliers",
    "sourcing",
    "inquiry",
    "b2b"
  ],
  "ar": "محتاج أشتري [المنتج] بكمية [العدد] شهرياً، من موردين في [السوق/البلد].\nاكتب رسالة استفسار أولى:\n1. التعريف في سطر واحد: أنا مين، ببيع إيه، وحجم الطلب المتوقع (بالأرقام).\n2. المطلوب: المواصفات بدقة (المقاس، المادة، اللون، التغليف)، الكمية للطلب الأول والكمية الشهرية.\n3. الشروط اللي محتاج أعرفها في أول رد: سعر الكمية، أقل كمية، مدة الإنتاج، شروط الدفع، تكلفة الشحن، وهل ممكن عينة.\n4. العينة: إزاي تطلب عينة، وكام تدفع فيها، وكم تستغرق.\n5. المصداقية: سؤالين يبينوا إنهم موردين حقيقيين (عملاء سابقين، شهادات، مصنع ولا وسيط).\n6. الممنوع: رسالة طويلة، أو طلب سعر من غير مواصفات واضحة.\nالإخراج: الرسالة كاملة + جدول مقارنة للموردين (السعر، المدة، الشروط) + 5 أسئلة أسألها بعد الرد الأول + علامات المورد المشبوه.",
  "en": "I need to buy [PRODUCT] at [QUANTITY] per month from suppliers in [MARKET / COUNTRY].\nWrite a first inquiry:\n1. One line of introduction: who I am, what I sell, and the expected order volume, in numbers.\n2. The ask: exact specs (size, material, color, packaging), first order quantity, and monthly quantity.\n3. What I need in the first reply: unit price at volume, minimum order, production time, payment terms, shipping cost, and whether samples are possible.\n4. Sample: how to request one, what it costs, and how long it takes.\n5. Credibility: two questions that show whether they are real (past clients, certificates, factory or middleman).\n6. Forbidden: a long message, or asking for a price without clear specs.\nOutput: the full message, a supplier comparison table (price, lead time, terms), five questions to ask after the first reply, and the signs of a questionable supplier."
},
{
  "id": "commerce-photo-brief",
  "section": "commerce",
  "title_ar": "بريف صور منتجات للمصور",
  "title_en": "A product photo brief for a photographer",
  "desc_ar": "قائمة اللقطات المطلوبة والستايل، عشان تستلم صور جاهزة للمتجر.",
  "desc_en": "The shot list and style, so what comes back is ready for the store.",
  "tags_ar": [
    "صور منتجات",
    "بريف",
    "مصور",
    "متجر"
  ],
  "tags_en": [
    "product photos",
    "brief",
    "photographer",
    "store"
  ],
  "ar": "عايز بريف تصوير لـ[عدد] منتج من [الفئة]، والصور هتستخدم في [الموقع / إنستجرام / إعلانات].\n1. قائمة اللقطات لكل منتج: أمامية، خلفية، تفصيل، مع الاستخدام، ولقطة جماعية — وحدد أنهي لقطات أساسية وأنهي إضافية.\n2. الستايل: خلفية (لون/مادة)، الإضاءة (ناعمة/قوية، اتجاه)، الظل (طبيعي/بدون)، ومزاج الصور.\n3. المقاسات: لكل لقطة النسبة (1:1، 4:5، 16:9) والدقة، ومساحة التنفس حوالين المنتج.\n4. التفاصيل اللي لازم تبان: النص المطبوع، الخياطة، الملمس، أو اللون الحقيقي — قولي لكل منتج إيه اللي مينفعش يطلع غلط.\n5. اللي ممنوع: تعديل شكل المنتج، فلتر يغيّر اللون، إضافة عناصر مش موجودة.\n6. التسليم: عدد الصور، صيغة الملفات، الأسماء، وموعد التسليم، ومراجعة واحدة بس قبل التسليم النهائي.\nالإخراج: البريف كامل + جدول لقطات قابل للطباعة + نموذج موافقة على الستايل قبل التصوير.",
  "en": "I need a photo brief for [NUMBER] products in [CATEGORY], to be used on [WEBSITE / INSTAGRAM / ADS].\n1. Shot list per product: front, back, detail, in use, and group shot, marking which are essential and which are extra.\n2. Style: background (color or material), lighting (soft or hard, direction), shadow (natural or none), and the mood.\n3. Sizes: per shot, the ratio (1:1, 4:5, 16:9) and resolution, plus the breathing room around the product.\n4. Details that must show: printed text, stitching, texture, or true color, with what must not go wrong per product.\n5. Forbidden: reshaping the product, a filter that shifts color, adding elements that are not there.\n6. Delivery: number of images, file format, naming, due date, and one review round before final delivery.\nOutput: the full brief, a printable shot table, and a style approval sheet to sign before the shoot."
},
{
  "id": "commerce-refund-reply",
  "section": "commerce",
  "title_ar": "رد على طلب استرجاع",
  "title_en": "Reply to a refund request",
  "desc_ar": "قرار واضح بمعلومة، وبديل لو مش من حقه استرجاع.",
  "desc_en": "A clear decision with reasons, and an option when a refund is not due.",
  "tags_ar": [
    "استرجاع",
    "استرداد",
    "شكوى",
    "متجر"
  ],
  "tags_en": [
    "refund",
    "returns",
    "complaint",
    "store"
  ],
  "ar": "عميل بيطلب استرجاع: [تفاصيل: إيه اللي اشتراه، امتى، السبب، وحالة المنتج].\nالسياسة: [الصق شروط الاسترجاع].\n1. القرار: استرجاع كامل / استرجاع جزئي / استبدال / رفض — بناءً على السياسة والحالة، مع السبب.\n2. الرد: أول سطر القرار، بعده السبب في سطر، بعدها الخطوات اللي هو يعملها (وإمتى فلوسه ترجع، وكام يوم).\n3. لو الرفض: اشرح السبب بجملة محترمة، واعرض بديل (استبدال، رصيد، خصم على الطلب الجاي) لو ممكن.\n4. لو الخطأ مننا: اعترف بسرعة، ومتطلبش منه مجهود زيادة (متخليهوش يصور أو يبعت حاجة تانية لو مش لازم).\n5. الحالات الحدّية: المنتج مستخدم، التغليف مفتوح، فاتورة مش موجودة — قولي إيه القرار في كل حالة وليه.\n6. الممنوع: ردود قوالب باردة، تأخير بدون تفسير، أو وعود باسترداد مش هيتنفذ.\nالإخراج: الرد كامل + نسخة قصيرة للواتساب + نص تعديل للسياسة لو فيها ثغرة ظهرت من الحالة دي.",
  "en": "A customer is asking for a refund: [WHAT THEY BOUGHT, WHEN, THE REASON, ITEM CONDITION].\nPolicy: [PASTE REFUND TERMS].\n1. Decision: full refund / partial / exchange / decline, based on the policy and the case, with the reason.\n2. Reply: the decision first, the reason in one line, then the steps they take, when the money returns, and how many days.\n3. If declining: explain the reason in one respectful sentence and offer an alternative (exchange, store credit, a discount on the next order) where possible.\n4. If the fault is ours: admit it fast and do not make them do extra work (no photos or another message if unnecessary).\n5. Edge cases: item used, packaging opened, no invoice, with the decision and reason for each.\n6. Forbidden: cold template replies, unexplained delays, or promising a refund that will not happen.\nOutput: the full reply, a short WhatsApp version, and a policy edit if this case exposed a gap."
}
);

/* دفعة تانية: 8 برومبتات */
window.PROMPTS.push(
{
  "id": "commerce-upsell",
  "section": "commerce",
  "title_ar": "بيع إضافي بعد الطلب",
  "title_en": "Upsell after the order",
  "desc_ar": "برومبت يقترح إضافة على الطلب من غير ما يضايق العميل.",
  "desc_en": "Suggests an add-on after checkout without annoying the customer.",
  "tags_ar": ["مبيعات", "أب سيل", "متجر", "عروض"],
  "tags_en": ["sales", "upsell", "ecommerce", "offers"],
  "ar": `عايز أقترح منتج إضافي بعد ما العميل يخلص الطلب في [المتجر].
اعملي:
1. 3 اقتراحات مناسبة لكل فئة منتجات (مش عشوائية).
2. نص الاقتراح: سطر واحد يوضح الفايدة مش الخصم.
3. التوقيت: في صفحة الشكر ولا إيميل بعد ساعة ولا في الشنطة.
4. إزاي تعرض السعر بحيث يبان إضافة بسيطة مش طلب جديد.
5. إزاي تتعامل مع العميل اللي رفض الاقتراح مرتين (توقف).
6. إزاي تقيس النتيجة: نسبة القبول والأثر على الإرجاع.
ممنوع: اقتراح حاجة مش مرتبطة، أو خصم على حساب الربح، أو تكرار الاقتراح في كل صفحة.`,
  "en": `I want to suggest an add-on after a customer finishes an order in [STORE].
Give me:
1. Three fitting suggestions per product category (not random).
2. The suggestion copy: one line about the benefit, not the discount.
3. Timing: thank-you page, an email an hour later, or in the cart.
4. How to present the price so it reads as a small addition, not a new order.
5. What to do when a customer declines twice (stop).
6. How to measure: acceptance rate and its effect on returns.
Forbidden: suggesting something unrelated, discounting into the margin, or repeating the offer on every page.`
},
{
  "id": "commerce-exchange",
  "section": "commerce",
  "title_ar": "استبدال مقاس أو لون",
  "title_en": "Exchanging a size or color",
  "desc_ar": "برومبت يكتب رد استبدال واضح يقلل الزعل والمشاكل.",
  "desc_en": "Writes a clear exchange reply that reduces frustration and errors.",
  "tags_ar": ["استبدال", "خدمة عملاء", "متجر", "سياسات"],
  "tags_en": ["exchange", "support", "ecommerce", "policy"],
  "ar": `عميل عايز يستبدل [المنتج] بمقاس/لون تاني في [المتجر].
اكتبلي:
1. رد أول: تأكيد إن الطلب مفهوم + الخطوة الجاية في سطر.
2. الشروط بشكل واضح: المدة، حالة المنتج، مين يدفع الشحن.
3. الخطوات: 3 خطوات مرقمة، كل واحدة واضحة.
4. لو المقاس المطلوب مش متاح: بدائل مرتبة (لون تاني، استرداد، انتظار).
5. رسالة متابعة بعد الاستبدال للتأكد إن المقاس ظبط.
6. نص السياسة المختصر اللي يتحط في صفحة الاستبدال.
الأسلوب: بشري ومباشر، بدون نسخ ولصق رسمي.
ممنوع: شروط مخفية، أو وعود بمواعيد مش مضمونة.`,
  "en": `A customer wants to exchange [PRODUCT] for another size or color at [STORE].
Write:
1. An opening reply: confirm the request is understood plus the next step in one line.
2. Clear conditions: window, product condition, who pays shipping.
3. The steps: three numbered, each obvious.
4. If the requested size is out of stock: ordered alternatives (another color, refund, wait).
5. A follow-up message after the exchange to confirm the fit.
6. A short policy text for the exchange page.
Tone: human and direct, no copy-paste formality.
Forbidden: hidden conditions, or promising dates you can't guarantee.`
},
{
  "id": "commerce-payment-reminder",
  "section": "commerce",
  "title_ar": "تذكير بسداد مستحق",
  "title_en": "Reminding about a payment due",
  "desc_ar": "برومبت يكتب تذكير دفع حازم ومحترم في نفس الوقت.",
  "desc_en": "Writes a payment reminder that is firm and still respectful.",
  "tags_ar": ["تحصيل", "دفع", "عملاء", "رسائل"],
  "tags_en": ["collections", "payment", "customers", "messages"],
  "ar": `عندي عميل [اسم/نوع العميل] عليه مبلغ [المبلغ] مستحق من [التاريخ].
اكتبلي 3 رسائل تذكير:
1. قبل الموعد بيومين: ودّية، بتفترض إنه هيدفع.
2. بعد الموعد بـ3 أيام: أوضح، بتطلب تاريخ محدد.
3. بعد أسبوعين: حازمة، بتذكر الخطوة الجاية (إيقاف خدمة/تحصيل).
لكل رسالة: الموضوع، النص (5 سطور أقصى)، والملفات المرفقة (فاتورة، كشف حساب).
قواعد: مفيش تهديد، مفيش اعتذار عن المطالبة، والأرقام واضحة.
كمان: اكتب رد على "مش معايا دلوقتي" باقتراح خطة سداد على أقساط.
ممنوع: إحراج العميل، أو رسائل عامة من غير رقم وتاريخ.`,
  "en": `A customer ([NAME / TYPE]) owes [AMOUNT] that was due on [DATE].
Write three reminder messages:
1. Two days before: friendly, assuming they'll pay.
2. Three days after: clearer, asking for a specific date.
3. Two weeks after: firm, naming the next step (service pause / collections).
For each: subject line, body (five lines max), and attachments (invoice, statement).
Rules: no threats, no apologizing for asking, and the numbers stated plainly.
Also: write a reply to "I don't have it right now" proposing an installment plan.
Forbidden: embarrassing the customer, or generic messages without the amount and date.`
},
{
  "id": "commerce-b2b-catalog",
  "section": "commerce",
  "title_ar": "كتالوج بالجملة",
  "title_en": "Wholesale catalog",
  "desc_ar": "برومبت يجهّز كتالوج جملة يخلي التاجر يطلب من غير أسئلة.",
  "desc_en": "Builds a wholesale catalog that lets a retailer order without questions.",
  "tags_ar": ["جملة", "كتالوج", "B2B", "موردين"],
  "tags_en": ["wholesale", "catalog", "b2b", "suppliers"],
  "ar": `عايز أعمل كتالوج بالجملة لمنتجات [النوع] لتجار التجزئة.
اعملي هيكل الكتالوج:
1. الصفحة الأولى: مين إحنا، الحد الأدنى للطلب، ومناطق التوصيل.
2. جدول المنتجات: الكود، الوصف، المقاسات، سعر الجملة، أقل كمية، سعر التجزئة المقترح.
3. الباقات والعروض: باقة البداية، باقة كمية، وخصم التوصيل.
4. شروط: الدفع، مدة التجهيز، سياسة النقص والتالف.
5. إزاي يطلب: 3 خطوات واضحة.
6. صفحة أخيرة: بيانات التواصل وطلب عينة.
ممنوع: أسعار بدون حد أدنى واضح، أو صور مش موجودة، أو شروط دفنها في آخر صفحة.`,
  "en": `I want a wholesale catalog for [PRODUCT TYPE] aimed at retailers.
Give me the structure:
1. First page: who we are, minimum order, delivery areas.
2. Product table: code, description, sizes, wholesale price, minimum quantity, suggested retail price.
3. Bundles and offers: a starter bundle, a volume bundle, a shipping discount.
4. Terms: payment, lead time, shortage and damage policy.
5. How to order: three clear steps.
6. Last page: contact details and a sample request.
Forbidden: prices without a stated minimum, missing images, or terms buried on the last page.`
},
{
  "id": "commerce-delivery-delay",
  "section": "commerce",
  "title_ar": "اعتذار عن تأخير الشحن",
  "title_en": "Apologizing for a shipping delay",
  "desc_ar": "برومبت يكتب رسالة تأخير تهدّي العميل بدل ما تزوّد غضبه.",
  "desc_en": "Writes a delay message that calms the customer instead of feeding the anger.",
  "tags_ar": ["شحن", "تأخير", "خدمة عملاء", "اعتذار"],
  "tags_en": ["shipping", "delay", "support", "apology"],
  "ar": `فيه تأخير في شحن طلبات [المتجر] بسبب [السبب الحقيقي].
اكتبلي رسالة للعملاء المتأثرين:
1. أول سطر: الاعتراف بالتأخير والسبب في جملة واحدة، بدون تبرير.
2. الموعد الجديد المتوقع، ودرجة التأكيد (متوقع ولا مؤكد).
3. إيه اللي اتعمل لحل المشكلة.
4. خيارات العميل: ينتظر، يغيّر العنوان، ولا يلغي بدون رسوم.
5. تعويض بسيط لو مناسب (شحن مجاني، خصم صغير) بدون مبالغة.
6. إزاي يتابع حالة الطلب.
الأسلوب: صادق ومباشر، بدون كلام مؤسسي.
ممنوع: لوم شركة الشحن، أو وعود بمواعيد مش مضمونة، أو تعويض كبير بيخسّر.`,
  "en": `Orders at [STORE] are delayed because of [REAL REASON].
Write a message to affected customers:
1. First line: acknowledge the delay and the cause in one sentence, no excuses.
2. The new expected date, and how firm it is (expected vs confirmed).
3. What has been done to fix it.
4. The customer's options: wait, change the address, or cancel with no fees.
5. A small gesture if appropriate (free shipping, a small discount), not overdone.
6. How to track the order.
Tone: honest and direct, no corporate language.
Forbidden: blaming the courier, promising dates you can't hold, or a gesture that costs you money you don't have.`
},
{
  "id": "commerce-new-collection",
  "section": "commerce",
  "title_ar": "إطلاق كولكشن جديد",
  "title_en": "Launching a new collection",
  "desc_ar": "برومبت يجهّز إطلاق كولكشن بترتيب وتوقيت مش بوست واحد.",
  "desc_en": "Plans a collection launch in stages, not one post.",
  "tags_ar": ["إطلاق", "كولكشن", "متجر", "تسويق"],
  "tags_en": ["launch", "collection", "ecommerce", "marketing"],
  "ar": `عايز أطلق كولكشن جديد [اسم الكولكشن] فيه [عدد] قطع في [التاريخ].
اعملي خطة إطلاق:
1. تسلسل 5 منشورات قبل الإطلاق (تشويق، تفاصيل، خلف الكواليس، عداد، فتح).
2. محتوى يوم الإطلاق: البوست الأساسي + ستوري + رسالة للعملاء الحاليين.
3. توقيت كل حاجة (اليوم والساعة).
4. عرض الإطلاق: إيه اللي بيتغير بعد أول 48 ساعة.
5. خطة المخزون: القطع اللي متوقع تخلص وإزاي أتعامل مع النفاد.
6. قياس: 3 أرقام أتابعها في أول أسبوع.
ممنوع: إطلاق بدون صور جاهزة لكل قطعة، أو عرض بيتغير كل يوم.`,
  "en": `I'm launching a new collection, [COLLECTION NAME], with [NUMBER] pieces on [DATE].
Give me a launch plan:
1. A sequence of five posts before launch (tease, detail, behind the scenes, countdown, open).
2. Launch-day content: the main post, a story, and a message to existing customers.
3. Timing for each (day and hour).
4. The launch offer: what changes after the first 48 hours.
5. Stock plan: what's likely to sell out and how to handle it.
6. Measurement: three numbers to watch in week one.
Forbidden: launching without images ready for every piece, or an offer that changes daily.`
},
{
  "id": "commerce-segments",
  "section": "commerce",
  "title_ar": "تقسيم العملاء لرسائل مختلفة",
  "title_en": "Segmenting customers for different messages",
  "desc_ar": "برومبت يقسّم قاعدة عملائك ويحدد رسالة لكل مجموعة.",
  "desc_en": "Splits your customer base and gives each group its own message.",
  "tags_ar": ["عملاء", "تقسيم", "رسائل", "تسويق"],
  "tags_en": ["customers", "segments", "messages", "marketing"],
  "ar": `عندي قاعدة عملاء في [المتجر] وعايز أقسمهم لرسائل مناسبة.
اعملي:
1. 4-5 شرائح عملية بناءً على السلوك (اشترى مرة، بيشتري بانتظام، سلة متروكة، بيشتري وقت العروض بس).
2. لكل شريحة: إيه اللي بيهمها، والرسالة اللي تناسبها، والقناة.
3. إيه اللي مش يتبعت لكل شريحة (سبب الاستبعاد).
4. تسلسل رسالتين لكل شريحة: الأولى قيمة بدون بيع، التانية عرض.
5. إزاي أعرف إن الشريحة اتغيرت وأنقل العميل لمجموعة تانية.
6. 3 أخطاء في التقسيم بتخلي الرسائل تبان عامة.
ممنوع: شرائح على أساس بيانات مش متاحة عندي، أو رسائل متطابقة لكل الشرائح.`,
  "en": `I have a customer base at [STORE] and want to split it for different messages.
Give me:
1. Four or five practical segments based on behavior (bought once, buys regularly, abandoned cart, only buys on sale).
2. For each: what they care about, the message that fits, and the channel.
3. What should never be sent to each segment (the exclusion reason).
4. A two-message sequence per segment: value first, offer second.
5. How to detect a segment change and move the customer.
6. Three segmentation mistakes that make messages feel generic.
Forbidden: segments built on data I don't have, or identical messages across segments.`
},
{
  "id": "commerce-return-analysis",
  "section": "commerce",
  "title_ar": "تحليل أسباب الإرجاع",
  "title_en": "Analyzing return reasons",
  "desc_ar": "برومبت يحوّل أسباب الإرجاع لحلول تقلل النسبة فعلًا.",
  "desc_en": "Turns return reasons into fixes that actually lower the rate.",
  "tags_ar": ["إرجاع", "تحليل", "جودة", "متجر"],
  "tags_en": ["returns", "analysis", "quality", "ecommerce"],
  "ar": `عندي نسبة إرجاع [النسبة] في [المتجر]، وأسباب الإرجاع اللي العملاء بيكتبوها: [الأسباب].
اعملي تحليل:
1. صنّف الأسباب لمجموعات: مقاس، جودة، وصف غلط، توصيل، تغيير رأي.
2. لكل مجموعة: السبب الجذري الحقيقي (مش اللي العميل كتبه).
3. الحل المقترح لكل سبب، وتكلفته، وأثره المتوقع.
4. 3 حلول سريعة (أقل من أسبوع) و3 حلول تحتاج شغل أكبر.
5. إزاي أحسّن صفحة المنتج عشان تقلل الإرجاع (صور، مقاسات، وصف).
6. الأرقام اللي أتابعها بعد التطبيق.
ممنوع: حل واحد لكل المشاكل، أو تقليل الإرجاع بمنع الإرجاع.`,
  "en": `My return rate is [PERCENT] at [STORE], and the reasons customers give are: [REASONS].
Give me an analysis:
1. Group the reasons: size, quality, wrong description, delivery, change of mind.
2. For each group, the real root cause (not what the customer typed).
3. A fix per cause, its cost, and the expected effect.
4. Three quick fixes (under a week) and three that need real work.
5. How to improve the product page to cut returns (photos, sizing, description).
6. The numbers to watch after the changes.
Forbidden: one fix for every problem, or reducing returns by blocking returns.`
}
);

/* دفعة تالتة: 4 برومبتات */
window.PROMPTS.push(
{
  "id": "commerce-bundle",
  "section": "commerce",
  "title_ar": "بناء باقة عرض",
  "title_en": "Building a bundle offer",
  "desc_ar": "باقة تجمع منتجات بفرق سعر واضح وسبب للشراء.",
  "desc_en": "A bundle that pairs products with a clear price gap and a reason to buy.",
  "tags_ar": [
    "باقة",
    "عرض",
    "تسعير",
    "متجر"
  ],
  "tags_en": [
    "bundle",
    "offer",
    "pricing",
    "store"
  ],
  "ar": "عندي منتجات [القائمة] وأسعارها [الأسعار].\nاعملي 3 باقات:\n1. اسم كل باقة وفكرتها (بداية / أفضل قيمة / كامل).\n2. مكونات كل باقة.\n3. السعر المقترح ومنطق الخصم.\n4. إيه اللي يخلي الباقة الوسطى هي الأكثر اختيارًا.\n5. صياغة عرض في سطرين لكل باقة.\n6. مخاطر الباقات (تخزين، هامش، إرجاع).\nممنوع: خصم بدون حساب هامش.",
  "en": "I have products [LIST] priced [PRICES].\nBuild three bundles:\n1. Each bundle's name and idea (starter / best value / complete).\n2. What's in each.\n3. Suggested price and the discount logic.\n4. What makes the middle bundle the obvious pick.\n5. Two-line offer copy per bundle.\n6. Bundle risks (stock, margin, returns).\nForbidden: a discount without a margin calculation."
},
{
  "id": "commerce-prequestion",
  "section": "commerce",
  "title_ar": "أسئلة العميل قبل الشراء",
  "title_en": "Pre-purchase customer questions",
  "desc_ar": "الأسئلة اللي بتوقف الشراء، وردود جاهزة عليها.",
  "desc_en": "The questions that stall purchases, with ready answers.",
  "tags_ar": [
    "أسئلة",
    "شراء",
    "ثقة",
    "متجر"
  ],
  "tags_en": [
    "questions",
    "purchase",
    "trust",
    "store"
  ],
  "ar": "ببيع [المنتج] وأغلب الأسئلة قبل الشراء: [الصق الأسئلة].\nاعملي:\n1. تجميع الأسئلة في 6 مخاوف حقيقية.\n2. رد قصير (سطرين) على كل مخوف.\n3. إيه اللي يتحط في صفحة المنتج عشان يقلل السؤال.\n4. 3 أسئلة لازم أجاوب عليها بنفسي (سياسة، ضمان).\n5. الأسئلة اللي إجابتها بتزود الثقة.\n6. رسالة متابعة لو العميل سأل وسكت.\nممنوع: وعود مش مضمونة.",
  "en": "I sell [PRODUCT] and most pre-purchase questions are: [PASTE].\nGive me:\n1. The questions grouped into six real concerns.\n2. A two-line answer to each concern.\n3. What to put on the product page so the question stops coming.\n4. Three questions only I can answer (policy, warranty).\n5. Questions whose answers build trust.\n6. A follow-up message if the customer asked and went quiet.\nForbidden: promises I can't guarantee."
},
{
  "id": "commerce-whatsapp-order",
  "section": "commerce",
  "title_ar": "استقبال طلب على واتساب",
  "title_en": "Taking an order on WhatsApp",
  "desc_ar": "طريقة استقبال طلب كاملة بدون ما تضيع تفاصيل.",
  "desc_en": "A complete order intake that doesn't lose details.",
  "tags_ar": [
    "واتساب",
    "طلبات",
    "خدمة",
    "بيع"
  ],
  "tags_en": [
    "whatsapp",
    "orders",
    "service",
    "selling"
  ],
  "ar": "بستقبل طلبات على واتساب لمنتجات [القائمة].\nاعملي:\n1. رسالة ترحيب فيها طريقة الطلب.\n2. الأسئلة المطلوبة بالترتيب (منتج، مقاس، عنوان، دفع).\n3. صيغة تأكيد الطلب قبل التحصيل.\n4. رسالة بعد الطلب (موعد التسليم، التتبع).\n5. رد على «هستنى شوية» و«غالي».\n6. سجل بسيط أسجّل فيه كل طلب.\nممنوع: طلب بيانات مش محتاجها.",
  "en": "I take orders on WhatsApp for [PRODUCTS].\nGive me:\n1. A welcome message that explains how to order.\n2. The required questions in order (product, size, address, payment).\n3. An order confirmation format before payment.\n4. A post-order message (delivery date, tracking).\n5. Replies to \"I'll think about it\" and \"too expensive\".\n6. A simple log to record each order.\nForbidden: asking for data you don't need."
},
{
  "id": "commerce-packaging-note",
  "section": "commerce",
  "title_ar": "ملاحظة داخل الطلب",
  "title_en": "The note inside the parcel",
  "desc_ar": "كارت صغير داخل الشحنة بيزود التقييم والتكرار.",
  "desc_en": "A small card in the parcel that lifts reviews and repeat orders.",
  "tags_ar": [
    "تغليف",
    "تقييم",
    "شحنة",
    "متجر"
  ],
  "tags_en": [
    "packaging",
    "reviews",
    "shipping",
    "store"
  ],
  "ar": "عايز ورقة صغيرة تتحط في كل شحنة لمنتج [المنتج].\nاكتب:\n1. جملة ترحيب شخصية (سطر).\n2. طريقة استخدام سريعة (3 نقاط).\n3. طلب واحد: تقييم أو صورة (بصيغة سهلة).\n4. عرض بسيط للطلب التاني.\n5. QR أو لينك (وصف مكانه).\n6. الجانب التاني: إيه اللي يتحط فيه.\nالطول: 60 كلمة. ممنوع: نص طويل أو شروط معقدة.",
  "en": "I want a small card in every [PRODUCT] parcel.\nWrite it:\n1. A personal welcome line.\n2. Quick usage in three points.\n3. One ask: a review or a photo (in easy wording).\n4. A simple offer for the next order.\n5. A QR or link (describe where it goes).\n6. What goes on the back.\nLength: 60 words. Forbidden: long text or complicated terms."
}
,
{
  "id": "commerce-apartment-listing",
  "section": "commerce",
  "title_ar": "وصف شقة للإيجار أو البيع",
  "title_en": "Apartment listing description",
  "desc_ar": "إعلان شقة مكتوب صح: تفاصيل حقيقية، سعر واضح، وأسئلة متوقعة مجابة.",
  "desc_en": "A well-written apartment listing: real details, clear price, and likely questions answered.",
  "tags_ar": ["عقارات",
    "إيجار",
    "إعلان",
    "شقة"],
  "tags_en": ["real estate",
    "rent",
    "listing",
    "apartment"],
  "ar": "عندي شقة [للايجار / للبيع] في [المنطقة، المحافظة]: [عدد الأوض]، [عدد الحمامات]، الدور [الدور]، المساحة [المساحة]، والفرش [مفروشة / نص فرش / فاضية].\nالسعر [المبلغ] [شهري / كاش]، والمقدم [المبلغ]، والاستلام [التاريخ].\nالمميزات: [قريب من إيه]، [عداد كهربا / غاز]، [أسانسير / مش]، [مواصلات].\nاكتب لي إعلان:\n1. عنوان قصير واضح فيه المنطقة والمساحة وعدد الأوض (بدون مبالغة).\n2. وصف مرتب: الموقع والمواصلات، المساحة وتقسيم الشقة، الفرش والأجهزة، والخدمات (عدادات، أسانسير، أمن)، والسعر وشروطه.\n3. 5 مميزات مكتوبة كفايدة للقاطن مش كوصف حجر.\n4. اللي مش موجود بصراحة (لو الدور عالي من غير أسانسير، أو مفيش موقف) — الشفافية بتوفر وقتك.\n5. 6 أسئلة متوقعة وأجوبة قصيرة، وشروط المعاينة (الميعاد، ومين بيعاين).\nشكل المخرجات: [العنوان] + [الوصف] + [المميزات] + [ملاحظات صريحة] + [أسئلة وأجوبة] + [شروط المعاينة].\nممنوع: كلام زي «فرصة لا تعوض»، أو حجب السعر، أو وصف مبالغ في المساحة، أو أرقام عربية-هندية.",
  "en": "I have an apartment [FOR RENT / FOR SALE] in [AREA, CITY]: [ROOMS], [BATHS], floor [FLOOR], size [SIZE], furnished [FURNISHED / SEMI / EMPTY].\nPrice [AMOUNT] [MONTHLY / CASH], deposit [AMOUNT], handover [DATE].\nHighlights: [NEARBY], [UTILITY METERS], [LIFT OR NOT], [TRANSPORT].\nWrite the listing:\n1. A short clear title with the area, size and room count, no exaggeration.\n2. An ordered description: location and transport, size and layout, furnishing and appliances, utilities (meters, lift, security), then price and terms.\n3. Five highlights written as benefits for the resident, not as a property spec sheet.\n4. Honest downsides (for example a high floor with no lift, or no parking); being upfront saves everyone time.\n5. Six likely questions with short answers, plus viewing terms (time and who shows the flat).\nOutput shape: [TITLE] + [DESCRIPTION] + [HIGHLIGHTS] + [HONEST NOTES] + [Q&A] + [VIEWING TERMS].\nForbidden: once-in-a-lifetime phrasing, hiding the price, inflated size claims, or Arabic-Indic digits."
},
{
  "id": "commerce-installment-plan",
  "section": "commerce",
  "title_ar": "بيع بالتقسيط",
  "title_en": "Selling in installments",
  "desc_ar": "نظام تقسيط واضح للعميل: الشروط، الجدول، والرد على المخاوف.",
  "desc_en": "A clear installment system for customers: terms, schedule and answers to concerns.",
  "tags_ar": ["تقسيط",
    "دفع",
    "شروط",
    "متجر"],
  "tags_en": ["installments",
    "payment",
    "terms",
    "store"],
  "ar": "عايز أبيع [المنتج / الخدمة] بسعر [السعر] بالتقسيط: مقدم [المبلغ]، و[عدد] أقساط كل [مدة]، ورسوم إدارية [المبلغ].\nشروط الدفع عندي: [الدفع كاش / تحويل / فودافون كاش]، ومحتاج ضمانات [الضمانات].\nاكتب لي:\n1. شرح التقسيط للعميل في 5 سطور: المقدم، عدد الأقساط وقيمتها، إجمالي المبلغ المدفوع في الآخر، والرسوم — كل رقم واضح.\n2. جدول أقساط كمثال على عملية شراء واحدة.\n3. الشروط مكتوبة بلغة مفهومة: التأخير في القسط، الإلغاء، وإيه اللي يحصل لو العميل وقف الدفع.\n4. ردود جاهزة على 4 مخاوف: «التقسيط حرام/فيه فوائد؟» (اشرح الرسوم الإدارية بهدوء)، «إجمالي أغلى»، «مش واثق أقدر أكمل»، و«عايز ألغي».\n5. رسالة تذكير قبل القسط بـ3 أيام، ورسالة بعد التأخير أسبوع — النبرة محترمة ومش تهديد.\nشكل المخرجات: [شرح التقسيط] + [جدول مثال] + [الشروط] + [الردود] + [رسائل التذكير].\nممنوع: إخفاء إجمالي المبلغ، أو صياغة تهديدية، أو وعود شفهية مش مكتوبة.",
  "en": "I want to sell [PRODUCT / SERVICE] priced at [PRICE] in installments: down payment [AMOUNT], [NUMBER] installments every [PERIOD], admin fee [AMOUNT].\nMy payment terms: [CASH / TRANSFER / WALLET]. I need these guarantees: [GUARANTEES].\nWrite me:\n1. A five-line explanation for the customer: down payment, number and amount of installments, total paid overall, and the fees, with every number stated plainly.\n2. A sample installment schedule for one purchase.\n3. The terms in plain language: late payment, cancellation, and what happens if the customer stops paying.\n4. Ready answers to four concerns: is this interest, the total is higher, I am not sure I can finish, and I want to cancel.\n5. A reminder message three days before a due date and a follow-up a week after a missed one, respectful and never threatening.\nOutput shape: [INSTALLMENT EXPLANATION] + [SAMPLE SCHEDULE] + [TERMS] + [ANSWERS] + [REMINDERS].\nForbidden: hiding the total amount, threatening wording, or verbal promises that are not written down."
},
{
  "id": "commerce-whatsapp-broadcast",
  "section": "commerce",
  "title_ar": "رسالة جماعية على واتساب",
  "title_en": "WhatsApp broadcast message",
  "desc_ar": "رسالة جماعية للعملاء بتوصل من غير ما تتحرق ولا تتحسب سبام.",
  "desc_en": "A customer broadcast that gets read without being marked as spam or burning the list.",
  "tags_ar": ["واتساب",
    "رسالة جماعية",
    "عملاء",
    "عرض"],
  "tags_en": ["whatsapp",
    "broadcast",
    "customers",
    "offer"],
  "ar": "عندي لستة عملاء على واتساب، وعايز أبعتلهم [عرض / إعلان عن منتج جديد / تذكير / تحديث مواعيد].\nالعرض: [التفاصيل]، ومدة العرض [المدة]، والجمهور [عملاء قدامى / استفسروا قبل كده / الكل].\nاكتب لي:\n1. رسالة جماعية من 4 سطور بالكتير: أول سطر يخص العميل ويفتح الشهية، سطرين تفاصيل العرض والسعر، وسطر إجراء واحد (رد بكلمة معينة أو اضغط اللينك).\n2. نسخة للعملاء القدامى بنبرة أقرب، ونسخة للعملاء اللي سألوا قبل كده ومسألوش تاني.\n3. توقيت الإرسال المقترح والعدد اللي ينفع تبعتله في مرة واحدة.\n4. 3 ردود جاهزة على اللي يرد: «بكام؟»، «مش مهتم»، و«ابعتهولي تاني بعدين».\n5. تحذير من 3 حاجات بتخلي الرسالة تتحسب سبام (لينكات كتير، صور زيادة، إرسال لناس مش متسجلين).\nشكل المخرجات: [الرسالة] + [نسخة القدامى] + [نسخة الاستفسارات] + [التوقيت والعدد] + [الردود] + [تحذير السبام].\nممنوع: رسالة طويلة، أو إرسال لناس مش وافقت، أو كلام زي «عرض لفترة محدودة» من غير تاريخ واضح.",
  "en": "I have a WhatsApp customer list and want to send [AN OFFER / A NEW PRODUCT ANNOUNCEMENT / A REMINDER / A SCHEDULE UPDATE].\nOffer details: [DETAILS]. Duration: [DURATION]. Audience: [EXISTING CUSTOMERS / PREVIOUS ENQUIRIES / EVERYONE].\nWrite me:\n1. A broadcast of four lines maximum: the first line is about the customer and creates interest, two lines of offer details and price, and one line with a single action (reply with a word, or tap the link).\n2. A warmer version for existing customers, and a version for people who enquired before and never came back.\n3. A suggested send time and how many recipients to send to at once.\n4. Three ready replies: how much, not interested, and send it to me later.\n5. Three things that get a message flagged as spam (too many links, too many images, sending to people who never opted in).\nOutput shape: [BROADCAST] + [EXISTING CUSTOMERS VERSION] + [ENQUIRIES VERSION] + [TIMING AND VOLUME] + [REPLIES] + [SPAM WARNING].\nForbidden: long messages, messaging people who did not agree, or limited-time offers with no clear date."
}
);
