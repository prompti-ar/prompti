/* برومبتات الشهادات — قسم كتابة ومحتوى (إضافة) */
window.PROMPTS = (window.PROMPTS || []).concat([
  {
    "section": "writing",
    "id": "writing-cert-experience-telecom",
    "title_ar": "شهادة خبرة لمهندس اتصالات",
    "title_en": "Experience certificate for a telecom engineer",
    "desc_ar": "شهادة خبرة جاهزة لمهندس اتصالات، بأماكن فاضية للاسم والتواريخ، والبرومبت يسأل عن الناقص الأول.",
    "desc_en": "A ready experience letter for a telecom engineer, with blank slots for name and dates, and the prompt asks for missing details first.",
    "tags_ar": [
      "شهادة خبرة",
      "اتصالات",
      "مهندس",
      "موارد بشرية",
      "توظيف"
    ],
    "tags_en": [
      "experience letter",
      "telecom",
      "engineer",
      "hr",
      "employment"
    ],
    "ar": "اكتب شهادة خبرة بالعربي المصري الرسمي لمهندس اتصالات، تتقدّم بها جهة العمل لموظف سابق أو حالي.\n\nقبل ما تكتب أي حاجة، اسألني عن الناقص في سطر واحد: [اسم صاحب الشهادة]، [المسمى الوظيفي]، [اسم الشركة أو الجهة]، [تاريخ البداية]، [تاريخ النهاية أو «حتى الآن»]، [اسم من يوقّع]، [مسمى الموقّع]. لو أي تفصيلة مش موجودة، سيب مكانها أقواس فاضية زي [اسم الشركة] وما تخترعهاش.\n\nشكل المخرجات:\n- سطر تاريخ في الأعلى: [التاريخ].\n- سطر «السادة/السادة شركة [اسم الشركة] — إدارة الموارد البشرية».\n- عنوان الشهادة: «شهادة خبرة».\n- فقرة تعريف: «نشهد بأن السيد/السيدة [اسم صاحب الشهادة] كان يعمل لدينا بوظيفة [المسمى الوظيفي] في الفترة من [تاريخ البداية] إلى [تاريخ النهاية]».\n- من ٣ لـ ٤ فقرات قصيرة عن طبيعة عمله: تشغيل وصيانة شبكات الاتصالات، متابعة أجهزة الإرسال والاستقبال، قراءة التقارير الفنية، التعامل مع فرق التركيب، الالتزام بمعايير السلامة، وأي مسؤولية إشرافية لو موجودة. كل جملة لازم تتفق مع المسمى الوظيفي اللي كتبته، وبدون مبالغة.\n- فقرة ختامية: «وقد أبدى خلال فترة عمله كفاءة والتزاماً في أداء مهامه، ونتمنى له التوفيق في خطواته القادمة».\n- بلوك توقيع: [اسم من يوقّع] — [مسمى الموقّع] — [اسم الشركة] — [التاريخ] — مكان للختم.\n\nممنوع:\n- تخترع اسم شركة أو تاريخ أو مدة خدمة أو اسم شخص.\n- تكتب «أفضل مهندس» أو أي مدح مطلق مش مدعوم بتفصيلة.\n- تكتب رقم قومي أو رقم هاتف أو عنوان سكن.\n- تفرض نوع الجنس؛ استخدم [السيد/السيدة] كما هي.\n\nالنسخة لازم تبقى صفحة واحدة، جمل قصيرة، وبدون حشو.",
    "en": "Write a formal experience letter in Arabic for a telecom engineer, issued by an employer for a current or former employee.\n\nBefore writing anything, ask me in one line for what is missing: [employee name], [job title], [company name], [start date], [end date or \"present\"], [signatory name], [signatory title]. If a detail is not available, leave its bracket empty like [COMPANY] and do not invent it.\n\nOutput shape:\n- A date line at the top: [DATE].\n- A line: \"To: [COMPANY] — Human Resources Department\".\n- Title: \"Experience Certificate\".\n- Identification paragraph: \"We certify that [EMPLOYEE NAME] worked with us as [JOB TITLE] from [START DATE] to [END DATE]\".\n- Three to four short paragraphs on the actual work: telecom network operations and maintenance, monitoring transmission and reception equipment, reading technical reports, working with installation teams, safety compliance, and any supervisory responsibility if present. Every sentence must match the job title given, with no exaggeration.\n- Closing paragraph: a standard line confirming competence and commitment during employment, and good wishes.\n- Signature block: [SIGNATORY NAME] — [SIGNATORY TITLE] — [COMPANY] — [DATE] — space for a stamp.\n\nForbidden:\n- Inventing a company name, date, tenure or person.\n- Absolute praise with no supporting detail.\n- Including a national ID, phone number or home address.\n- Assuming gender; keep [Mr./Ms.] as a slot.\n\nKeep it to one page, short sentences, no filler."
  },
  {
    "section": "writing",
    "id": "writing-cert-experience-maintenance",
    "title_ar": "شهادة خبرة لمشرف صيانة",
    "title_en": "Experience certificate for a maintenance supervisor",
    "desc_ar": "شهادة خبرة لمشرف صيانة، تركّز على الفريق وجداول الصيانة والسلامة، بأماكن فاضية للبيانات.",
    "desc_en": "A maintenance supervisor experience letter focused on team, schedules and safety, with blank slots for details.",
    "tags_ar": [
      "شهادة خبرة",
      "صيانة",
      "مشرف",
      "موارد بشرية"
    ],
    "tags_en": [
      "experience letter",
      "maintenance",
      "supervisor",
      "hr"
    ],
    "ar": "اكتب شهادة خبرة بالعربي المصري الرسمي لمشرف صيانة.\n\nقبل ما تكتب أي حاجة، اسألني عن الناقص في سطر واحد: [اسم صاحب الشهادة]، [المسمى الوظيفي]، [اسم الشركة أو الجهة]، [تاريخ البداية]، [تاريخ النهاية أو «حتى الآن»]، [اسم من يوقّع]، [مسمى الموقّع]. لو أي تفصيلة مش موجودة، سيب مكانها أقواس فاضية زي [اسم الشركة] وما تخترعهاش.\n\nشكل المخرجات:\n- [التاريخ] في الأعلى، وبعده سطر الجهة: [اسم الشركة].\n- عنوان «شهادة خبرة».\n- فقرة تعريف بنفس صيغة: «نشهد بأن [اسم صاحب الشهادة] عمل لدينا بوظيفة [المسمى الوظيفي] من [تاريخ البداية] إلى [تاريخ النهاية]».\n- من ٣ لـ ٤ فقرات عن عمله الفعلي: تنظيم جدول الصيانة الوقائية، توزيع المهام على الفنيين، متابعة الأعطال وإغلاقها، طلب قطع الغيار وحصر المخزون، الالتزام بإجراءات السلامة، والتنسيق مع الإدارات التانية.\n- جملة عن حجم المسؤولية لو معروف: عدد الفنيين اللي كان بيشرف عليهم [عدد الفنيين]، وعدد المواقع [عدد المواقع]. لو الرقم مش متاح سيب القوس فاضي.\n- فقرة ختامية قصيرة عن الالتزام وحسن الأداء، بدون مبالغة.\n- بلوك توقيع: [اسم من يوقّع] — [مسمى الموقّع] — [اسم الشركة] — [التاريخ] — مكان الختم.\n\nممنوع:\n- اختراع أرقام أو تواريخ أو أسماء شركات أو أشخاص.\n- مدح مش مدعوم بتفصيلة («أفضل مشرف»).\n- ذكر بيانات شخصية زي الرقم القومي أو العنوان.\n- افتراض نوع الجنس.\n\nصفحة واحدة، ولغة رسمية مفهومة.",
    "en": "Write a formal experience letter in Arabic for a maintenance supervisor.\n\nBefore writing anything, ask me in one line for what is missing: [employee name], [job title], [company name], [start date], [end date or \"present\"], [signatory name], [signatory title]. If a detail is not available, leave its bracket empty like [COMPANY] and do not invent it.\n\nOutput shape:\n- [DATE] at the top, then the employer line: [COMPANY].\n- Title: \"Experience Certificate\".\n- Identification paragraph: \"We certify that [EMPLOYEE NAME] worked with us as [JOB TITLE] from [START DATE] to [END DATE]\".\n- Three to four paragraphs on the actual work: organising the preventive maintenance schedule, distributing tasks across technicians, tracking and closing faults, ordering spare parts and inventory control, safety compliance, and coordination with other departments.\n- One line on scale if known: number of technicians supervised [N] and number of sites [N]. Leave the bracket empty if unknown.\n- A short closing paragraph on commitment and performance, without exaggeration.\n- Signature block: [SIGNATORY NAME] — [SIGNATORY TITLE] — [COMPANY] — [DATE] — space for a stamp.\n\nForbidden:\n- Inventing figures, dates, company names or people.\n- Praise with no supporting detail.\n- Personal data such as a national ID or address.\n- Assuming gender.\n\nOne page, formal and plain language."
  },
  {
    "section": "writing",
    "id": "writing-cert-experience-manager",
    "title_ar": "شهادة خبرة لمدير",
    "title_en": "Experience certificate for a manager",
    "desc_ar": "شهادة خبرة لمدير بمستوى إداري، بمسؤوليات ونطاق إشراف واضح، وأماكن فاضية للبيانات.",
    "desc_en": "A manager-level experience letter with clear scope and reporting lines, blank slots for details.",
    "tags_ar": [
      "شهادة خبرة",
      "مدير",
      "إدارة",
      "موارد بشرية"
    ],
    "tags_en": [
      "experience letter",
      "manager",
      "management",
      "hr"
    ],
    "ar": "اكتب شهادة خبرة بالعربي المصري الرسمي لمدير (أي إدارة كانت: تشغيل، مبيعات، مشتريات، أو غيرها).\n\nقبل ما تكتب أي حاجة، اسألني عن الناقص في سطر واحد: [اسم صاحب الشهادة]، [المسمى الوظيفي]، [اسم الشركة أو الجهة]، [تاريخ البداية]، [تاريخ النهاية أو «حتى الآن»]، [اسم من يوقّع]، [مسمى الموقّع]. لو أي تفصيلة مش موجودة، سيب مكانها أقواس فاضية زي [اسم الشركة] وما تخترعهاش.\n\nشكل المخرجات:\n- [التاريخ]، ثم [اسم الشركة]، ثم عنوان «شهادة خبرة».\n- فقرة تعريف: «نشهد بأن [اسم صاحب الشهادة] شغل منصب [المسمى الوظيفي] من [تاريخ البداية] إلى [تاريخ النهاية]، وكان يتبع مباشرة لـ[المسمى الإداري للمدير الأعلى]».\n- ٤ فقرات عن المسؤوليات الفعلية: إدارة فريق من [عدد الأفراد]، وضع خطط العمل ومتابعة تنفيذها، إدارة الميزانية في حدود [حدود الميزانية]، التعامل مع العملاء أو الموردين، وإعداد تقارير دورية للإدارة العليا. اشطب أي بند مالوش تفصيلة متاحة وسيب القوس فاضي.\n- فقرة عن نتائج ملموسة، بصيغة محايدة: «من أبرز ما يمكن ذكره: [إنجاز محدد]». لو مفيش إنجاز متاح، اكتب الجملة بقوس فاضي وما تخترعش.\n- فقرة ختامية عن الأمانة في العمل والالتزام، بدون مبالغة.\n- بلوك توقيع كامل: [اسم من يوقّع] — [مسمى الموقّع] — [اسم الشركة] — [التاريخ] — مكان الختم.\n\nممنوع:\n- اختراع أرقام أو إنجازات أو أسماء شركات.\n- أي وصف يفتح على الجهة الجديدة باب للتحقق من معلومة غير صحيحة.\n- بيانات شخصية زي الرقم القومي أو العنوان أو الهاتف.\n- افتراض نوع الجنس.\n\nصفحة واحدة، نبرة رسمية، وجمل قابلة للتحقق.",
    "en": "Write a formal experience letter in Arabic for a manager (any function: operations, sales, procurement, or other).\n\nBefore writing anything, ask me in one line for what is missing: [employee name], [job title], [company name], [start date], [end date or \"present\"], [reporting line], [team size], [signatory name], [signatory title]. If a detail is not available, leave its bracket empty and do not invent it.\n\nOutput shape:\n- [DATE], then [COMPANY], then the title \"Experience Certificate\".\n- Identification paragraph: the person held [JOB TITLE] from [START DATE] to [END DATE] and reported to [MANAGER TITLE].\n- Four paragraphs on real responsibilities: managing a team of [N], setting plans and following up delivery, budget responsibility within [LIMIT], dealing with clients or suppliers, and periodic reporting to senior management. Drop any item with no available detail and leave its bracket empty.\n- One paragraph on concrete results in neutral wording: \"Notable contributions include: [SPECIFIC ACHIEVEMENT]\". If no achievement is available, keep the bracket empty and invent nothing.\n- A short closing paragraph on integrity and commitment, without exaggeration.\n- Full signature block: [SIGNATORY NAME] — [SIGNATORY TITLE] — [COMPANY] — [DATE] — space for a stamp.\n\nForbidden:\n- Inventing figures, achievements or company names.\n- Any claim that would fail a reference check.\n- Personal data such as a national ID, address or phone.\n- Assuming gender.\n\nOne page, formal tone, verifiable sentences."
  },
  {
    "section": "writing",
    "id": "writing-cert-appreciation",
    "title_ar": "شهادة تقدير لموظف",
    "title_en": "Employee appreciation certificate",
    "desc_ar": "شهادة تقدير لموظف على أداء أو مشروع محدد، بمساحة لاسم الشركة والتوقيع.",
    "desc_en": "An appreciation certificate for a specific contribution, with slots for company and signature.",
    "tags_ar": [
      "شهادة تقدير",
      "موظف",
      "تحفيز",
      "موارد بشرية"
    ],
    "tags_en": [
      "appreciation",
      "employee",
      "recognition",
      "hr"
    ],
    "ar": "اكتب نص شهادة تقدير لموظف، بالعربي المصري الرسمي.\n\nقبل ما تكتب أي حاجة، اسألني عن الناقص في سطر واحد: [اسم صاحب الشهادة]، [المسمى الوظيفي]، [اسم الشركة أو الجهة]، [تاريخ البداية]، [تاريخ النهاية أو «حتى الآن»]، [اسم من يوقّع]، [مسمى الموقّع]. لو أي تفصيلة مش موجودة، سيب مكانها أقواس فاضية زي [اسم الشركة] وما تخترعهاش. واسألني كمان: [سبب التقدير في سطر] و[الفترة أو المشروع اللي اشتغل عليه].\n\nشكل المخرجات:\n- سطر علوي: [اسم الشركة] — [التاريخ].\n- عنوان كبير: «شهادة تقدير».\n- سطر التقديم: «تُمنح هذه الشهادة إلى [اسم صاحب الشهادة]».\n- فقرة من ٣ لـ ٤ جمل تذكر السبب الحقيقي للتقدير زي ما كتبته بالحرف، من غير تعميم: مشروع محدد، فترة ضغط، تحسين إجراء، أو خدمة عميل.\n- فقرة قصيرة عن الأثر: إيه اللي اتغير نتيجة شغله، بصيغة محتملة وبدون أرقام مخترعة.\n- سطر ختامي: «مع خالص الشكر والتقدير لجهوده، وتمنياتنا له بدوام التوفيق».\n- بلوك توقيع: [اسم من يوقّع] — [مسمى الموقّع] — [اسم الشركة] — [التاريخ].\n\nممنوع:\n- اختراع سبب تقدير أو مشروع أو أرقام.\n- كلام عام من نوع «موظف مثالي» من غير تفصيلة واحدة.\n- بيانات شخصية أو صور.\n- افتراض نوع الجنس.\n\nالنص كله في حدود ١٥٠ كلمة.",
    "en": "Write an employee appreciation certificate in Arabic.\n\nBefore writing anything, ask me in one line for what is missing: [employee name], [job title], [company name], [reason for recognition], [period or project], [signatory name], [signatory title], [date]. If a detail is not available, leave its bracket empty and do not invent it.\n\nOutput shape:\n- Top line: [COMPANY] — [DATE].\n- Large title: \"Certificate of Appreciation\".\n- Presentation line: \"Awarded to [EMPLOYEE NAME]\".\n- A paragraph of three to four sentences stating the real reason exactly as given, not generalised: a specific project, a pressure period, a process improvement, or client service.\n- A short paragraph on the impact: what changed as a result, stated plausibly and without invented figures.\n- Closing line: thanks and good wishes.\n- Signature block: [SIGNATORY NAME] — [SIGNATORY TITLE] — [COMPANY] — [DATE].\n\nForbidden:\n- Inventing a reason, project or figures.\n- Generic praise such as \"ideal employee\" with no single concrete detail.\n- Personal data or photos.\n- Assuming gender.\n\nKeep the whole text within 150 words."
  },
  {
    "section": "writing",
    "id": "writing-cert-honor",
    "title_ar": "شهادة تكريم",
    "title_en": "Certificate of honour",
    "desc_ar": "شهادة تكريم لمناسبة أو خدمة طويلة أو موقف يستحق، بنبرة رسمية وأماكن فاضية.",
    "desc_en": "A certificate of honour for an occasion, long service or a moment worth marking, formal tone with blank slots.",
    "tags_ar": [
      "شهادة تكريم",
      "تكريم",
      "سنوات خدمة",
      "مناسبة"
    ],
    "tags_en": [
      "certificate of honour",
      "recognition",
      "long service",
      "occasion"
    ],
    "ar": "اكتب نص شهادة تكريم بالعربي المصري الرسمي.\n\nقبل ما تكتب أي حاجة، اسألني عن الناقص في سطر واحد: [اسم صاحب الشهادة]، [المسمى الوظيفي]، [اسم الشركة أو الجهة]، [تاريخ البداية]، [تاريخ النهاية أو «حتى الآن»]، [اسم من يوقّع]، [مسمى الموقّع]. لو أي تفصيلة مش موجودة، سيب مكانها أقواس فاضية زي [اسم الشركة] وما تخترعهاش. واسألني كمان: [مناسبة التكريم: سنوات خدمة / تقاعد / نهاية مهمة / موقف محدد] و[عدد سنوات الخدمة لو المناسبة كده].\n\nشكل المخرجات:\n- [اسم الجهة] — [التاريخ] في الأعلى.\n- عنوان: «شهادة تكريم».\n- سطر: «تُقدَّم هذه الشهادة إلى [اسم صاحب الشهادة]».\n- فقرة توضّح المناسبة بدقة، وتربطها بمدة الخدمة أو المهمة اللي اتكتبت، مع ذكر [عدد سنوات الخدمة] لو متاح.\n- فقرة قصيرة عن القيمة اللي أضافها، بجمل تتفق مع المناسبة وما تتجاوزهاش.\n- سطر ختامي رسمي: تقدير وامتنان وتمنيات.\n- بلوك توقيع: [اسم من يوقّع] — [مسمى الموقّع] — [اسم الجهة] — [التاريخ] — مكان الختم.\n\nممنوع:\n- اختراع مناسبة أو مدة خدمة أو أسماء.\n- مبالغة غير قابلة للتحقق.\n- بيانات شخصية.\n- افتراض نوع الجنس.\n\nالنص في حدود ١٨٠ كلمة، ونبرة رسمية هادية.",
    "en": "Write a certificate of honour in Arabic.\n\nBefore writing anything, ask me in one line for what is missing: [recipient name], [role], [organisation], [occasion: long service / retirement / end of a mission / a specific moment], [years of service if relevant], [signatory name], [signatory title], [date]. If a detail is not available, leave its bracket empty and do not invent it.\n\nOutput shape:\n- [ORGANISATION] — [DATE] at the top.\n- Title: \"Certificate of Honour\".\n- Line: \"Presented to [RECIPIENT NAME]\".\n- A paragraph stating the occasion precisely and tying it to the stated tenure or mission, including [YEARS OF SERVICE] where available.\n- A short paragraph on the value added, in sentences that fit the occasion and do not exceed it.\n- A formal closing line: recognition, gratitude and good wishes.\n- Signature block: [SIGNATORY NAME] — [SIGNATORY TITLE] — [ORGANISATION] — [DATE] — space for a stamp.\n\nForbidden:\n- Inventing an occasion, tenure or names.\n- Unverifiable exaggeration.\n- Personal data.\n- Assuming gender.\n\nAround 180 words, calm formal tone."
  },
  {
    "section": "writing",
    "id": "writing-cert-training",
    "title_ar": "شهادة إتمام تدريب",
    "title_en": "Training completion certificate",
    "desc_ar": "شهادة إتمام تدريب بمحتوى ومدة وحضور واضحين، وأماكن فاضية للاسم والتواريخ.",
    "desc_en": "A training completion certificate with clear content, duration and attendance, blank slots for name and dates.",
    "tags_ar": [
      "شهادة تدريب",
      "إتمام",
      "كورس",
      "موارد بشرية"
    ],
    "tags_en": [
      "training certificate",
      "completion",
      "course",
      "hr"
    ],
    "ar": "اكتب نص شهادة إتمام تدريب بالعربي المصري الرسمي.\n\nقبل ما تكتب أي حاجة، اسألني عن الناقص في سطر واحد: [اسم صاحب الشهادة]، [المسمى الوظيفي]، [اسم الشركة أو الجهة]، [تاريخ البداية]، [تاريخ النهاية أو «حتى الآن»]، [اسم من يوقّع]، [مسمى الموقّع]. لو أي تفصيلة مش موجودة، سيب مكانها أقواس فاضية زي [اسم الشركة] وما تخترعهاش. واسألني كمان: [اسم التدريب]، [محتوى التدريب في سطرين]، [عدد الساعات]، [عدد أيام الحضور]، [نسبة الحضور].\n\nشكل المخرجات:\n- [اسم الجهة المنظمة] — [التاريخ] في الأعلى.\n- عنوان: «شهادة إتمام تدريب».\n- سطر: «تشهد [اسم الجهة] بأن [اسم المتدرب] أتم بنجاح برنامج [اسم التدريب]».\n- فقرة عن المحتوى: الموضوعات الأساسية اللي اتناولها التدريب زي ما كتبتها، من غير زيادة.\n- سطر بالبيانات الكمية: مدة التدريب [عدد الساعات] ساعة على مدى [عدد أيام] أيام، بنسبة حضور [نسبة الحضور].\n- سطر عن التقييم لو متاح: «اجتاز التقييم النهائي بتقدير [التقدير]»، ولو مش متاح سيب القوس فاضي.\n- بلوك توقيع: [اسم من يوقّع] — [مسمى الموقّع] — [اسم الجهة] — [التاريخ] — مكان الختم أو شعار.\n\nممنوع:\n- اختراع ساعات أو أيام أو نسبة حضور أو تقدير.\n- كتابة اسم جهة تدريب أو شهادة معتمدة من جهة خارجية من غير ما تتقال.\n- بيانات شخصية.\n- افتراض نوع الجنس.\n\nالنص في حدود ١٢٠ كلمة.",
    "en": "Write a training completion certificate in Arabic.\n\nBefore writing anything, ask me in one line for what is missing: [trainee name], [training name], [content in two lines], [hours], [attendance days], [attendance percentage], [organiser], [signatory name], [signatory title], [date]. If a detail is not available, leave its bracket empty and do not invent it.\n\nOutput shape:\n- [ORGANISER] — [DATE] at the top.\n- Title: \"Certificate of Training Completion\".\n- Line: \"[ORGANISER] certifies that [TRAINEE NAME] has successfully completed the [TRAINING NAME] programme\".\n- A paragraph on content: the main topics exactly as given, with nothing added.\n- One line of figures: duration [HOURS] hours over [DAYS] days, attendance [PERCENTAGE].\n- One line on assessment if available: \"Passed the final assessment with [GRADE]\"; leave the bracket empty if unavailable.\n- Signature block: [SIGNATORY NAME] — [SIGNATORY TITLE] — [ORGANISER] — [DATE] — space for a stamp or logo.\n\nForbidden:\n- Inventing hours, days, attendance or grades.\n- Naming an external accrediting body that was not stated.\n- Personal data.\n- Assuming gender.\n\nAround 120 words."
  }
],
{
  "id": "writing-email-reply",
  "section": "writing",
  "title_ar": "رد على إيميل في موقف محدد",
  "title_en": "Reply to an email in a specific situation",
  "desc_ar": "رد على إيميل واصل: تأكيد، رفض، تأجيل، أو طلب توضيح، بنبرة مناسبة.",
  "desc_en": "A reply to an incoming email: confirm, decline, postpone or ask for clarity, in the right tone.",
  "tags_ar": ["إيميل",
    "رد",
    "شغل",
    "نبرة"],
  "tags_en": ["email",
    "reply",
    "work",
    "tone"],
  "ar": "وصلني الإيميل ده من [المرسل وعلاقته بيك]: [الصق الإيميل].\nعايز أرد بـ[تأكيد / رفض / تأجيل / طلب توضيح]، والسبب الحقيقي: [السبب].\nالعلاقة بينا [رسمية / زمالة / عميل / مدير]، والنبرة المطلوبة [حازمة / مرنة / دافئة].\nاكتب لي الرد:\n1. سطر أول يجاوب على السؤال الأساسي على طول (قبول، رفض، موعد جديد، أو السؤال اللي محتاج إجابته).\n2. باقي الإيميل يشرح السبب في سطرين بالكتير، من غير اعتذار زيادة أو تبرير طويل.\n3. لو رفض: قول اللي مش هينفع، واقترح بديل واحد ينفع.\n4. لو تأجيل: حدد تاريخ جديد واضح، وقول إيه اللي هيحصل قبل التاريخ ده.\n5. لو طلب توضيح: حدد بالظبط إيه المعلومة الناقصة وسؤال واحد بس.\n6. اقفال بسطر واحد، ولو محتاج منهم حاجة قولها صريحة.\nشكل المخرجات: [الموضوع] + [نص الرد] في حدود 100 كلمة، بعده [نسخة أقصر] 3 سطور لو محتاج ترد من الموبايل.\nممنوع: «أشكرك على تواصلك» في الأول، أو تكرار اللي هو كتبه، أو نبرة دفاعية.",
  "en": "I received this email from [SENDER AND RELATIONSHIP]: [PASTE EMAIL].\nI want to reply by [confirming / declining / postponing / asking for clarity], and my real reason is: [REASON].\nOur relationship is [formal / colleague / client / manager] and the tone should be [firm / flexible / warm].\nWrite the reply:\n1. A first line that answers the main question immediately (yes, no, a new date, or the one question I need answered).\n2. The rest explains the reason in two lines at most, with no over-apologizing or long justification.\n3. If declining: say what will not happen, and offer one workable alternative.\n4. If postponing: give a clear new date and what will happen before it.\n5. If asking for clarity: name the exact missing piece and ask one question only.\n6. Close in one line, and state plainly anything I need from them.\nOutput shape: [SUBJECT] + [REPLY BODY] within 100 words, then [SHORTER VERSION] in three lines for replying from a phone.\nForbidden: opening with thanks-for-reaching-out, repeating their text back, or a defensive tone."
},
{
  "id": "writing-recommendation-letter",
  "section": "writing",
  "title_ar": "خطاب توصية لشخص تعرفه",
  "title_en": "Recommendation letter for someone you know",
  "desc_ar": "خطاب توصية مكتوب بأمثلة حقيقية، يصلح لشغل أو دراسة.",
  "desc_en": "A recommendation letter built on real examples, for work or study.",
  "tags_ar": ["توصية",
    "خطاب",
    "دراسة",
    "شغل"],
  "tags_en": ["recommendation",
    "letter",
    "study",
    "work"],
  "ar": "محتاج أكتب خطاب توصية لـ[الاسم] اللي أعرفه كـ[مدير سابق / دكتور / زميل] لمدة [المدة].\nهو بقدم على [الوظيفة / المنحة / الدراسة]، والجهة بتدور على [الصفات المطلوبة].\nاللي شفته منه بنفسي: [موقف أو مشروع]، و[موقف تاني]، والنتيجة كانت [النتيجة].\nاكتب الخطاب:\n1. افتتاحية بتقول علاقتي بيه إيه ومن إمتى، في سطرين.\n2. فقرة لكل موقف: إيه اللي حصل، إيه اللي هو عمله بالتحديد، وإيه النتيجة بالأرقام لو موجودة.\n3. فقرة مقارنة: هو بيتميز عن غيره في إيه، بجملة واحدة صادقة.\n4. جملة عن نقطة تطوير عنده، مكتوبة بشكل إيجابي (مثال: لسه بياخد وقت في التخطيط الطويل، وده اتحسن).\n5. إقفال بعرض التواصل لو محتاجين تفاصيل أكتر، مع بياناتي.\nشكل المخرجات: [الخطاب] في حدود 300 كلمة، بعده [نسخة قصيرة] 120 كلمة للفورمات، وبعدها [3 أسئلة] لو محتاج معلومات ناقصة مني.\nممنوع: صفات عامة زي «مجتهد ومتفاني» من غير مثال، أو مبالغة مش حقيقية، أو ذكر تفاصيل شخصية.",
  "en": "I need to write a recommendation letter for [NAME], whom I know as [FORMER MANAGER / PROFESSOR / COLLEAGUE] for [DURATION].\nThey are applying for [ROLE / SCHOLARSHIP / PROGRAM] and the organization is looking for [QUALITIES].\nWhat I saw first-hand: [SITUATION OR PROJECT], and [SECOND SITUATION], with the result being [RESULT].\nWrite the letter:\n1. An opening stating my relationship to them and how long, in two lines.\n2. One paragraph per situation: what happened, what they specifically did, and the result with numbers where available.\n3. A comparison paragraph: what sets them apart, in one honest sentence.\n4. One line about a growth area, framed positively (for example, long-range planning took them longer, and it has improved).\n5. A close offering to give more detail, with my contact information.\nOutput shape: [LETTER] within 300 words, then [SHORT VERSION] of 120 words for forms, then [THREE QUESTIONS] if you need information from me.\nForbidden: generic traits like hardworking and dedicated with no example, exaggerated claims, or personal details."
},
{
  "id": "writing-wedding-invite",
  "section": "writing",
  "title_ar": "نص كارت فرح أو دعوة مناسبة",
  "title_en": "Wedding or occasion invitation text",
  "desc_ar": "نص دعوة فرح أو خطوبة أو عيد ميلاد، بترتيب واضح ومقاس مناسب للطباعة.",
  "desc_en": "Invitation wording for a wedding, engagement or birthday, ordered clearly and sized for print.",
  "tags_ar": ["دعوة",
    "فرح",
    "مناسبة",
    "كارت"],
  "tags_en": ["invitation",
    "wedding",
    "occasion",
    "card"],
  "ar": "محتاج نص دعوة لـ[فرح / خطوبة / عيد ميلاد / عزومة]، بأسلوب [كلاسيكي / بسيط / فيه لمسة هزار]، ولسه [المكان] يوم [التاريخ] الساعة [الوقت].\nالأسماء: [الأسماء]، واللي بيدعو: [مين بيدعو].\nاكتب لي:\n1. نسخة قصيرة للكارت المطبوع: 5 سطور بالكتير، الأسماء في الأول، وبعدين المناسبة، ثم المكان والوقت، وسطر أخير مهذب.\n2. نسخة أطول تنفع رسالة واتساب أو بوست، فيها سطر ترحيب وسطر تفاصيل وسطر عن التأكيد قبل الموعد.\n3. نسخة إنجليزية مختصرة لو فيه مدعوين بيفضلوا الإنجليزي.\n4. اقترح ترتيب المعلومات على الكارت (إيه في النص، وإيه أصغر تحته) ومقاس الورق المناسب للطباعة.\nشكل المخرجات: [نص الكارت] + [نص الواتساب] + [English] + [ترتيب الكارت ومقاسه].\nممنوع: مبالغة في الكلام الشعري، أو معلومات ناقصة زي مكان من غير عنوان، أو أرقام عربية-هندية.",
  "en": "I need invitation wording for a [WEDDING / ENGAGEMENT / BIRTHDAY / DINNER], in a [classic / simple / playful] style, at [VENUE] on [DATE] at [TIME].\nNames: [NAMES], and the host is [HOST].\nWrite me:\n1. A short print version: five lines maximum, names first, then the occasion, then venue and time, and a polite closing line.\n2. A longer version for WhatsApp or a post, with a welcome line, the details, and a line asking guests to confirm before the date.\n3. A brief English version for guests who prefer English.\n4. A suggested layout for the card (what goes in the centre, what goes smaller underneath) and the right paper size for printing.\nOutput shape: [CARD TEXT] + [WHATSAPP TEXT] + [ENGLISH] + [LAYOUT AND SIZE].\nForbidden: overwrought poetic phrasing, missing details such as a venue with no address, or Arabic-Indic digits."
},
{
  "id": "writing-thank-you",
  "section": "writing",
  "title_ar": "رسالة شكر قصيرة",
  "title_en": "A short thank-you message",
  "desc_ar": "شكر حقيقي ومحدد لعميل أو زميل أو دكتور، في 3 سطور من غير مجاملة فاضية.",
  "desc_en": "A specific, genuine thank-you to a client, colleague or professor in three lines, with no empty flattery.",
  "tags_ar": ["شكر",
    "رسالة",
    "عميل",
    "زمالة"],
  "tags_en": ["thank you",
    "message",
    "client",
    "colleague"],
  "ar": "عايز أشكر [الشخص وعلاقته بيك] على [اللي عمله بالتحديد]، والموقف كان [الموقف]، وأنا استفدت [الفايدة].\nالقناة [واتساب / إيميل / رسالة قصيرة]، والعلاقة [رسمية / ودية].\nاكتب لي:\n1. رسالة شكر من 3 سطور: سطر يقول شكرًا على إيه بالتحديد، سطر يقول إيه اللي اتعمل فعلًا وأثره، وسطر يتمنى له حاجة واقعية أو يقول إنك متاح لو احتاج حاجة.\n2. نسخة أقصر (سطرين) تنفع واتساب.\n3. نسخة أطول شوية لو كانت مناسبة رسمية وتنفع إيميل.\n4. لو الشكر مستحق لشخص ساعدك في شغل، اقترح طريقة واحدة عملية ترد بيها الجميل (توصية، إحالة، وقت مساعدة).\nشكل المخرجات: [رسالة 3 سطور] + [نسخة واتساب] + [نسخة إيميل] + [اقتراح رد الجميل].\nممنوع: «شكرًا على مجهودك» من غير تفصيل، أو مبالغة، أو طلب حاجة في نفس الرسالة.",
  "en": "I want to thank [PERSON AND RELATIONSHIP] for [WHAT THEY DID SPECIFICALLY], in this situation: [SITUATION], and it helped me by [BENEFIT].\nChannel: [WHATSAPP / EMAIL / SMS]. Relationship: [FORMAL / FRIENDLY].\nWrite me:\n1. A three-line thank-you: one line naming exactly what I am thanking them for, one line saying what it actually did, and one line with a realistic wish for them or an offer to help if needed.\n2. A shorter two-line version for WhatsApp.\n3. A slightly longer version if this is a formal occasion and it needs to work as an email.\n4. If they helped me professionally, suggest one practical way to return the favour (a recommendation, a referral, my time).\nOutput shape: [THREE-LINE MESSAGE] + [WHATSAPP VERSION] + [EMAIL VERSION] + [WAY TO RETURN THE FAVOUR].\nForbidden: thanks-for-your-effort with no detail, exaggeration, or slipping a request into the same message."
}
);
