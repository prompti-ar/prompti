/* قسم: work */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "work-meeting-plan",
  "section": "work",
  "title_ar": "اجتماع يتحول لخطة تنفيذ",
  "title_en": "Turn a meeting into a plan",
  "desc_ar": "قرارات ومهام ومسؤولين ومواعيد، ورسالة متابعة جاهزة.",
  "desc_en": "Decisions, tasks, owners, dates, and a ready follow-up message.",
  "tags_ar": [
    "اجتماع",
    "مهام",
    "متابعة",
    "قرارات"
  ],
  "tags_en": [
    "meeting",
    "tasks",
    "follow-up",
    "decisions"
  ],
  "ar": "هسلّقلك ملاحظات اجتماع. حوّلها لـ:\n1. القرارات المتخذة، كل قرار في سطر.\n2. المهام: المهمة، المسؤول، الموعد، والمهمة اللي بتعتمد عليها.\n3. النقاط المفتوحة اللي محتاجة قرار من [صاحب القرار].\n4. المخاطر أو الافتراضات اللي اتبنى عليها النقاش.\n5. رسالة متابعة قصيرة (5 أسطر) تتبعت للمشاركين.\nالقواعد: ممنوع تخترع مسؤول أو موعد مش موجود في الملاحظات. لو ناقص اكتب \"غير محدد\" واقترح مين نسأله.\nالملاحظات: [الصق الملاحظات]",
  "en": "I will paste meeting notes. Turn them into:\n1. Decisions made, one per line.\n2. Tasks: task, owner, due date, and what each depends on.\n3. Open points that need a decision from [DECISION MAKER].\n4. Risks or assumptions the discussion rested on.\n5. A short follow-up message (5 lines) to send to attendees.\nRules: never invent an owner or a date that is not in the notes. If missing, write \"not set\" and suggest who to ask.\nNotes: [PASTE]"
},
{
  "id": "work-week-plan",
  "section": "work",
  "title_ar": "خطة أسبوع واقعية",
  "title_en": "A week that actually fits",
  "desc_ar": "ترتيب المهام على وقت متاح حقيقي، مع قول صريح لمش هيتعمل.",
  "desc_en": "Tasks mapped to real available hours, with a straight answer on what won't fit.",
  "tags_ar": [
    "تخطيط",
    "أسبوع",
    "أولويات",
    "وقت"
  ],
  "tags_en": [
    "planning",
    "week",
    "priorities",
    "time"
  ],
  "ar": "دي مهامي الأسبوع ده: [قائمة المهام].\nوقتي المتاح: [عدد الساعات] موزعة على [أيام العمل]، وعندي [ارتباطات ثابتة].\nرتّب الأسبوع بحيث:\n- كل يوم فيه 3 مهام كبرى كحد أقصى.\n- الأهم أولاً، والمهام السريعة مجمعة في نافذة واحدة.\n- وقت احتياطي 15% للحاجات الطارئة.\n- مهمة واحدة على الأقل تخدم هدف بعيد المدى.\nقولي بصراحة إيه اللي مش هينفع يتعمل الأسبوع ده وإيه اللي أقترح تأجيله، وبعدها اكتب جدول بسيط: اليوم، المهام، الوقت التقديري.\nلو الوقت المتاح مش كافي، قولي كده من الأول قبل الجدول.",
  "en": "These are my tasks this week: [TASK LIST].\nAvailable time: [HOURS] across [WORKING DAYS], with these fixed commitments: [COMMITMENTS].\nPlan the week so that:\n- each day has at most 3 major tasks.\n- the most important come first, and quick tasks are batched into one window.\n- 15% is held back as buffer for the unexpected.\n- at least one task serves a long-term goal.\nTell me plainly what will not fit this week and what I should postpone, then give a simple table: day, tasks, estimated time.\nIf the available time is not enough, say so before the table."
},
{
  "id": "work-decision-memo",
  "section": "work",
  "title_ar": "قرار بمقايضات واضحة",
  "title_en": "A decision with the tradeoffs shown",
  "desc_ar": "مذكرة قرار تقارن الخيارات، تقول أسوأ نتيجة، وتوصي بواحد.",
  "desc_en": "A decision memo that compares options, names the downside, and recommends one.",
  "tags_ar": [
    "قرار",
    "مقارنة",
    "توصية",
    "مخاطر"
  ],
  "tags_en": [
    "decision",
    "comparison",
    "recommendation",
    "risk"
  ],
  "ar": "محتاج قرار في: [وصف القرار].\nالخيارات المطروحة: [الخيارات].\nالقيود: [ميزانية، وقت، أشخاص، التزامات].\nاكتب مذكرة قرار قصيرة فيها:\n- المشكلة في ثلاث جمل.\n- جدول مقارنة للخيارات على 4 معايير تختارها أنت وتشرح ليه اخترتها.\n- أسوأ نتيجة لكل خيار، وهل هي مقبولة.\n- توصية واحدة مع سببها في ثلاث جمل.\n- أرخص اختبار سريع نعمله قبل الالتزام الكامل.\nممنوع المجاملة: لو خيار ضعيف بوضوح قول ده مباشرة.",
  "en": "I need a decision on: [DECISION].\nOptions on the table: [OPTIONS].\nConstraints: [BUDGET, TIME, PEOPLE, COMMITMENTS].\nWrite a short decision memo with:\n- the problem in three sentences.\n- a comparison table across 4 criteria you choose and explain why.\n- the worst outcome for each option and whether it is acceptable.\n- one recommendation with its reasoning in three sentences.\n- the cheapest quick test we can run before committing fully.\nNo flattery: if an option is clearly weak, say it plainly."
},
{
  "id": "work-proposal-review",
  "section": "work",
  "title_ar": "مراجعة عرض قبل الإرسال",
  "title_en": "Review a proposal before sending",
  "desc_ar": "قايمة فحص تكشف الثغرات اللي تخلي العميل يتأخر في الرد.",
  "desc_en": "A checklist that catches what makes a client stall or push back.",
  "tags_ar": [
    "عرض",
    "بروبوزال",
    "عميل",
    "مراجعة"
  ],
  "tags_en": [
    "proposal",
    "pitch",
    "client",
    "review"
  ],
  "ar": "هبعت عرض لعميل. راجعه زي ما العميل هيعمله قبل ما يوافق.\nقولي إيه اللي ممكن يخليه يرفض أو يتأخر في الرد، وإيه الغامض في النطاق أو السعر أو المواعيد.\nوبعدها اعطني:\n1. خمسة أسئلة هيسألها العميل، مع إجابة قصيرة لكل سؤال.\n2. الثغرات في النطاق أو الاستثناءات اللي لازم تتكتب صريح.\n3. ثلاثة تعديلات تخلي العرض أوضح وأسهل في الموافقة.\n4. جملة افتتاحية أقوى للعرض.\nالنص: [الصق العرض]",
  "en": "I am sending a proposal to a client. Review it the way the client will before approving.\nTell me what could make them decline or go quiet, and what is vague about scope, price, or timeline.\nThen give me:\n1. Five questions the client will ask, with a short answer to each.\n2. Gaps in scope or exclusions that must be stated explicitly.\n3. Three edits that make the proposal clearer and easier to approve.\n4. A stronger opening line.\nText: [PASTE]"
}
);

window.PROMPTS.push(
{
  id: "work-weekly-review",
  section: "work",
  title_ar: "مراجعة أسبوعية",
  title_en: "A weekly review",
  desc_ar: "20 دقيقة تراجع بيها الأسبوع وتحدد اللي بعده.",
  desc_en: "A 20-minute review that sets up next week.",
  tags_ar: ["مراجعة", "أسبوع", "إنتاجية", "تخطيط"],
  tags_en: ["review", "weekly", "productivity", "planning"],
  ar: `دي مهامي الأسبوع ده ونتايجها:
[الصق المهام: اتعمل، لسه، اتأجل، وليه].
اعمل مراجعة أسبوعية:
1. إيه اللي خلص فعلاً، وإيه اللي خلص بس مكنش مهم.
2. إيه اللي اتأجل تلات مرات أو أكتر، وإيه السبب الحقيقي (مش العذر).
3. إيه اللي أخد وقت أكتر من المتوقع، والفرق كام.
4. قرار واحد: إيه اللي هيتشال نهائياً الأسبوع الجاي.
5. أهم ثلاث مهام للأسبوع الجاي، وكل واحدة بوقت محدد في التقويم.
6. سؤال واحد لازم أجاوبه قبل ما أبدأ الأسبوع.
القواعد: متجاملنيش، ولو فيه نمط تسويف واضح قوله صريح في سطر.`,
  en: `Here are this week's tasks and their outcomes:
[PASTE: done, pending, postponed, and why].
Run a weekly review:
1. What actually finished, and what finished but did not matter.
2. What got postponed three times or more, and the real reason (not the excuse).
3. What took longer than expected, and by how much.
4. One decision: what gets dropped entirely next week.
5. The top three tasks for next week, each with a fixed slot on the calendar.
6. One question I must answer before starting the week.
Rules: no flattery; if there is a clear pattern of avoidance, say it plainly in one line.`
},
{
  id: "work-sop",
  section: "work",
  title_ar: "من ملاحظات لإجراء تشغيلي",
  title_en: "Turn notes into an SOP",
  desc_ar: "خطوات يعملها أي حد غيرك بنفس النتيجة.",
  desc_en: "Steps anyone else can follow to the same result.",
  tags_ar: ["إجراء", "SOP", "تشغيل", "تدريب"],
  tags_en: ["sop", "process", "operations", "training"],
  ar: `دي طريقة شغل بنعملها دلوقتي: [اشرح الخطوات أو الصق ملاحظاتك].
حوّلها لإجراء تشغيلي مكتوب:
1. الغرض من الإجراء ومتى يتنفذ.
2. الأدوات والصلاحيات المطلوبة.
3. الخطوات مرقمة، كل خطوة فعل واحد يبدأ بفعل، ومكانها في النظام.
4. نقاط الفحص: إيه اللي لازم يتأكد منه قبل الانتقال للخطوة اللي بعدها.
5. الأخطاء الشائعة وكيف نتفاداها.
6. الحالات الاستثنائية: إمتى يتوقف ويصعّد المشكلة ولمين.
7. معيار الإنجاز: إزاي نعرف إن الشغل خلص صح.
اكتبه لمتدرب جديد أول يوم، مش لخبير.`,
  en: `Here is how we do this today: [DESCRIBE STEPS OR PASTE NOTES].
Turn it into a written SOP:
1. Purpose and when it runs.
2. Required tools and permissions.
3. Numbered steps, each starting with a verb, and where in the system it happens.
4. Checkpoints: what must be confirmed before moving on.
5. Common mistakes and how to avoid them.
6. Exceptions: when to stop, escalate, and to whom.
7. Definition of done: how we know it was completed correctly.
Write it for a new trainee on day one, not for an expert.`
},
{
  id: "work-excel-formula",
  section: "work",
  title_ar: "معادلة إكسل من وصف",
  title_en: "An Excel formula from a description",
  desc_ar: "معادلة جاهزة مع شرح وبدائل للإصدارات القديمة.",
  desc_en: "A ready formula with explanation and older-version fallbacks.",
  tags_ar: ["إكسل", "معادلة", "جداول", "بيانات"],
  tags_en: ["excel", "formula", "sheets", "data"],
  ar: `محتاج معادلة إكسل تعمل [المطلوب بالظبط].
بياناتي: العمود [أ] فيه [وصف المحتوى]، العمود [ب] فيه [وصف]، والبيانات تبدأ من الصف [رقم].
اعطني:
1. المعادلة جاهزة للصق في الخلية [المرجع].
2. شرح كل جزء منها في سطر.
3. نسخة بديلة تشتغل على إصدارات إكسل القديمة (بدون الدوال الحديثة).
4. الحالات اللي المعادلة هتطلع فيها خطأ أو نتيجة غلط، وإزاي نتفاداها.
5. طريقة أسرع بدالة أو جدول محوري لو البيانات كبيرة.
القواعد: اكتب المعادلة بفاصلة الأرقام اللي تناسب نسختي ([فاصلة عادية أو منقوطة])، ومتستخدمش دوال مش متأكد إنها موجودة عندي.`,
  en: `I need an Excel formula that does exactly this: [GOAL].
My data: column [A] holds [DESCRIBE], column [B] holds [DESCRIBE], and data starts at row [N].
Give me:
1. The formula ready to paste into cell [REF].
2. A line-by-line explanation of each part.
3. A fallback version for older Excel (no modern functions).
4. The cases where it errors or returns a wrong result, and how to avoid them.
5. A faster approach with a function or pivot table if the data is large.
Rules: use the separator that matches my version ([comma or semicolon]), and no functions you are not sure I have.`
},
{
  id: "work-data-analysis",
  section: "work",
  title_ar: "تحليل جدول بيانات",
  title_en: "Analyze a data table",
  desc_ar: "يقرأ جدولك ويطلع الأرقام اللي تهم القرار.",
  desc_en: "Reads your table and pulls the numbers that matter.",
  tags_ar: ["بيانات", "تحليل", "جدول", "قرار"],
  tags_en: ["data", "analysis", "table", "decision"],
  ar: `ده جدول بيانات عن [الموضوع]:
[الصق الجدول أو أول 20 صف ووصف الأعمدة].
المطلوب: قرار بشأن [القرار].
حلّل:
1. وصف سريع للبيانات: عدد الصفوف، الفترة، أي عمود فيه قيم ناقصة.
2. خمسة أرقام تهم القرار فعلاً، وليس كل ما يمكن حسابه.
3. نمط أو شذوذ واحد يستحق الانتباه، مع الأرقام.
4. إجابتين محتملتين لسؤال القرار، وسبب اختلافهما.
5. ما لا يمكن استنتاجه من البيانات دي، وقول "البيانات لا تكفي" لو ده صحيح.
ممنوع حساب أرقام على بيانات ناقصة من غير ما تقول، وممنوع تخترع سبباً.`,
  en: `This is a data table about [TOPIC]:
[PASTE THE TABLE OR FIRST 20 ROWS AND COLUMN DESCRIPTIONS].
The decision at stake: [DECISION].
Analyze:
1. A quick profile: row count, period, which column has missing values.
2. Five numbers that actually matter for the decision, not everything computable.
3. One pattern or outlier worth attention, with the numbers.
4. Two plausible answers to the decision question and why they differ.
5. What cannot be concluded from this data, and say "not enough data" if that is the case.
Do not compute on incomplete data without flagging it, and do not invent a cause.`
},
{
  id: "work-monthly-report",
  section: "work",
  title_ar: "تقرير شهري لمديرك",
  title_en: "A monthly report for your manager",
  desc_ar: "تقرير قصير يقول النتايج والمخاطر والطلب.",
  desc_en: "A short report with results, risks, and the ask.",
  tags_ar: ["تقرير", "مدير", "نتايج", "تواصل"],
  tags_en: ["report", "manager", "results", "communication"],
  ar: `اكتب تقرير شهري لمديري عن شغلي في [المجال].
المعطيات: [اللي اتعمل، الأرقام، اللي اتأخر، اللي محتاج قرار].
البنية:
1. ملخص في 3 أسطر: أهم نتيجة، أهم خطر، وأهم طلب.
2. النتايج بالأرقام، مع مقارنة بالشهر اللي فات.
3. اللي اتعلمته أو غيّرته في طريقة الشغل.
4. اللي اتأخر وليه، بدون تبرير.
5. قرارات أو موارد محتاجها، بمواعيد.
6. نظرة سريعة على الشهر الجاي.
القواعد: صفحة واحدة كحد أقصى، وكل رقم جنبه مصدره، وممنوع كلام تحفيزي عن المجهود بدون نتيجة.`,
  en: `Write a monthly report to my manager about my work in [AREA].
Inputs: [WHAT WAS DONE, NUMBERS, WHAT SLIPPED, WHAT NEEDS A DECISION].
Structure:
1. Three-line summary: the top result, the top risk, and the top ask.
2. Results with numbers, compared to last month.
3. What I learned or changed in how I work.
4. What slipped and why, with no excuses.
5. Decisions or resources I need, with dates.
6. A quick look at next month.
Rules: one page max, every number has its source next to it, and no motivational talk about effort without results.`
},
{
  id: "work-delegation",
  section: "work",
  title_ar: "تفويض مهمة بشكل واضح",
  title_en: "Delegate a task clearly",
  desc_ar: "تفويض فيه المطلوب والحدود وإمتى يرجع لك.",
  desc_en: "A handoff with the ask, the limits, and when to check in.",
  tags_ar: ["تفويض", "فريق", "مهمة", "إدارة"],
  tags_en: ["delegation", "team", "task", "management"],
  ar: `عايز أفوض مهمة [اسم المهمة] لـ[الشخص ودوره].
اكتب رسالة تفويض تشمل:
1. النتيجة المطلوبة في جملة، مش قائمة خطوات.
2. ليه المهمة دي مهمة دلوقتي.
3. الحدود: إيه اللي يقدر يقرره لوحده، وإيه اللي لازم يرجع لي فيه.
4. الموعد، ومعالم في النص (نقطتين على الأقل) نراجع فيهم.
5. الموارد والأشخاص اللي يحتاجهم.
6. إزاي نعرف إن الشغل صح (معيار القبول).
7. لو حصل تعارض في الأولويات، يرجع لمين.
الطول: 150 كلمة. النبرة: واضحة وواثقة، وبدون تفاصيل زيادة تمنع المبادرة.`,
  en: `I want to delegate [TASK] to [PERSON AND ROLE].
Write a delegation message covering:
1. The required outcome in one sentence, not a list of steps.
2. Why it matters now.
3. Boundaries: what they can decide alone and what must come back to me.
4. The deadline, and at least two checkpoints along the way.
5. Resources and people they will need.
6. How we know it is right (acceptance criteria).
7. Who to escalate to if priorities conflict.
Length: 150 words. Tone: clear and confident, without so much detail that initiative dies.`
},
{
  id: "work-meeting-agenda",
  section: "work",
  title_ar: "تحضير اجتماع",
  title_en: "Prepare a meeting",
  desc_ar: "أجندة بقرار مطلوب ومدة لكل بند.",
  desc_en: "An agenda with a decision and a time per item.",
  tags_ar: ["اجتماع", "أجندة", "قرار", "تحضير"],
  tags_en: ["meeting", "agenda", "decision", "prep"],
  ar: `محتاج أجهز اجتماع مدته [المدة] مع [المشاركين وأدوارهم] بخصوص [الموضوع].
اعطني:
1. الهدف من الاجتماع في جملة، والقرار المطلوب في آخره.
2. أجندة بالبنود، لكل بند: المدة، مين بيقود، والمخرج المطلوب (معلومة، قرار، أو مهمة).
3. ما يجب تحضيره قبل الاجتماع من كل مشارك.
4. الأسئلة الثلاثة اللي لازم تتجاوب عشان الاجتماع ميبقاش بلا نتيجة.
5. خطة لو الوقت خلص قبل نهاية الأجندة: إيه اللي يتأجل.
6. مسودة ملخص الاجتماع اللي هبعته بعده (5 أسطر).
القواعد: متحطش بند "أي حاجة تانية" أطول من 5 دقايق.`,
  en: `I need to prepare a [DURATION] meeting with [ATTENDEES AND ROLES] about [TOPIC].
Give me:
1. The meeting goal in one sentence, and the decision required by the end.
2. An agenda with items, each with duration, who leads, and the required output (info, decision, or task).
3. What each attendee must prepare beforehand.
4. The three questions that must be answered for the meeting not to be pointless.
5. A plan if time runs out: what gets deferred.
6. A draft follow-up summary I can send after (5 lines).
Rules: no "any other business" item longer than 5 minutes.`
},
{
  id: "work-obligations",
  section: "work",
  title_ar: "مراجعة التزامات في عقد",
  title_en: "Read the obligations in a contract",
  desc_ar: "يطلع الالتزامات والمواعيد والمخاطر بلغة واضحة.",
  desc_en: "Surfaces obligations, dates, and risks in plain language.",
  tags_ar: ["عقد", "التزامات", "مخاطر", "مراجعة"],
  tags_en: ["contract", "obligations", "risk", "review"],
  ar: `اقرأ النص ده واستخرج الالتزامات:
[الصق نص العقد أو البند].
اعطني:
1. جدول الالتزامات: الطرف، الالتزام، الموعد، والجزاء لو اتأخر.
2. البنود الغامضة اللي ممكن تتفسر أكتر من تفسير، ومعنى كل تفسير.
3. المخاطر اللي على الطرف الأضعف في العقد.
4. البنود الناقصة اللي لازم تتضاف.
5. خمسة أسئلة أسألها للمحامي قبل التوقيع.
القواعد: اقتبس نص البند اللي بتتكلم عنه، وممنوع تعطيني رأياً قانونياً نهائياً. في النهاية اكتب سطر واضح: "ده تلخيص للقراءة السريعة ومش بديل عن مراجعة محامي".`,
  en: `Read this text and extract the obligations:
[PASTE THE CONTRACT OR CLAUSE].
Give me:
1. An obligations table: party, obligation, due date, and the penalty for delay.
2. Ambiguous clauses that could be read more than one way, and what each reading means.
3. The risks that fall on the weaker party.
4. Missing clauses that should be added.
5. Five questions to ask a lawyer before signing.
Rules: quote the clause you are discussing, and give no definitive legal opinion. End with a clear line: "this is a quick-read summary, not a substitute for a lawyer's review".`
},
{
  id: "work-hard-message",
  section: "work",
  title_ar: "رسالة صعبة باحترام",
  title_en: "A hard message, said well",
  desc_ar: "رفض أو تأجيل بدون لبس ولا حدة.",
  desc_en: "A refusal or delay with no ambiguity and no edge.",
  tags_ar: ["رفض", "تأجيل", "تواصل", "رسالة"],
  tags_en: ["refusal", "delay", "communication", "message"],
  ar: `محتاج أبلغ [الشخص] بـ[الرفض / التأجيل / تغيير الاتفاق] بخصوص [الموضوع].
السبب الحقيقي: [السبب].
اعطني:
1. رسالة من 5 أسطر: الخبر في أول سطرين، السبب في سطر، والبديل في سطر، والخطوة الجاية في سطر.
2. صياغة تعترف بما يهم الطرف التاني من غير مبالغة.
3. ما لا يجب كتابته: تبريرات طويلة، لوم، أو وعد لا يمكن الوفاء به.
4. نسخة أقصر لو الرسالة هتتبعت على واتساب.
5. رد جاهز لو الشخص اعترض أو زعل.
النبرة: [مباشرة ومحترمة]. ممنوع "إن شاء الله" كوسيلة تأجيل.`,
  en: `I need to tell [PERSON] about [A REFUSAL / A DELAY / A CHANGED AGREEMENT] regarding [TOPIC].
The real reason: [REASON].
Give me:
1. A five-line message: the news in the first two lines, the reason in one, the alternative in one, the next step in one.
2. Wording that acknowledges what matters to them without overdoing it.
3. What must not be written: long justifications, blame, or a promise we cannot keep.
4. A shorter version for WhatsApp.
5. A ready reply if they push back or get upset.
Tone: [direct and respectful]. Never use vague deferrals as a delay tactic.`
},
{
  id: "work-90-day-plan",
  section: "work",
  title_ar: "خطة 90 يوم لمشروع",
  title_en: "A 90-day plan",
  desc_ar: "ثلاث مراحل بهدف واحد قابل للقياس في الآخر.",
  desc_en: "Three phases toward one measurable goal.",
  tags_ar: ["خطة", "90 يوم", "مشروع", "أهداف"],
  tags_en: ["plan", "90 days", "project", "goals"],
  ar: `اعمل خطة 90 يوم لمشروع [المشروع]، والهدف في آخر 90 يوم [هدف قابل للقياس].
المطلوب:
1. تقسيم لتلات مراحل 30 يوم، لكل مرحلة: نتيجة واحدة واضحة.
2. أهم 3 أنشطة في كل مرحلة، واللي مش هيتعمل في نفس المرحلة.
3. المعالم: إيه اللي لازم يكون خلص في نهاية كل شهر.
4. المخاطر الأساسية، وأول علامة تحذير لكل خطر.
5. الوقت الأسبوعي المطلوب، وهل هو واقعي بالنسبة لالتزاماتي [الالتزامات].
6. إيه اللي هنقيسه كل أسبوع، ومين المسؤول.
القواعد: لو الهدف مش واقعي في 90 يوم، قول كده من الأول واقترح هدف بديل.`,
  en: `Build a 90-day plan for [PROJECT] with this measurable goal at day 90: [GOAL].
Deliver:
1. Three 30-day phases, each with one clear outcome.
2. The top three activities per phase, and what is deliberately not done in that phase.
3. Milestones: what must be finished by the end of each month.
4. Key risks, and the first warning sign for each.
5. The weekly hours required, and whether that is realistic given my commitments: [COMMITMENTS].
6. What gets measured weekly, and who owns it.
Rules: if the goal is not achievable in 90 days, say so up front and propose an alternative.`
},
{
  "id": "work-inbox-triage",
  "section": "work",
  "title_ar": "فرز صندوق الوارد",
  "title_en": "Triage your inbox",
  "desc_ar": "قواعد ثابتة تقرر إيه يترد عليه النهاردة وإيه يتأجل وإيه يتشال.",
  "desc_en": "Fixed rules deciding what gets a reply today, what waits, what dies.",
  "tags_ar": [
    "إيميل",
    "فرز",
    "وقت",
    "إنتاجية"
  ],
  "tags_en": [
    "inbox",
    "triage",
    "time",
    "productivity"
  ],
  "ar": "عندي [عدد] إيميل متراكمين، وأقصى وقت عندي للرد [المدة] في اليوم.\nاعمل نظام فرز:\n1. 4 فئات بس: يترد عليه النهاردة، يترد عليه الأسبوع ده، يتنقل لمكان تاني (تفويض/أرشيف)، ويتشال (إعلانات/إشعارات).\n2. لكل فئة: علامة واضحة تحددها من السطر الأول (المرسل، وجود سؤال، وجود موعد، كلمة في الموضوع)، مش إحساس.\n3. الردود السريعة: 3 قوالب (تأكيد استلام، رد على سؤال متكرر، رفض/تأجيل) كل واحد في 3 أسطر، وبلغة محترمة.\n4. نظام الأرشفة: 5 مجلدات بس، وقاعدة تحدد المجلد من غير تفكير.\n5. الفحص: كام مرة في اليوم تشوف الإيميل، وإمتى تقفل التنبيهات.\n6. رسالة حالة: نص جاهز أقوله للفريق يقلل الإيميلات اللي مش محتاجة أنا (مين يكلم مين في إيه).\nالإخراج: القواعد + القوالب + جدول الأولويات + 3 حاجات لازم أقفلها دلوقتي.",
  "en": "I have [NUMBER] emails backed up and at most [TIME] a day to answer them.\nBuild a triage system:\n1. Four buckets only: reply today, reply this week, route elsewhere (delegate / archive), and delete (promotions / notifications).\n2. For each: a clear signal from the first line (sender, a question present, a deadline present, a keyword in the subject), not a feeling.\n3. Quick replies: three templates (acknowledge receipt, answer a frequent question, decline or defer), each three lines, in respectful language.\n4. Filing: five folders only, with a rule that picks the folder without thinking.\n5. Checks: how many times a day to open email, and when to silence notifications.\n6. A status note: text I can send the team so fewer emails need me (who talks to whom about what).\nOutput: the rules, the templates, the priority table, and three things I should switch off right now."
},
{
  "id": "work-onboarding-doc",
  "section": "work",
  "title_ar": "مستند تأهيل شخص جديد",
  "title_en": "An onboarding doc for a new hire",
  "desc_ar": "أول أسبوع لشخص جديد: إيه يتعلمه وإيه يتفرج عليه وإيه يعمله بنفسه.",
  "desc_en": "A new person's first week: what to read, watch, and do themselves.",
  "tags_ar": [
    "تأهيل",
    "فريق",
    "توثيق",
    "تدريب"
  ],
  "tags_en": [
    "onboarding",
    "team",
    "documentation",
    "training"
  ],
  "ar": "عندي شخص جديد هبدأ معاه في [الدور] يوم [التاريخ]، والفريق [الوصف]، والشغل [الوصف].\nاكتب مستند تأهيل لأول أسبوع:\n1. اليوم الأول: إيه اللي يتعمله بالترتيب (حسابات، وصول، اجتماعات تعارف)، ورسالة ترحيب في 4 أسطر.\n2. أول 3 أيام: إيه اللي يتقرأ، وإيه اللي يتفرج عليه (فيديو/تسجيل)، وإيه اللي يتعمل بنفسه (مهمة صغيرة تنتهي بنتيجة).\n3. الأسبوع الأول: مهمة واحدة حقيقية بحجم صغير، مع إيه اللي يعتبر «تم بنجاح».\n4. المصطلحات: 10 مصطلحات داخلية بشرح سطر لكل واحد.\n5. الناس: مين مسؤول عن إيه، ومين يسأل في إيه.\n6. الأسئلة: 10 أسئلة محتاج إجابتها في أول أسبوع، ومين يجيبها.\n7. علامات إن التأهيل مش ماشي صح، وإيه اللي نعمله وقتها.\nالإخراج: المستند كامل + تشيك ليست للأسبوع الأول + إيميل ترحيب جاهز للإرسال.",
  "en": "I have a new person starting as [ROLE] on [DATE]. The team is [DESCRIPTION] and the work is [DESCRIPTION].\nWrite a first-week onboarding doc:\n1. Day one: what happens in order (accounts, access, intro meetings), and a four-line welcome note.\n2. First three days: what to read, what to watch (video or recording), and what to do themselves (a small task ending in a result).\n3. First week: one real small task, with what counts as done successfully.\n4. Terms: ten internal terms with a one-line explanation each.\n5. People: who owns what, and who to ask about what.\n6. Questions: ten things they should have answers to by the end of week one, and who answers each.\n7. Signs the onboarding is off track, and what we do then.\nOutput: the full doc, a week-one checklist, and a ready-to-send welcome email."
},
{
  "id": "work-performance-review",
  "section": "work",
  "title_ar": "كتابة تقييم أداء",
  "title_en": "Write a performance review",
  "desc_ar": "تقييم بمواقف وأرقام، ومحدش يتفاجئ بحاجة فيه.",
  "desc_en": "A review built on moments and numbers, with no surprises.",
  "tags_ar": [
    "تقييم",
    "فريق",
    "إدارة",
    "تغذية راجعة"
  ],
  "tags_en": [
    "performance",
    "review",
    "management",
    "feedback"
  ],
  "ar": "اكتب تقييم أداء لـ[الاسم]، دوره [الدور]، والفترة [الفترة].\nالملاحظات اللي عندي: [اكتب كل حاجة، مرتبة ولا مش مرتبة].\n1. التقييم: 3–5 نتائج محددة، كل واحدة بموقف حصل فعلاً ونتيجته، مش صفة («منظم» تتحول لـ«خلّص التسليم قبل الموعد بـ3 أيام مرتين»).\n2. الأهداف: إيه اللي كان متوقع منه، وإيه اللي اتحقق منه بالأرقام لو متاحة.\n3. نقاط التحسين: 2 بس، كل واحدة بموقف محدد + إيه اللي كان المفروض يحصل + إزاي نساعده.\n4. الخطة الجاية: 3 أهداف للفترة القادمة، قابلة للقياس، ومتفق عليها مش مفروضة.\n5. التقييم العام: اكتبه بلغة واضحة (ممتاز / جيد / محتاج تحسين) مع سبب واحد.\n6. الأخطاء اللي تتجنبها: كلام عام، مفاجآت جديدة ما اتقالتش قبل كده، مقارنة بشخص تاني، وصف شخصية.\nالإخراج: التقييم كامل + نسخة مختصرة للاجتماع + 3 جمل تبدأ بيها الحوار.",
  "en": "Write a performance review for [NAME], role [ROLE], covering [PERIOD].\nMy notes: [WRITE EVERYTHING, ORDERED OR NOT].\n1. Assessment: three to five specific outcomes, each tied to a real moment and its result, not an adjective (organized becomes shipped the delivery three days early twice).\n2. Goals: what was expected, and what was met, with numbers where available.\n3. Development areas: two only, each with a specific moment, what should have happened, and how we support the change.\n4. Next period: three goals, measurable, and agreed rather than imposed.\n5. Overall rating: stated plainly (exceeds / meets / needs improvement) with one reason.\n6. Mistakes to avoid: generic language, new surprises never raised before, comparing to another person, describing personality.\nOutput: the full review, a short version for the meeting, and three lines to open the conversation."
},
{
  "id": "work-feedback",
  "section": "work",
  "title_ar": "ملاحظة صعبة لزميل",
  "title_en": "Hard feedback to a colleague",
  "desc_ar": "تقول المشكلة بصراحة وتحمي العلاقة، من غير لف ودوران.",
  "desc_en": "Names the problem plainly and keeps the relationship, without circling.",
  "tags_ar": [
    "ملاحظات",
    "فريق",
    "تواصل",
    "إدارة"
  ],
  "tags_en": [
    "feedback",
    "team",
    "communication",
    "management"
  ],
  "ar": "محتاج أدي ملاحظة لـ[زميل / شخص في فريقي] عن [السلوك أو المشكلة].\nالموقف: [إيه اللي حصل، امتى، وكام مرة].\nالأثر: [إيه اللي اتأثر فعلاً في الشغل].\n1. الافتتاحية: جملة واحدة تقول إنك عايز تتكلم في حاجة مهمة، بدون مقدمات طويلة.\n2. الوصف: الموقف بالوقائع بس (مش تفسير نواياه)، والأثر عليه وعلى الشغل.\n3. السؤال: اسأله الأول عن وجهة نظره، وقولي إزاي أسمع فعلاً بدل ما أستنى دوري.\n4. الطلب: إيه اللي محتاجه منه بالتحديد، بصيغة قابلة للتنفيذ.\n5. الاتفاق: إيه اللي هيحصل لو اتكرر، وإزاي نتابع.\n6. الردود المتوقعة: 4 ردود (إنكار، تبرير، زعل، موافقة سريعة من غير اقتناع) وردي على كل واحد في جملتين.\nالإخراج: نص المحادثة كامل + نسخة لو الملاحظة اتقالت كتابةً + 3 جمل ممنوعة في الموقف ده.",
  "en": "I need to give feedback to [COLLEAGUE / TEAM MEMBER] about [BEHAVIOR OR PROBLEM].\nThe situation: [WHAT HAPPENED, WHEN, HOW OFTEN].\nThe impact: [WHAT IT ACTUALLY AFFECTED].\n1. Opening: one line saying you want to talk about something important, with no long preamble.\n2. Description: the facts only (not your reading of their intent), and the impact on you and the work.\n3. The question: ask their view first, and how to actually listen instead of waiting my turn.\n4. The ask: exactly what I need from them, phrased as something doable.\n5. The agreement: what happens if it repeats, and how we follow up.\n6. Likely responses: four (denial, justification, upset, quick agreement without conviction), each with a two-line reply.\nOutput: the full conversation script, a written version if it has to be in writing, and three lines that must not be said in this situation."
},
{
  "id": "work-1on1",
  "section": "work",
  "title_ar": "تحضير اجتماع فردي",
  "title_en": "Prepare a one-on-one",
  "desc_ar": "30 دقيقة بترتيب واضح، بأسئلة تفتح الكلام مش تحقيق.",
  "desc_en": "Thirty minutes with a clear order and questions that open, not interrogate.",
  "tags_ar": [
    "اجتماع",
    "إدارة",
    "فريق",
    "تحضير"
  ],
  "tags_en": [
    "one-on-one",
    "meeting",
    "management",
    "prep"
  ],
  "ar": "عندي اجتماع فردي مع [شخص]، دوره [الدور]، والاجتماع كل [الفترة].\nاعمل تحضير للاجتماع:\n1. آخر مرة اتكلمنا: إيه اللي اتفقنا عليه، وإيه اللي اتنفذ — من غير ما أفترض.\n2. 5 أسئلة مفتوحة للاجتماع، مرتبة: حالة الشغل، العوائق، التطور، العلاقة بالفريق، وسؤال شخصي خفيف.\n3. الأسئلة اللي أتجنبها (إجابتها نعم/لا، أو فيها تلميح للإجابة).\n4. الأجزاء اللي أتكلم فيها أنا: ملاحظات، قرارات، أخبار الفريق — وكام دقيقة لكل واحدة.\n5. الحالات: لو قال إنه مش مبسوط، لو عنده مشكلة مع حد، لو طلب حاجة مش في إيدي — إزاي أرد في كل حالة.\n6. الخاتمة: 3 أسطر لتلخيص المتفق عليه والخطوة الجاية.\nالإخراج: أجندة بالدقايق + الأسئلة + ملاحظات ما قبل الاجتماع اللي أراجعها في 5 دقايق + قالب ملاحظات أكتب فيه بعد الاجتماع.",
  "en": "I have a one-on-one with [PERSON], role [ROLE], every [INTERVAL].\nPrepare the meeting:\n1. Last time: what we agreed and what actually happened, without assuming.\n2. Five open questions in order: how work feels, blockers, growth, team relationships, and one light personal question.\n3. Questions to avoid (yes/no answers, or ones that hint at the answer).\n4. My parts: feedback, decisions, team news, with minutes for each.\n5. Situations: if they say they are unhappy, if they have a problem with someone, if they ask for something outside my power, how I respond in each.\n6. Close: three lines summarizing what was agreed and the next step.\nOutput: a timed agenda, the questions, a five-minute pre-meeting review note, and a template for notes after."
},
{
  "id": "work-estimate",
  "section": "work",
  "title_ar": "تقدير وقت ومجهود",
  "title_en": "Estimate time and effort",
  "desc_ar": "تقدير بمدى (أقل/أغلب/أكثر) وسبب لكل رقم، مش رقم واحد وهمي.",
  "desc_en": "A range with a reason per number, not one invented figure.",
  "tags_ar": [
    "تقدير",
    "تخطيط",
    "مشروع",
    "وقت"
  ],
  "tags_en": [
    "estimate",
    "planning",
    "project",
    "time"
  ],
  "ar": "عايز تقدير لمهمة/مشروع: [الوصف].\nاللي أعرفه: [المعطيات، الفريق، الاعتماديات].\nاعمل تقدير:\n1. فكّك الشغل لمهام صغيرة، كل مهمة أقل من يوم شغل لو ممكن، ومفيش مهمة اسمها «تنفيذ المشروع».\n2. لكل مهمة: تقدير بثلاث قيم (أقل حالة، الحالة الغالبة، أسوأ حالة)، وسبب مختصر لكل قيمة.\n3. المجهولات: الحاجات اللي مش واضحة، وكام يوم ممكن تاخد لو ظهرت، وقيّم احتمالها (مرتفع/متوسط/منخفض).\n4. العمل اللي مش ظاهر: مراجعة، اختبار، تصحيحات، اجتماعات، تسليم — حسبه واذكره منفصل.\n5. المجموع: مدى نهائي (مش رقم واحد)، وقولي إيه اللي يخلي التقدير يبقى أدق (إيه اللي محتاج أعرفه قبل ما ألتزم).\n6. الالتزام: صياغة أرد بيها على المدير/العميل بمدى وشرط.\nالإخراج: جدول المهام والتقديرات + المجموع + المخاطر + صيغة الرد الجاهزة.",
  "en": "I need an estimate for this task or project: [DESCRIPTION].\nWhat I know: [CONSTRAINTS, TEAM, DEPENDENCIES].\nBuild the estimate:\n1. Break the work into small tasks, each under a day where possible, with no task called build the project.\n2. For each task: three values (best case, likely, worst case), with a short reason for each.\n3. Unknowns: what is unclear, how many days each could add if it appears, and its likelihood (high / medium / low).\n4. Invisible work: review, testing, fixes, meetings, handover, counted and listed separately.\n5. Total: a range, not a single number, and what would make the estimate sharper (what I need to know before committing).\n6. Commitment: wording to answer my manager or client with a range and a condition.\nOutput: the task and estimate table, the total, the risks, and the ready reply."
},
{
  "id": "work-project-brief",
  "section": "work",
  "title_ar": "بريف مشروع داخلي",
  "title_en": "An internal project brief",
  "desc_ar": "صفحة واحدة تحدد الهدف والنطاق وإيه اللي بره النطاق.",
  "desc_en": "One page: the goal, the scope, and what is explicitly out.",
  "tags_ar": [
    "مشروع",
    "بريف",
    "نطاق",
    "تخطيط"
  ],
  "tags_en": [
    "project",
    "brief",
    "scope",
    "planning"
  ],
  "ar": "عايز بريف مشروع لـ[المشروع]، والجهة الطالبة [مين]، والوقت المتاح [المدة].\nاكتب بريف في صفحة واحدة:\n1. المشكلة: إيه اللي بيحصل دلوقتي وليه ده مش كفاية، في 3 أسطر.\n2. الهدف: نتيجة واحدة قابلة للقياس، وإزاي نعرف إننا وصلناها.\n3. النطاق: 5 حاجات داخلة، و5 حاجات بره النطاق بشكل صريح (ده أهم جزء).\n4. المخاطرة: أهم 3 مخاطر، وإيه اللي نعمله لو حصلت.\n5. الناس: مين المسؤول، مين الموافقة النهائية، مين يتأثر ومحتاج يعرف.\n6. الخطة: 3 مراحل، وكل مرحلة فيها مخرج واضح وتاريخ.\n7. القرارات المفتوحة: الحاجات اللي محتاجة قرار قبل البدء، ومين يقرر.\nالإخراج: البريف كامل + 5 أسئلة لازم تتجاوب قبل أول يوم شغل + نسخة قصيرة للرسالة أو الواتساب.",
  "en": "I need a project brief for [PROJECT], requested by [WHO], with [DURATION] available.\nWrite a one-page brief:\n1. Problem: what happens today and why it is not enough, in three lines.\n2. Goal: one measurable outcome, and how we know we reached it.\n3. Scope: five things in, and five things explicitly out (this is the most important part).\n4. Risk: the top three risks, and what we do if they happen.\n5. People: who owns it, who gives final approval, who is affected and needs to know.\n6. Plan: three phases, each with a clear output and a date.\n7. Open decisions: what needs deciding before work starts, and who decides.\nOutput: the full brief, five questions that must be answered before day one, and a short version for a message or WhatsApp."
},
{
  "id": "work-risk-register",
  "section": "work",
  "title_ar": "سجل مخاطر بترتيب",
  "title_en": "A risk register that ranks",
  "desc_ar": "مخاطر المشروع باحتمال وأثر وخطة، مرتبة باللي يستاهل انتباه.",
  "desc_en": "Project risks with likelihood, impact, and a plan, ordered by what matters.",
  "tags_ar": [
    "مخاطر",
    "مشروع",
    "تخطيط",
    "إدارة"
  ],
  "tags_en": [
    "risk",
    "project",
    "planning",
    "management"
  ],
  "ar": "المشروع: [الوصف]. المدة: [المدة]. الفريق: [الفريق].\nاعمل سجل مخاطر:\n1. 10 مخاطر على الأقل، متنوعة: تقنية، بشرية (شخص بيسيب، تعارض)، خارجية (مورد، عميل، تنظيم)، وجدولية.\n2. لكل خطر: الوصف في سطر، الاحتمال (1–5)، الأثر (1–5)، والدرجة = احتمال × أثر.\n3. الترتيب: من أعلى درجة لأقلها، ومتخليش أي خطر درجة عالية بدون خطة.\n4. لكل خطر عالي: خطة وقاية (إيه اللي نعمله دلوقتي يقلل الاحتمال)، وخطة استجابة (إيه اللي نعمله لو حصل)، وصاحب الخطر.\n5. المؤشرات: علامة مبكرة لكل خطر عالي (إيه اللي هيبان قبل ما يحصل).\n6. الحاجات اللي مش مخاطر: قولي إيه اللي بيشغل الناس بس مش خطر حقيقي في المشروع ده.\nالإخراج: جدول السجل + أهم 3 مخاطر محتاجة قرار مني + متابعة أسبوعية (إيه اللي يتحدث كل أسبوع).",
  "en": "Project: [DESCRIPTION]. Duration: [DURATION]. Team: [TEAM].\nBuild a risk register:\n1. At least ten risks, varied: technical, people (someone leaving, conflict), external (supplier, client, regulation), and schedule.\n2. For each: a one-line description, likelihood (1–5), impact (1–5), and score = likelihood x impact.\n3. Rank from highest score down, with no high score left without a plan.\n4. For each high risk: a prevention plan (what we do now to lower likelihood), a response plan (what we do if it happens), and an owner.\n5. Signals: an early indicator per high risk (what shows before it happens).\n6. Non-risks: say which worries are not real risks for this project.\nOutput: the register table, the top three risks that need my decision, and the weekly update routine."
},
{
  "id": "work-minutes",
  "section": "work",
  "title_ar": "محضر اجتماع من ملاحظات",
  "title_en": "Minutes from rough notes",
  "desc_ar": "يحوّل ملاحظات مبعثرة لمحضر فيه قرارات ومهام ومسؤولين.",
  "desc_en": "Turns scattered notes into decisions, tasks, and owners.",
  "tags_ar": [
    "محضر",
    "اجتماع",
    "قرارات",
    "مهام"
  ],
  "tags_en": [
    "minutes",
    "meeting",
    "decisions",
    "tasks"
  ],
  "ar": "دي ملاحظاتي من الاجتماع:\n[الصق الملاحظات كما هي].\nاعمل محضر:\n1. رأس المحضر: الموضوع، التاريخ، الحضور، والغياب.\n2. القرارات: كل قرار اتاخد، بصيغة واحدة واضحة، ومين اللي قرر — ولو قرار مش نهائي اكتب «مبدئي».\n3. المهام: جدول (المهمة / المسؤول / الموعد / الحالة)، وكل مهمة بصيغة فعل ونتيجة واضحة.\n4. النقاش المهم: 3–5 نقاط أساسية بس، والأسباب اللي بنى عليها القرار.\n5. الأسئلة المفتوحة: إيه اللي لسه محتاج قرار، ومين المفروض يقرر، وامتى.\n6. متضيفش: أي حاجة مش في الملاحظات، ولا تفسير لكلام حد، ولا رأيي الشخصي.\nالإخراج: المحضر جاهز للإرسال + نسخة قصيرة 5 أسطر للإيميل + قائمة المهام بس عشان تبعت لحد مسؤول عن التنفيذ.",
  "en": "Here are my notes from the meeting:\n[PASTE NOTES AS THEY ARE].\nWrite the minutes:\n1. Header: topic, date, present, absent.\n2. Decisions: every decision taken, in one clear sentence, and who decided; mark anything not final as provisional.\n3. Tasks: a table (task / owner / due date / status), each phrased as an action with a clear result.\n4. Key discussion: three to five points only, and the reasons the decision rested on.\n5. Open questions: what still needs deciding, who should decide, and when.\n6. Do not add: anything not in the notes, interpretations of what someone meant, or my own opinion.\nOutput: the minutes ready to send, a five-line email version, and a tasks-only list for whoever executes."
},
{
  "id": "work-process-fix",
  "section": "work",
  "title_ar": "إصلاح عملية متعطلة",
  "title_en": "Fix a broken process",
  "desc_ar": "يفكك العملية، يلاقي الاختناق الحقيقي، ويقترح تغيير واحد يبدأ بيه.",
  "desc_en": "Maps the process, finds the real bottleneck, and starts with one change.",
  "tags_ar": [
    "عمليات",
    "تحسين",
    "اختناق",
    "كفاءة"
  ],
  "tags_en": [
    "process",
    "improvement",
    "bottleneck",
    "efficiency"
  ],
  "ar": "العملية اللي عندي متعطلة: [وصف العملية خطوة بخطوة، ومين بيعمل إيه].\nالمشكلة: [العرقلة، الوقت الضايع، الشكاوى].\n1. ارسم العملية: كل خطوة، مين بيعملها، كام وقت بتاخد، وإيه اللي بيستنى إيه.\n2. الاختناق: فين الخطوة اللي بتوقف الباقي (بمعلومة من اللي قلته، مش تخمين).\n3. الأسباب: 5 أسباب محتملة للاختناق، ولكل سبب علامة تدل عليه.\n4. التغيير الأول: إيه التغيير الواحد اللي لو اتعمل يقلل التعطيل أكتر حاجة، وإيه اللي يلزمه (أدوات، موافقات، تدريب).\n5. القياس: 2 مؤشرين بس قبل وبعد، وإزاي نجمعهم بدون شغل زيادة.\n6. المقاومة: مين هيتأثر بالتغيير، وإيه اللي هيقوله، وإزاي نتعامل معاه.\nالإخراج: خريطة العملية + الاختناق + خطة تغيير في 3 خطوات + قياس + رسالة تشرح التغيير للفريق.",
  "en": "The process that is stuck: [DESCRIBE IT STEP BY STEP, WHO DOES WHAT].\nThe problem: [BLOCKAGES, WASTED TIME, COMPLAINTS].\n1. Map the process: every step, who does it, how long it takes, and what waits on what.\n2. The bottleneck: the step that holds everything else up, based on what I told you rather than a guess.\n3. Causes: five plausible causes for the bottleneck, each with a sign that points to it.\n4. First change: the single change that removes the most delay, and what it requires (tools, approvals, training).\n5. Measurement: two metrics only, before and after, and how to collect them without extra work.\n6. Resistance: who is affected, what they will say, and how to handle it.\nOutput: the process map, the bottleneck, a three-step change plan, the measurement, and a message explaining the change to the team."
},
{
  "id": "work-job-description",
  "section": "work",
  "title_ar": "وصف وظيفي بيجيب الناس الصح",
  "title_en": "A job post that attracts the right people",
  "desc_ar": "مهام حقيقية وشروط لازم، بدون قائمة 20 مهارة.",
  "desc_en": "Real tasks and must-haves, without a list of twenty skills.",
  "tags_ar": [
    "توظيف",
    "وصف وظيفي",
    "فريق",
    "إعلان"
  ],
  "tags_en": [
    "hiring",
    "job description",
    "team",
    "job post"
  ],
  "ar": "عايز أعلن عن وظيفة [المسمى] في [الشركة]، والفريق [الوصف]، والراتب [المدى أو «تنافسي»].\nاكتب الوظيفة:\n1. أول 3 أسطر: إيه الشغل فعلاً، وإيه اللي هيتغير في الشركة بسببه — بدون كلام شركات.\n2. المهام: 5 مهام أساسية بأفعال واضحة، وقولي إيه اللي مش من ضمن الوظيفة (ده بيوفر وقت في الفرز).\n3. الشروط: 3 شروط لازم فقط، و3 شروط مفضلة، مع سبب لكل شرط أساسي.\n4. الشكل: مكان العمل، ساعات، فترة تجربة، ومزايا حقيقية بس (بدون «بيئة عمل ديناميكية»).\n5. الرواتب: لو هتعلن مدى، إزاي يتكتب؛ ولو مش هتعلن، إزاي تجيب السؤال بدل ما تضيع وقت.\n6. التقديم: المطلوب في التقديم (سيرة + إجابة سؤال محدد)، ومدة الرد المتوقعة.\nالإخراج: الإعلان كامل + 5 أسئلة فرز سريعة من التقديمات + نسخة قصيرة للسوشيال.",
  "en": "I want to post a job for [TITLE] at [COMPANY]. The team is [DESCRIPTION], pay is [RANGE OR COMPETITIVE].\nWrite the job post:\n1. First three lines: what the work actually is and what changes at the company because of it, with no corporate language.\n2. Tasks: five core tasks with clear verbs, and what is explicitly not part of the role (this saves screening time).\n3. Requirements: three must-haves only and three nice-to-haves, with a reason for each must-have.\n4. Conditions: location, hours, probation period, and only real benefits (no dynamic environment).\n5. Pay: if a range is published, how to word it; if not, how to get the question answered instead of losing time.\n6. Applying: what to send (CV plus one specific question answered), and how long until they hear back.\nOutput: the full post, five quick screening questions for applications, and a short social version."
},
{
  "id": "work-hiring-scorecard",
  "section": "work",
  "title_ar": "مقابلة توظيف بمقياس",
  "title_en": "An interview with a scorecard",
  "desc_ar": "أسئلة تقيس الشغل الحقيقي، ومقياس يمنع القرار بالإحساس.",
  "desc_en": "Questions that test the real work, and a scorecard against gut feel.",
  "tags_ar": [
    "توظيف",
    "مقابلة",
    "تقييم",
    "فريق"
  ],
  "tags_en": [
    "hiring",
    "interview",
    "scorecard",
    "team"
  ],
  "ar": "بوظّف لـ[الوظيفة]، والنجاح في الوظيفة دي معناه [النتائج المطلوبة].\nاعمل مقابلة ومقياس:\n1. الكفاءات: 4 كفاءات بس بتحدد النجاح في الوظيفة دي (مش 10)، وكل واحدة بسلوك واضح يبان في الشغل.\n2. الأسئلة: لكل كفاءة، سؤالين سلوكيين عن موقف حصل فعلاً، وواحد تطبيقي (مهمة صغيرة أو سيناريو).\n3. الردود اللي تستاهل درجات: إيه شكل الإجابة القوية، والمتوسطة، والضعيفة — لكل سؤال.\n4. المقياس: جدول (الكفاءة / الوزن / 1–5 / إيه اللي يفرق بين 3 و5).\n5. إشارات الخطر: 5 حاجات في المقابلة بتخليك توقف وتفكر (إجابات عامة، لوم دائم، مفيش أسئلة منه).\n6. القرار: إزاي تجمع الدرجات، وإيه اللي يمنع التعيين رغم مجموع عالي.\nالإخراج: دليل المقابلة كامل + ورقة التقييم + أسئلة ممنوعة قانونياً أو غير عادلة + رسالة رفض محترمة.",
  "en": "I am hiring for [ROLE], and success in it means [REQUIRED OUTCOMES].\nBuild the interview and scorecard:\n1. Competencies: only four that decide success in this role (not ten), each with a visible behavior.\n2. Questions: per competency, two behavioral questions about something that really happened, and one practical (a small task or scenario).\n3. Answer levels: what a strong, average, and weak answer looks like for each question.\n4. Scorecard: a table (competency / weight / 1–5 / what separates 3 from 5).\n5. Red flags: five things in an interview that should make you pause (generic answers, constant blame, no questions from them).\n6. Decision: how to combine scores, and what blocks a hire despite a high total.\nOutput: the full interview guide, the scoring sheet, questions to avoid as unfair or legally risky, and a respectful rejection message."
}
);

/* دفعة تانية: 8 برومبتات */
window.PROMPTS.push(
{
  "id": "work-handover",
  "section": "work",
  "title_ar": "تسليم شغل قبل أجازة",
  "title_en": "Handing work over before leave",
  "desc_ar": "برومبت يجهّز مستند تسليم يمنع الاتصالات وأنت في الأجازة.",
  "desc_en": "Prepares a handover doc that stops the calls while you're away.",
  "tags_ar": ["تسليم", "أجازة", "تنظيم", "فريق"],
  "tags_en": ["handover", "leave", "organization", "team"],
  "ar": `مسافر أجازة [المدة] وعايز أسلم شغلي بشكل نضيف.
اعملي مستند تسليم يشمل:
1. المهام الشغالة: الحالة، الخطوة الجاية، ومين المسؤول عن كل واحدة.
2. المواعيد الحرجة اللي هتحصل وأنا مش موجود.
3. الملفات والأماكن المهمة (لينكات، مجلدات، كلمات مرور مش حساسة).
4. الأشخاص اللي بيتواصل معاهم كل طرف خارجي.
5. القرارات اللي ممكن تتأجل وأنا راجع، والقرارات اللي مينفعش تتأجل.
6. إيه اللي يحصل لو حاجة اتكسرت: أول 3 خطوات.
7. رسالة قصيرة أبعتها للفريق قبل الأجازة.
ممنوع: تسليم شفهي، أو تفاصيل ناقصة زي "شوف الإيميلات".`,
  "en": `I'm away for [LENGTH] and want to hand my work over cleanly.
Give me a handover doc covering:
1. Live tasks: status, next step, and who owns each.
2. Critical dates that fall while I'm gone.
3. Key files and locations (links, folders, non-sensitive access).
4. Who talks to each external contact.
5. Decisions that can wait until I'm back, and ones that can't.
6. What to do if something breaks: the first three steps.
7. A short message to send the team before I leave.
Forbidden: verbal handover, or vague notes like "check the emails".`
},
{
  "id": "work-priority",
  "section": "work",
  "title_ar": "ترتيب الأولويات لما كل حاجة عاجلة",
  "title_en": "Prioritizing when everything is urgent",
  "desc_ar": "برومبت يفرز قائمة مهام مزدحمة ويطلع ترتيب تنفيذ منطقي.",
  "desc_en": "Sorts a crowded task list into a sensible order of execution.",
  "tags_ar": ["أولويات", "وقت", "مهام", "إنتاجية"],
  "tags_en": ["priorities", "time", "tasks", "productivity"],
  "ar": `عندي [عدد] مهمة كلهم بيقولوا عاجل. هبعتلك القائمة.
اعملي فرز بالخطوات دي:
1. صنّف كل مهمة: تأثير (عالي/متوسط/منخفض) × استعجال (حقيقي/مصطنع).
2. حدد المهام اللي ليها عواقب لو اتأخرت أسبوع (مال، عميل، قانوني).
3. حدد المهام اللي بتستنّى حد تاني، وترتيبها بعد الرد.
4. اقترح إيه اللي يتأجل، إيه اللي يتفوض، وإيه اللي يتلغى خالص.
5. اعملي خطة 3 أيام: إيه اللي هيتعمل النهاردة، بكرة، وبعده.
6. حدد اللي ممكن يتعمل في 15 دقيقة وخلص خلاص.
الإخراج: جدول + جملة واحدة أقولها لمديري تشرح الترتيب.`,
  "en": `I have [NUMBER] tasks all labeled urgent. I'll send the list.
Sort it like this:
1. Classify each: impact (high/medium/low) x urgency (real/imagined).
2. Flag the ones with consequences if delayed a week (money, customer, legal).
3. Flag the ones blocked on someone else, and where they go after the reply.
4. Suggest what to defer, what to delegate, and what to drop entirely.
5. Give me a three-day plan: today, tomorrow, the day after.
6. Mark what can be finished in fifteen minutes and cleared.
Output: a table plus one sentence I can say to my manager explaining the order.`
},
{
  "id": "work-negotiate-deadline",
  "section": "work",
  "title_ar": "تفاوض على موعد التسليم",
  "title_en": "Negotiating a deadline",
  "desc_ar": "برومبت يساعدك تمدد موعد بشكل مهني من غير ما تبان متأخر.",
  "desc_en": "Helps you move a deadline professionally without looking behind.",
  "tags_ar": ["مواعيد", "تفاوض", "تواصل", "مشاريع"],
  "tags_en": ["deadlines", "negotiation", "communication", "projects"],
  "ar": `الموعد [التاريخ] مش هيخلص في الوقت، ومحتاج أطلب تمديد.
اعملي:
1. تشخيص صادق: إيه اللي أكل الوقت (نطاق زاد، انتظار، تقدير غلط).
2. 3 خيارات أقدمها بدل "مش هينفع": تقليل النطاق، تمديد أسبوع، تسليم على مراحل.
3. لكل خيار: إيه اللي هيتسلم امتى، وإيه اللي هيأثر على مين.
4. رسالة قصيرة للمدير/العميل: تبدأ بالحل مش بالمشكلة.
5. جملة أقولها لو حد سأل "ليه مش قلت بدري".
6. إزاي أتجنب نفس الموقف في المشروع الجاي.
ممنوع: أعذار عامة، أو وعد بموعد جديد مش متأكد منه.`,
  "en": `The [DATE] deadline won't hold and I need to ask for an extension.
Give me:
1. An honest diagnosis: what ate the time (scope grew, waiting, bad estimate).
2. Three options to offer instead of "it can't be done": cut scope, extend a week, ship in stages.
3. For each option: what lands when, and who it affects.
4. A short message to the manager or client that leads with the fix, not the problem.
5. A line to use if someone asks "why didn't you say earlier".
6. How to avoid the same spot on the next project.
Forbidden: vague excuses, or promising a new date you're not sure of.`
},
{
  "id": "work-okr",
  "section": "work",
  "title_ar": "أهداف ربع سنوية قابلة للقياس",
  "title_en": "Measurable quarterly goals",
  "desc_ar": "برومبت يحوّل أهداف ضبابية لأهداف بأرقام ومقاييس واضحة.",
  "desc_en": "Turns fuzzy goals into goals with numbers and clear measures.",
  "tags_ar": ["أهداف", "قياس", "تخطيط", "إدارة"],
  "tags_en": ["goals", "measurement", "planning", "management"],
  "ar": `عايز أهداف ربع سنة لفريق [الفريق] في [المجال].
ساعدني أصيغها:
1. 3 أهداف كبرى، كل هدف بجملة تبدأ بفعل وبتوضّح النتيجة.
2. لكل هدف: 2-3 نتائج قابلة للقياس (رقم، نسبة، وقت) وقيمة البداية والقيمة المستهدفة.
3. لكل نتيجة: إزاي هتقيسها ومنين (أداة، تقرير).
4. المهام اللي مش هتخدم الأهداف دي وهتتأجل.
5. المخاطر اللي ممكن تمنع الوصول، وخطة بديلة لكل واحد.
6. طريقة مراجعة كل أسبوعين.
ممنوع: أهداف مش قابلة للقياس زي "تحسين التجربة"، أو أهداف كتير مش هيحصل عليها تركيز.`,
  "en": `I want quarterly goals for the [TEAM] team in [FIELD].
Help me write them:
1. Three headline goals, each a sentence starting with a verb that names the outcome.
2. For each: two or three measurable results (number, percent, time) with a starting value and a target.
3. For each result: how it's measured and where the data comes from.
4. The work that doesn't serve these goals and gets deferred.
5. Risks that could block them, with a fallback for each.
6. A biweekly review format.
Forbidden: unmeasurable goals like "improve the experience", or so many goals that nothing gets focus.`
},
{
  "id": "work-budget-request",
  "section": "work",
  "title_ar": "طلب ميزانية بمبرر",
  "title_en": "A budget request with a case",
  "desc_ar": "برومبت يكتب طلب ميزانية بأرقام ومقايضات بدل كلام عام.",
  "desc_en": "Writes a budget request with numbers and trade-offs, not generalities.",
  "tags_ar": ["ميزانية", "إدارة", "طلب", "أرقام"],
  "tags_en": ["budget", "management", "request", "numbers"],
  "ar": `محتاج أطلب ميزانية [المبلغ] لـ[الغرض: أداة / تعيين / إعلان / تدريب].
اعملي طلب من صفحة واحدة:
1. الطلب في سطر واحد (المبلغ، الغرض، المدة).
2. المشكلة اللي بيحلها، بتكلفة عدم الحل بالأرقام.
3. العائد المتوقع: إيراد، وقت موفر، تقليل مخاطر — بحساب بسيط.
4. البدائل: الأرخص، والأغلى، وليه اخترت الوسط.
5. المخاطر لو اشتريت، وإزاي نقللها.
6. إمتى هقيس النتيجة وأرجع بالتقيم.
7. جملة أخيرة: إيه اللي هيحصل لو اترفض الطلب.
ممنوع: أرقام من غير مصدر، أو طلب بدون بدائل.`,
  "en": `I need to request a budget of [AMOUNT] for [PURPOSE: a tool / a hire / ads / training].
Give me a one-page request:
1. The ask in one line (amount, purpose, period).
2. The problem it solves, with the cost of not solving it in numbers.
3. Expected return: revenue, time saved, risk reduced, with simple math.
4. Alternatives: cheaper, pricier, and why I chose the middle.
5. Risks of spending, and how I'd reduce them.
6. When I'll measure the result and report back.
7. A closing line on what happens if the request is declined.
Forbidden: numbers without a source, or an ask with no alternatives.`
},
{
  "id": "work-vendor-eval",
  "section": "work",
  "title_ar": "مقارنة أدوات أو موردين",
  "title_en": "Comparing tools or vendors",
  "desc_ar": "برومبت يعمل مقارنة عادلة تطلع قرار مش قائمة مزايا.",
  "desc_en": "Runs a fair comparison that ends in a decision, not a feature list.",
  "tags_ar": ["مقارنة", "أدوات", "شراء", "قرار"],
  "tags_en": ["comparison", "tools", "purchasing", "decision"],
  "ar": `عايز أختار بين [الخيارات: أداة أ / ب / ج] لـ[الاستخدام] في [الفريق/الشركة].
اعملي مقارنة عملية:
1. 6 معايير بس، مرتبة بالأهمية لحالتي، مع وزن لكل واحد.
2. جدول: كل خيار × كل معيار بدرجة وملاحظة قصيرة.
3. التكلفة الحقيقية: السعر، وقت التنفيذ، وقت الفريق، والتكلفة لو حبينا نخرج بعد سنة.
4. الحاجات اللي كل خيار بيعملها أحسن من التاني، بلاش مزايا مش هستخدمها.
5. المخاطر: الاعتماد على مزود واحد، البيانات، الدعم بالعربي.
6. التوصية النهائية بجملة واحدة + الشرط اللي يغيّر التوصية.
ممنوع: قائمة مزايا طويلة، أو توصية من غير سبب.`,
  "en": `I'm choosing between [OPTIONS: tool A / B / C] for [USE] at [TEAM / COMPANY].
Give me a practical comparison:
1. Only six criteria, ranked for my case, each weighted.
2. A table: each option by each criterion, with a score and a short note.
3. Real cost: price, setup time, team time, and the cost of leaving after a year.
4. What each option genuinely does better, ignoring features I won't use.
5. Risks: vendor lock-in, data, Arabic-language support.
6. A one-line recommendation plus the condition that would change it.
Forbidden: a long feature list, or a recommendation with no reason.`
},
{
  "id": "work-team-update",
  "section": "work",
  "title_ar": "تحديث أسبوعي للفريق",
  "title_en": "Weekly team update",
  "desc_ar": "برومبت يكتب تحديث أسبوعي يقرأ في دقيقة ويوصل المهم.",
  "desc_en": "Writes a weekly update that reads in a minute and lands what matters.",
  "tags_ar": ["فريق", "تحديث", "تواصل", "إدارة"],
  "tags_en": ["team", "update", "communication", "management"],
  "ar": `اكتب تحديث أسبوعي لفريق [الفريق] عن أسبوع [التاريخ].
الشكل (يقرأ في دقيقة):
1. سطر واحد: أهم حاجة حصلت.
2. اتحقق: 3 نقاط، كل واحدة بنتيجة مش نشاط.
3. اتعطل: نقطة واحدة، بالسبب واللي محتاجه.
4. قرارات محتاجة من الفريق أو مني.
5. الأسبوع الجاي: 3 أولويات بس.
6. سطر أخير: حاجة واحدة إيجابية من الأسبوع.
الأسلوب: مباشر، بدون كلام تحفيزي، وبدون تفاصيل تقنية مش لازم كل الفريق يعرفها.
ممنوع: سرد كل حاجة اتعملت، أو إخفاء التعطيل.`,
  "en": `Write a weekly update for the [TEAM] covering the week of [DATE].
Shape (a one-minute read):
1. One line: the most important thing that happened.
2. Shipped: three points, each a result, not an activity.
3. Blocked: one item, with the cause and what it needs.
4. Decisions needed from the team or from me.
5. Next week: three priorities only.
6. One closing line: something good from the week.
Tone: direct, no motivational filler, and no technical detail the whole team doesn't need.
Forbidden: listing everything that was done, or hiding the blocker.`
},
{
  "id": "work-retro",
  "section": "work",
  "title_ar": "مراجعة مشروع بعد التسليم",
  "title_en": "Post-project retrospective",
  "desc_ar": "برومبت يقود مراجعة مشروع ويطلع دروس قابلة للتنفيذ.",
  "desc_en": "Runs a project retrospective that produces lessons you can act on.",
  "tags_ar": ["مراجعة", "مشاريع", "دروس", "فريق"],
  "tags_en": ["retrospective", "projects", "lessons", "team"],
  "ar": `خلصنا مشروع [اسم المشروع] وعايز أعمل مراجعة.
اعملي أجندة 45 دقيقة + أسئلة:
1. الأرقام: الموعد المخطط مقابل الفعلي، التكلفة، النطاق اللي زاد.
2. إيه اللي مشي كويس وليه (مش بس إنه مشي).
3. إيه اللي اتعطل، والسبب الجذري مش الأعراض.
4. 3 قرارات كنا هناخدها مختلفة لو رجعنا بالوقت.
5. إيه اللي هيتغير في المشروع الجاي، ومين المسؤول، وإمتى.
6. إزاي نتأكد إن التغييرات اتنفذت (مراجعة بعد شهر).
القواعد: بدون لوم أشخاص، التركيز على العمليات.
الإخراج: أجندة + مستند نتايج جاهز للتعبئة.`,
  "en": `We finished [PROJECT] and I want a retrospective.
Give me a 45-minute agenda plus questions:
1. The numbers: planned vs actual date, cost, and scope that grew.
2. What went well and why (not just that it did).
3. What got stuck, with the root cause rather than the symptoms.
4. Three decisions we'd make differently with hindsight.
5. What changes on the next project, who owns it, and by when.
6. How to confirm the changes actually happened (a check in a month).
Rules: no blaming people, focus on process.
Output: an agenda plus a results doc ready to fill in.`
}
);

/* دفعة تالتة: 4 برومبتات */
window.PROMPTS.push(
{
  "id": "work-status-template",
  "section": "work",
  "title_ar": "قالب تقرير حالة",
  "title_en": "A status report template",
  "desc_ar": "تقرير حالة في 8 سطور: إيه اللي خلص، اللي جاي، والعوائق.",
  "desc_en": "An eight-line status: done, next, blockers.",
  "tags_ar": [
    "تقرير",
    "مشروع",
    "إدارة",
    "تواصل"
  ],
  "tags_en": [
    "status",
    "project",
    "management",
    "communication"
  ],
  "ar": "اعملي قالب تقرير حالة أسبوعي لمشروع [المشروع] لمدير [الوصف].\nالأقسام:\n1. سطر واحد للخلاصة (هل المشروع في المسار؟).\n2. إيه اللي خلص الأسبوع ده (3 نقاط بنتيجة).\n3. إيه اللي جاي الأسبوع الجاي (3 نقاط بموعد).\n4. عوائق ومحتاج قرار مين.\n5. أرقام (تقدم، تأخير، تكلفة).\n6. حاجة واحدة محتاج مساعدتك فيها.\nالطول: أقصى 8 سطور. ممنوع: سرد لكل اللي عملته.",
  "en": "Give me a weekly status template for [PROJECT] going to a [ROLE] manager.\nSections:\n1. One-line summary (is the project on track?).\n2. What shipped this week (three points with a result).\n3. What's next week (three points with a date).\n4. Blockers and whose decision is needed.\n5. Numbers (progress, slippage, cost).\n6. One thing I need help with.\nLength: eight lines max. Forbidden: listing everything you did."
},
{
  "id": "work-stakeholder-map",
  "section": "work",
  "title_ar": "خريطة أصحاب المصلحة",
  "title_en": "A stakeholder map",
  "desc_ar": "مين بيأثر ومين بيتأثر، ومين محتاج إيه منك.",
  "desc_en": "Who influences, who is affected, and what each needs from you.",
  "tags_ar": [
    "أصحاب المصلحة",
    "مشروع",
    "تواصل",
    "إدارة"
  ],
  "tags_en": [
    "stakeholders",
    "project",
    "communication",
    "management"
  ],
  "ar": "عندي مشروع [المشروع] والأشخاص المتورطين: [قائمة].\nاعملي خريطة:\n1. لكل شخص: دوره، تأثيره (عالي/متوسط/منخفض)، واهتمامه (عالي/منخفض).\n2. إزاي أتواصل مع كل نوع (محتوى، تكرار، قناة).\n3. مين ممكن يعطّل ومين لازم يكون مبسوط.\n4. إيه اللي كل شخص محتاج يعرفه ومش مهتم بيه.\n5. رسالة أولى لكل شخص من أصحاب التأثير العالي.\nممنوع: توصيات عامة زي «تواصل بانتظام».",
  "en": "I have a project [PROJECT] and these people involved: [LIST].\nBuild a map:\n1. Per person: role, influence (high/medium/low), interest (high/low).\n2. How to communicate with each type (content, frequency, channel).\n3. Who can block it and who must stay satisfied.\n4. What each person needs to know and doesn't care about.\n5. A first message for each high-influence person.\nForbidden: generic advice like \"communicate regularly\"."
},
{
  "id": "work-conflict",
  "section": "work",
  "title_ar": "التعامل مع خلاف بين زميلين",
  "title_en": "Handling a clash between two colleagues",
  "desc_ar": "خطوات هادية لخلاف شغل بدون ما تاخد صف.",
  "desc_en": "Calm steps for a work conflict without taking a side.",
  "tags_ar": [
    "خلاف",
    "فريق",
    "تواصل",
    "إدارة"
  ],
  "tags_en": [
    "conflict",
    "team",
    "communication",
    "management"
  ],
  "ar": "عندي خلاف بين [شخص أ] و[شخص ب] حوالين [الموضوع].\nاعملي خطة تدخل:\n1. إيه اللي أفهمه قبل ما أتكلم مع أي حد.\n2. أسئلة أطرحها على كل واحد لوحده (بدون لوم).\n3. إزاي أفصل المشكلة عن الأشخاص.\n4. صيغة اجتماع مشترك: قواعد، ترتيب كلام، قرار.\n5. حلول ممكنة وطريقة اختيار.\n6. إيه اللي أكتبه بعد الاجتماع.\n7. إمتى أرفعها للمدير.\nممنوع: تحكيم سريع، أو نقل كلام من طرف للتاني.",
  "en": "I have a conflict between [PERSON A] and [PERSON B] about [TOPIC].\nPlan my intervention:\n1. What to understand before speaking to anyone.\n2. Questions to ask each privately (no blame).\n3. How to separate the problem from the people.\n4. A joint meeting format: rules, speaking order, decision.\n5. Possible solutions and how to choose.\n6. What to write down after the meeting.\n7. When to escalate to a manager.\nForbidden: quick judgment, or carrying words between the two."
},
{
  "id": "work-time-audit",
  "section": "work",
  "title_ar": "تحليل وقتك أسبوع",
  "title_en": "Auditing your week",
  "desc_ar": "تشوف وقتك راح فين، وإيه اللي يتشال أو يتفوض.",
  "desc_en": "See where your week went and what to cut or delegate.",
  "tags_ar": [
    "وقت",
    "إنتاجية",
    "تفويض",
    "إدارة"
  ],
  "tags_en": [
    "time",
    "productivity",
    "delegation",
    "management"
  ],
  "ar": "ده سجل أسبوعي لوقتي: [الصق: مهمة - مدة - نوع].\nحلّله:\n1. توزيع الوقت على أنواع العمل (تنفيذ، تواصل، اجتماعات، إداري).\n2. أعلى 3 مصادر هدر.\n3. مهام متكررة تصلح لأتمتة أو قالب.\n4. مهام تتفوض ومين ينفع.\n5. إيه اللي يستاهل وقتي فعلًا.\n6. خطة أسبوع جاي: 3 تغييرات بس.\nممنوع: نصايح إنتاجية عامة.",
  "en": "Here's a week of my time: [PASTE: task, duration, type].\nAnalyze it:\n1. Time split by work type (execution, communication, meetings, admin).\n2. The top three sources of waste.\n3. Recurring tasks that fit a template or automation.\n4. Tasks to delegate and to whom.\n5. What actually deserves my time.\n6. Next week's plan: three changes only.\nForbidden: generic productivity advice."
}
,
{
  "id": "work-leave-request",
  "section": "work",
  "title_ar": "طلب إجازة أو إذن",
  "title_en": "Leave or time-off request",
  "desc_ar": "طلب إجازة مكتوب صح: مواعيد، تسليم الشغل، ومين هيغطي.",
  "desc_en": "A well-written leave request: dates, handover, and who covers.",
  "tags_ar": ["إجازة",
    "طلب",
    "مدير",
    "تسليم"],
  "tags_en": ["leave",
    "request",
    "manager",
    "handover"],
  "ar": "عايز أطلب [إجازة / إذن نص يوم / إجازة اضطرارية] من [التاريخ] لـ[التاريخ]، والسبب [عائلي / طبي / سفر / ظرف] — وقول لو مش عايز تذكر السبب.\nالشغل اللي مفتوح عندي وقتها: [المهام]، وفريقي [الأسماء / مفيش فريق].\nاكتب لي:\n1. رسالة طلب قصيرة (4 سطور): المدة بالتواريخ، نوع الإجازة (مدفوعة / من رصيدي)، وإن الشغل مش هيتأثر — من غير تفاصيل شخصية زيادة لو مش عايز.\n2. خطة تسليم: إيه اللي هخلصه قبل الإجازة، إيه اللي مينفعش يستنى، ومين هيغطي كل حاجة.\n3. رسالة تذكير قبل الموعد بأسبوع لو محتاج موافقة رسمية.\n4. رد مهذب لو الرفض جه أو التأجيل مطلوب، مع بديل مقترح (تواريخ تانية أو تغطية جزئية).\n5. سطرين لزملاء الفريق بيقولوا إزاي يتواصلوا معاك في الطوارئ.\nشكل المخرجات: [الطلب] + [خطة التسليم] + [التذكير] + [رد على الرفض] + [رسالة الفريق].\nممنوع: تبرير طويل، أو كلام زي «أرجو التكرم بالموافقة» بلغة قديمة، أو سيب الشغل من غير تسليم.",
  "en": "I want to request [ANNUAL LEAVE / A HALF DAY / EMERGENCY LEAVE] from [DATE] to [DATE]. Reason: [FAMILY / MEDICAL / TRAVEL / PERSONAL], and say whether I prefer not to state it.\nOpen work at that time: [TASKS]. My team: [NAMES OR NONE].\nWrite me:\n1. A short request (four lines): dates, leave type (paid or from my balance), and that work will not be affected, without extra personal detail if I do not want to share it.\n2. A handover plan: what I finish before leaving, what cannot wait, and who covers each item.\n3. A reminder message a week ahead if formal approval is needed.\n4. A polite reply if it is refused or needs rescheduling, with an alternative (other dates or partial cover).\n5. Two lines for the team on how to reach me in a real emergency.\nOutput shape: [REQUEST] + [HANDOVER] + [REMINDER] + [IF REFUSED] + [TEAM MESSAGE].\nForbidden: long justification, old-fashioned formal pleading, or leaving work with no handover."
}
);
