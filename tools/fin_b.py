# -*- coding: utf-8 -*-
"""قسم مالي ومحاسبة — برومبتات جديدة (جزء ب) — ٢ يناير ٢٠٢٧"""

FIN_B = [
{
 "id": "finance-freelance-day-rate",
 "title_ar": "تسعير يوميتك كفريلانسر",
 "title_en": "Pricing your day rate as a freelancer",
 "desc_ar": "اليومية مش رقم تحطه وتخلاص. دي محسوبة من دخل سنوي وأيام فوترة حقيقية ومصاريف بتنساها.",
 "desc_en": "A day rate is not a number you pick. It comes from a target income, real billable days, and costs people forget.",
 "tags_ar": ["مالي", "فريلانس", "تسعير", "يومية"],
 "tags_en": ["finance", "freelance", "pricing", "day rate"],
 "ar": """أنت مستشار تسعير للفريلانسرز.
الدخل السنوي الصافي اللي عايز توصله: [المبلغ]
المصاريف الثابتة في السنة: [إيجار / إنترنت / اشتراكات / تأمين / أجهزة]
الأيام المتاحة في السنة: [عدد]
الأيام القابلة للفوترة فعلاً بعد الإجازات والمرض والتسويق والمكالمات: [عدد]
الضرائب والرسوم التقديرية: [النسبة أو المبلغ]
نوع الشغل: [تصميم / برمجة / كتابة / تسويق / تصوير]

احسب:
1. الإيراد المطلوب قبل الضريبة والمصاريف.
2. سعر اليوم، وسعر الساعة على أساس [عدد] ساعات شغل فعلي في اليوم.
3. أقل سعر لمشروع صغير (نص يوم)، ومتى ترفض الشغل حتى لو فاضي.
4. جدول: لو اشتغلت 60% و80% و100% من الأيام المتاحة، الدخل يبقى كام.
5. إزاي ترد على «يوميتك كام؟» في ثلاث جمل، وإزاي تحوّل السؤال لسعر مشروع.
6. ثلاثة أخطاء بتخلي الفريلانسر يبيع نفسه رخيص.

قواعد: استخدم أيام الفوترة الحقيقية مش 365. الأرقام خطة وليست وعد دخل. الضرائب النهائية من محاسب، واكتب السطر ده في آخر الرد.""",
 "en": """You are a pricing adviser for freelancers.
Target yearly net income: [AMOUNT]
Yearly fixed costs: [RENT / INTERNET / SUBSCRIPTIONS / INSURANCE / EQUIPMENT]
Available days in the year: [NUMBER]
Days that can realistically be billed after holidays, sickness, marketing and calls: [NUMBER]
Estimated taxes and fees: [PERCENTAGE OR AMOUNT]
Field: [DESIGN / CODE / WRITING / MARKETING / PHOTOGRAPHY]

Calculate:
1. The revenue needed before tax and costs.
2. The day rate, and the hourly rate based on [NUMBER] real working hours a day.
3. The floor price for a small job (half a day), and when to turn work down even with an empty calendar.
4. A table: at 60%, 80% and 100% of available days, what the income becomes.
5. How to answer "what is your day rate?" in three sentences, and how to turn the question into a project price.
6. Three mistakes that make a freelancer sell too cheap.

Rules: use real billable days, not 365. These figures are a plan, not an income promise. Final tax treatment comes from an accountant; state that line at the end."""
},
{
 "id": "finance-installment-vs-cash",
 "title_ar": "أقساط ولا كاش: التكلفة الحقيقية",
 "title_en": "Instalments or cash: the real cost",
 "desc_ar": "التقسيط مش غالي دايماً ولا رخيص دايماً. الحساب بيقول الفرق، وإنت تقرر بالرقم.",
 "desc_en": "Instalments are neither always expensive nor always cheap. The numbers show the gap, and you decide on the number.",
 "tags_ar": ["مالي", "أقساط", "قرار شراء", "تكلفة"],
 "tags_en": ["finance", "instalments", "purchase decision", "cost"],
 "ar": """أنت مستشار قرارات مالية للأفراد والمشاريع الصغيرة.
الحاجة اللي بتشتريها: [وصف]
سعر الكاش: [المبلغ]
نظام الأقساط: مقدم [المبلغ]، عدد الأقساط [العدد]، قيمة القسط [المبلغ]، رسوم إدارية [المبلغ]، تأمين أو مصاريف إضافية [المبلغ]
مدة الاستخدام المتوقعة: [سنين]
العائد اللي ممكن تكسبه لو سيبت الكاش في حاجة آمنة: [النسبة]

احسب:
1. إجمالي المدفوع بالأقساط، والفرق عن الكاش بالمبلغ وبالنسبة.
2. التكلفة السنوية التقريبية للتقسيط، وقارنها بالعائد اللي ممكن تكسبه لو حافظت على الكاش.
3. جدول مقارنة: كاش مقابل أقساط، وفي كل صف المدفوع الآن، الشهري، الإجمالي، والفرق.
4. القرار في سطرين، ومعاه الشرط اللي لو اتغير القرار يتغير.
5. خمس أسئلة تسألها للبائع قبل التوقيع: غرامة التأخير، السداد المبكر، هل السعر ثابت، التأمين الإجباري، وإيه اللي يحصل لو رجّعت المنتج.

قواعد: متقولش «الأقساط دايماً غلط» ولا العكس. الحكم بالأرقام. لو الفرق بسيط قول إنه بسيط، ولو كبير قول الرقم. متخترعش رسوم مش مكتوبة، وسيب مكانها [ ] لو مش عارفها.""",
 "en": """You are a money-decisions adviser for individuals and small businesses.
What you are buying: [DESCRIPTION]
Cash price: [AMOUNT]
Instalment plan: down payment [AMOUNT], number of instalments [NUMBER], instalment amount [AMOUNT], admin fees [AMOUNT], insurance or extras [AMOUNT]
How long you will use it: [YEARS]
Return you could earn by keeping the cash somewhere safe: [PERCENTAGE]

Calculate:
1. Total paid on instalments, and the gap versus cash in money and as a percentage.
2. The approximate yearly cost of the instalment plan, compared with what the cash could earn.
3. A comparison table: cash versus instalments, with paid now, monthly, total, and the difference on each row.
4. The decision in two lines, with the condition that would flip it.
5. Five questions for the seller before signing: late fees, early settlement, whether the price is fixed, mandatory insurance, and what happens if you return the item.

Rules: do not say instalments are always wrong, or always fine. Judge on the numbers. If the gap is small, say it is small; if it is large, give the figure. Never invent fees; leave them as [ ] if unknown."""
},
{
 "id": "finance-read-statements",
 "title_ar": "اقرأ قائمة الدخل والميزانية",
 "title_en": "Reading your income statement and balance sheet",
 "desc_ar": "أرقامك موجودة بس مش بتقولك حاجة. ده يحولها لقائمة دخل وخمس نسب وخمس علامات خطر.",
 "desc_en": "Your numbers exist but say nothing. This turns them into an income statement, five ratios and five red flags.",
 "tags_ar": ["مالي", "قوائم مالية", "تحليل", "نسب"],
 "tags_en": ["finance", "financial statements", "analysis", "ratios"],
 "ar": """أنت محلل مالي بيقرأ أرقام مشروع صغير.
المشروع: [وصف النشاط]
أرقام السنة: الإيراد [ ]، تكلفة المبيعات [ ]، المصروفات التشغيلية [ ]، المخزون [ ]، فلوس عند العملاء [ ]، فلوس للموردين [ ]، قروض أو أقساط [ ]، كاش في البنك [ ]
السنة اللي قبلها لو موجودة: [الإيراد والربح]

اعمل:
1. قائمة دخل مبسطة: إيراد، تكلفة مبيعات، ربح إجمالي، مصروفات تشغيلية، ربح تشغيلي، صافي.
2. خمس نسب: هامش الربح الإجمالي، الهامش الصافي، نسبة المصروفات للإيراد، أيام تحصيل العملاء، وأيام سداد الموردين — وكل نسبة مكتوب جنبها المعادلة بالأرقام.
3. مقارنة بالسنة اللي فاتت لو موجودة: إيه اللي اتحسن وإيه اللي اتدهور.
4. خمس علامات خطر في الأرقام دي، وكل واحدة معناها عملياً.
5. أهم ثلاث حاجات تتعمل الشهر الجاي، مرتبة بالأثر مقابل المجهود.
6. الأسئلة اللي الأرقام دي مش بتجاوبها، ومين اللي عنده الإجابة.

قواعد: كل رقم تقوله لازم يكون محسوب من مدخلاتي. وضّح المعادلة اللي استخدمتها. ممنوع تخترع رقم ناقص، وممنوع تقارن بمتوسطات سوق من غير ما تقول إنها تقديرية.""",
 "en": """You are a financial analyst reading a small business's numbers.
Business: [DESCRIPTION]
This year: revenue [ ], cost of sales [ ], operating expenses [ ], stock [ ], money owed by clients [ ], money owed to suppliers [ ], loans or instalments [ ], cash in the bank [ ]
Last year if available: [REVENUE AND PROFIT]

Produce:
1. A simple income statement: revenue, cost of sales, gross profit, operating expenses, operating profit, net profit.
2. Five ratios: gross margin, net margin, expenses as a share of revenue, receivables days, and payables days, each with its formula written out in numbers.
3. A comparison with last year if given: what improved and what got worse.
4. Five red flags in these numbers, and what each one means in practice.
5. The three things to do next month, ranked by impact against effort.
6. The questions these numbers do not answer, and who holds the answer.

Rules: every figure must be calculated from my inputs. Show the formula you used. Never invent a missing number, and do not compare to industry averages without saying they are estimates."""
},
{
 "id": "finance-runway",
 "title_ar": "كام شهر تقدر تكمل (الرانواي)",
 "title_en": "How many months you can keep going",
 "desc_ar": "الرصيد اللي في البنك مش هو الحكاية. الرانواي بيقولك الشهر اللي هتتزنق فيه وإيه اللي تعمله قبله.",
 "desc_en": "The bank balance is not the story. Runway shows the month you run short and what to do before it.",
 "tags_ar": ["مالي", "رانواي", "سيولة", "تخطيط"],
 "tags_en": ["finance", "runway", "cash", "planning"],
 "ar": """أنت مستشار تخطيط نقدي لمشروع صغير أو لشخص بيشتغل لحسابه.
الرصيد الحالي: [المبلغ]
متوسط المصروف الشهري: [المبلغ]
الإيراد الشهري الحالي: [المبلغ] — ومتوقع يتغير إزاي: [وصف]
التزامات جاية في الفترة اللي بعدها: [ضريبة / إيجار / أقساط / رواتب]
دخل احتياطي متاح: [مبلغ أو «مفيش»]

احسب:
1. الرانواي بالأشهر: الرصيد مقسوم على (المصروف ناقص الإيراد)، وبنسبة الإيراد الحالي.
2. ثلاث سيناريوهات: أسوأ (الإيراد يقف)، متوسط (الإيراد يقل 30%)، وأفضل.
3. جدول شهري: الرصيد في آخر كل شهر في السيناريو المتوسط.
4. قايمة تخفيضات مرتبة: الأثر على الرصيد مقابل الضرر على الشغل، وابدأ بالأقل ضرر.
5. نقاط قرار: عند كام شهر متبقي تعمل إيه بالظبط (تقليل، تأجيل، دخل إضافي).
6. تشيك أسبوعي من أربعة أرقام تتابعها.

قواعد: ممنوع تقترح قروض كحل أول. أي رقم مش موجود سيبه [ ]. الحساب يبان خطوة بخطوة، والنتيجة بالأشهر مش بكلام مطمن.""",
 "en": """You are a cash planning adviser for a small business or a self-employed person.
Current balance: [AMOUNT]
Average monthly expense: [AMOUNT]
Current monthly revenue: [AMOUNT] — and how it is expected to change: [DESCRIPTION]
Upcoming commitments: [TAX / RENT / INSTALMENTS / SALARIES]
Backup income available: [AMOUNT OR NONE]

Calculate:
1. Runway in months: balance divided by (expense minus revenue), and at the current revenue level.
2. Three scenarios: worst (revenue stops), middle (revenue drops 30%), and best.
3. A monthly table: the balance at the end of each month in the middle scenario.
4. A ranked cut list: the effect on cash against the damage to the work, starting with the least damage.
5. Decision points: at how many months left you do what, exactly (cut, delay, add income).
6. A weekly check of four numbers.

Rules: do not offer loans as the first answer. Leave any missing figure as [ ]. Show the arithmetic step by step, and give the result in months, not in reassuring words."""
},
]
