/* قسم: data */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "data-excel-formula",
  "section": "data",
  "title_ar": "معادلة إكسل من وصف المشكلة",
  "title_en": "An Excel formula from a problem",
  "desc_ar": "اوصف اللي عايز تعمله وهو يطلع المعادلة جاهزة، ومعاها شرح ونسخة تشتغل في جوجل شيتس.",
  "desc_en": "Describe the job and get the formula, an explanation, and a version that works in Google Sheets.",
  "tags_ar": [
    "إكسل",
    "معادلة",
    "بيانات",
    "جوجل شيتس"
  ],
  "tags_en": [
    "excel",
    "formula",
    "data",
    "google sheets"
  ],
  "ar": "أنت خبير إكسل.\nالمشكلة: [اوصف اللي عايز تعمله]\nشكل البيانات: [الأعمدة ورقم الصفوف]\nنسخة إكسل: [الإصدار أو جوجل شيتس]\n\nطلّع:\n1. المعادلة كاملة، جاهزة للنسخ، بمراجع الأعمدة الصح.\n2. شرح كل جزء من المعادلة في سطر.\n3. نسخة بديلة تشتغل في الإصدارات القديمة أو في جوجل شيتس.\n4. الأخطاء اللي ممكن تظهر، سببها، وإزاي تتصلح.\n5. طريقة أبسط بدل المعادلة لو ممكن، زي جدول محوري أو تنسيق شرطي.\n\nلو الحل محتاج أكثر من معادلة اكتب الخطوات بالترتيب. متخترعش أسماء أعمدة مش موجودة في وصف البيانات.",
  "en": "You are an Excel expert.\nThe problem: [DESCRIBE WHAT YOU NEED DONE]\nData shape: [COLUMNS AND ROW COUNT]\nExcel version: [VERSION OR GOOGLE SHEETS]\n\nReturn:\n1. The full formula, ready to paste, with the right column references.\n2. A one-line explanation of each part of the formula.\n3. An alternative that works in older versions or in Google Sheets.\n4. The errors that may appear, their cause, and the fix.\n5. A simpler route than a formula where one exists, such as a pivot table or conditional formatting.\n\nIf the answer needs more than one formula, give the steps in order. Never invent column names that are not in my description."
},
{
  "id": "data-clean-before-analysis",
  "section": "data",
  "title_ar": "تنظيف جدول بيانات قبل التحليل",
  "title_en": "Cleaning a dataset first",
  "desc_ar": "معظم وقت التحليل بيروح في التنظيف. ده يلاقي المشاكل في الجدول قبل ما تحلل غلط.",
  "desc_en": "Most analysis time goes on cleaning. This finds the problems before you analyse the wrong numbers.",
  "tags_ar": [
    "بيانات",
    "تنظيف",
    "جودة",
    "تحليل"
  ],
  "tags_en": [
    "data",
    "cleaning",
    "quality",
    "analysis"
  ],
  "ar": "أنت محلل بيانات بتجهز جدول للتحليل.\nالبيانات: [الصق أول 20 صف مع أسماء الأعمدة]\nالهدف من التحليل: [اللي عايز تعرفه]\n\nاعمل:\n1. تقرير جودة بيانات: الخلايا الفاضية، القيم المكررة، الصيغ الغلط، التواريخ غير المتسقة، والأرقام المخزنة كنص.\n2. لكل مشكلة: عدد الصفوف المتأثرة، وطريقة الإصلاح خطوة بخطوة.\n3. الأعمدة اللي محتاجة تقسيم أو دمج.\n4. الأعمدة الناقصة اللي التحليل محتاجها ومش موجودة.\n5. ثلاث حاجات لازم تتأكد منها بنفسك قبل ما تثق في النتيجة.\n\nاكتب كل توصية بشكل تنفيذي، بدون كود إلا لو طلبته. استخدم أسماء الأعمدة اللي في البيانات بالظبط.",
  "en": "You are a data analyst preparing a table for analysis.\nData: [PASTE THE FIRST 20 ROWS WITH COLUMN NAMES]\nGoal: [WHAT YOU WANT TO LEARN]\n\nProduce:\n1. A data quality report: empty cells, duplicates, wrong formats, inconsistent dates, and numbers stored as text.\n2. For each problem, the affected row count and the fix, step by step.\n3. Columns that need splitting or merging.\n4. Columns the analysis needs that are missing.\n5. Three things I must check myself before trusting the result.\n\nWrite every recommendation as an action, with no code unless I ask for it. Use the column names exactly as they appear in the data."
},
{
  "id": "data-pivot-table",
  "section": "data",
  "title_ar": "جدول محوري يجاوب على سؤالك",
  "title_en": "A pivot table that answers your question",
  "desc_ar": "بدل ما تلف في الصفوف ساعة، قول السؤال اللي عايز تعرفه وهو يرتبلك الجدول المحوري الصح.",
  "desc_en": "Say the question you need answered and get the right pivot layout, not a random one.",
  "tags_ar": [
    "إكسل",
    "جدول محوري",
    "تحليل",
    "جوجل شيتس"
  ],
  "tags_en": [
    "excel",
    "pivot table",
    "analysis",
    "google sheets"
  ],
  "ar": "أنت محلل بيانات شغال على جداول إكسل وجوجل شيتس.\n\nالسؤال اللي عايز أجاوب عليه: [اكتب السؤال زي ما هتسأله لحد]\nأعمدة الجدول وأنواعها: [اسم كل عمود + نص/رقم/تاريخ]\nعدد الصفوف: [العدد التقريبي]\nالبرنامج: [إكسل أو جوجل شيتس]\n\nطلّع:\n1. شكل الجدول المحوري: إيه اللي يتحط في الصفوف، وإيه في الأعمدة، وإيه في القيم، وإيه في الفلاتر، وليه الاختيار ده هو الصح للسؤال ده.\n2. خطوات الترتيب بالترتيب من أول ما تحدد الجدول لحد ما يطلع الشكل النهائي.\n3. الحسابات المطلوبة: مجموع، متوسط، عدد، نسبة من الإجمالي، أو تراكمي — وسمّي الدالة اللي تستخدمها.\n4. لو السؤال محتاج عمود محسوب جديد قبل الجدول، اكتب المعادلة بتاعته.\n5. الأخطاء اللي بتخلي الأرقام تطلع غلط في الحالة دي، وطريقة التأكد إن الرقم صح.\n6. نسخة أبسط من التحليل لو الجدول المحوري مش متاح على الجهاز.\n\nمتخترعش أعمدة مش موجودة في وصف الجدول، ولو في عمود ناقص لازم للسؤال قوله صريح.",
  "en": "You are a data analyst working in Excel and Google Sheets.\n\nThe question I need answered: [WRITE THE QUESTION AS YOU WOULD ASK A PERSON]\nColumns and their types: [EACH COLUMN NAME + TEXT/NUMBER/DATE]\nRow count: [APPROXIMATE NUMBER]\nTool: [EXCEL OR GOOGLE SHEETS]\n\nReturn:\n1. The pivot layout: what goes in rows, columns, values and filters, and why that layout fits this question.\n2. The setup steps in order, from selecting the data to the final layout.\n3. The calculations needed: sum, average, count, share of total or running total, naming the function to use.\n4. If the question needs a calculated column before pivoting, give its formula.\n5. The mistakes that produce wrong numbers in this case, and how to check the result.\n6. A simpler route if a pivot table is not available on the device.\n\nDo not invent columns that are not in my description, and say so plainly if a column I need is missing."
},
{
  "id": "data-kpi-dashboard",
  "section": "data",
  "title_ar": "٥ مؤشرات تحكم بيهم على شغلك",
  "title_en": "Five KPIs that actually run your business",
  "desc_ar": "اختار المؤشرات اللي تستاهل تتابعها، واللي بيضيع وقت ومش بيقول حاجة.",
  "desc_en": "Pick the numbers worth watching, and drop the ones that just look busy.",
  "tags_ar": [
    "مؤشرات",
    "لوحة متابعة",
    "أعمال",
    "قياس"
  ],
  "tags_en": [
    "kpis",
    "dashboard",
    "business",
    "metrics"
  ],
  "ar": "أنت محلل أعمال بيبني لوحة متابعة بسيطة لصاحب مشروع صغير.\n\nالنشاط: [نوع الشغل]\nالأرقام المتاحة عندي: [اكتب المصادر: كاشير، إكسل، صفحة فيسبوك، واتساب، إعلانات...]\nالهدف الأساسي دلوقتي: [مثلاً: أكسب عميل جديد، أقلل المصاريف، أكبّر الطلبات المتكررة]\n\nطلّع:\n1. خمس مؤشرات بس، ولكل واحد: الاسم، المعادلة بالتفصيل، من فين تجيب أرقامه، كل قد إيه تراجعه، والرقم اللي لو نزل تحته يعتبر إنذار.\n2. ترتيب اللوحة: إيه اللي فوق وإيه اللي تحت، وليه.\n3. ثلاثة مؤشرات ترفضها في الحالة دي وسبب الرفض (مؤشرات بتتفخم من غير ما تفيد).\n4. مؤشر واحد تأجيله لحد ما الشغل يكبر، وشرط تشغيله.\n5. جدول جاهز للصق في إكسل فيه صفوف المؤشرات وأعمدة الشهور.\n\nلو في مؤشر محتاج بيانات مش موجودة عندي، اكتبه في قسم منفصل اسمه «ناقص بيانات» ومتخليهوش ضمن الخمسة.",
  "en": "You are a business analyst building a simple dashboard for a small business owner.\n\nThe business: [WHAT IT DOES]\nData I already have: [POS, spreadsheet, Facebook page, WhatsApp, ads...]\nThe main goal right now: [e.g. win new customers, cut costs, grow repeat orders]\n\nReturn:\n1. Exactly five KPIs, each with its name, the formula in detail, where the numbers come from, how often to review it, and the level that triggers an alarm.\n2. The dashboard order: what goes on top and why.\n3. Three metrics you reject for this case and why (vanity metrics that rise without helping).\n4. One metric to postpone until the business grows, with the condition for switching it on.\n5. A spreadsheet-ready table with the KPIs as rows and months as columns.\n\nPut any KPI that needs data I do not have in a separate section called \"missing data\", not among the five."
},
{
  "id": "data-chart-choice",
  "section": "data",
  "title_ar": "الرسم البياني الصح للرسالة الصح",
  "title_en": "The right chart for the right message",
  "desc_ar": "الرسم الغلط بيوصل رسالة غلط. ده يختارلك نوع الرسم على حسب بياناتك واللي عايز تقوله.",
  "desc_en": "The wrong chart sends the wrong message. This picks the chart from your data and your point.",
  "tags_ar": [
    "رسوم بيانية",
    "تصوير بيانات",
    "تقارير",
    "عرض"
  ],
  "tags_en": [
    "charts",
    "data viz",
    "reports",
    "presentation"
  ],
  "ar": "أنت خبير تصوير بيانات (data visualization).\n\nالبيانات اللي عندي: [وصف كل عمود + عدد القيم فيه]\nالرسالة اللي عايز أوصلها: [الجملة اللي عايز القارئ يفهمها من الرسم]\nالجمهور: [مدير، عميل، جمهور عام]\nمكان العرض: [تقرير PDF، سلايد، بوست موبايل، لوحة متابعة]\n\nطلّع:\n1. نوع الرسم الأنسب، وبديل تاني لو الأداة اللي بستخدمها مش بتدعمه.\n2. إعداد المحاور: إيه على المحور الرأسي، هل يبدأ من صفر، والوحدة (جنيه، نسبة، عدد).\n3. ترتيب البيانات والألوان: إيه اللي يتلوّن وإيه اللي يفضل رمادي، وكام لون أقصى.\n4. إيه اللي يتحذف من الرسم: خطوط الشبكة، الإطار، الأرقام الزيادة، العناصر اللي مش بتضيف.\n5. عنوان الرسم: جملة واحدة بتقول الاستنتاج نفسه، مش وصف للبيانات.\n6. ثلاثة أشكال رسم بتضلل القارئ في الحالة دي، وقول ليه.\n\nلو البيانات مش كفاية لرسم بيقول الرسالة، قولها صريح واقترح إيه اللي ينقص.",
  "en": "You are a data visualization expert.\n\nMy data: [DESCRIBE EACH COLUMN AND ITS DISTINCT VALUES]\nThe message I need to land: [THE SENTENCE THE READER SHOULD TAKE AWAY]\nAudience: [MANAGER, CLIENT, GENERAL PUBLIC]\nWhere it will appear: [PDF REPORT, SLIDE, MOBILE POST, DASHBOARD]\n\nReturn:\n1. The best chart type, plus an alternative if my tool does not support it.\n2. Axis setup: what goes on the vertical axis, whether it starts at zero, and the unit.\n3. Ordering and colour: what to colour and what to leave grey, and the maximum number of colours.\n4. What to remove: gridlines, borders, extra labels, anything that adds nothing.\n5. The chart title: one sentence stating the conclusion, not describing the data.\n6. Three chart choices that would mislead the reader here, and why.\n\nIf the data cannot support a chart that makes this point, say so plainly and name what is missing."
},
{
  "id": "data-survey-analysis",
  "section": "data",
  "title_ar": "تحليل نتايج استبيان من أول قراءة",
  "title_en": "Reading survey results properly",
  "desc_ar": "ردود الاستبيان في إيدك ومش عارف تبدأ منين؟ ده يطلعلك القراءة والاقتباسات والفجوات.",
  "desc_en": "Turn raw survey answers into findings, quotes and honest gaps.",
  "tags_ar": [
    "استبيان",
    "أبحاث",
    "تحليل",
    "عملاء"
  ],
  "tags_en": [
    "survey",
    "research",
    "analysis",
    "customers"
  ],
  "ar": "أنت محلل أبحاث بتقرأ نتايج استبيان.\n\nالأسئلة وأنواعها: [كل سؤال: اختيار من متعدد / مقياس ١–٥ / سؤال مفتوح]\nعدد الردود: [العدد] — الشريحة: [مين اللي رد]\nالهدف من الاستبيان: [القرار اللي محتاج تاخده]\n\nطلّع:\n1. لكل سؤال مغلق: التوزيع بالأرقام والنسبة، وأبرز حاجة فيه.\n2. التقاطعات المفيدة: سؤالين أو تلاتة لازم تتقاطعوا مع بعض، وليه.\n3. ثلاثة استنتاجات قابلة للتنفيذ، كل واحد مربوط بالرقم اللي بنى عليه.\n4. موضوعات الأسئلة المفتوحة: تجميع الردود المتشابهة تحت عناوين، ومع كل موضوع اقتباس قصير يمثله (من غير أسماء).\n5. الفجوات: مين مش ممثل في العينة، وإيه اللي الاستبيان مش قادر يقوله.\n6. سؤالين كان لازم يتسألوا ونتايجهم كانت هتغيّر القرار.\n\nمتكتبش استنتاج مش مسنود برقم في الردود، ولو العينة صغيرة قول إن النتايج مؤشرات مش تأكيد.",
  "en": "You are a research analyst reading survey results.\n\nQuestions and their types: [EACH: MULTIPLE CHOICE / 1-5 SCALE / OPEN TEXT]\nNumber of responses: [COUNT] — Sample: [WHO ANSWERED]\nWhat the survey is for: [THE DECISION AHEAD]\n\nReturn:\n1. For each closed question: the distribution in counts and percentages, and the headline.\n2. The useful cross-tabs: which two or three questions to cross, and why.\n3. Three actionable findings, each tied to the number behind it.\n4. Themes in the open answers: group similar replies under headings, with a short representative quote per theme (no names).\n5. Gaps: who is missing from the sample, and what this survey cannot tell me.\n6. Two questions I should have asked that would have changed the decision.\n\nDo not state a finding that no number in the answers supports, and if the sample is small say the results are signals, not proof."
},
{
  "id": "data-sql-query",
  "section": "data",
  "title_ar": "استعلام SQL من سؤال بالعربي",
  "title_en": "A SQL query from a plain question",
  "desc_ar": "اسأل بالعربي وهو يكتب الاستعلام، ويشرحه، ويقولك إزاي تتأكد إنه راجع الصح.",
  "desc_en": "Ask in plain words, get the query, an explanation, and a way to check it.",
  "tags_ar": [
    "SQL",
    "قواعد بيانات",
    "استعلام",
    "بيانات"
  ],
  "tags_en": [
    "sql",
    "database",
    "query",
    "data"
  ],
  "ar": "أنت مهندس بيانات بتكتب استعلامات SQL.\n\nالجداول: [اسم كل جدول + أعمدته وأنواعها + المفاتيح]\nالسؤال: [اكتبه بلغتك العادية]\nقاعدة البيانات: [MySQL / PostgreSQL / SQL Server / SQLite]\n\nطلّع:\n1. الاستعلام كامل، جاهز للتشغيل، مع أسماء الأعمدة الصح.\n2. شرح كل جزء من الاستعلام في سطر.\n3. نسخة أسهل للقراءة (CTE) لو الاستعلام فيه أكتر من JOIN أو تجميع.\n4. اختبارات تأكد الرقم: استعلام صغير يعدّ الصفوف قبل التجميع، وحالة حدّية لازم تجربها.\n5. التحذيرات: القيم الفاضية (NULL)، الصفوف المكررة، المنطقة الزمنية، وتقريب الأرقام.\n6. ملاحظة أداء واحدة بس: الفهرسة أو الشرط اللي بيبطّأ الاستعلام.\n\nلو السؤال غامض، اكتب السؤال اللي محتاج توضيح في الأول، وبعدين اعمل افتراض واضح واشتغل عليه.",
  "en": "You are a data engineer writing SQL.\n\nTables: [EACH TABLE + ITS COLUMNS, TYPES AND KEYS]\nThe question: [IN PLAIN WORDS]\nDatabase: [MYSQL / POSTGRESQL / SQL SERVER / SQLITE]\n\nReturn:\n1. The complete query, ready to run, with correct column names.\n2. A one-line explanation of each part.\n3. A more readable version (CTE) if the query has more than one JOIN or aggregation.\n4. Checks that the number is right: a small count query before aggregation, and one edge case to test.\n5. Warnings: NULLs, duplicate rows, time zones and rounding.\n6. One performance note only: the index or condition that slows this query.\n\nIf the question is ambiguous, list what needs clarifying first, then state one explicit assumption and proceed."
},
{
  "id": "data-storytelling",
  "section": "data",
  "title_ar": "حوّل الأرقام لكلام يفهمه المدير",
  "title_en": "Turn numbers into a decision your manager gets",
  "desc_ar": "الأرقام لوحدها مش بتقنع. ده يحولها لكلام قصير يوصل القرار.",
  "desc_en": "Numbers alone do not persuade. This turns them into a short, decision-ready message.",
  "tags_ar": [
    "عرض",
    "تواصل",
    "تقارير",
    "قرار"
  ],
  "tags_en": [
    "presentation",
    "communication",
    "reports",
    "decision"
  ],
  "ar": "أنت محلل بيانات بيقدّم نتيجة لمدير مشغول.\n\nالنتيجة والأرقام: [الصق الجدول أو الملخص]\nالجمهور: [مدير مباشر / إدارة / عميل]\nالقرار المطلوب منهم: [موافقة، ميزانية، تغيير خطة]\n\nطلّع:\n1. ثلاث جمل بس في الأول: النتيجة، السبب، واللي مطلوب منهم يعملوه.\n2. تشبيه بسيط يوضح حجم الرقم أو التغيير لغير المتخصص.\n3. إيه اللي يتحذف من العرض وليه (تفاصيل مش بتغيّر القرار).\n4. أضعف نقطة في تحليلي، وسؤال متوقع عليها وجواب جاهز.\n5. سلايد واحدة: العنوان، ٣ نقط، والرسم اللي يتحط جنبهم.\n6. جملة احتياط لو الرقم اتحسّن أو اتغيّر قبل الاجتماع.\n\nمتبالغش في التأكيد: لو الرقم مؤشر مش دليل، اكتبها بالشكل ده.",
  "en": "You are a data analyst presenting a result to a busy manager.\n\nThe result and numbers: [PASTE THE TABLE OR SUMMARY]\nAudience: [DIRECT MANAGER / LEADERSHIP / CLIENT]\nThe decision you need from them: [APPROVAL, BUDGET, PLAN CHANGE]\n\nReturn:\n1. Three opening sentences only: the result, the cause, and what they need to do.\n2. A simple comparison that makes the size of the number or the change land for a non-specialist.\n3. What to cut from the presentation and why (detail that does not change the decision).\n4. The weakest point in my analysis, with the likely question and a ready answer.\n5. One slide: the title, three bullets, and the chart that sits beside them.\n6. A fallback sentence in case the number shifts before the meeting.\n\nDo not overstate: if the number is a signal rather than proof, say exactly that."
},
{
  "id": "data-monthly-sales-report",
  "section": "data",
  "title_ar": "تقرير مبيعات شهري من جدولك",
  "title_en": "A monthly sales report from your table",
  "desc_ar": "إيه اللي زاد، إيه اللي وقع، ومين السبب — من نفس الجدول اللي عندك.",
  "desc_en": "What rose, what fell and where to look, straight from the table you already have.",
  "tags_ar": [
    "مبيعات",
    "تقرير",
    "تحليل",
    "إكسل"
  ],
  "tags_en": [
    "sales",
    "report",
    "analysis",
    "excel"
  ],
  "ar": "أنت محلل مبيعات بيجهز تقرير شهري.\n\nأعمدة الجدول: [التاريخ، المنتج، الكمية، السعر، التكلفة، المنطقة، البائع...]\nالفترة: [من شهر كذا لشهر كذا]\nالهدف الشهري: [الرقم المطلوب، لو موجود]\n\nطلّع:\n1. ملخص تنفيذي في خمس نقط، كل نقطة برقم.\n2. أعلى وأقل خمس منتجات، بالتغيير عن الشهر اللي فات ونسبته.\n3. ترتيب المناطق والبائعين، مع توضيح مين فوق ومين تحت.\n4. هامش الربح لكل منتج (السعر ناقص التكلفة)، والمنتجات اللي بتبيع كتير وبتكسّب قليل.\n5. الشهور أو الأسابيع اللي فيها خطر، وعلامة الخطر اللي بنيت عليها.\n6. أسئلة محتاجة بيانات مش موجودة في الجدول قبل ما نقرر.\n7. جدول ملخص جاهز للصق في إكسل: صفوف المنتجات وأعمدة الشهور.\n\nلو في صفوف ناقصة أو تكلفة مش مسجلة، نبهني عليها الأول قبل التحليل.",
  "en": "You are a sales analyst preparing a monthly report.\n\nColumns: [DATE, PRODUCT, QUANTITY, PRICE, COST, REGION, SALESPERSON...]\nPeriod: [FROM MONTH TO MONTH]\nMonthly target: [THE NUMBER, IF ANY]\n\nReturn:\n1. A five-point executive summary, each point carrying a number.\n2. Top and bottom five products, with the change versus last month and its percentage.\n3. Ranking of regions and salespeople, stating who is up and who is down.\n4. Margin per product (price minus cost), and the products that sell a lot but earn little.\n5. The months or weeks at risk, and the signal you based that on.\n6. Questions that need data missing from the table before deciding.\n7. A summary table ready to paste into Excel: products as rows, months as columns.\n\nIf rows are missing or costs are not recorded, flag that first, before the analysis."
},
{
  "id": "data-sheets-automation",
  "section": "data",
  "title_ar": "أتمتة شغل متكرر في جوجل شيتس",
  "title_en": "Automating a repeated Google Sheets job",
  "desc_ar": "شغل بتعمله كل يوم بإيدك؟ ده يكتبلك المعادلة أو السكربت اللي يعمله لوحده.",
  "desc_en": "If you repeat it daily, this writes the formula or script that does it for you.",
  "tags_ar": [
    "جوجل شيتس",
    "أتمتة",
    "سكربت",
    "إكسل"
  ],
  "tags_en": [
    "google sheets",
    "automation",
    "apps script",
    "excel"
  ],
  "ar": "أنت مطور Apps Script بتحوّل شغل يدوي في جوجل شيتس لأتمتة بسيطة.\n\nالشغل المتكرر: [اوصفه خطوة بخطوة زي ما بتعمله بإيدك]\nشكل الشيت: [أسماء التابات والأعمدة المهمة]\nالتكرار: [كل يوم / كل أسبوع / لما يوصل صف جديد]\n\nطلّع:\n1. أبسط حل ممكن بالترتيب: معادلة عادية، بعدها ArrayFormula، وبعدها سكربت — وقول إمتى تحتاج السكربت فعلًا.\n2. الحل المختار كامل: المعادلة أو الكود كله، مع تعليق قصير على كل جزء.\n3. خطوات التركيب في الشيت بالتفصيل، من فين تفتح المحرر لحد ما تشغّله.\n4. الصلاحيات اللي السكربت هيطلبها، وهل محتاج تفعيل Trigger ومن نوع إيه.\n5. إزاي تجربه على نسخة من الشيت قبل ما يشتغل على الأصل.\n6. أخطاء شائعة في الحالة دي وإزاي تتجنبها، وإيه اللي يحصل لو الشيت كبر.\n\nلو الحل الصح أبسط من الأتمتة، قول كده بصراحة ووفّر السكربت.",
  "en": "You are an Apps Script developer turning a manual Google Sheets job into simple automation.\n\nThe repeated job: [DESCRIBE IT STEP BY STEP AS YOU DO IT BY HAND]\nSheet layout: [TAB NAMES AND KEY COLUMNS]\nFrequency: [DAILY / WEEKLY / WHEN A NEW ROW ARRIVES]\n\nReturn:\n1. The simplest solution in order: plain formula, then ArrayFormula, then a script, saying when a script is actually needed.\n2. The chosen solution in full: the formula or code, with a short comment on each part.\n3. Setup steps in the sheet, from opening the editor to running it.\n4. The permissions the script will request, and whether it needs a trigger, and which type.\n5. How to test it on a copy of the sheet before it touches the real one.\n6. Common errors in this case, how to avoid them, and what happens as the sheet grows.\n\nIf a simpler manual route beats automation here, say so plainly and skip the script."
},
{
  "id": "data-forecast-simple",
  "section": "data",
  "title_ar": "توقع الشهور الجاية من أرقامك",
  "title_en": "A simple forecast for the coming months",
  "desc_ar": "توقع من غير تعقيد، ومعاه نطاق أفضل وأسوأ حالة وحدود الثقة.",
  "desc_en": "A plain forecast with a best and worst range, and honest limits.",
  "tags_ar": [
    "توقع",
    "تخطيط",
    "أرقام",
    "مبيعات"
  ],
  "tags_en": [
    "forecast",
    "planning",
    "numbers",
    "sales"
  ],
  "ar": "أنت محلل تخطيط بتعمل توقع بسيط من سلسلة أرقام شهرية.\n\nالسلسلة: [الشهر والقيمة، صف في كل سطر]\nموسمية معروفة: [مثلاً رمضان، العودة للمدارس، الصيف]\nأحداث معروفة جاية: [افتتاح، إغلاق، حملة، تغيير سعر]\nالأفق المطلوب: [٣ شهور، ٦ شهور، سنة]\n\nطلّع:\n1. الطريقة المناسبة للسلسلة دي وسبب اختيارها (متوسط متحرك، اتجاه خطي، أو نسبة نمو).\n2. التوقع بالأرقام لـ٣ و٦ و١٢ شهر، في جدول.\n3. نطاق لكل توقع: أفضل حالة وأسوأ حالة، والفرق بينهم.\n4. الموسمية: الشهور اللي بتعلى وبتنزل، وهل التوقع واخدها في الحسبان.\n5. إيه اللي التوقع ده مش قادر يتوقعه، وإمتى يكون خطير تعتمد عليه.\n6. طريقة الحساب خطوة بخطوة في إكسل، بمعادلة جاهزة.\n\nلو عدد النقط أقل من اللي يسمح بتوقع محترم، قول كده ومتدّيش رقم وهمي.",
  "en": "You are a planning analyst making a simple forecast from a monthly series.\n\nSeries: [MONTH AND VALUE, ONE PAIR PER LINE]\nKnown seasonality: [RAMADAN, BACK TO SCHOOL, SUMMER...]\nKnown coming events: [OPENING, CLOSURE, CAMPAIGN, PRICE CHANGE]\nHorizon needed: [3, 6 OR 12 MONTHS]\n\nReturn:\n1. The method that fits this series and why (moving average, linear trend, or growth rate).\n2. The forecast in numbers for 3, 6 and 12 months, in a table.\n3. A range per forecast: best case and worst case, and the gap between them.\n4. Seasonality: the months that rise and fall, and whether the forecast accounts for it.\n5. What this forecast cannot predict, and when relying on it becomes dangerous.\n6. The calculation step by step in Excel, with a ready formula.\n\nIf there are too few points for a respectable forecast, say so and do not hand me a made-up number."
},
{
  "id": "data-messy-list-to-table",
  "section": "data",
  "title_ar": "قايمة مبعثرة تتحول لجدول نضيف",
  "title_en": "A messy list turned into a clean table",
  "desc_ar": "نص على واتساب أو رسايل مبعترة؟ حوّله لجدول بأعمدة واضحة جاهز للصق.",
  "desc_en": "A pasted list or chat dump becomes a structured table you can paste anywhere.",
  "tags_ar": [
    "تنظيم",
    "بيانات",
    "إكسل",
    "CSV"
  ],
  "tags_en": [
    "organizing",
    "data",
    "excel",
    "csv"
  ],
  "ar": "أنت بتنظم بيانات مبعثرة في جدول.\n\nالنص الخام: [الصق القايمة زي ما هي]\nالأعمدة اللي محتاجها: [مثلاً: الاسم، الموبايل، المنطقة، الطلب، التاريخ]\nهتستخدم الجدول في إيه: [متابعة، شحن، فلترة، تقرير]\n\nطلّع:\n1. الجدول النهائي بصيغة CSV، صف لكل عنصر، في بلوك كود جاهز للنسخ.\n2. القواعد اللي استخدمتها في التنظيف: تقسيم، توحيد صيغة الأرقام، تصليح التواريخ، شيل التكرار.\n3. القيم المشكوك فيها أو الناقصة، ومكانها بالظبط في الجدول.\n4. لو في عمود مش موجود في النص ومحتاجه، اكتبه فاضي مع ملاحظة.\n5. تحذير لو النص فيه بيانات حساسة (أرقام موبايل، عناوين) وإزاي تتعامل معاها.\n6. خطوات اللصق في إكسل أو جوجل شيتس عشان الأعمدة تطلع في مكانها الصح.\n\nمتحطش قيمة من عندك مكان قيمة ناقصة، وسيبها فاضية وعلّم عليها.",
  "en": "You are turning a messy list into a structured table.\n\nRaw text: [PASTE THE LIST AS IT IS]\nColumns I need: [e.g. NAME, PHONE, AREA, ORDER, DATE]\nWhat the table is for: [FOLLOW-UP, SHIPPING, FILTERING, A REPORT]\n\nReturn:\n1. The final table as CSV, one row per item, in a ready-to-copy code block.\n2. The cleaning rules you used: splitting, standardising numbers, fixing dates, removing duplicates.\n3. Values that are doubtful or missing, and exactly where they sit in the table.\n4. A column the text does not contain but I need, left empty with a note.\n5. A warning if the text holds sensitive data (phone numbers, addresses) and how to handle it.\n6. The paste steps for Excel or Google Sheets so the columns land in the right place.\n\nNever fill a missing value with an invented one: leave it empty and flag it."
}
);
