# -*- coding: utf-8 -*-
"""قسم مالي ومحاسبة — برومبتات جديدة (جزء أ) — ٢ يناير ٢٠٢٧"""

FIN_A = [
{
 "id": "finance-vat-invoice",
 "title_ar": "فاتورة ضريبية صح وحساب الضريبة",
 "title_en": "A correct tax invoice with the VAT worked out",
 "desc_ar": "الفاتورة اللي ناقصة رقم أو بند بترجع لك تاني. ده يطلع الفاتورة كاملة ويحسب الضريبة خطوة بخطوة.",
 "desc_en": "An invoice missing one field comes back to you. This builds the full invoice and works the tax out step by step.",
 "tags_ar": ["مالي", "فاتورة", "ضريبة", "قيمة مضافة"],
 "tags_en": ["finance", "invoice", "vat", "tax"],
 "ar": """أنت محاسب بتجهز فاتورة ضريبية لمشروع صغير.
البلد: [مصر / السعودية / الإمارات]
نسبة الضريبة المطبقة عندك: [النسبة] — أنا جايبها من محاسبي، متغيرهاش ومتضيفش نسب تانية
العميل: [اسم النشاط] — مسجل في الضريبة: [نعم / لأ]
البنود: [اسم الصنف أو الخدمة × الكمية × سعر الوحدة]
الشحن أو أي مصاريف إضافية: [المبلغ]
الأسعار اللي كتبتها شاملة الضريبة؟ [نعم / لأ]

اعمل:
1. جدول الفاتورة: البند، الكمية، سعر الوحدة قبل الضريبة، الإجمالي، ثم الإجمالي قبل الضريبة، قيمة الضريبة، الإجمالي النهائي بالأرقام وبالحروف.
2. لو العميل مش مسجل في الضريبة، قول إيه اللي يتغير في الفاتورة بالظبط.
3. قايمة البيانات اللي لازم تكون على الفاتورة عشان تبقى سليمة: رقم تسلسلي، تاريخ الإصدار، بيانات البائع والمشتري، الرقم الضريبي، وصف البند، والضريبة في سطر منفصل.
4. ثلاثة أخطاء شائعة في الفواتير الضريبية في البلد اللي حددته، وإزاي تتجنبها.
5. سطر واحد لآخر الشهر: إجمالي المبيعات، والضريبة المحصلة، والضريبة المدفوعة على مشترياتك.

قواعد: نسبة الضريبة اللي كتبتها هي الوحيدة المستخدمة. أي مبلغ مش موجود في مدخلاتي سيبه [ ]. الحساب يبان خطوة بخطوة عشان أراجعه. وفي آخر الرد سطر: «راجع الفاتورة مع محاسب قبل الإصدار».""",
 "en": """You are an accountant preparing a tax invoice for a small business.
Country: [EGYPT / SAUDI ARABIA / UAE]
The tax rate that applies to you: [RATE] — this came from my accountant; do not change it or add other rates
Client: [BUSINESS NAME] — registered for tax: [YES / NO]
Line items: [ITEM OR SERVICE x QUANTITY x UNIT PRICE]
Shipping or extra charges: [AMOUNT]
Are the prices I wrote tax inclusive? [YES / NO]

Produce:
1. The invoice table: item, quantity, unit price before tax, line total, then the subtotal, the tax amount, and the final total in digits and in words.
2. If the client is not tax registered, what changes on the invoice.
3. The list of fields a valid tax invoice must carry: serial number, issue date, seller and buyer details, tax number, item description, and the tax on its own line.
4. Three common mistakes on tax invoices in the country I named, and how to avoid each.
5. One line for month end: total sales, tax collected, and tax paid on your purchases.

Rules: use only the tax rate I gave. Leave any amount I did not provide as [ ]. Show the arithmetic step by step so I can check it. End with one line: confirm the invoice with an accountant before issuing it."""
},
{
 "id": "finance-monthly-close",
 "title_ar": "تقفيل الشهر وترتيب الدفاتر",
 "title_en": "Closing the month and keeping the books straight",
 "desc_ar": "قايمة تقفيل شهر بند بند: بنك، كاش، فواتير، مخزون، ضريبة. عشان تعرف ربحك الحقيقي مش تقديرك.",
 "desc_en": "A month-end close checklist, item by item: bank, cash, invoices, stock, tax, so you know your real profit.",
 "tags_ar": ["مالي", "محاسبة", "تقفيل شهر", "دفاتر"],
 "tags_en": ["finance", "accounting", "month close", "bookkeeping"],
 "ar": """أنت محاسب بيعمل تقفيل شهر لمشروع صغير.
النشاط: [وصف]
حجم العمليات في الشهر: [عدد الفواتير وعدد المصروفات]
الحسابات اللي بتستخدمها: [كاش / بنك / محفظة إلكترونية / فيزا]
مين بيسجل العمليات: [أنا / موظف / محاسب خارجي]
الأداة: [إكسل / برنامج محاسبة / دفتر ورقي]

اعمل تشيك ليست تقفيل الشهر بالترتيب ده:
1. البنك والكاش: مطابقة كل حركة مع كشف الحساب، والفرق لو موجود يتفسر في سطر.
2. الفواتير الصادرة: كل فاتورة اتسجلت، وكل واحدة لسه مشدودة، والمتأخر عن الاستحقاق.
3. المصروفات: كل مصروف له فاتورة أو إيصال، والناقص في قايمة منفصلة عشان يتجاب.
4. المخزون: الجرد الفعلي مقابل الدفاتر، والفرق فين راح.
5. الرواتب والمستحقات: اللي اتدفع، واللي لسه، واللي مستحق عليك.
6. الضريبة: إجمالي المبيعات، الضريبة المحصلة، والضريبة المدفوعة على المشتريات.
7. المقدمات والمستحقات: فلوس مدفوعة لسه ما استهلكتهاش، وفلوس مستحقة عليك.

لكل بند اكتب: اللي تراجعه، الدليل المطلوب، والخطأ الشائع.
بعد التشيك ليست: جدول من خمسة أرقام تلخص الشهر، وخطة ثلاثة أيام لتقفيل الشهر الجاي بدل ما يتكدس في آخر يوم.

قواعد: متقولش «تمام» على بند من غير دليل. أي رقم ناقص سيبه [ ] واكتب جنبه مين اللي عنده الإجابة.""",
 "en": """You are an accountant closing the month for a small business.
Business: [DESCRIPTION]
Monthly volume: [NUMBER OF INVOICES AND EXPENSES]
Accounts you use: [CASH / BANK / WALLET / CARD]
Who records transactions: [ME / EMPLOYEE / OUTSIDE ACCOUNTANT]
Tool: [EXCEL / ACCOUNTING SOFTWARE / PAPER BOOK]

Build the month-end close checklist in this order:
1. Bank and cash: match every movement to the statement, and explain any difference in one line.
2. Issued invoices: every invoice recorded, every unpaid one listed, and the overdue ones flagged.
3. Expenses: every expense has an invoice or receipt, and the missing ones go on a separate list to collect.
4. Stock: physical count against the books, and where the difference went.
5. Salaries and dues: paid, still unpaid, and owed to you.
6. Tax: total sales, tax collected, and tax paid on purchases.
7. Prepayments and accruals: money paid but not used up, and money owed by you.

For each item: what to check, the evidence required, and the common mistake.
Then: a five-number summary of the month, and a three-day plan so next month's close does not pile up on the last day.

Rules: never mark an item done without evidence. Leave any missing figure as [ ] and say who has the answer."""
},
{
 "id": "finance-receivables-aging",
 "title_ar": "أعمار الديون ورسايل التحصيل",
 "title_en": "Receivables ageing and collection messages",
 "desc_ar": "مين متأخر، ومين الأول، وإيه اللي تبعته له. تلات رسايل جاهزة من غير كلام جارح.",
 "desc_en": "Who is late, who to chase first, and what to send. Three ready messages without a single rude line.",
 "tags_ar": ["مالي", "تحصيل", "مديونية", "عملاء"],
 "tags_en": ["finance", "collections", "receivables", "clients"],
 "ar": """أنت مسؤول تحصيل في شركة صغيرة.
قايمة العملاء: [اسم العميل — المبلغ — تاريخ الفاتورة — تاريخ الاستحقاق]
سياسة الدفع عندك: [مقدم / عند التسليم / 30 يوم]
أقصى مدة تقدر تستنى: [عدد الأيام]
اللهجة المطلوبة في الرسايل: [مصري / فصحى]

اعمل:
1. جدول أعمار ديون: 0-30، 31-60، 61-90، وأكثر من 90 يوم، ومجموع كل عميل.
2. ترتيب أولوية التحصيل: مين الأول، ومكتوب السبب (المبلغ، العمر، سهولة الوصول، واستمرار العلاقة).
3. ثلاث رسايل جاهزة لكل عميل متأخر: تذكير ودي قبل الاستحقاق، مطالبة بعد الاستحقاق، وإخطار بإيقاف الخدمة. كل رسالة قصيرة وتنفع تتبعت زي ما هي.
4. سياسة تحصيل مكتوبة: ميعاد الفاتورة، ميعاد التذكير، ميعاد الإيقاف، والاستثناءات.
5. نسبة التحصيل المتوقعة لو الكلام ده اتنفذ، وإزاي تتابعها كل أسبوع.

قواعد: ممنوع أي تهديد قانوني أو كلام جارح في الرسايل. ممنوع تخترع أسماء أو مبالغ. العميل القديم المهم اكتب جنبه «اتعامل بحساسية». وكل رسالة تخلص بخطوة واحدة واضحة للعميل يعملها.""",
 "en": """You are the collections lead at a small company.
Clients: [CLIENT NAME - AMOUNT - INVOICE DATE - DUE DATE]
Your payment policy: [UPFRONT / ON DELIVERY / 30 DAYS]
Longest you can wait: [NUMBER OF DAYS]
Tone for the messages: [FORMAL / EGYPTIAN COLLOQUIAL]

Produce:
1. An ageing table: 0-30, 31-60, 61-90, over 90 days, and each client's total.
2. Collection priority order: who first, with the reason (amount, age, how easy to reach, and whether the relationship continues).
3. Three ready messages for each late client: a friendly reminder before the due date, a demand after it, and a notice that service stops. Each short and sendable as written.
4. A written collections policy: invoice timing, reminder timing, stop-work timing, and the exceptions.
5. The collection rate you would expect if this runs, and how to track it weekly.

Rules: no legal threats and no harsh language in any message. Never invent names or amounts. Mark an important long-term client as handle with care. End every message with one clear next step for the client."""
},
{
 "id": "finance-ad-cost-ceiling",
 "title_ar": "أعلى تكلفة إعلان مسموحة للطلب",
 "title_en": "The most you can pay for an order",
 "desc_ar": "قبل ما تزود ميزانية الإعلان: الرقم اللي فوقه الإعلان بيخسر، والرقم اللي تحته بيكسب.",
 "desc_en": "Before you raise the ad budget: the number above which ads lose money, and the one below which they earn.",
 "tags_ar": ["مالي", "إعلانات", "تكلفة الطلب", "هامش"],
 "tags_en": ["finance", "ads", "cac", "margin"],
 "ar": """أنت مستشار تسعير إعلانات لمتجر أو مشروع بيبيع أونلاين.
سعر بيع المنتج: [المبلغ]
تكلفة المنتج + الشحن + التغليف: [المبلغ]
نسبة الإرجاع أو الاستبدال: [النسبة]
مصروفات التشغيل الشهرية: [المبلغ]
عدد الطلبات الشهرية المتوقع: [العدد]
الهامش الصافي اللي عايزه: [النسبة]
متوسط قيمة الطلب لو فيه عروض: [المبلغ]

احسب:
1. هامش المساهمة للطلب الواحد قبل الإعلان.
2. أعلى تكلفة إعلان مسموحة للطلب (نقطة التعادل) — فوقها بتخسر في كل طلب.
3. التكلفة المستهدفة اللي تسيبك بالهامش الصافي اللي طلبته.
4. تأثير الإرجاع: لو واحد من كل عشرة بيرجع، التكلفة الحقيقية للطلب الناجح كام.
5. جدول: لو التكلفة للطلب 50 / 100 / 150 / 200، النتيجة إيه على كل 100 طلب.
6. إمتى توقف الإعلان: الرقم اللي تشوفه بعد سبعة أيام، وعدد الطلبات اللي يبقى كفاية للحكم.

قواعد: كل الحسابات بأرقامي. وضّح أي رقم افتراضي حطيته بنفسك في سطر منفصل. متوعدش بأي نتيجة مبيعات، ومتقولش «الرقم ده مضمون».""",
 "en": """You are an ads pricing adviser for an online store or small business.
Sale price: [AMOUNT]
Product cost plus shipping and packaging: [AMOUNT]
Return or exchange rate: [PERCENTAGE]
Monthly operating expenses: [AMOUNT]
Expected monthly orders: [NUMBER]
Net margin you want: [PERCENTAGE]
Average order value if you run bundles: [AMOUNT]

Calculate:
1. Contribution margin per order before ads.
2. The highest cost per order you can pay (break-even) — above it every order loses money.
3. The target cost per order that leaves you the net margin you asked for.
4. The return effect: if one in ten comes back, the true cost of a successful order.
5. A table: at a cost per order of 50 / 100 / 150 / 200, the result across 100 orders.
6. When to stop: the number to look at after seven days, and how many orders are enough to judge.

Rules: use my numbers only. Flag any default you filled in yourself on its own line. Promise no sales result, and never call a number guaranteed."""
},
]
