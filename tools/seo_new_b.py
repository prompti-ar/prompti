# -*- coding: utf-8 -*-
# باقي برومبتات السيو الجديدة
SEO_NEW_B = [
{
 "id": "seo-article-outline",
 "title_ar": "هيكل مقال يتصدر",
 "title_en": "An article outline built to rank",
 "desc_ar": "هيكل H2 وH3 مبني على أسئلة الناس، مش على ذوق الكاتب.",
 "desc_en": "An H2/H3 outline built on real questions people ask, not on the writer's taste.",
 "tags_ar": ["هيكل مقال", "خطة مقال", "سيو", "H2"],
 "tags_en": ["article outline", "seo", "headings", "h2"],
 "ar": """عايز هيكل مقال عن [الموضوع] يستهدف [الكلمة] لجمهور [الجمهور]، والطول المستهدف [عدد كلمات].
المطلوب:
1. مقدمة في ٣ سطور: توعد بإيه بالظبط، ومين مش محتاج يقرأ المقال.
2. عناوين H2 بالترتيب، وكل عنوان جنبه: السؤال اللي بيجاوب عليه، والطول التقريبي.
3. H3 جوه كل H2 اللي محتاج تقسيم، من غير تعميق أكتر من مستويين.
4. الأسئلة اللي الناس بتسألها فعلاً عن الموضوع (من بحث جوجل والمنتديات)، ومكانها في الهيكل.
5. لكل قسم: الدليل أو المثال المطلوب (رقم، جدول، تجربة، أو مصدر).
6. النهاية: خلاصة عملية في ٣ نقاط، وخطوة واحدة يعملها القارئ.
7. اللي ميتكتبش: فقرات حشو، مقدمة طويلة، وتكرار نفس الفكرة بعنوان مختلف.
قواعد: كل H2 له سبب وجود، وممنوع عنوان بلا محتوى مختلف تحته.""",
 "en": """I want an article outline about [TOPIC] targeting [KEYWORD] for [AUDIENCE], at roughly [WORD COUNT] words.
Produce:
1. A three-line intro: what it promises, and who does not need to read it.
2. H2 headings in order, each with the question it answers and an approximate length.
3. H3s inside the H2s that need splitting, never deeper than two levels.
4. The questions people actually ask about this topic (from search and forums), and where they sit in the outline.
5. For each section: the evidence or example required (a number, table, test, or source).
6. The ending: a practical three-point summary and one step the reader takes.
7. Never: filler paragraphs, a long intro, or the same idea under two headings.
Rules: every H2 earns its place, and no heading without distinct content under it.""",
},
{
 "id": "seo-programmatic-pages",
 "title_ar": "صفحات مبرمجة بالعربي",
 "title_en": "Programmatic pages in Arabic",
 "desc_ar": "قالب صفحة يتكرر على مدن أو خدمات من غير ما يبان مكرر.",
 "desc_en": "One page template repeated across cities or services without looking duplicated.",
 "tags_ar": ["صفحات مبرمجة", "سيو محلي", "قالب صفحة"],
 "tags_en": ["programmatic seo", "local seo", "page template"],
 "ar": """عايز صفحات مبرمجة (programmatic) لـ[الخدمة] في [عدد] مدينة/منطقة.
المطلوب:
1. القالب: الأقسام الثابتة، والأقسام اللي بتتغير لكل صفحة، ونسبة التغيير التقريبية.
2. لكل قسم متغير: من فين تجيب البيانات (جدول، API، أو كتابة يدوية)، وإيه اللي يحصل لو البيانات ناقصة.
3. العناصر اللي بتمنع التكرار: أسعار، أوقات، أسماء أحياء، أسئلة محلية، وأمثلة من المدينة نفسها.
4. العنوان والوصف الميتا لكل صفحة: قالب بنص متغير، وأمثلة على ٣ صفحات.
5. الصفحات اللي مينفعش تتنشر: مدينة مفيهاش خدمة فعلية أو بيانات كفاية، وإزاي نمنع فهرستها.
6. الحماية: عدد الصفحات في الدفعة الأولى، ومراقبة الفهرسة قبل ما نزوّد.
قواعد: ممنوع صفحة بتغيير الاسم بس، وكل صفحة لازم فيها معلومة مش موجودة في غيرها.""",
 "en": """I want programmatic pages for [SERVICE] across [NUMBER] cities or areas.
Produce:
1. The template: fixed sections, per-page variable sections, and roughly what share of the page changes.
2. For each variable section: where the data comes from (sheet, API, or manual) and what happens when it is missing.
3. Anti-duplication elements: prices, hours, neighbourhood names, local questions, and examples from that city.
4. Title and meta description per page: a template with the variable slot, plus three sample pages.
5. Pages that must not ship: a city with no real service or not enough data, and how to keep them out of the index.
6. Safety: how many pages in the first batch, and watching indexing before scaling.
Rules: no page that only swaps the name, and every page carries at least one fact no other page has.""",
},
{
 "id": "seo-schema",
 "title_ar": "سكيما الصفحة",
 "title_en": "Page schema markup",
 "desc_ar": "JSON-LD مطابق للصفحة، من غير حقول مخترعة.",
 "desc_en": "JSON-LD that matches the page, with no invented fields.",
 "tags_ar": ["سكيما", "JSON-LD", "سيو تقني"],
 "tags_en": ["schema", "json-ld", "technical seo"],
 "ar": """عايز سكيما (JSON-LD) لصفحة [نوع الصفحة] على [الرابط].
بيانات الصفحة: [العنوان، الوصف، السعر إن وجد، الأسئلة الشائعة، بيانات النشاط].
المطلوب:
1. النوع المناسب: Article أو Product أو LocalBusiness أو FAQPage أو BreadcrumbList — وليه النوع ده.
2. الـJSON كامل وجاهز للصق، بحقول مطابقة للصفحة بالظبط.
3. الحقول اللي لازم تكون موجودة للنوع ده، والحقول اللي ناقصة عندي.
4. اللي ممنوع: تقييمات مش حقيقية، أسعار مش على الصفحة، وأسئلة مش ظاهرة للمستخدم.
5. التحقق: خطوات تجربة الكود في أداة الفحص الرسمية، وإيه اللي بيتغير لو ظهر خطأ.
6. لو الصفحة فيها أكتر من نوع: إزاي يتجمعوا في graph واحد بدون تكرار.
قواعد: ممنوع أي حقل مخترع، وأي رقم في السكيما لازم يبان في الصفحة.""",
 "en": """I want schema (JSON-LD) for a [PAGE TYPE] page at [URL].
Page data: [TITLE, DESCRIPTION, PRICE IF ANY, FAQ, BUSINESS DETAILS].
Produce:
1. The right type: Article, Product, LocalBusiness, FAQPage, or BreadcrumbList, and why that one.
2. Complete JSON ready to paste, with fields matching the page exactly.
3. Required fields for that type, and which ones I am missing.
4. Never: fake reviews, prices not shown on the page, or questions the user cannot see.
5. Validation: the steps to test it in the official checker, and what to change if it errors.
6. If the page carries several types: how they combine in one graph without duplication.
Rules: no invented field, and every number in the schema must appear on the page.""",
},
{
 "id": "seo-traffic-drop",
 "title_ar": "تشخيص هبوط الترافيك",
 "title_en": "Diagnosing a traffic drop",
 "desc_ar": "قائمة فحص مرتبة لتحديد سبب نزول الزيارات قبل أي تعديل.",
 "desc_en": "An ordered checklist to find why visits dropped before changing anything.",
 "tags_ar": ["هبوط ترافيك", "تشخيص", "سيو", "جوجل"],
 "tags_en": ["traffic drop", "diagnosis", "seo", "google"],
 "ar": """الترافيك بتاعي نزل من [الرقم] لـ[الرقم] في [الفترة]. الموقع: [نوع الموقع]، ومصدر الزيارات الأساسي: [بحث/سوشيال/مباشر].
عايز تشخيص مرتب.
المطلوب:
1. الفحص الأول: هل النزول في كل الصفحات ولا صفحات معينة؟ وهل بدأ في يوم واحد ولا تدريجي؟
2. الأسباب المحتملة مرتبة باحتمالها: تحديث خوارزمية، مشكلة فهرسة، حذف/تحويل صفحات، سرعة الموقع، تغيير في النتائج، موسمية، تعارض في المحتوى.
3. لكل سبب: الدليل اللي يثبته أو ينفيه، ومن فين تجيبه (Search Console، السيرفر، الأدوات).
4. الأخطاء الشائعة اللي بتزوّد المشكلة: تغيير كل حاجة مرة واحدة، حذف صفحات بسرعة، ونسخ محتوى.
5. خطة ٧ أيام: إيه اللي يتعمل كل يوم، وإيه اللي يتوقف لحد ما السبب يبان.
6. معايير التحسن: الرقم اللي تتأكد بيه إن المشكلة بتتحل، ومتى نحكم إن التغيير فشل.
قواعد: ممنوع أي تعديل قبل دليل، وممنوع سبب واحد بس من غير فحص الباقي.""",
 "en": """My traffic dropped from [NUMBER] to [NUMBER] over [PERIOD]. Site: [SITE TYPE], main traffic source: [SEARCH/SOCIAL/DIRECT].
I want an ordered diagnosis.
Produce:
1. First check: is the drop across all pages or specific ones, and did it start on one day or gradually?
2. Likely causes ordered by probability: algorithm update, indexing problem, deleted or redirected pages, site speed, SERP changes, seasonality, content overlap.
3. For each cause: the evidence that confirms or rules it out, and where to get it (Search Console, server, tools).
4. Common mistakes that make it worse: changing everything at once, deleting pages fast, and duplicating content.
5. A seven-day plan: what happens each day, and what pauses until the cause is clear.
6. Success criteria: the number that shows it is recovering, and when to call a change a failure.
Rules: no change before evidence, and no single-cause answer without checking the rest.""",
},
]
