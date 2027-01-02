/* قسم: finance — ١١ برومبت (اتحدّث ٢ يناير ٢٠٢٧: ٨ برومبتات جديدة) */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  "id": "finance-simple-model",
  "section": "finance",
  "title_ar": "نموذج مالي بسيط لمشروع صغير",
  "title_en": "A simple financial model",
  "desc_ar": "نموذج 12 شهر بأرقامك إنت، مع سيناريو متحفظ ومتفائل وسطر التعادل. مش محاضرة، جدول تشتغل عليه.",
  "desc_en": "A twelve-month model built from your own numbers, with two scenarios and a break-even line.",
  "tags_ar": ["مالي", "نموذج", "مشروع صغير", "تعادل"],
  "tags_en": ["finance", "model", "small business", "break-even"],
  "ar": "أنت محلل مالي بتعمل نموذج لمشروع صغير.\nالمشروع: [وصف]\nالإيراد المتوقع في الشهر: [المبلغ]\nالتكاليف الثابتة: [قايمة]\nالتكاليف المتغيرة كنسبة: [النسبة]\n\nاعمل نموذج 12 شهر في جدول:\n- الإيراد، التكلفة المتغيرة، الربح الإجمالي، التكاليف الثابتة، الربح الصافي.\n- العمود الشهري والعمود السنوي.\n- سطر التعادل: كام لازم تبيع في الشهر عشان تغطي.\n- سيناريو متحفظ ومتفائل، والفرق بينهم في الأرقام.\n\nبعد الجدول:\n- أهم ثلاث أرقام يتابعها كل شهر.\n- أكبر خطر مالي في النموذج ده، وليه.\n- الحاجة اللي لو حصلت بتقلب المشروع لخسارة.\n\nاستخدم أرقامي زي ما هي. أي رقم مش عندي سيبه فاضي وحطه بين أقواس، ومتخترعش تقديرات من عندك.",
  "en": "You are a financial analyst building a model for a small business.\nBusiness: [DESCRIPTION]\nExpected monthly revenue: [AMOUNT]\nFixed costs: [LIST]\nVariable costs as a percentage: [PERCENTAGE]\n\nBuild a twelve-month table with: revenue, variable cost, gross profit, fixed costs, net profit, a monthly column and an annual column, a break-even line showing what must be sold each month to cover costs, and a conservative and an optimistic scenario with the gap in numbers.\n\nAfter the table: the three numbers to watch every month, the biggest financial risk in this model and why, and the one thing that would turn the project into a loss.\n\nUse my numbers exactly as given. Leave any number I did not give blank in brackets, and do not invent estimates."
},
{
  "id": "finance-cash-flow-risk",
  "section": "finance",
  "title_ar": "تحليل التدفق النقدي والشهور الخطر",
  "title_en": "Cash flow and the risky months",
  "desc_ar": "مشروع بيربح وبيقع في نفس الوقت بسبب التدفق النقدي. ده يوريك الشهر اللي هتتزنق فيه قبل ما يحصل.",
  "desc_en": "A profitable business can still fail on cash timing. This shows the month you run short before it happens.",
  "tags_ar": ["مالي", "تدفق نقدي", "تحصيل", "مخاطر"],
  "tags_en": ["finance", "cash flow", "collections", "risk"],
  "ar": "أنت محلل تدفق نقدي.\nالتحصيل: [إمتى بتقبض من العملاء]\nالدفع: [إمتى بتدفع للموردين والإيجار والرواتب]\nالأرقام الشهرية: [اكتب الإيراد والمصروفات]\n\nاعمل:\n1. جدول تدفق نقدي شهري: الداخل، الخارج، الصافي، والرصيد التراكمي.\n2. الشهور اللي الرصيد بيبقى فيها أقل من شهر مصروفات، ومكتوب جنبها السبب.\n3. ثلاث حلول لكل شهر خطر: تأخير دفع، تسريع تحصيل، أو تقليل مصروف.\n4. سياسة تحصيل مقترحة: ميعاد الفاتورة، ميعاد التذكير، وميعاد الإيقاف.\n\nممنوع تقترح قروض كحل أول. اكتب كل حل بتكلفته الجانبية.",
  "en": "You are a cash flow analyst.\nCollections: [WHEN CLIENTS PAY YOU]\nPayments: [WHEN YOU PAY SUPPLIERS, RENT AND SALARIES]\nMonthly figures: [REVENUE AND EXPENSES]\n\nProduce:\n1. A monthly cash flow table: money in, money out, net, and the running balance.\n2. The months where the balance falls below one month of expenses, each with its cause.\n3. Three fixes for each risky month: delay a payment, speed up a collection, or cut an expense.\n4. A collections policy: when the invoice goes out, when the reminder goes out, when work stops.\n\nDo not offer loans as the first answer. State the side cost of each fix."
},
{
  "id": "finance-product-cost-pricing",
  "section": "finance",
  "title_ar": "تكلفة المنتج وتسعيره",
  "title_en": "Product cost and pricing",
  "desc_ar": "أغلب اللي بيبيعوا أونلاين بيسعّروا بالتخمين. ده يطلع السعر من التكلفة الحقيقية والهامش.",
  "desc_en": "Most online sellers price by guesswork. This builds the price from real cost and margin.",
  "tags_ar": ["مالي", "تسعير", "تكلفة", "هامش"],
  "tags_en": ["finance", "pricing", "cost", "margin"],
  "ar": "أنت مستشار تسعير.\nالمنتج: [وصف]\nتكلفة الشراء أو الخامات: [المبلغ]\nالشحن والتغليف: [المبلغ]\nمصروفات التشغيل الشهرية: [المبلغ]\nعدد القطع اللي بتبيعها في الشهر: [العدد]\nالسعر الحالي: [المبلغ]\n\nاحسب:\n- التكلفة الحقيقية للقطعة بعد توزيع مصروفات التشغيل.\n- هامش الربح الحالي بالنسبة المئوية.\n- أقل سعر ممكن تبيع بيه من غير خسارة.\n- ثلاث أسعار مقترحة: هامش آمن، هامش متوسط، سعر تنافسي، وجنب كل واحد عدد القطع المطلوبة شهرياً عشان تعوض.\n- الخصم الأقصى المسموح في العروض، ومتى يبقى الخصم خسارة.\n\nوضّح أي حساب عملته بنفسك وحطه في سطر منفصل. متخترعش أرقام مش موجودة في مدخلاتي.",
  "en": "You are a pricing adviser.\nProduct: [DESCRIPTION]\nUnit cost or materials: [AMOUNT]\nShipping and packaging: [AMOUNT]\nMonthly operating expenses: [AMOUNT]\nUnits sold per month: [NUMBER]\nCurrent price: [AMOUNT]\n\nCalculate: the true unit cost after spreading operating expenses, the current margin as a percentage, the lowest price that does not lose money, three suggested prices (safe margin, mid margin, competitive) each with the monthly units needed to cover costs, and the maximum discount allowed in promotions and the point where a discount becomes a loss.\n\nFlag any figure you calculated yourself on its own line. Do not invent numbers that are not in my inputs."
},
{
  "id": "finance-vat-invoice",
  "section": "finance",
  "title_ar": "فاتورة ضريبية صح وحساب الضريبة",
  "title_en": "A correct tax invoice with the VAT worked out",
  "desc_ar": "الفاتورة اللي ناقصة رقم أو بند بترجع لك تاني. ده يطلع الفاتورة كاملة ويحسب الضريبة خطوة بخطوة.",
  "desc_en": "An invoice missing one field comes back to you. This builds the full invoice and works the tax out step by step.",
  "tags_ar": ["مالي", "فاتورة", "ضريبة", "قيمة مضافة"],
  "tags_en": ["finance", "invoice", "vat", "tax"],
  "ar": "أنت محاسب بتجهز فاتورة ضريبية لمشروع صغير.\nالبلد: [مصر / السعودية / الإمارات]\nنسبة الضريبة المطبقة عندك: [النسبة] — أنا جايبها من محاسبي، متغيرهاش ومتضيفش نسب تانية\nالعميل: [اسم النشاط] — مسجل في الضريبة: [نعم / لأ]\nالبنود: [اسم الصنف أو الخدمة × الكمية × سعر الوحدة]\nالشحن أو أي مصاريف إضافية: [المبلغ]\nالأسعار اللي كتبتها شاملة الضريبة؟ [نعم / لأ]\n\nاعمل:\n1. جدول الفاتورة: البند، الكمية، سعر الوحدة قبل الضريبة، الإجمالي، ثم الإجمالي قبل الضريبة، قيمة الضريبة، الإجمالي النهائي بالأرقام وبالحروف.\n2. لو العميل مش مسجل في الضريبة، قول إيه اللي يتغير في الفاتورة بالظبط.\n3. قايمة البيانات اللي لازم تكون على الفاتورة عشان تبقى سليمة: رقم تسلسلي، تاريخ الإصدار، بيانات البائع والمشتري، الرقم الضريبي، وصف البند، والضريبة في سطر منفصل.\n4. ثلاثة أخطاء شائعة في الفواتير الضريبية في البلد اللي حددته، وإزاي تتجنبها.\n5. سطر واحد لآخر الشهر: إجمالي المبيعات، والضريبة المحصلة، والضريبة المدفوعة على مشترياتك.\n\nقواعد: نسبة الضريبة اللي كتبتها هي الوحيدة المستخدمة. أي مبلغ مش موجود في مدخلاتي سيبه [ ]. الحساب يبان خطوة بخطوة عشان أراجعه. وفي آخر الرد سطر: «راجع الفاتورة مع محاسب قبل الإصدار».",
  "en": "You are an accountant preparing a tax invoice for a small business.\nCountry: [EGYPT / SAUDI ARABIA / UAE]\nThe tax rate that applies to you: [RATE] — this came from my accountant; do not change it or add other rates\nClient: [BUSINESS NAME] — registered for tax: [YES / NO]\nLine items: [ITEM OR SERVICE x QUANTITY x UNIT PRICE]\nShipping or extra charges: [AMOUNT]\nAre the prices I wrote tax inclusive? [YES / NO]\n\nProduce:\n1. The invoice table: item, quantity, unit price before tax, line total, then the subtotal, the tax amount, and the final total in digits and in words.\n2. If the client is not tax registered, what changes on the invoice.\n3. The list of fields a valid tax invoice must carry: serial number, issue date, seller and buyer details, tax number, item description, and the tax on its own line.\n4. Three common mistakes on tax invoices in the country I named, and how to avoid each.\n5. One line for month end: total sales, tax collected, and tax paid on your purchases.\n\nRules: use only the tax rate I gave. Leave any amount I did not provide as [ ]. Show the arithmetic step by step so I can check it. End with one line: confirm the invoice with an accountant before issuing it."
},
{
  "id": "finance-monthly-close",
  "section": "finance",
  "title_ar": "تقفيل الشهر وترتيب الدفاتر",
  "title_en": "Closing the month and keeping the books straight",
  "desc_ar": "قايمة تقفيل شهر بند بند: بنك، كاش، فواتير، مخزون، ضريبة. عشان تعرف ربحك الحقيقي مش تقديرك.",
  "desc_en": "A month-end close checklist, item by item: bank, cash, invoices, stock, tax, so you know your real profit.",
  "tags_ar": ["مالي", "محاسبة", "تقفيل شهر", "دفاتر"],
  "tags_en": ["finance", "accounting", "month close", "bookkeeping"],
  "ar": "أنت محاسب بيعمل تقفيل شهر لمشروع صغير.\nالنشاط: [وصف]\nحجم العمليات في الشهر: [عدد الفواتير وعدد المصروفات]\nالحسابات اللي بتستخدمها: [كاش / بنك / محفظة إلكترونية / فيزا]\nمين بيسجل العمليات: [أنا / موظف / محاسب خارجي]\nالأداة: [إكسل / برنامج محاسبة / دفتر ورقي]\n\nاعمل تشيك ليست تقفيل الشهر بالترتيب ده:\n1. البنك والكاش: مطابقة كل حركة مع كشف الحساب، والفرق لو موجود يتفسر في سطر.\n2. الفواتير الصادرة: كل فاتورة اتسجلت، وكل واحدة لسه مشدودة، والمتأخر عن الاستحقاق.\n3. المصروفات: كل مصروف له فاتورة أو إيصال، والناقص في قايمة منفصلة عشان يتجاب.\n4. المخزون: الجرد الفعلي مقابل الدفاتر، والفرق فين راح.\n5. الرواتب والمستحقات: اللي اتدفع، واللي لسه، واللي مستحق عليك.\n6. الضريبة: إجمالي المبيعات، الضريبة المحصلة، والضريبة المدفوعة على المشتريات.\n7. المقدمات والمستحقات: فلوس مدفوعة لسه ما استهلكتهاش، وفلوس مستحقة عليك.\n\nلكل بند اكتب: اللي تراجعه، الدليل المطلوب، والخطأ الشائع.\nبعد التشيك ليست: جدول من خمسة أرقام تلخص الشهر، وخطة ثلاثة أيام لتقفيل الشهر الجاي بدل ما يتكدس في آخر يوم.\n\nقواعد: متقولش «تمام» على بند من غير دليل. أي رقم ناقص سيبه [ ] واكتب جنبه مين اللي عنده الإجابة.",
  "en": "You are an accountant closing the month for a small business.\nBusiness: [DESCRIPTION]\nMonthly volume: [NUMBER OF INVOICES AND EXPENSES]\nAccounts you use: [CASH / BANK / WALLET / CARD]\nWho records transactions: [ME / EMPLOYEE / OUTSIDE ACCOUNTANT]\nTool: [EXCEL / ACCOUNTING SOFTWARE / PAPER BOOK]\n\nBuild the month-end close checklist in this order:\n1. Bank and cash: match every movement to the statement, and explain any difference in one line.\n2. Issued invoices: every invoice recorded, every unpaid one listed, and the overdue ones flagged.\n3. Expenses: every expense has an invoice or receipt, and the missing ones go on a separate list to collect.\n4. Stock: physical count against the books, and where the difference went.\n5. Salaries and dues: paid, still unpaid, and owed to you.\n6. Tax: total sales, tax collected, and tax paid on purchases.\n7. Prepayments and accruals: money paid but not used up, and money owed by you.\n\nFor each item: what to check, the evidence required, and the common mistake.\nThen: a five-number summary of the month, and a three-day plan so next month's close does not pile up on the last day.\n\nRules: never mark an item done without evidence. Leave any missing figure as [ ] and say who has the answer."
},
{
  "id": "finance-receivables-aging",
  "section": "finance",
  "title_ar": "أعمار الديون ورسايل التحصيل",
  "title_en": "Receivables ageing and collection messages",
  "desc_ar": "مين متأخر، ومين الأول، وإيه اللي تبعته له. تلات رسايل جاهزة من غير كلام جارح.",
  "desc_en": "Who is late, who to chase first, and what to send. Three ready messages without a single rude line.",
  "tags_ar": ["مالي", "تحصيل", "مديونية", "عملاء"],
  "tags_en": ["finance", "collections", "receivables", "clients"],
  "ar": "أنت مسؤول تحصيل في شركة صغيرة.\nقايمة العملاء: [اسم العميل — المبلغ — تاريخ الفاتورة — تاريخ الاستحقاق]\nسياسة الدفع عندك: [مقدم / عند التسليم / 30 يوم]\nأقصى مدة تقدر تستنى: [عدد الأيام]\nاللهجة المطلوبة في الرسايل: [مصري / فصحى]\n\nاعمل:\n1. جدول أعمار ديون: 0-30، 31-60، 61-90، وأكثر من 90 يوم، ومجموع كل عميل.\n2. ترتيب أولوية التحصيل: مين الأول، ومكتوب السبب (المبلغ، العمر، سهولة الوصول، واستمرار العلاقة).\n3. ثلاث رسايل جاهزة لكل عميل متأخر: تذكير ودي قبل الاستحقاق، مطالبة بعد الاستحقاق، وإخطار بإيقاف الخدمة. كل رسالة قصيرة وتنفع تتبعت زي ما هي.\n4. سياسة تحصيل مكتوبة: ميعاد الفاتورة، ميعاد التذكير، ميعاد الإيقاف، والاستثناءات.\n5. نسبة التحصيل المتوقعة لو الكلام ده اتنفذ، وإزاي تتابعها كل أسبوع.\n\nقواعد: ممنوع أي تهديد قانوني أو كلام جارح في الرسايل. ممنوع تخترع أسماء أو مبالغ. العميل القديم المهم اكتب جنبه «اتعامل بحساسية». وكل رسالة تخلص بخطوة واحدة واضحة للعميل يعملها.",
  "en": "You are the collections lead at a small company.\nClients: [CLIENT NAME - AMOUNT - INVOICE DATE - DUE DATE]\nYour payment policy: [UPFRONT / ON DELIVERY / 30 DAYS]\nLongest you can wait: [NUMBER OF DAYS]\nTone for the messages: [FORMAL / EGYPTIAN COLLOQUIAL]\n\nProduce:\n1. An ageing table: 0-30, 31-60, 61-90, over 90 days, and each client's total.\n2. Collection priority order: who first, with the reason (amount, age, how easy to reach, and whether the relationship continues).\n3. Three ready messages for each late client: a friendly reminder before the due date, a demand after it, and a notice that service stops. Each short and sendable as written.\n4. A written collections policy: invoice timing, reminder timing, stop-work timing, and the exceptions.\n5. The collection rate you would expect if this runs, and how to track it weekly.\n\nRules: no legal threats and no harsh language in any message. Never invent names or amounts. Mark an important long-term client as handle with care. End every message with one clear next step for the client."
},
{
  "id": "finance-ad-cost-ceiling",
  "section": "finance",
  "title_ar": "أعلى تكلفة إعلان مسموحة للطلب",
  "title_en": "The most you can pay for an order",
  "desc_ar": "قبل ما تزود ميزانية الإعلان: الرقم اللي فوقه الإعلان بيخسر، والرقم اللي تحته بيكسب.",
  "desc_en": "Before you raise the ad budget: the number above which ads lose money, and the one below which they earn.",
  "tags_ar": ["مالي", "إعلانات", "تكلفة الطلب", "هامش"],
  "tags_en": ["finance", "ads", "cac", "margin"],
  "ar": "أنت مستشار تسعير إعلانات لمتجر أو مشروع بيبيع أونلاين.\nسعر بيع المنتج: [المبلغ]\nتكلفة المنتج + الشحن + التغليف: [المبلغ]\nنسبة الإرجاع أو الاستبدال: [النسبة]\nمصروفات التشغيل الشهرية: [المبلغ]\nعدد الطلبات الشهرية المتوقع: [العدد]\nالهامش الصافي اللي عايزه: [النسبة]\nمتوسط قيمة الطلب لو فيه عروض: [المبلغ]\n\nاحسب:\n1. هامش المساهمة للطلب الواحد قبل الإعلان.\n2. أعلى تكلفة إعلان مسموحة للطلب (نقطة التعادل) — فوقها بتخسر في كل طلب.\n3. التكلفة المستهدفة اللي تسيبك بالهامش الصافي اللي طلبته.\n4. تأثير الإرجاع: لو واحد من كل عشرة بيرجع، التكلفة الحقيقية للطلب الناجح كام.\n5. جدول: لو التكلفة للطلب 50 / 100 / 150 / 200، النتيجة إيه على كل 100 طلب.\n6. إمتى توقف الإعلان: الرقم اللي تشوفه بعد سبعة أيام، وعدد الطلبات اللي يبقى كفاية للحكم.\n\nقواعد: كل الحسابات بأرقامي. وضّح أي رقم افتراضي حطيته بنفسك في سطر منفصل. متوعدش بأي نتيجة مبيعات، ومتقولش «الرقم ده مضمون».",
  "en": "You are an ads pricing adviser for an online store or small business.\nSale price: [AMOUNT]\nProduct cost plus shipping and packaging: [AMOUNT]\nReturn or exchange rate: [PERCENTAGE]\nMonthly operating expenses: [AMOUNT]\nExpected monthly orders: [NUMBER]\nNet margin you want: [PERCENTAGE]\nAverage order value if you run bundles: [AMOUNT]\n\nCalculate:\n1. Contribution margin per order before ads.\n2. The highest cost per order you can pay (break-even) — above it every order loses money.\n3. The target cost per order that leaves you the net margin you asked for.\n4. The return effect: if one in ten comes back, the true cost of a successful order.\n5. A table: at a cost per order of 50 / 100 / 150 / 200, the result across 100 orders.\n6. When to stop: the number to look at after seven days, and how many orders are enough to judge.\n\nRules: use my numbers only. Flag any default you filled in yourself on its own line. Promise no sales result, and never call a number guaranteed."
},
{
  "id": "finance-freelance-day-rate",
  "section": "finance",
  "title_ar": "تسعير يوميتك كفريلانسر",
  "title_en": "Pricing your day rate as a freelancer",
  "desc_ar": "اليومية مش رقم تحطه وتخلاص. دي محسوبة من دخل سنوي وأيام فوترة حقيقية ومصاريف بتنساها.",
  "desc_en": "A day rate is not a number you pick. It comes from a target income, real billable days, and costs people forget.",
  "tags_ar": ["مالي", "فريلانس", "تسعير", "يومية"],
  "tags_en": ["finance", "freelance", "pricing", "day rate"],
  "ar": "أنت مستشار تسعير للفريلانسرز.\nالدخل السنوي الصافي اللي عايز توصله: [المبلغ]\nالمصاريف الثابتة في السنة: [إيجار / إنترنت / اشتراكات / تأمين / أجهزة]\nالأيام المتاحة في السنة: [عدد]\nالأيام القابلة للفوترة فعلاً بعد الإجازات والمرض والتسويق والمكالمات: [عدد]\nالضرائب والرسوم التقديرية: [النسبة أو المبلغ]\nنوع الشغل: [تصميم / برمجة / كتابة / تسويق / تصوير]\n\nاحسب:\n1. الإيراد المطلوب قبل الضريبة والمصاريف.\n2. سعر اليوم، وسعر الساعة على أساس [عدد] ساعات شغل فعلي في اليوم.\n3. أقل سعر لمشروع صغير (نص يوم)، ومتى ترفض الشغل حتى لو فاضي.\n4. جدول: لو اشتغلت 60% و80% و100% من الأيام المتاحة، الدخل يبقى كام.\n5. إزاي ترد على «يوميتك كام؟» في ثلاث جمل، وإزاي تحوّل السؤال لسعر مشروع.\n6. ثلاثة أخطاء بتخلي الفريلانسر يبيع نفسه رخيص.\n\nقواعد: استخدم أيام الفوترة الحقيقية مش 365. الأرقام خطة وليست وعد دخل. الضرائب النهائية من محاسب، واكتب السطر ده في آخر الرد.",
  "en": "You are a pricing adviser for freelancers.\nTarget yearly net income: [AMOUNT]\nYearly fixed costs: [RENT / INTERNET / SUBSCRIPTIONS / INSURANCE / EQUIPMENT]\nAvailable days in the year: [NUMBER]\nDays that can realistically be billed after holidays, sickness, marketing and calls: [NUMBER]\nEstimated taxes and fees: [PERCENTAGE OR AMOUNT]\nField: [DESIGN / CODE / WRITING / MARKETING / PHOTOGRAPHY]\n\nCalculate:\n1. The revenue needed before tax and costs.\n2. The day rate, and the hourly rate based on [NUMBER] real working hours a day.\n3. The floor price for a small job (half a day), and when to turn work down even with an empty calendar.\n4. A table: at 60%, 80% and 100% of available days, what the income becomes.\n5. How to answer \"what is your day rate?\" in three sentences, and how to turn the question into a project price.\n6. Three mistakes that make a freelancer sell too cheap.\n\nRules: use real billable days, not 365. These figures are a plan, not an income promise. Final tax treatment comes from an accountant; state that line at the end."
},
{
  "id": "finance-installment-vs-cash",
  "section": "finance",
  "title_ar": "أقساط ولا كاش: التكلفة الحقيقية",
  "title_en": "Instalments or cash: the real cost",
  "desc_ar": "التقسيط مش غالي دايماً ولا رخيص دايماً. الحساب بيقول الفرق، وإنت تقرر بالرقم.",
  "desc_en": "Instalments are neither always expensive nor always cheap. The numbers show the gap, and you decide on the number.",
  "tags_ar": ["مالي", "أقساط", "قرار شراء", "تكلفة"],
  "tags_en": ["finance", "instalments", "purchase decision", "cost"],
  "ar": "أنت مستشار قرارات مالية للأفراد والمشاريع الصغيرة.\nالحاجة اللي بتشتريها: [وصف]\nسعر الكاش: [المبلغ]\nنظام الأقساط: مقدم [المبلغ]، عدد الأقساط [العدد]، قيمة القسط [المبلغ]، رسوم إدارية [المبلغ]، تأمين أو مصاريف إضافية [المبلغ]\nمدة الاستخدام المتوقعة: [سنين]\nالعائد اللي ممكن تكسبه لو سيبت الكاش في حاجة آمنة: [النسبة]\n\nاحسب:\n1. إجمالي المدفوع بالأقساط، والفرق عن الكاش بالمبلغ وبالنسبة.\n2. التكلفة السنوية التقريبية للتقسيط، وقارنها بالعائد اللي ممكن تكسبه لو حافظت على الكاش.\n3. جدول مقارنة: كاش مقابل أقساط، وفي كل صف المدفوع الآن، الشهري، الإجمالي، والفرق.\n4. القرار في سطرين، ومعاه الشرط اللي لو اتغير القرار يتغير.\n5. خمس أسئلة تسألها للبائع قبل التوقيع: غرامة التأخير، السداد المبكر، هل السعر ثابت، التأمين الإجباري، وإيه اللي يحصل لو رجّعت المنتج.\n\nقواعد: متقولش «الأقساط دايماً غلط» ولا العكس. الحكم بالأرقام. لو الفرق بسيط قول إنه بسيط، ولو كبير قول الرقم. متخترعش رسوم مش مكتوبة، وسيب مكانها [ ] لو مش عارفها.",
  "en": "You are a money-decisions adviser for individuals and small businesses.\nWhat you are buying: [DESCRIPTION]\nCash price: [AMOUNT]\nInstalment plan: down payment [AMOUNT], number of instalments [NUMBER], instalment amount [AMOUNT], admin fees [AMOUNT], insurance or extras [AMOUNT]\nHow long you will use it: [YEARS]\nReturn you could earn by keeping the cash somewhere safe: [PERCENTAGE]\n\nCalculate:\n1. Total paid on instalments, and the gap versus cash in money and as a percentage.\n2. The approximate yearly cost of the instalment plan, compared with what the cash could earn.\n3. A comparison table: cash versus instalments, with paid now, monthly, total, and the difference on each row.\n4. The decision in two lines, with the condition that would flip it.\n5. Five questions for the seller before signing: late fees, early settlement, whether the price is fixed, mandatory insurance, and what happens if you return the item.\n\nRules: do not say instalments are always wrong, or always fine. Judge on the numbers. If the gap is small, say it is small; if it is large, give the figure. Never invent fees; leave them as [ ] if unknown."
},
{
  "id": "finance-read-statements",
  "section": "finance",
  "title_ar": "اقرأ قائمة الدخل والميزانية",
  "title_en": "Reading your income statement and balance sheet",
  "desc_ar": "أرقامك موجودة بس مش بتقولك حاجة. ده يحولها لقائمة دخل وخمس نسب وخمس علامات خطر.",
  "desc_en": "Your numbers exist but say nothing. This turns them into an income statement, five ratios and five red flags.",
  "tags_ar": ["مالي", "قوائم مالية", "تحليل", "نسب"],
  "tags_en": ["finance", "financial statements", "analysis", "ratios"],
  "ar": "أنت محلل مالي بيقرأ أرقام مشروع صغير.\nالمشروع: [وصف النشاط]\nأرقام السنة: الإيراد [ ]، تكلفة المبيعات [ ]، المصروفات التشغيلية [ ]، المخزون [ ]، فلوس عند العملاء [ ]، فلوس للموردين [ ]، قروض أو أقساط [ ]، كاش في البنك [ ]\nالسنة اللي قبلها لو موجودة: [الإيراد والربح]\n\nاعمل:\n1. قائمة دخل مبسطة: إيراد، تكلفة مبيعات، ربح إجمالي، مصروفات تشغيلية، ربح تشغيلي، صافي.\n2. خمس نسب: هامش الربح الإجمالي، الهامش الصافي، نسبة المصروفات للإيراد، أيام تحصيل العملاء، وأيام سداد الموردين — وكل نسبة مكتوب جنبها المعادلة بالأرقام.\n3. مقارنة بالسنة اللي فاتت لو موجودة: إيه اللي اتحسن وإيه اللي اتدهور.\n4. خمس علامات خطر في الأرقام دي، وكل واحدة معناها عملياً.\n5. أهم ثلاث حاجات تتعمل الشهر الجاي، مرتبة بالأثر مقابل المجهود.\n6. الأسئلة اللي الأرقام دي مش بتجاوبها، ومين اللي عنده الإجابة.\n\nقواعد: كل رقم تقوله لازم يكون محسوب من مدخلاتي. وضّح المعادلة اللي استخدمتها. ممنوع تخترع رقم ناقص، وممنوع تقارن بمتوسطات سوق من غير ما تقول إنها تقديرية.",
  "en": "You are a financial analyst reading a small business's numbers.\nBusiness: [DESCRIPTION]\nThis year: revenue [ ], cost of sales [ ], operating expenses [ ], stock [ ], money owed by clients [ ], money owed to suppliers [ ], loans or instalments [ ], cash in the bank [ ]\nLast year if available: [REVENUE AND PROFIT]\n\nProduce:\n1. A simple income statement: revenue, cost of sales, gross profit, operating expenses, operating profit, net profit.\n2. Five ratios: gross margin, net margin, expenses as a share of revenue, receivables days, and payables days, each with its formula written out in numbers.\n3. A comparison with last year if given: what improved and what got worse.\n4. Five red flags in these numbers, and what each one means in practice.\n5. The three things to do next month, ranked by impact against effort.\n6. The questions these numbers do not answer, and who holds the answer.\n\nRules: every figure must be calculated from my inputs. Show the formula you used. Never invent a missing number, and do not compare to industry averages without saying they are estimates."
},
{
  "id": "finance-runway",
  "section": "finance",
  "title_ar": "كام شهر تقدر تكمل (الرانواي)",
  "title_en": "How many months you can keep going",
  "desc_ar": "الرصيد اللي في البنك مش هو الحكاية. الرانواي بيقولك الشهر اللي هتتزنق فيه وإيه اللي تعمله قبله.",
  "desc_en": "The bank balance is not the story. Runway shows the month you run short and what to do before it.",
  "tags_ar": ["مالي", "رانواي", "سيولة", "تخطيط"],
  "tags_en": ["finance", "runway", "cash", "planning"],
  "ar": "أنت مستشار تخطيط نقدي لمشروع صغير أو لشخص بيشتغل لحسابه.\nالرصيد الحالي: [المبلغ]\nمتوسط المصروف الشهري: [المبلغ]\nالإيراد الشهري الحالي: [المبلغ] — ومتوقع يتغير إزاي: [وصف]\nالتزامات جاية في الفترة اللي بعدها: [ضريبة / إيجار / أقساط / رواتب]\nدخل احتياطي متاح: [مبلغ أو «مفيش»]\n\nاحسب:\n1. الرانواي بالأشهر: الرصيد مقسوم على (المصروف ناقص الإيراد)، وبنسبة الإيراد الحالي.\n2. ثلاث سيناريوهات: أسوأ (الإيراد يقف)، متوسط (الإيراد يقل 30%)، وأفضل.\n3. جدول شهري: الرصيد في آخر كل شهر في السيناريو المتوسط.\n4. قايمة تخفيضات مرتبة: الأثر على الرصيد مقابل الضرر على الشغل، وابدأ بالأقل ضرر.\n5. نقاط قرار: عند كام شهر متبقي تعمل إيه بالظبط (تقليل، تأجيل، دخل إضافي).\n6. تشيك أسبوعي من أربعة أرقام تتابعها.\n\nقواعد: ممنوع تقترح قروض كحل أول. أي رقم مش موجود سيبه [ ]. الحساب يبان خطوة بخطوة، والنتيجة بالأشهر مش بكلام مطمن.",
  "en": "You are a cash planning adviser for a small business or a self-employed person.\nCurrent balance: [AMOUNT]\nAverage monthly expense: [AMOUNT]\nCurrent monthly revenue: [AMOUNT] — and how it is expected to change: [DESCRIPTION]\nUpcoming commitments: [TAX / RENT / INSTALMENTS / SALARIES]\nBackup income available: [AMOUNT OR NONE]\n\nCalculate:\n1. Runway in months: balance divided by (expense minus revenue), and at the current revenue level.\n2. Three scenarios: worst (revenue stops), middle (revenue drops 30%), and best.\n3. A monthly table: the balance at the end of each month in the middle scenario.\n4. A ranked cut list: the effect on cash against the damage to the work, starting with the least damage.\n5. Decision points: at how many months left you do what, exactly (cut, delay, add income).\n6. A weekly check of four numbers.\n\nRules: do not offer loans as the first answer. Leave any missing figure as [ ]. Show the arithmetic step by step, and give the result in months, not in reassuring words."
}
);
