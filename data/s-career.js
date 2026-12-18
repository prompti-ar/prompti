/* قسم: career */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "career-cv-from-scratch",
  section: "career",
  title_ar: "سيرة ذاتية من خبرتك",
  title_en: "A CV from your own experience",
  desc_ar: "يحوّل وصف شغلك لسيرة مرتبة بإنجازات.",
  desc_en: "Turns a rambling work history into an achievement-led CV.",
  tags_ar: ["سيرة", "CV", "وظيفة", "تقديم"],
  tags_en: ["cv", "resume", "job", "apply"],
  ar: `اكتب لي سيرة ذاتية من المعلومات دي:
[خبراتك: الشركات، المسميات، المدد، المهام، وأي رقم أو نتيجة].
الوظيفة المستهدفة: [المسمى]، والسوق: [البلد].
المطلوب:
1. ملخص من 3 أسطر يقول مين أنا وإيه أقوى نتيجة عندي.
2. الخبرات بترتيب من الأحدث، ولكل وظيفة: سطر مسؤولية + 2 إنجاز بأرقام.
3. المهارات مقسمة: تقنية، وأدوات، وشخصية (3 لكل نوع كحد أقصى).
4. التعليم والشهادات في نهاية الصفحة.
القواعد: صفحة واحدة، ممنوع "مسؤول عن" بدون نتيجة، وممنوع أي معلومة مش موجودة في اللي كتبته. لو رقم ناقص، حط مكانه [رقم] وأشر عليه.
في النهاية: قائمة الأرقام اللي محتاج أحسبها قبل الإرسال.`,
  en: `Write my CV from this information:
[YOUR EXPERIENCE: companies, titles, durations, duties, and any numbers or results].
Target role: [TITLE], market: [COUNTRY].
Deliver:
1. A three-line summary: who I am and my strongest result.
2. Experience newest first; for each role, one responsibility line plus 2 achievements with numbers.
3. Skills split into technical, tools, and interpersonal (3 max each).
4. Education and certificates at the end of the page.
Rules: one page, no "responsible for" without an outcome, and nothing that is not in what I wrote. If a number is missing, put [number] and flag it.
Finally: the list of numbers I need to work out before sending.`
},
{
  id: "career-cv-tailor",
  section: "career",
  title_ar: "تخصيص السيرة للوظيفة",
  title_en: "Tailor a CV to the job",
  desc_ar: "يعدّل الترتيب والكلمات على إعلان الوظيفة.",
  desc_en: "Reorders and rewords for the job ad.",
  tags_ar: ["سيرة", "وظيفة", "إعلان", "تخصيص"],
  tags_en: ["cv", "job ad", "tailor", "apply"],
  ar: `دي سيرتي الحالية:
[الصق السيرة].
وده إعلان الوظيفة:
[الصق الإعلان].
عدّل السيرة للوظيفة دي:
1. استخرج من الإعلان أهم 6 متطلبات، ورتبهم حسب تكرارهم وأهميتهم.
2. قابل كل متطلب بدليل من سيرتي، وحدد الناقص صريح.
3. أعد ترتيب الإنجازات بحيث الأقرب للمتطلبات يظهر الأول.
4. اقترح تعديل الكلمات: استبدل كلماتي العامة بمصطلحات الإعلان لو المعنى واحد فعلاً.
5. إيه اللي يتشال من السيرة لأنه مش مهم للوظيفة دي.
6. لو فيه فجوة كبيرة، قول إن التقديم عليها احتمال نجاحه ضعيف وليه.
القواعد: ممنوع تخترع خبرة، وممنوع تغيّر التواريخ.`,
  en: `This is my current CV:
[PASTE CV].
This is the job ad:
[PASTE AD].
Tailor the CV to this role:
1. Extract the top 6 requirements from the ad, ranked by frequency and importance.
2. Match each with evidence from my CV, and state plainly what is missing.
3. Reorder achievements so the closest to the requirements appear first.
4. Suggest wording changes: swap my generic words for the ad's terms only where the meaning truly matches.
5. What to cut because it does not matter for this job.
6. If there is a big gap, say the odds of success are weak and why.
Rules: never invent experience, and never change dates.`
},
{
  id: "career-cover-letter",
  section: "career",
  title_ar: "رسالة تغطية قصيرة",
  title_en: "A short cover letter",
  desc_ar: "نصف صفحة تقول ليه أنا وليه هم.",
  desc_en: "Half a page on why me and why them.",
  tags_ar: ["تغطية", "وظيفة", "رسالة", "تقديم"],
  tags_en: ["cover letter", "job", "letter", "apply"],
  ar: `اكتب رسالة تغطية لوظيفة [المسمى] في [الشركة]، والخبرة [خبرتك].
البنية في 4 فقرات قصيرة:
1. الوظيفة والسبب المحدد اللي خلاني أقدم عليها (حاجة عن الشركة، مش مجاملة).
2. إنجاز واحد قريب من احتياجهم، بالرقم والطريقة.
3. إزاي هساعد في أول 90 يوم: نقطتين محددتين.
4. خاتمة بسطرين: جاهز للأسئلة، وشكر مختصر.
القواعد: 250 كلمة كحد أقصى، ممنوع "أنا شخص شغوف" و"أرى أن خبراتي تتوافق"، وممنوع تكرار السيرة.
في النهاية: نسخة 120 كلمة لو الإيميل بيطلب مختصر.`,
  en: `Write a cover letter for [TITLE] at [COMPANY], with my experience: [YOUR BACKGROUND].
Four short paragraphs:
1. The role and the specific reason I am applying (something about them, not flattery).
2. One achievement close to their need, with the number and the method.
3. How I help in the first 90 days: two concrete points.
4. Two-line close: ready for questions, brief thanks.
Rules: 250 words max, no "passionate" and no "I believe my experience aligns", and do not repeat the CV.
Finally: a 120-word version if the email asks for brevity.`
},
{
  id: "career-interview-questions",
  section: "career",
  title_ar: "أسئلة المقابلة المتوقعة",
  title_en: "Likely interview questions",
  desc_ar: "أسئلة متوقعة بمستويات، وهيكل إجابة لكل واحد.",
  desc_en: "Expected questions with an answer structure for each.",
  tags_ar: ["مقابلة", "أسئلة", "تحضير", "وظيفة"],
  tags_en: ["interview", "questions", "prep", "job"],
  ar: `عندي مقابلة على وظيفة [المسمى] في [الشركة]، وخبرتي [خبرتك].
اعطني:
1. عشر أسئلة متوقعة: أربعة عامة، أربعة تقنية أو تخصصية، واثنين عن السلوك.
2. لكل سؤال: إيه اللي بيدور عليه المحاور فعلاً، وهيكل إجابة من 3 نقاط، ومثال من خبرتي لو ينفع.
3. ثلاثة أسئلة صعبة قد يسألها لو ضغطوا، وإزاي أجاوب بصدق من غير ما أبان ضعيف.
4. سؤال الراتب والتوقيت: إزاي أجاوب «الراتب المتوقع» و«إمتى تقدر تبدأ» من غير رقم مخترع ومن غير التزام بتاريخ مش مضمون.
5. الأسئلة اللي محتاج أجهز لها رقم أو مثال قبل المقابلة.
القواعد: ممنوع إجابات جاهزة طويلة، وكل إجابة 30 ثانية كحد أقصى.`,
  en: `I have an interview for [TITLE] at [COMPANY], with my background: [YOUR EXPERIENCE].
Give me:
1. Ten likely questions: four general, four technical, and two behavioral.
2. For each: what the interviewer is really probing, a 3-point answer structure, and an example from my experience if it fits.
3. Three harder follow-ups if they push, and how to answer honestly without sounding weak.
4. The salary and timing questions: how to answer "expected salary" and "when can you start" without inventing a number or committing to a date I cannot hold.
5. The questions I need a number or an example ready for.
Rules: no long memorized answers, and 30 seconds max per answer.`
},
{
  id: "career-mock-interview",
  section: "career",
  title_ar: "مقابلة تدريبية تفاعلية",
  title_en: "A live mock interview",
  desc_ar: "مقابلة حقيقية سؤالاً بسؤال، وتقييم بعد كل جواب.",
  desc_en: "A real interview, one question at a time, scored as you go.",
  tags_ar: ["مقابلة", "تدريب", "تفاعل", "تقييم"],
  tags_en: ["mock interview", "practice", "feedback", "evaluation"],
  ar: `خد دور المحاوِر في مقابلة لوظيفة [المسمى] في [المجال].
قواعدك:
1. اسأل سؤالاً واحداً في كل رسالة، واستنى جوابي، ومتسألش سؤالين مع بعض.
2. بعد كل جواب: قيّمه في ثلاثة أسطر (اللي نجح، اللي نقص، وإزاي يتقال أحسن).
3. اسأل أسئلة متابعة زي محاور حقيقي لو الجواب كان عام.
4. متجاملنيش: الجواب الضعيف قول إنه ضعيف واذكر السبب.
5. بعد 6 أسئلة: تقييم عام، أقوى جوابين، أضعف جوابين، وثلاث نقاط أتدرب عليها.
الوظيفة: [المسمى]. الشركة ومجالها: [الشركة]. مستواي: [مستوى].
ابدأ بالسؤال الأول، ومن غير مقدمة.`,
  en: `Be my interviewer for a [TITLE] role in [FIELD].
Your rules:
1. Ask one question per message, wait for my answer, never two at once.
2. After each answer: score it in three lines (what worked, what was missing, how to say it better).
3. Ask follow-ups the way a real interviewer would if the answer was vague.
4. No flattery: if an answer is weak, say it is weak and why.
5. After 6 questions: an overall assessment, my two strongest answers, my two weakest, and three things to practice.
Role: [TITLE]. Company and field: [COMPANY]. My level: [LEVEL].
Start with the first question, no introduction.`
},
{
  id: "career-tell-me-about-yourself",
  section: "career",
  title_ar: "إجابة «حدثني عن نفسك»",
  title_en: "Answering 'tell me about yourself'",
  desc_ar: "90 ثانية تربط ماضيك بالوظيفة، مش سرد سيرتك.",
  desc_en: "90 seconds linking your past to the job, not reciting your CV.",
  tags_ar: ["مقابلة", "تقديم نفسك", "سؤال", "تحضير"],
  tags_en: ["interview", "self intro", "answer", "prep"],
  ar: `اكتب إجابتي على "حدثني عن نفسك" لوظيفة [المسمى].
معلوماتي: [خبرتك الحالية، أهم إنجاز، سبب اهتمامك بالوظيفة].
البنية في 90 ثانية:
1. أنا مين دلوقتي في جملة (الدور وسنوات الخبرة).
2. إنجاز واحد بأرقام يوضح أقوى ما عندي.
3. الجملة اللي تربط ده بالوظيفة دي تحديداً.
4. ليه أنا هنا الآن (سبب إيجابي، مش "أبحث عن فرصة جديدة").
القواعد: ممنوع تحكي تاريخك كله، ممنوع كلام عن طموحات بعيدة عن الدور، والطول 150 كلمة كحد أقصى.
اعطني 3 نسخ: محافظة، متوسطة، وجسورة. وقول أي واحدة تناسب مقابلة أولى وأي واحدة تناسب مقابلة مع مدير مباشر.
مثال على الشكل: «أنا محاسب بخبرة 6 سنين في القطاع الطبي، وأكبر إنجاز عندي إني قفلت الحسابات الشهرية في 3 أيام بدل 7. اللي جابني هنا إن الشركة بتفتح فرع جديد، وعايز أكون مسؤول عن إعداد حساباته». غيّر التفاصيل حسب معلوماتك.`,
  en: `Write my answer to "tell me about yourself" for [TITLE].
My details: [CURRENT ROLE, TOP ACHIEVEMENT, WHY THIS JOB INTERESTS ME].
Structure in 90 seconds:
1. Who I am now in one sentence (role and years).
2. One achievement with numbers showing my strongest ability.
3. The sentence linking that to this specific job.
4. Why I am here now (a positive reason, not "looking for a new opportunity").
Rules: do not narrate your whole history, no ambitions unrelated to the role, and 150 words max.
Give me three versions: conservative, balanced, and bold. Say which suits a first interview and which suits a hiring manager.
Example of the shape: 'I am an accountant with six years in healthcare, and my biggest result is closing the monthly books in three days instead of seven. What brings me here is the new branch the company is opening, and I want to own setting up its accounts.' Adapt the details to your own.`
},
{
  id: "career-salary",
  section: "career",
  title_ar: "تفاوض على الراتب",
  title_en: "Salary negotiation",
  desc_ar: "أرقام وحدود وجملة تفاوض واحدة محترمة.",
  desc_en: "Numbers, limits, and one respectful negotiating line.",
  tags_ar: ["راتب", "تفاوض", "عرض", "وظيفة"],
  tags_en: ["salary", "negotiation", "offer", "job"],
  ar: `عندي عرض براتب [العرض] لوظيفة [المسمى] في [السوق]، وتوقعي للسوق [النطاق].
معلوماتي: سنوات الخبرة، أقوى إنجاز، وأي عرض منافس.
جهّز لي:
1. رقم الطلب الأول، والحد الأدنى المقبول، ونطاق مبرر بالأرقام.
2. جملة تفاوض واحدة (سطرين) تبدأ بالحماس وتنتهي برقم واضح.
3. ثلاث إجابات على "ده سقف الميزانية".
4. بدائل غير مالية لو الرقم ثابت: تدريب، مرونة، مراجعة بعد 6 شهور.
5. ما لا أقوله: مقارنة بزملاء، تهديد بعرض تاني مش موجود، أو رقم من غير أساس.
القواعد: ممنوع أرقام مخترعة، ولو معلوماتي مش كفاية قول إيه اللي محتاج أعرفه.`,
  en: `I have an offer at [OFFER] for [TITLE] in [MARKET], and my market expectation is [RANGE].
My details: years of experience, top achievement, any competing offer.
Prepare:
1. My opening ask, my walk-away number, and a justified range with numbers.
2. One negotiating sentence (two lines) that opens with enthusiasm and ends with a clear number.
3. Three answers to "that is the budget ceiling".
4. Non-cash alternatives if the number is fixed: training, flexibility, a review in six months.
5. What not to say: comparing to colleagues, threatening with a non-existent offer, or naming a number with no basis.
Rules: no invented figures; if my information is thin, say what I need to find out.`
},
{
  id: "career-linkedin",
  section: "career",
  title_ar: "نبذة لينكدإن (About)",
  title_en: "Your LinkedIn About section",
  desc_ar: "نبذة 4 فقرات وكلمات مفتاحية، والفرق بينها وبين العنوان.",
  desc_en: "A four-paragraph About, the keywords inside it, and how it differs from the headline.",
  tags_ar: ["لينكدإن", "بروفايل", "وظيفة", "شبكة"],
  tags_en: ["linkedin", "profile", "job", "network"],
  ar: `حسّن نبذة لينكدإن (About) بتاعتي.
الحالي: [الصق النبذة].
الهدف: [وظيفة معينة / عملاء / ظهور كخبير]، والسوق [البلد].
اعطني:
1. سطر أول يشد لوحده قبل «شوف المزيد»، ونسختين بديلتين ليه.
2. نبذة من 4 فقرات قصيرة: مين أنا، إيه بعمله، أقوى إنجاز، وإيه اللي بيدور عليه.
3. خمس كلمات مفتاحية تتحط جوه النبذة، وقولي في أي جملة بالظبط.
4. ثلاث منشورات أولى أبدأ بيها بعد ما أعدّل النبذة.
5. إيه اللي يتشال من النبذة القديمة، وليه.
القواعد: ممنوع "شغوف" و"قائد"، وممنوع حشو كلمات مفتاحية، وكل جملة لازم تكون صادقة وممكن الدفاع عنها في مقابلة.
العنوان (headline) له برومبت لوحده: «عنوان لينكدإن».`,
  en: `Improve my LinkedIn About section.
Current: [PASTE ABOUT].
Goal: [A SPECIFIC ROLE / CLIENTS / EXPERT VISIBILITY], market: [COUNTRY].
Give me:
1. A first line that earns the "see more" click, plus two alternatives.
2. A four-paragraph About: who I am, what I do, strongest achievement, what I am looking for.
3. Five keywords to place inside the About, and the exact sentence each one sits in.
4. Three starter posts to publish after the rewrite.
5. What to cut from the old About, and why.
Rules: no "passionate" or "visionary", no keyword stuffing, and every line must be honest and defensible in an interview.
The headline has its own prompt: «Your LinkedIn headline».`
},
{
  id: "career-resignation",
  section: "career",
  title_ar: "استقالة محترمة",
  title_en: "Resign with dignity",
  desc_ar: "خطاب قصير وتسليم مرتب بدون حرق جسور.",
  desc_en: "A short letter and a clean handover, no bridges burned.",
  tags_ar: ["استقالة", "عمل", "خطاب", "تسليم"],
  tags_en: ["resignation", "work", "letter", "handover"],
  ar: `محتاج أقدم استقالتي من [الشركة]، وآخر يوم [التاريخ]، والسبب الحقيقي [السبب].
اكتب:
1. خطاب استقالة من 5 أسطر: القرار، تاريخ آخر يوم، شكر محدد (لحاجة حقيقية)، واستعداد للتسليم.
2. رسالة قصيرة للمدير المباشر على واتساب قبل الإيميل.
3. خطة تسليم في 6 نقاط: الملفات، المسؤوليات، الأشخاص اللي يتسلموا، والحالة.
4. صياغة لو سألوني "ليه ماشي": إجابة صادقة ومحترمة بدون تفاصيل تضر.
5. ما لا أكتبه أبداً: شكوى، أسماء، أو نقد في وثيقة رسمية.
القواعد: النبرة محترفة، وممنوع أي التزام بتاريخ أو مدة مش مذكور في عقدي (أشر للمراجعة).`,
  en: `I need to resign from [COMPANY], last day [DATE], real reason [REASON].
Write:
1. A five-line resignation letter: the decision, last day, specific thanks (something real), and readiness to hand over.
2. A short WhatsApp note to my manager before the email.
3. A six-point handover plan: files, responsibilities, who receives what, and status.
4. Wording for when they ask "why are you leaving": honest and respectful without damaging detail.
5. What never goes in writing: complaints, names, or criticism in an official document.
Rules: professional tone, and no commitment to a notice period that is not in my contract (flag it for review).`
},
{
  id: "career-reference",
  section: "career",
  title_ar: "طلب توصية على لينكدإن",
  title_en: "Ask for a LinkedIn recommendation",
  desc_ar: "رسالة قصيرة لتوصية على لينكدإن، يرد عليها المشغول في دقيقتين.",
  desc_en: "A short ask for a LinkedIn recommendation a busy person can answer in two minutes.",
  tags_ar: ["توصية", "مرجع", "شبكة", "طلب"],
  tags_en: ["reference", "recommendation", "network", "ask"],
  ar: `محتاج أطلب توصية على لينكدإن من [الشخص ودوره]، وأنا بقدم على [الهدف].
اكتب رسالة طلب:
1. افتتاحية تذكّر بالسياق في سطر (إمتى واشتغلنا إزاي).
2. الطلب محدد: توصية على لينكدإن في 3 أسطر، وفي إيه بالتحديد (مش «شكرًا على مجهودك»).
3. ثلاث نقاط أسهّل عليه: مشروع معين، نتيجة، وسلوك.
4. مهلة واضحة، وتأكيد إن الرفض مفهوم.
5. طريقة تسهيل الرد: صيغة جاهزة يعدلها، أو 3 أسئلة يجاوب عليها.
القواعد: 130 كلمة كحد أقصى، بدون مبالغة في المجاملة، وبدون إحراج لو مش قريب منه.
في النهاية: رسالة شكر بعد ما يرد، ورسالة تذكير مهذبة بعد 5 أيام.
لو محتاج توصية مكتوبة مفصلة لمنحة أو دراسة، ده برومبت تاني: «طلب توصية من مدير أو دكتور».`,
  en: `I need to ask [PERSON AND ROLE] for a LinkedIn recommendation, and I am applying for [PURPOSE].
Write the request message:
1. An opening line recalling the context (when and how we worked together).
2. A specific ask: a three-line LinkedIn recommendation covering what exactly (not "thanks for your effort").
3. Three points that make it easy: a specific project, a result, and a behavior.
4. A clear deadline, and acknowledgment that declining is fine.
5. A way to make replying easy: a template they can edit, or three questions they answer.
Rules: 130 words max, no over-the-top flattery, and no awkwardness if we are not close.
Finally: a thank-you message after they reply, and a polite reminder after five days.
If you need a longer written recommendation for a scholarship or a degree, that is a different prompt: «Asking for a recommendation».`
},
{
  id: "career-first-30-days",
  section: "career",
  title_ar: "أول 30 يوم في وظيفة جديدة",
  title_en: "Your first 30 days in a new job",
  desc_ar: "خطة تثبت بيها نفسك من غير ما تتصادم.",
  desc_en: "A plan to prove yourself without stepping on toes.",
  tags_ar: ["وظيفة", "بداية", "خطة", "اندماج"],
  tags_en: ["new job", "onboarding", "plan", "first month"],
  ar: `هبدأ وظيفة جديدة كـ[المسمى] في [نوع الشركة]، ومحتاج خطة أول 30 يوم.
اعطني:
1. الأسبوع الأول: إيه اللي أتعلمه، مين أقابل، وإيه اللي مغيروش.
2. الأسبوع الثاني: أفهم إزاي القرارات بتتاخد فعلاً، وأسأل مين.
3. الأسبوع الثالث: أنفذ مهمة صغيرة كاملة لوحدي، وأعرض النتيجة.
4. الأسبوع الرابع: أقترح تحسيناً واحداً مبني على ملاحظة، وأعرضه بطريقة محترمة.
5. ثلاثة أشياء ممنوع أعملها في أول شهر (تغيير طريقة شغل، نقد علني، وعود كبيرة).
6. خمسة أسئلة أسألها لمديري في أول أسبوع.
7. علامات إنني ماشي صح، وعلامات إنني محتاج أعدل اتجاهي.
القواعد: كل بند قابل للتنفيذ، وبدون كلام عن "ترك انطباع".`,
  en: `I start a new job as [TITLE] at [COMPANY TYPE] and need a first-30-days plan.
Give me:
1. Week one: what to learn, who to meet, and what not to change.
2. Week two: how decisions actually get made, and who to ask.
3. Week three: complete one small task alone and present the result.
4. Week four: propose one improvement based on an observation, framed respectfully.
5. Three things never to do in month one (change how work is done, criticize publicly, make big promises).
6. Five questions to ask my manager in week one.
7. Signs I am on track, and signs I need to adjust.
Rules: every item actionable, and nothing about "making an impression".`
},
{
  id: "career-star-bullets",
  section: "career",
  title_ar: "تحويل شغلك لإنجازات قابلة للقياس",
  title_en: "Turn duties into measurable achievements",
  desc_ar: "من «كنت مسؤول عن» لسطر فيه نتيجة ورقم.",
  desc_en: "From 'responsible for' to a line with a result and a number.",
  tags_ar: ["إنجازات", "سيرة", "أرقام", "STAR"],
  tags_en: ["achievements", "cv", "metrics", "star"],
  ar: `دي مهامي في شغلي:
[قائمة المهام أو الوصف الوظيفي].
حوّل كل مهمة لسطر إنجاز:
1. ابدأ بفعل قوي (بنيت، خفّضت، أطلقت، نظّمت).
2. حدد النتيجة، وبعدها الرقم أو الأثر.
3. لو الرقم مش متاح، اكتب [رقم] وأشر إنه محتاج حساب، واقترح إزاي أحسبه.
4. الطول: سطر واحد، 20 كلمة كحد أقصى.
5. لكل سطر: الطريقة اللي أقيس بيها الأثر لو مش موجود.
في النهاية: أهم 5 إنجازات للوظيفة المستهدفة [المسمى]، وأي مهمة مالهاش إنجاز واضح وإزاي أعالجها.
القواعد: ممنوع مبالغة، وممنوع نسبة إنجاز لفريق كله لوحدي.
مثال: «كنت مسؤول عن متابعة العملاء» تبقى «تابعت 120 عميل في الشهر، وقلّلت الشكاوى المتكررة 30% في 4 شهور».`,
  en: `These are my duties:
[LIST DUTIES OR JOB DESCRIPTION].
Turn each into an achievement line:
1. Start with a strong verb (built, cut, launched, organized).
2. State the result, then the number or impact.
3. If a number is unavailable, write [number], flag that it needs calculating, and suggest how.
4. Length: one line, 20 words max.
5. For each line, how I would measure the impact if it is not tracked.
Finally: the top 5 achievements for the target role [TITLE], and any duty with no clear achievement and how to handle it.
Rules: no exaggeration, and never claim a team result alone.
Example: "responsible for following up with customers" becomes "followed up with 120 customers a month and cut repeat complaints by 30% in four months".`
},
{
  "id": "career-portfolio",
  "section": "career",
  "title_ar": "بورتفوليو يعرض شغلك صح",
  "title_en": "A portfolio that shows the work",
  "desc_ar": "3 مشاريع بس، كل واحد بفكرة وقرار ونتيجة.",
  "desc_en": "Three projects only, each with the thinking, the decision, the result.",
  "tags_ar": [
    "بورتفوليو",
    "أعمال",
    "مشاريع",
    "تقديم"
  ],
  "tags_en": [
    "portfolio",
    "work",
    "projects",
    "showcase"
  ],
  "ar": "عايز أعمل بورتفوليو لشغلي كـ[المجال]، ومشاريعي: [اكتب 5–8 مشاريع في سطر لكل واحد].\n1. الاختيار: اختار 3 مشاريع بس، وقولي ليه دول، وإيه اللي يخليهم يبينوا مهارتك أحسن من غيرهم.\n2. لكل مشروع: المشكلة، دوري بالظبط (أنا عملت إيه ومن عمل إيه تاني)، القرار الصعب اللي اتاخد وليه، والنتيجة برقم أو أثر واضح.\n3. الشكل: إيه اللي يظهر في أول شاشة، وكام صورة أو نموذج، وإيه اللي يتشال (العمليات الطويلة، اللقطات اللي مش بتضيف).\n4. الترتيب: أنهي مشروع أول وليه، والترتيب بيعمل إيه في انطباع الزائر.\n5. السرية: لو شغل تحت اتفاقية سرية، إزاي تعرضه (نموذج بدون بيانات، وصف الطريقة بدون العميل، أو رقم النتيجة بس).\n6. الصفحة الشخصية: نبذة في 3 أسطر، وإيه اللي يعمله الزائر بعد ما يشوف الشغل.\nالإخراج: هيكل البورتفوليو + نص كل مشروع + قائمة الصور المطلوبة + نسخة PDF من صفحتين.",
  "en": "I want a portfolio for my work as [FIELD]. My projects: [LIST 5–8, ONE LINE EACH].\n1. Selection: pick three only, and say why those, and what makes them show your skill better than the rest.\n2. Per project: the problem, my exact role (what I did and what others did), the hard decision and why, and the result as a number or clear effect.\n3. Form: what appears on the first screen, how many images or mockups, and what to cut (long process shots, images that add nothing).\n4. Order: which project goes first and why, and what the order does to the visitor's impression.\n5. Confidentiality: for work under an NDA, how to show it (a mockup without data, the method without the client, or the result number only).\n6. About: a three-line bio, and what the visitor should do after seeing the work.\nOutput: the portfolio structure, the text for each project, the image list, and a two-page PDF version."
},
{
  "id": "career-cv-gap",
  "section": "career",
  "title_ar": "شرح فجوة في السيرة",
  "title_en": "Explain a gap in your CV",
  "desc_ar": "فجوة سنتين أو تغيير مجال، بصياغة صادقة وقصيرة.",
  "desc_en": "A two-year gap or a field change, worded honestly and briefly.",
  "tags_ar": [
    "سيرة",
    "فجوة",
    "مقابلة",
    "شرح"
  ],
  "tags_en": [
    "cv",
    "gap",
    "interview",
    "explain"
  ],
  "ar": "عندي فجوة في السيرة [المدة] بسبب [السبب: دراسة / رعاية أسرة / صحة / بحث عن عمل / سفر / مشروع خاص]، والدور اللي بقدم عليه [الدور].\n1. الصياغة في السيرة: هل تتكتب ولا تتسيب؟ لو تتكتب، إزاي في سطر واحد بدون شرح زيادة.\n2. الإجابة في المقابلة: 3 صيغ مختلفة (مباشرة، مختصرة، مفصلة) وكل واحدة في 30–45 ثانية.\n3. التحويل: إزاي تربط الفترة دي بحاجة إيجابية حقيقية (مهارة اتعلمتها، مشروع، تنظيم وقت) بدون تلفيق.\n4. السؤال المتوقع بعدها: «طب إزاي هتتعامل لو حصل تاني؟» وإجابته.\n5. اللي تتجنبه: الاعتذار الزيادة، الشرح الطويل، الكذب، والتقليل من الفترة.\n6. الدوران: إزاي ترجع تركيز المحادثة على شغلك الحالي خلال جملة واحدة.\nالإخراج: السطر في السيرة + الصيغ الثلاث + الرد على السؤال المتوقع + 3 جمل ممنوعة.",
  "en": "I have a [DURATION] gap in my CV because of [REASON: STUDY / FAMILY CARE / HEALTH / JOB SEARCH / TRAVEL / OWN PROJECT], and I am applying for [ROLE].\n1. On the CV: include it or not? If yes, how in one line without extra explanation.\n2. In the interview: three versions (direct, short, detailed), each 30–45 seconds.\n3. Reframe: how to connect that period to something genuinely positive (a skill, a project, better organization) without inventing anything.\n4. The follow-up question: how will you handle it if it happens again, with an answer.\n5. Avoid: over-apologizing, long explanations, lying, and diminishing the period.\n6. Redirect: how to bring the conversation back to your current work in one sentence.\nOutput: the CV line, the three versions, the answer to the follow-up, and three lines never to say."
},
{
  "id": "career-change-plan",
  "section": "career",
  "title_ar": "خطة تحول مهني",
  "title_en": "A career change plan",
  "desc_ar": "من مجال لمجال: المهارات المطلوبة، الفجوة، وأول خطوة واقعية.",
  "desc_en": "Field to field: the skills needed, the gap, and a realistic first step.",
  "tags_ar": [
    "تحول مهني",
    "خطة",
    "مهارات",
    "مسار"
  ],
  "tags_en": [
    "career change",
    "plan",
    "skills",
    "path"
  ],
  "ar": "أنا حاليًا [المجال/الدور] وعايز أتحول لـ[المجال/الدور]، وعندي [المدة] أشتغل فيها على التحول، وعندي [الوقت المتاح في الأسبوع].\n1. الفجوة: 8 مهارات مطلوبة في المجال الجديد، وقيّم كل واحدة عندي (موجودة / جزئية / ناقصة) بترتيب أهميتها.\n2. الخطة: 3 مراحل (أساسيات، تطبيق، إثبات)، كل مرحلة فيها: إيه اللي هتعمله، المخرج، ومدة.\n3. الإثبات: 3 مشاريع أو أعمال صغيرة تعملها تثبت إنك قادر، وقولي أنهي واحد يبقى أهم في السيرة.\n4. الجسر: إزاي تستخدم خبرتك القديمة كميزة في المجال الجديد (مش كحاجة تتخبى).\n5. الرفض: إزاي تتكلم عن التحول في المقابلة بدون ما تبان مش متأكد.\n6. الواقعية: إيه اللي مش هتقدر توصله في [المدة]، وإيه اللي يخليك تعيد النظر في الخطة.\nالإخراج: خطة 12 أسبوع + قائمة المهارات والفجوة + المشاريع الثلاثة + صيغة الإجابة على «ليه غيرت مجالك؟».",
  "en": "I am currently a [CURRENT ROLE] and want to move into [TARGET ROLE]. I have [DURATION] to work on the move and [TIME PER WEEK].\n1. The gap: eight skills required in the new field, each rated (have it / partial / missing), ordered by importance.\n2. The plan: three phases (foundations, application, proof), each with what you do, the output, and the duration.\n3. Proof: three small projects or pieces of work that show you can do it, and which one matters most on the CV.\n4. The bridge: how your old experience becomes an advantage in the new field rather than something to hide.\n5. The pitch: how to talk about the change in an interview without sounding unsure.\n6. Reality: what will not be achievable in [DURATION], and what would make you rethink the plan.\nOutput: a 12-week plan, the skills and gap list, the three projects, and the answer to why did you change fields."
},
{
  "id": "career-follow-up",
  "section": "career",
  "title_ar": "متابعة بعد المقابلة لو مردوش",
  "title_en": "Following up when they go quiet",
  "desc_ar": "متابعة بعد أسبوع لو مردوش، وإغلاق الملف بذوق.",
  "desc_en": "A one-week follow-up if they go quiet, and how to close it politely.",
  "tags_ar": [
    "مقابلة",
    "متابعة",
    "إيميل",
    "وظيفة"
  ],
  "tags_en": [
    "interview",
    "follow-up",
    "email",
    "job"
  ],
  "ar": "عملت مقابلة لـ[الوظيفة] يوم [اليوم] مع [الاسم/الدور]، وبعدها [مردوش / قالوا هيردوا بعد أسبوع].\n1. الجدول: إيميل شكر خلال 24 ساعة (برومبت «إيميل شكر بعد المقابلة»)، متابعة بعد أسبوع، وإغلاق بعد 10 أيام من غير رد.\n2. المتابعة: 3 أسطر بس — تذكير بالوظيفة، إشارة لموعد الرد اللي وعدوا بيه، وسؤال واحد مباشر عن الخطوة الجاية.\n3. لو ردوا «لسه بنقرر»: إزاي ترد في سطرين وتحدد موعد متابعة جديد.\n4. الإغلاق: سطرين يحافظوا على العلاقة ويسيبوا الباب مفتوح، بدون عتاب.\n5. نسخة واتساب لو التواصل بيحصل عليه.\n6. اللي تتجنبه: الإلحاح، تبرير إجاباتك تاني، طلب قرار، وتكرار الشكر اللي بعتّه.\nمثال على المتابعة: «أهلاً، بتابع بخصوص وظيفة [الوظيفة]، وكنت فهمت إن الرد هيكون بعد أسبوع. لو لسه في مرحلة القرار، يكفيني أعرف الموعد المتوقع. شكرًا.»",
  "en": "I interviewed for [ROLE] on [DAY] with [NAME / ROLE], and since then [no reply / they said they would reply in a week].\n1. The timeline: a thank-you email within 24 hours (see the «Post-interview thank-you email» prompt), a follow-up after one week, and a close after ten days with no reply.\n2. The follow-up: three lines only - the role, the reply date they promised, and one direct question about the next step.\n3. If they say \"still deciding\": how to reply in two lines and set a new follow-up date.\n4. The close: two lines that keep the relationship open, with no reproach.\n5. A WhatsApp version if that is the channel.\n6. Avoid: nagging, re-justifying your answers, demanding a decision, and repeating the thanks you already sent.\nExample follow-up: 'Hi, following up on the [ROLE] role - I understood the decision would come in a week. If you are still deciding, just knowing the expected date is enough. Thank you.'"
},
{
  "id": "career-rejection",
  "section": "career",
  "title_ar": "الرد على رفض",
  "title_en": "Answering a rejection",
  "desc_ar": "رد بيبني علاقة ويجيب سبب مفيد، بدل الصمت أو الغضب.",
  "desc_en": "A reply that builds a relationship and gets useful feedback.",
  "tags_ar": [
    "رفض",
    "مقابلة",
    "تواصل",
    "وظيفة"
  ],
  "tags_en": [
    "rejection",
    "interview",
    "communication",
    "job"
  ],
  "ar": "اترفضت في [الوظيفة] بعد [مرحلة: الفرز / المقابلة / المرحلة الأخيرة]، والشركة [الاسم].\n1. الرد: 4 أسطر — شكر، جملة إنك لسه مهتم بالشركة، سؤال واحد عن سبب الرفض أو نصيحة للتطوير، ورغبة في التواصل مستقبلاً.\n2. السؤال الصح: إزاي تسأل عن السبب بطريقة تخليهم يجاوبوا (بدون ما يبقى فيه ضغط أو دفاع).\n3. لو ردوا بسبب واضح: إزاي تاخده كملاحظة عملية، وإيه اللي تعمله خلال 3 شهور.\n4. لو مردوش: إمتى توقف، وإيه اللي تستفيده من التجربة بدون رد.\n5. التحليل: 3 أسباب محتملة للرفض في هذه المرحلة (خبرة، توافق، سعر، توقيت)، وإزاي تفرق بينهم من غير ما تفترض الأسوأ.\n6. الاستمرار: رسالة بسيطة للبقاء على تواصل مع الشخص اللي قابلته بعد شهرين.\nالإخراج: الرد على الرفض + رسالة التواصل اللاحق + ملاحظات تستخدمها في التقديم الجاي.",
  "en": "I was rejected for [ROLE] after [SCREENING / INTERVIEW / FINAL STAGE] at [COMPANY].\n1. The reply: four lines, thanks, one line that you are still interested in the company, one question about the reason or advice, and a wish to stay in touch.\n2. The right question: how to ask for the reason so they actually answer, without pressure or defensiveness.\n3. If they give a clear reason: how to take it as practical input, and what to do about it in three months.\n4. No reply: when to stop, and what to take from the experience without one.\n5. Analysis: three likely reasons at this stage (experience, fit, price, timing), and how to tell them apart without assuming the worst.\n6. Continuity: a short note to the person you met, two months later.\nOutput: the rejection reply, the later note, and notes to use in your next application."
},
{
  "id": "career-search-plan",
  "section": "career",
  "title_ar": "خطة بحث عمل أسبوعية",
  "title_en": "A weekly job search plan",
  "desc_ar": "أرقام أسبوعية واقعية بدل التقديم العشوائي.",
  "desc_en": "Realistic weekly numbers instead of random applying.",
  "tags_ar": [
    "بحث عمل",
    "خطة",
    "تقديم",
    "شبكة"
  ],
  "tags_en": [
    "job search",
    "plan",
    "applying",
    "network"
  ],
  "ar": "باحث عن عمل في [المجال]، مستواي [المستوى]، وعندي [ساعات] في الأسبوع، ومحتاج أشتغل خلال [المدة].\nاعمل خطة أسبوعية:\n1. الأرقام: كام وظيفة أقدم عليها، كام رسالة تواصل، كام متابعة، كام ساعة تعلّم — بأرقام واقعية مش طموحة زيادة.\n2. الاختيار: 3 أنواع من الفرص (وظائف معلنة، شركات مش معلنة، عمل حر/مؤقت)، وتوزيع الوقت بينهم.\n3. الجودة: الحد الأدنى للتقديم الجيد (تخصيص السيرة، رسالة قصيرة، معرفة شخص في الشركة) — ومتحطش الكمية قبل الجودة.\n4. التتبع: جدول بسيط (الشركة، التاريخ، المرحلة، الخطوة الجاية، تاريخ المتابعة).\n5. الأيام الصعبة: إيه اللي تعمله في يوم مفيش فيه ردود (تواصل جديد، تحسين ملف، مشروع صغير).\n6. المراجعة: كل أسبوع، 3 أرقام تراجعها، وإيه اللي يتغير لو مفيش تقدم.\nالإخراج: الجدول الأسبوعي + قائمة المهام اليومية + معايير الفرص اللي تستاهل تقديم + خطة 4 أسابيع.\nمثال على صف في جدول التتبع: «شركة أ — 12 مارس — مقابلة أولى — أرسل متابعة 19 مارس».",
  "en": "I am job hunting in [FIELD] at [LEVEL], with [HOURS] a week, and I need to be working within [DURATION].\nBuild a weekly plan:\n1. Numbers: applications, outreach messages, follow-ups, learning hours, with realistic figures rather than aspirational ones.\n2. Sources: three opportunity types (posted jobs, unposted companies, freelance or temporary), and how to split time.\n3. Quality: the minimum for a good application (tailored CV, short note, a contact inside the company), and do not trade this away for volume.\n4. Tracking: a simple table (company, date, stage, next step, follow-up date).\n5. Hard days: what to do on a day with no replies (new outreach, profile improvements, a small project).\n6. Review: three numbers to check weekly, and what changes if there is no progress.\nOutput: the weekly table, daily task list, the criteria for an opportunity worth applying to, and a four-week plan.\nExample tracking row: 'Company A - 12 March - first interview - follow up on 19 March'."
},
{
  "id": "career-networking-dm",
  "section": "career",
  "title_ar": "رسالة لشخص في شركة تحبها",
  "title_en": "A message to someone at a company you like",
  "desc_ar": "رسالة تواصل قصيرة بتجيب رد، مش طلب وظيفة مباشر.",
  "desc_en": "A short message that earns a reply, not a job request.",
  "tags_ar": [
    "شبكة",
    "لينكدإن",
    "تواصل",
    "وظيفة"
  ],
  "tags_en": [
    "networking",
    "linkedin",
    "outreach",
    "job"
  ],
  "ar": "عايز أبعت رسالة لـ[الاسم]، [الدور] في [الشركة]، وأنا مهتم بـ[المجال/الوظيفة].\n1. الرسالة الأولى: 4 أسطر كحد أقصى — مين أنا في سطر، ليه بكلمه هو بالتحديد (حاجة في شغله مش كلام عام)، سؤال واحد محدد، ومفيش طلب وظيفة.\n2. السؤال: سؤال يجاوب عليه في دقيقة (عن تجربته، عن أداة بيستخدموها، عن نصيحة في مجاله) — مش «ممكن تحكيلي عن الشركة؟».\n3. لو رد: إزاي تكمل الحوار (سؤال تاني، شكر، وطلب صغير خالص زي 10 دقايق كلام).\n4. لو مردش: متابعة واحدة بعد 10 أيام، بجملة واحدة، وبعدها تسيبها.\n5. الممنوع: رسالة طويلة، سيرة مرفقة في أول رسالة، مجاملة زيادة، وطلب إحالة من أول مرة.\nالإخراج: الرسالة + المتابعة + نسخة لو التواصل على تويتر/إنستجرام + رد شكر بعد أي مساعدة.",
  "en": "I want to message [NAME], [ROLE] at [COMPANY], and I am interested in [FIELD / ROLE].\n1. First message: four lines max, who I am in one line, why I am writing to them specifically (something in their work, not generic praise), one specific question, and no job request.\n2. The question: one they can answer in a minute (about their experience, a tool they use, advice in the field), not can you tell me about the company.\n3. If they reply: how to continue (one more question, thanks, and a very small ask like ten minutes).\n4. If they do not: one follow-up after ten days, one line, then let it go.\n5. Forbidden: a long message, a CV in the first message, over-complimenting, and asking for a referral the first time.\nOutput: the message, the follow-up, a Twitter or Instagram version, and a thank-you reply for any help."
},
{
  "id": "career-star-stories",
  "section": "career",
  "title_ar": "قصص STAR من إنجازاتك",
  "title_en": "STAR stories from your achievements",
  "desc_ar": "يحوّل إنجازاتك لقصص جاهزة للمقابلات، بموقف ودور ونتيجة.",
  "desc_en": "Turns achievements into interview stories with situation, action, result.",
  "tags_ar": [
    "مقابلة",
    "قصص",
    "STAR",
    "إنجازات"
  ],
  "tags_en": [
    "interview",
    "stories",
    "star",
    "achievements"
  ],
  "ar": "دي إنجازاتي ومواقفي في الشغل:\n[اكتب 5–8 مواقف، كل واحد في 3–4 سطور].\n1. صنّف كل موقف على الكفاءة اللي بيظهرها (قيادة، حل مشكلة، تعامل مع عميل، ضغط وقت، خلاف في فريق، تعلم سريع).\n2. اختر 5 قصص تغطي أكتر كفاءات مطلوبة في [الوظيفة المستهدفة]، وقولي أنهي كفاءة ناقصة ومحتاج موقف ليها.\n3. لكل قصة اكتب STAR كامل: الموقف (سطرين)، المهمة (سطر)، الإجراء (3 أسطر بأفعال أنا مش «إحنا»)، النتيجة (رقم أو أثر واضح).\n4. الطول: كل قصة تتقال في 90 ثانية، وكل قصة لها نسخة 30 ثانية لو الوقت ضيق.\n5. الأسئلة: لكل قصة، 3 أسئلة متابعة ممكنة وإجابتها.\n6. التحقق: أي جزء في القصة مش دقيق أو فيه مبالغة، واقترح الصياغة الصادقة.\nالإخراج: القصص الخمسة + جدول الكفاءات + نسخة مختصرة تحفظها + قائمة الموقف الناقص.",
  "en": "Here are my achievements and moments at work:\n[WRITE 5–8 SITUATIONS, THREE OR FOUR LINES EACH].\n1. Tag each with the competency it shows (leadership, problem solving, client handling, time pressure, team conflict, fast learning).\n2. Pick five stories covering the competencies most required for [TARGET ROLE], and say which competency is missing a story.\n3. Write the full STAR for each: situation (two lines), task (one line), action (three lines with I, not we), result (a number or clear effect).\n4. Length: each story tells in 90 seconds, with a 30-second version for tight time.\n5. Questions: per story, three likely follow-ups with answers.\n6. Accuracy: flag any part that is not precise or is exaggerated, and give honest wording.\nOutput: the five stories, the competency table, a short memorizable version, and the missing situation."
},
{
  "id": "career-questions-to-ask",
  "section": "career",
  "title_ar": "أسئلة تسألها في المقابلة",
  "title_en": "Questions to ask in the interview",
  "desc_ar": "أسئلة تكشف الشغل الحقيقي، مش أسئلة تبان فيها مهتم.",
  "desc_en": "Questions that reveal the real job, not ones that perform interest.",
  "tags_ar": [
    "مقابلة",
    "أسئلة",
    "تحضير",
    "وظيفة"
  ],
  "tags_en": [
    "interview",
    "questions",
    "prep",
    "job"
  ],
  "ar": "عندي مقابلة لـ[الوظيفة] في [الشركة]، ومعايا [المدة] في آخر المقابلة للأسئلة.\n1. الأسئلة اللي تكشف الشغل الحقيقي: 5 أسئلة عن إيه اللي بيتقاس فيه الأداء، شكل اليوم، أصعب حاجة في الدور، وإيه اللي بيحصل بعد قرار.\n2. الأسئلة اللي تكشف الثقافة: 3 أسئلة (إزاي بتاخدوا قرار، إزاي بتتعاملوا مع الخطأ، إيه اللي بيتغير لما حد يشتغل كويس).\n3. الأسئلة اللي تكشف المستقبل: 2 (إيه اللي متوقع في أول 90 يوم، والدور ده جديد ولا بديل حد).\n4. اللي متسألهاش: الحاجات اللي إجابتها موجودة في البحث، أو أسئلة تبان فيها بتفتش على المشاكل، أو عن الراتب في أول مقابلة.\n5. الترتيب: أنهي سؤال تبدأ بيه، وأنهي واحد تخلص بيه (اللي بيخليهم يفتكروك).\n6. بعد الإجابة: إزاي تسأل سؤال تاني مبني على إجابتهم، عشان يبان إنك بتسمع.\nالإخراج: الأسئلة مرتبة + سؤالين مخصصين للشركة دي (من معلومات عنها) + جملة خاتمة + إيه اللي تعمله لو سألوك «عندك أي أسئلة؟» وإنت مش عارف.\nمثال على سؤال كويس: «إيه أصعب حاجة في الدور ده في أول سنة؟» — وسؤال مايفيدش: «الشركة بتعمل إيه؟».",
  "en": "I have an interview for [ROLE] at [COMPANY], with [DURATION] at the end for questions.\n1. Questions that reveal the real job: five about how performance is measured, what the day looks like, the hardest part, and what happens after a decision.\n2. Culture questions: three (how decisions get made, how mistakes are handled, what changes when someone does well).\n3. Future questions: two (what is expected in the first 90 days, and whether this role is new or a replacement).\n4. Do not ask: things answered by research, questions that sound like hunting for problems, or salary in the first interview.\n5. Order: which to open with and which to close with (the one that makes them remember you).\n6. Follow-ups: how to ask a second question built on their answer, so it shows you are listening.\nOutput: the ranked questions, two specific to this company (from what you know about it), a closing line, and what to do if they ask for questions and you have none.\nA question that works: 'What was the hardest part of this role in its first year?' One that wastes the slot: 'What does the company do?'"
},
{
  "id": "career-offer-compare",
  "section": "career",
  "title_ar": "مقارنة عرضين شغل",
  "title_en": "Compare two job offers",
  "desc_ar": "مقارنة بالراتب والوقت والتطور والمخاطر، مش بالرقم بس.",
  "desc_en": "Compare on pay, time, growth, and risk, not just the number.",
  "tags_ar": [
    "عرض عمل",
    "مقارنة",
    "قرار",
    "راتب"
  ],
  "tags_en": [
    "job offer",
    "comparison",
    "decision",
    "salary"
  ],
  "ar": "عندي عرضين شغل: [العرض أ: الدور، الشركة، الراتب، المزايا، المكان، ساعات العمل]. [العرض ب: نفس التفاصيل].\n1. الجدول: قارن على 8 معايير (الراتب الأساسي، المزايا، المسافة أو الريموت، ساعات العمل الفعلية، فرصة التطور، استقرار الشركة، المدير المباشر، التعلم).\n2. القيمة الحقيقية: احسب الراتب بعد الضرائب والتأمين والمواصلات لو متاح، وقولي إيه اللي ممكن يتغير من الأرقام دي.\n3. الأولويات: اسألني 5 أسئلة تحدد أولوياتي، ومتقررش بدالي.\n4. المخاطر: 3 مخاطر لكل عرض (شركة صغيرة، مدير جديد، مشروع تحت التأسيس)، وإزاي أعرفها قبل ما أقبل.\n5. السؤال المهم: إيه اللي مش موجود في الورق (شكل المدير، ثقافة الشركة، إيقاع الشغل)، وإزاي أتأكد منه قبل القرار.\n6. السيناريو: إيه اللي هيحصل لو عرض من الاتنين اتحسن 10%، هل القرار بيتغير؟\nالإخراج: الجدول + تحليل القيمة + الأسئلة + توصية واحدة بشرط (لو أولويتك كذا، اختار كذا).",
  "en": "I have two job offers: [OFFER A: ROLE, COMPANY, SALARY, BENEFITS, LOCATION, HOURS]. [OFFER B: SAME DETAILS].\n1. The table: compare on eight criteria (base pay, benefits, commute or remote, actual hours, growth, company stability, direct manager, learning).\n2. Real value: work out take-home after tax, insurance, and transport where known, and say what could shift those numbers.\n3. Priorities: ask me five questions that surface my priorities, and do not decide for me.\n4. Risk: three risks per offer (small company, new manager, unbuilt project), and how to check each before accepting.\n5. The real question: what is not on paper (the manager, the culture, the pace), and how to verify it before deciding.\n6. Scenario: what happens if one offer improves by 10%, does the decision change?\nOutput: the table, the value analysis, the questions, and one conditional recommendation (if your priority is X, choose Y)."
},
{
  "id": "career-promotion-case",
  "section": "career",
  "title_ar": "حالة ترقية بمكتوب",
  "title_en": "Build the case for a promotion",
  "desc_ar": "دليل مكتوب إنك بتشتغل على مستوى أعلى بالفعل.",
  "desc_en": "Written proof you are already working at the next level.",
  "tags_ar": [
    "ترقية",
    "تقييم",
    "مسار",
    "إدارة"
  ],
  "tags_en": [
    "promotion",
    "review",
    "career path",
    "management"
  ],
  "ar": "عايز أطلب ترقية لـ[المستوى] في [الشركة]، ودوري الحالي [الدور].\n1. المستوى: إيه المتوقع من المستوى الأعلى (5 سلوكيات أو مسؤوليات)، وقولي من فين أجيبها بشكل موثق (وصف وظيفي، تقييم، إعلان وظيفة مشابه).\n2. الدليل: 4 مواقف تثبت إنك بتعمل الشغل ده بالفعل، كل واحد بموقف ونتيجة وشهادة حد.\n3. الفجوة: 2 حاجات ناقصة بصراحة، وخطة لسدها في [المدة].\n4. الطلب: نص الرسالة لمديرك (5 أسطر): اللي بتطلبه، الدليل في سطرين، وإيه اللي محتاج منه.\n5. الحوار: الأسئلة المتوقعة (ميزانية، توقيت، ليه دلوقتي) وإجاباتها، وردك لو قال «مش دلوقتي».\n6. البديل: لو الترقية مش ممكنة، إيه اللي تطلبه بدلها (زيادة، مسؤولية، مسمى، مسار واضح بموعد).\nالإخراج: ملف الترقية + الرسالة + سكريبت الحوار + قائمة الأدلة اللي ناقصة.",
  "en": "I want to ask for a promotion to [LEVEL] at [COMPANY]. My current role is [ROLE].\n1. The level: what is expected at the next level (five behaviors or responsibilities), and where to find that in writing (job description, review criteria, a similar job post).\n2. Evidence: four moments proving you already do that work, each with the situation, the result, and someone who can confirm it.\n3. Gap: two things honestly missing, with a plan to close them in [DURATION].\n4. The ask: a five-line message to your manager: what you are asking for, the evidence in two lines, and what you need from them.\n5. Conversation: likely questions (budget, timing, why now) with answers, and your reply to not right now.\n6. Alternative: if promotion is not possible, what to ask for instead (pay, responsibility, title, a clear path with a date).\nOutput: the promotion file, the message, the conversation script, and the evidence still missing."
},
{
  "id": "career-ats-check",
  "section": "career",
  "title_ar": "فحص السيرة لأنظمة التوظيف",
  "title_en": "Check your CV against screening systems",
  "desc_ar": "تنسيق وكلمات مفتاحية تخلي السيرة تتقرأ صح آليًا.",
  "desc_en": "Format and keywords so the CV parses correctly by machine.",
  "tags_ar": [
    "سيرة",
    "ATS",
    "تنسيق",
    "تقديم"
  ],
  "tags_en": [
    "cv",
    "ats",
    "format",
    "application"
  ],
  "ar": "دي سيرتي:\n[الصق نص السيرة].\nوالإعلان الوظيفي:\n[الصق الإعلان].\nافحص السيرة:\n1. التحليل الآلي: أي عنصر في التنسيق بيكسر القراءة (جداول، أعمدة، صور، أيقونات، رأس وتذييل، خطوط غريبة) وقولي إزاي يتصلح.\n2. الكلمات المفتاحية: 10 كلمات أساسية من الإعلان، وقولي أي واحدة موجودة في السيرة بنفس الصيغة وأي واحدة ناقصة أو مكتوبة بصيغة تانية.\n3. الأقسام: هل العناوين قياسية (الخبرة، التعليم، المهارات) ولا مبتكرة وصعبة على النظام؟\n4. التواريخ: هل كل فترة لها بداية ونهاية بصيغة واحدة، والفجوات واضحة ولا مخفية؟\n5. الاتصال: هل بيانات التواصل في نص الصفحة مش في الرأس؟\n6. المهارات: هل مكتوبة كقائمة واضحة بأسماء الأدوات اللي النظام بيدور عليها؟\nالإخراج: قائمة المشاكل مرتبة + نسخة نصية نظيفة من السيرة (بدون تصميم) + الكلمات اللي تتحط + تحذير لو الوظيفة متطلبة حاجة مش موجودة فعلاً.",
  "en": "Here is my CV:\n[PASTE CV TEXT].\nAnd the job ad:\n[PASTE JOB AD].\nCheck the CV:\n1. Parsing: which formatting breaks machine reading (tables, columns, images, icons, headers and footers, unusual fonts), and how to fix each.\n2. Keywords: ten key terms from the ad, and which appear in the CV in the same form, which are missing, and which are written differently.\n3. Sections: are the headings standard (experience, education, skills), or creative and hard to parse?\n4. Dates: does every period have a start and end in one format, and are gaps visible rather than hidden?\n5. Contact: are details in the page body rather than the header?\n6. Skills: listed clearly with the tool names the system looks for?\nOutput: the issues ranked, a clean plain-text version of the CV, the terms to add, and a warning if the role requires something you genuinely lack."
}
);

/* دفعة تانية: 8 برومبتات */
window.PROMPTS.push(
{
  "id": "career-relocate",
  "section": "career",
  "title_ar": "التقديم لوظيفة في بلد تاني",
  "title_en": "Applying for a job abroad",
  "desc_ar": "يعدّل تقديمك لوظيفة برة بلدك بدون الأخطاء الصغيرة اللي بترفضك.",
  "desc_en": "Adjusts an application for a job abroad without the small mistakes that sink it.",
  "tags_ar": ["وظائف", "سفر", "تقديم", "سيرة"],
  "tags_en": ["jobs", "relocation", "application", "resume"],
  "ar": `عايز أقدم على وظيفة [المسمى] في [البلد] وأنا مقيم في [بلدي].
اعملي:
1. إيه اللي أعدّله في السيرة لوظيفة برة (الصيغة، طولها، الأرقام، صورة ولا لأ).
2. إزاي أكتب إن محتاج sponsorship أو نقل، فين بالظبط وفي أي صيغة.
3. الحاجات اللي الشركات في البلد دي بتبص عليها أولًا.
4. رسالة التغطية: 3 سطور تشرح ليه أنا مناسب وليه أنا مستعد أنتقل.
5. أسئلة متوقعة عن الانتقال وإزاي أجاوبها بصراحة.
6. إيه اللي أتجنبه (معلومات شخصية زيادة، صور، تواريخ مش واضحة).
ممنوع: إخفاء حقيقة إن محتاج sponsorship، أو ترجمة حرفية للسيرة.`,
  "en": `I want to apply for a [TITLE] role in [COUNTRY] while living in [MY COUNTRY].
Give me:
1. What to change in my resume for a job abroad (format, length, numbers, photo or not).
2. How to state that I need sponsorship or relocation: where exactly, and in what wording.
3. What companies in that country look at first.
4. A cover note: three lines on why I fit and why I'm willing to move.
5. Likely relocation questions and how to answer them honestly.
6. What to avoid (extra personal details, photos, unclear dates).
Forbidden: hiding that I need sponsorship, or a literal translation of the resume.`
},
{
  "id": "career-freelance",
  "section": "career",
  "title_ar": "التحول للعمل الحر",
  "title_en": "Moving to freelance work",
  "desc_ar": "يخطط انتقالك للفريلانس بأرقام وخطوات، مش كلام تحفيزي.",
  "desc_en": "Plans the move to freelancing with numbers and steps, not motivation talk.",
  "tags_ar": ["فريلانس", "تحول", "تسعير", "عمل"],
  "tags_en": ["freelance", "transition", "pricing", "work"],
  "ar": `بشتغل [الوظيفة] وعايز أتحول للعمل الحر في [المجال].
اعملي خطة 90 يوم:
1. حسابات البداية: مصاريفي الشهرية، أقل دخل محتاجه، وعدد العملاء المطلوب بالسعر ده.
2. التسعير: إزاي أحسب سعر الساعة/المشروع، وإيه اللي مينفعش أنزل تحته.
3. أول 3 عملاء: منين أجيبهم بالأسماء والطرق (شبكة معارف، منصات، محتوى).
4. إيه اللي أجهزه قبل ما أسيب الوظيفة (بورتفوليو، عقد، حساب، مدخرات).
5. إمتى أستقيل: العلامة اللي تقولي اتحرك.
6. المخاطر: شهور بدون دخل، عميل مش بيدفع، وإزاي أتعامل مع كل واحدة.
7. خطة لو الشغل الحر مجابش دخل كفاية في 6 شهور.
ممنوع: أرقام متفائلة بدون أساس، أو نصيحة "اتوكل واترك الشغل".`,
  "en": `I work as [JOB] and want to move into freelancing in [FIELD].
Give me a 90-day plan:
1. The starting math: my monthly costs, the minimum income I need, and how many clients that takes at my rate.
2. Pricing: how to work out an hourly and project rate, and the floor I never go under.
3. The first three clients: where they come from, with concrete channels (network, platforms, content).
4. What to have ready before leaving the job (portfolio, contract, account, savings).
5. When to resign: the signal that says go.
6. Risks: months with no income, a client who doesn't pay, and how to handle each.
7. A plan if freelancing doesn't earn enough within six months.
Forbidden: optimistic numbers with no basis, or "just quit and trust the process".`
},
{
  "id": "career-side-project",
  "section": "career",
  "title_ar": "مشروع جانبي يقوّي سيرتك",
  "title_en": "A side project that strengthens your resume",
  "desc_ar": "يختار مشروع جانبي صغير يعرض مهاراتك فعلًا.",
  "desc_en": "Picks a small side project that actually shows your skills.",
  "tags_ar": ["مشروع", "مهارات", "بورتفوليو", "تطوير"],
  "tags_en": ["project", "skills", "portfolio", "growth"],
  "ar": `عايز مشروع جانبي في [المجال] يقوّي سيرتي للوظيفة اللي عايزها ([المسمى]).
اعملي:
1. 3 أفكار مشاريع صغيرة (أسبوع لشهر) تحل مشكلة حقيقية وتبين مهارة مطلوبة.
2. لكل فكرة: المهارات اللي بتظهرها، وحجمها، ومين هيستخدمها.
3. إيه اللي يخلي المشروع يبان جد مش تمرين (مستخدمين حقيقيين، أرقام، رابط شغال).
4. إزاي أعرضه في السيرة واللينكدإن في سطرين.
5. الحد الأدنى اللي لازم أعمله قبل ما أحطه في البورتفوليو.
6. إزاي أوازن بينه وبين شغلي الحالي.
ممنوع: مشروع مكرر من كورس، أو مشروع كبير مش هخلصه.`,
  "en": `I want a side project in [FIELD] that strengthens my resume for the [TITLE] role I want.
Give me:
1. Three small project ideas (a week to a month) that solve a real problem and show a skill employers want.
2. For each: the skills it demonstrates, its size, and who would use it.
3. What makes it read as real work rather than an exercise (real users, numbers, a live link).
4. How to present it on the resume and LinkedIn in two lines.
5. The minimum bar before it goes in the portfolio.
6. How to balance it against my current job.
Forbidden: a project copied from a course, or one so big I'll never finish it.`
},
{
  "id": "career-elevator-pitch",
  "section": "career",
  "title_ar": "تعريف بنفسك في 30 ثانية",
  "title_en": "Introducing yourself in thirty seconds",
  "desc_ar": "يكتب تعريفك المهني اللي تقوله في أي موقف بدون تلعثم.",
  "desc_en": "Writes the professional intro you can deliver anywhere without stumbling.",
  "tags_ar": ["تعريف", "شبكات", "مقابلات", "تواصل"],
  "tags_en": ["intro", "networking", "interviews", "communication"],
  "ar": `اكتبلي تعريف بنفسي في 30 ثانية أستخدمه في [الموقف: حدث شبكات / مقابلة / اجتماع عمل].
المعلومات: [شغلك]، [أهم إنجاز]، [اللي بتعمله دلوقتي]، [اللي بتدور عليه].
الشكل:
1. إيه اللي بعمله في جملة واحدة بلا مصطلحات.
2. دليل سريع (مشروع، رقم، عميل).
3. الجملة اللي تفتح النقاش ("وبشتغل حاليًا على...").
القواعد: جمل قصيرة، بدون "أنا شخص طموح"، وبدون سرد سيرتك كلها.
اكتب 3 نسخ: رسمية، ودّية، ونسخة لموقف غير رسمي.
ممنوع: مبالغة، أو كلام عام ينفع أي حد في مجالك.`,
  "en": `Write me a thirty-second intro to use at [SITUATION: a networking event / an interview / a work meeting].
Details: [your work], [your strongest achievement], [what you're doing now], [what you're looking for].
Shape:
1. What I do in one sentence, no jargon.
2. Quick proof (a project, a number, a client).
3. The line that opens a conversation ("right now I'm working on...").
Rules: short sentences, no "I'm a passionate person", no full resume recital.
Write three versions: formal, friendly, and one for a casual setting.
Forbidden: exaggeration, or a line that fits anyone in my field.`
},
{
  "id": "career-interview-presentation",
  "section": "career",
  "title_ar": "عرض تقديمي في مقابلة",
  "title_en": "A presentation in an interview",
  "desc_ar": "يجهّز عرض مقابلة من 10 دقايق يخليهم يفتكروك.",
  "desc_en": "Prepares a ten-minute interview presentation they'll remember.",
  "tags_ar": ["مقابلات", "عرض", "وظائف", "تحضير"],
  "tags_en": ["interviews", "presentation", "jobs", "prep"],
  "ar": `اتطلب مني عرض [المدة] في مقابلة لوظيفة [المسمى] عن [الموضوع: خطة 90 يوم / حل مشكلة / دراسة حالة].
اعملي هيكل العرض:
1. سلايد 1: المشكلة أو الفرصة في جملة واحدة.
2. 3 سلايدات: تحليلي، وبعدها الحل، وبعدها إزاي هنقيس النجاح.
3. سلايد أخير: أول 3 خطوات في أول 30 يوم.
4. النص اللي أقوله في كل سلايد (مش النص اللي على السلايد).
5. 5 أسئلة متوقعة بعد العرض وإزاي أجاوبها.
6. إزاي أتعامل لو الوقت اتقص لـ5 دقايق.
7. الحاجات اللي أتجنبها (شرايط كتير، إنجليزي معقد، ادعاء معرفة داخلية).
ممنوع: عرض عام، أو حلول بدون أرقام، أو انتقاد الشركة الحالية.`,
  "en": `I've been asked to present for [LENGTH] in an interview for [TITLE] about [TOPIC: a 90-day plan / a problem / a case study].
Give me the structure:
1. Slide 1: the problem or opportunity in one sentence.
2. Three slides: my analysis, then the solution, then how we'd measure success.
3. A final slide: the first three steps in the first 30 days.
4. What I say on each slide (not the text on it).
5. Five likely questions after the presentation and how to answer them.
6. How to compress it if I get five minutes instead.
7. What to avoid (too many bullets, complicated English, pretending to know internals).
Forbidden: a generic deck, solutions with no numbers, or criticizing the current company.`
},
{
  "id": "career-mentor",
  "section": "career",
  "title_ar": "طلب مرشد في مجالك",
  "title_en": "Asking someone to mentor you",
  "desc_ar": "يكتب رسالة طلب إرشاد تاخد رد مش تجاهل.",
  "desc_en": "Writes a mentorship ask that gets an answer, not silence.",
  "tags_ar": ["إرشاد", "شبكات", "رسائل", "تطوير"],
  "tags_en": ["mentorship", "networking", "messages", "growth"],
  "ar": `عايز أطلب من [شخص/نوع الشخص] في [المجال] إنه يبقى مرشد ليا.
اكتبلي رسالة:
1. مين أنا في سطر (بدون سيرة كاملة).
2. ليه بختاره هو تحديدًا (حاجة عملها وقرأتها/شوفتها).
3. الطلب محدد: جلسة 30 دقيقة مرة في الشهر لمدة 3 شهور، ولا سؤال واحد بس.
4. إيه اللي هجيبه للجلسة (أسئلة، خطة، تحديثات) عشان وقته ما يضيعش.
5. خاتمة قصيرة تسهل الرفض.
كمان: اكتب رسالة متابعة لو مردش بعد أسبوعين، ورسالة شكر بعد أول جلسة.
ممنوع: رسالة طويلة، أو طلب "أي نصيحة" بدون تحديد، أو إلحاح.`,
  "en": `I want to ask [PERSON / TYPE OF PERSON] in [FIELD] to mentor me.
Write the message:
1. Who I am in one line (no full resume).
2. Why them specifically (something they made that I read or saw).
3. A specific ask: a 30-minute call monthly for three months, or just one question.
4. What I'll bring to each session (questions, a plan, updates) so their time isn't wasted.
5. A short close that makes declining easy.
Also: a follow-up if there's no reply in two weeks, and a thank-you after the first session.
Forbidden: a long message, asking for "any advice" with no specifics, or pestering.`
},
{
  "id": "career-personal-brand",
  "section": "career",
  "title_ar": "حضور مهني متسق",
  "title_en": "A consistent professional presence",
  "desc_ar": "يوحّد شكلك المهني عبر لينكدإن والسيرة والبورتفوليو.",
  "desc_en": "Makes your professional presence consistent across LinkedIn, resume and portfolio.",
  "tags_ar": ["علامة شخصية", "لينكدإن", "سيرة", "بورتفوليو"],
  "tags_en": ["personal brand", "linkedin", "resume", "portfolio"],
  "ar": `عايز حضوري المهني يبقى متسق في [الأماكن: لينكدإن / السيرة / البورتفوليو / تويتر].
اعملي:
1. جملة واحدة تحدد تخصصي وقيمتي (تتكرر في كل مكان بصيغ مختلفة).
2. 3 كلمات مفتاحية تظهر في كل بروفايل.
3. تنسيق موحد: نفس الصورة، نفس العنوان، نفس النبذة القصيرة.
4. إيه اللي يتغير حسب المنصة وإيه اللي ثابت.
5. 5 منشورات أولى تبني نفس الصورة.
6. إزاي أراجع حساباتي القديمة وأشيل اللي مش متسق.
ممنوع: نبرة مختلفة في كل منصة، أو كلام عام زي "أحب التحديات".`,
  "en": `I want a consistent professional presence across [PLACES: LinkedIn / resume / portfolio / X].
Give me:
1. One sentence defining my specialty and value (repeated everywhere in different phrasings).
2. Three keywords that appear in every profile.
3. Consistent presentation: same photo, same headline, same short bio.
4. What changes per platform and what stays fixed.
5. Five first posts that build the same picture.
6. How to audit old accounts and remove what doesn't match.
Forbidden: a different voice on each platform, or lines like "I love challenges".`
},
{
  "id": "career-employment-contract",
  "section": "career",
  "title_ar": "مراجعة عقد عمل",
  "title_en": "Reviewing an employment contract",
  "desc_ar": "يقرأ عقد العمل ويطلّع البنود اللي محتاجة سؤال قبل التوقيع.",
  "desc_en": "Reads an employment contract and surfaces the clauses worth questioning before signing.",
  "tags_ar": ["عقود", "وظائف", "قانوني", "مراجعة"],
  "tags_en": ["contracts", "jobs", "legal", "review"],
  "ar": `هبعتلك عقد عمل، وعايز أفهمه قبل ما أوقّع.
اعملي:
1. ملخص في 8 نقاط: المسمى، الراتب، المدة، فترة الاختبار، ساعات العمل، الإجازات، الإشعار، السرية.
2. البنود اللي محتاجة توضيح أو تفاوض، وليه.
3. البنود اللي ممكن تقيّدني بعد ما أمشي (عدم منافسة، ملكية أعمال).
4. الأسئلة اللي أسألها للشركة قبل التوقيع (5 أسئلة محددة).
5. الحاجات اللي لازم تكون مكتوبة ومش موجودة.
6. علامات إن العقد غير متوازن.
مهم: ده فهم عام مش استشارة قانونية، وأي بند كبير راجعه مع محامي.
ممنوع: تفسير بنود مش واضحة على إنها مؤكدة.`,
  "en": `I'll send an employment contract and I want to understand it before signing.
Give me:
1. An eight-point summary: title, salary, term, probation, hours, leave, notice, confidentiality.
2. Clauses that need clarification or negotiation, and why.
3. Clauses that could restrict me after I leave (non-compete, IP ownership).
4. Questions to ask the company before signing (five specific ones).
5. What should be in writing and isn't.
6. Signs the contract is one-sided.
Important: this is general understanding, not legal advice; have a lawyer review anything major.
Forbidden: presenting an unclear clause as settled.`
}
);

/* دفعة تالتة: 4 برومبتات */
window.PROMPTS.push(
{
  "id": "career-linkedin-headline",
  "section": "career",
  "title_ar": "عنوان لينكدإن",
  "title_en": "Your LinkedIn headline",
  "desc_ar": "عنوان بيقول اللي بتعمله لمن، في 120 حرف.",
  "desc_en": "A headline that says what you do and for whom, in 120 characters.",
  "tags_ar": [
    "لينكدإن",
    "عنوان",
    "سيرة",
    "وظيفة"
  ],
  "tags_en": [
    "linkedin",
    "headline",
    "resume",
    "job"
  ],
  "ar": "عايز عنوان لينكدإن. أنا [المسمى] بخبرة [عدد] سنين في [المجال]، بأعمل [النتيجة] لـ[نوع الشركات].\nاعملي:\n1. 5 عناوين تحت 120 حرف.\n2. كل عنوان: إيه اللي يميزه.\n3. نسخة عربية ونسخة إنجليزية.\n4. كلمات مفتاحية يبحث بيها المسؤول عني.\n5. عنوان ممنوع تستخدمه (وأمثلة على الكليشيهات).\nممنوع: «شغوف»، «طموح»، أو مسمى وظيفي بس.",
  "en": "I need a LinkedIn headline. I'm a [TITLE] with [NUMBER] years in [FIELD], producing [RESULT] for [COMPANY TYPE].\nGive me:\n1. Five headlines under 120 characters.\n2. What each one does differently.\n3. An Arabic and an English version.\n4. Keywords recruiters would search.\n5. A headline to avoid (with cliché examples).\nForbidden: passionate, ambitious, or a job title alone."
},
{
  "id": "career-cv-summary",
  "section": "career",
  "title_ar": "ملخص السيرة الذاتية",
  "title_en": "Your CV summary",
  "desc_ar": "ملخص 4 سطور بيربط خبرتك بالوظيفة المطلوبة.",
  "desc_en": "A four-line summary that ties your experience to the job.",
  "tags_ar": [
    "سيرة ذاتية",
    "ملخص",
    "وظيفة",
    "تقديم"
  ],
  "tags_en": [
    "cv",
    "summary",
    "job",
    "application"
  ],
  "ar": "عايز ملخص للسيرة. خبرتي: [نقاط]. الوظيفة اللي بقدم عليها: [الوصف].\nاكتب:\n1. ملخص 4 سطور يبدأ بالخبرة والنتيجة.\n2. يذكر رقم أو إنجاز واحد قابل للتحقق.\n3. يربط بمتطلبات الوظيفة بالكلمات اللي فيها.\n4. نسخة أقصر (سطرين) للسيرة المختصرة.\n5. 3 صيغ ضعيفة لمثل هذا الملخص وإزاي تتحسن.\nممنوع: أرقام مخترعة أو صفات بدون دليل.",
  "en": "I need a CV summary. My experience: [POINTS]. The job I'm applying for: [DESCRIPTION].\nWrite:\n1. A four-line summary that opens with experience and result.\n2. One verifiable number or achievement.\n3. Ties to the job requirements in their words.\n4. A two-line version for a short CV.\n5. Three weak versions of this summary and how they improve.\nForbidden: invented numbers or unsupported adjectives."
},
{
  "id": "career-weakness",
  "section": "career",
  "title_ar": "إجابة سؤال نقاط الضعف",
  "title_en": "Answering the weakness question",
  "desc_ar": "إجابة صادقة عن نقطة ضعف حقيقية مع خطوة علاج.",
  "desc_en": "An honest weakness answer with a real step you took.",
  "tags_ar": [
    "مقابلة",
    "نقاط الضعف",
    "وظيفة",
    "توظيف"
  ],
  "tags_en": [
    "interview",
    "weakness",
    "job",
    "hiring"
  ],
  "ar": "عندي مقابلة لوظيفة [الوظيفة] وسألوني عن نقطة ضعف.\nاعملي:\n1. 3 نقاط ضعف حقيقية مناسبة للوظيفة دي (مش «بشتغل كتير»).\n2. لكل واحدة: إجابة 4 سطور (النقطة، أثرها، الخطوة اللي عملتها، النتيجة).\n3. إيه اللي مايتقالش في الوظيفة دي بالتحديد.\n4. إزاي أختار الأنسب حسب اللي بيسأل.\n5. سؤال متابعة متوقع ورده.\nممنوع: نقطة ضعف بتضرب شرط أساسي في الوظيفة.",
  "en": "I have an interview for [ROLE] and they'll ask about a weakness.\nGive me:\n1. Three real weaknesses that fit this role (not \"I work too hard\").\n2. For each: a four-line answer (the weakness, its impact, the step taken, the result).\n3. What not to say for this specific role.\n4. How to pick depending on who's asking.\n5. One likely follow-up question and its answer.\nForbidden: a weakness that hits a core requirement of the role."
},
{
  "id": "career-thankyou",
  "section": "career",
  "title_ar": "إيميل شكر بعد المقابلة",
  "title_en": "Post-interview thank-you email",
  "desc_ar": "إيميل قصير بيذكّرهم بحاجة قلتها ويقوّي موقفك.",
  "desc_en": "A short email that reminds them of something you said and strengthens your case.",
  "tags_ar": [
    "مقابلة",
    "شكر",
    "إيميل",
    "وظيفة"
  ],
  "tags_en": [
    "interview",
    "thank you",
    "email",
    "job"
  ],
  "ar": "عندي مقابلة مع [الشركة] على وظيفة [الوظيفة]، اتكلمنا عن [نقطة] و[نقطة].\nاكتب إيميل شكر:\n1. شكر في سطرين.\n2. جملة تربط حاجة اتكلمنا بيها بخبرتي.\n3. إضافة صغيرة (معلومة أو مثال) تخدم كلامي.\n4. تأكيد الاهتمام والاستعداد للخطوة الجاية.\n5. بدون طلب قرار أو استعجال.\nالطول: 90 كلمة. ممنوع: إعادة السيرة أو مبالغة في المدح.",
  "en": "I interviewed at [COMPANY] for [ROLE] and we discussed [POINT] and [POINT].\nWrite a thank-you email:\n1. Thanks in two lines.\n2. One line linking something we discussed to my experience.\n3. A small addition (a fact or example) that supports it.\n4. Confirm interest and readiness for the next step.\n5. No asking for a decision or pushing.\nLength: 90 words. Forbidden: repeating the CV or overpraising."
}
,
{
  "id": "career-offer-reply",
  "section": "career",
  "title_ar": "الرد على عرض عمل",
  "title_en": "Reply to a job offer",
  "desc_ar": "رد مكتوب على عرض الشغل: قبول، أو تفاوض على بند، أو رفض بلطف.",
  "desc_en": "A written reply to a job offer: accept, negotiate one item, or decline politely.",
  "tags_ar": ["عرض عمل",
    "قبول",
    "تفاوض",
    "إيميل"],
  "tags_en": ["job offer",
    "accept",
    "negotiate",
    "email"],
  "ar": "وصلني عرض عمل من [الشركة] على وظيفة [الوظيفة]، والتفاصيل: الراتب [المبلغ]، بداية [التاريخ]، [بدلات / مزايا]، ونوع العقد [دائم / محدد المدة / تجربة].\nعايز أرد [بالقبول / بتفاوض على بند واحد / بالرفض]، والسبب الحقيقي عندي: [السبب].\nاكتب لي إيميل رد:\n1. سطر افتتاحي واضح بيقول موقفي من غير لف ودوران.\n2. لو قبول: تأكيد الراتب وتاريخ البداية والمزايا زي ما هو مكتوب في العرض، وسؤال واحد عن اللي محتاج أعرفه قبل أول يوم (مكان الشغل، اللبس، الأوراق).\n3. لو تفاوض: اطلب بند واحد بس، واذكر سبب واحد مرتبط بالسوق أو بخبرتك، وقول صراحة إنك متحمس للوظيفة ومش بتتفاوض على كل حاجة.\n4. لو رفض: شكر حقيقي في سطرين، سبب مختصر غير جارح، وسيب الباب مفتوح لو ينفع.\n5. اقترح مدة رد معقولة لو محتاج وقت (3 أيام عمل مثلًا) من غير ما تبان متردد.\nشكل المخرجات: [الموضوع] + [نص الإيميل] في حدود 120 كلمة، بعده [نسخة مختصرة] 3 سطور تنفع واتساب.\nممنوع: مجاملة زيادة، أو ذكر رقم أعلى من غير مبرر، أو تهديد بعرض تاني مش موجود.",
  "en": "I got a job offer from [COMPANY] for [ROLE]: salary [AMOUNT], start date [DATE], [benefits], contract type [permanent / fixed term / probation].\nI want to reply by [accepting / negotiating one item / declining], and my real reason is: [REASON].\nWrite me a reply email:\n1. An opening line that states my position clearly.\n2. If accepting: confirm salary, start date and benefits exactly as written in the offer, plus one question about what I need before day one (location, dress code, paperwork).\n3. If negotiating: ask for one item only, give one reason tied to the market or my experience, and say plainly that I am excited about the role and not renegotiating everything.\n4. If declining: two lines of genuine thanks, a short non-hurtful reason, and leave the door open if that is honest.\n5. Suggest a reasonable reply window if I need time (three business days, for example) without sounding hesitant.\nOutput shape: [SUBJECT] + [EMAIL BODY] within 120 words, then [SHORT VERSION] in three lines suitable for WhatsApp.\nForbidden: flattery padding, naming a higher number with no justification, or hinting at a competing offer that does not exist."
},
{
  "id": "career-cv-english",
  "section": "career",
  "title_ar": "سيرة ذاتية بالإنجليزي من نسختك العربية",
  "title_en": "English CV from your Arabic one",
  "desc_ar": "تحويل سيرتك العربية لإنجليزي بمصطلحات الشغل الصح، من غير ترجمة حرفية.",
  "desc_en": "Turn your Arabic CV into English with correct job-market wording, not a literal translation.",
  "tags_ar": ["سيرة ذاتية",
    "إنجليزي",
    "ترجمة",
    "وظيفة"],
  "tags_en": ["CV",
    "English",
    "translation",
    "job"],
  "ar": "دي سيرتي الذاتية بالعربي: [الصق النص كامل].\nالوظيفة اللي بقدم عليها: [المسمى] في [القطاع / الشركة]، والإعلان مكتوب بالإنجليزي.\nحوّلها لإنجليزي:\n1. استخدم المصطلحات اللي بتظهر فعلًا في إعلانات الوظائف لنفس المسمى، مش ترجمة حرفية (مثال: «مسؤول مشتريات» تبقى Procurement Officer لو ده المصطلح في السوق).\n2. الأقسام بالترتيب المتعارف عليه: Summary، Experience، Education، Skills، Languages، Certifications.\n3. كل نقطة خبرة تبدأ بفعل قوي في الماضي، وتشمل الرقم أو النتيجة لو موجود في العربي.\n4. الأسماء الرسمية للشركات والجامعات والشهادات تفضل زي ما هي أو بنسختها الإنجليزية الرسمية، ومتخترعش ترجمة.\n5. لو فيه حاجة مش واضحة أو ناقصة في العربي، حطها بين قوسين مربعة [زي كده] وسيبها لي أكمّلها، ومتخمنش.\nشكل المخرجات: [السيرة بالإنجليزي] نص عادي، بعده [قائمة المصطلحات] اللي غيّرتها وليه، وبعدها [3 حاجات ناقصة] محتاج أضيفها عشان السيرة تبقى أقوى.\nممنوع: مبالغة في الوصف، أو إضافة مهارات مش موجودة في النص العربي، أو أرقام من عندك.",
  "en": "This is my CV in Arabic: [PASTE FULL TEXT].\nI am applying for: [TITLE] in [SECTOR / COMPANY], and the job ad is in English.\nConvert it to English:\n1. Use the wording that actually appears in job ads for this title, not a literal translation (for example a purchasing role becomes Procurement Officer if that is the market term).\n2. Standard section order: Summary, Experience, Education, Skills, Languages, Certifications.\n3. Every experience bullet starts with a strong past-tense verb and keeps any number or result that is in the Arabic text.\n4. Keep official names of companies, universities and certificates as they are or in their official English form; never invent a translation.\n5. Anything unclear or missing in the Arabic goes in square brackets [like this] for me to fill in, and you never guess.\nOutput shape: [ENGLISH CV] as plain text, then [TERM LIST] with what you changed and why, then [THREE MISSING ITEMS] I should add to make the CV stronger.\nForbidden: inflated claims, skills that are not in the Arabic text, or invented numbers."
},
{
  "id": "career-internship-apply",
  "section": "career",
  "title_ar": "تقديم على تدريب أو منحة",
  "title_en": "Applying for an internship or scholarship",
  "desc_ar": "إيميل تقديم على تدريب أو منحة، بيربط اللي عندك باللي هما عايزينه.",
  "desc_en": "An application email for an internship or scholarship that links what you have to what they want.",
  "tags_ar": ["تدريب",
    "منحة",
    "تقديم",
    "طلاب"],
  "tags_en": ["internship",
    "scholarship",
    "application",
    "students"],
  "ar": "عايز أقدم على [تدريب / منحة] اسمه [الاسم] في [الجهة]، والموعد النهائي [التاريخ].\nالشروط اللي مكتوبة في الإعلان: [الصق الشروط].\nاللي عندي فعلًا: [الدراسة / السنة الدراسية]، [مهارات]، [مشروع أو شهادة]، [خبرة تطوع أو شغل].\nاكتب لي طلب تقديم:\n1. افتتاحية بسطر واحد بتقول أنا مين وبقدم على إيه.\n2. فقرة تربط كل شرط مكتوب في الإعلان بحاجة حقيقية عندي، بنفس ترتيب الإعلان، ومن غير لف.\n3. مثال واحد محدد: مشروع عملته، وإيه اللي اتعلمته منه، وإيه اللي سلمته فعلًا.\n4. ليه الجهة دي تحديدًا: سبب واحد واقعي (مش «سمعتكم الكبيرة»).\n5. إقفال قصير بيقول إني جاهز أبعت أي أوراق ناقصة، وسؤال واحد عن الخطوة الجاية.\nشكل المخرجات: [الموضوع] + [نص الطلب] في حدود 200 كلمة، بعده [نسخة للفورم] مختصرة في 5 سطور لو التقديم أونلاين بخانات، وبعدها [أوراق محتاج أجهزها] قائمة.\nممنوع: كلام عام عن الشغف، أو ادعاء خبرة مش موجودة، أو إعادة صياغة الشروط زي ما هي.",
  "en": "I want to apply for [INTERNSHIP / SCHOLARSHIP] called [NAME] at [ORGANIZATION], deadline [DATE].\nThe stated requirements are: [PASTE REQUIREMENTS].\nWhat I actually have: [DEGREE / YEAR], [SKILLS], [PROJECT OR CERTIFICATE], [VOLUNTEER OR WORK EXPERIENCE].\nWrite my application:\n1. One opening line saying who I am and what I am applying for.\n2. One paragraph mapping each stated requirement to something real I have, in the same order as the ad, with no filler.\n3. One concrete example: a project I did, what I learned, and what I actually delivered.\n4. Why this organization specifically: one realistic reason, not a line about their great reputation.\n5. A short close saying I can send any missing documents, plus one question about the next step.\nOutput shape: [SUBJECT] + [APPLICATION BODY] within 200 words, then [FORM VERSION] in five lines for online fields, then [DOCUMENTS TO PREPARE] as a list.\nForbidden: generic passion talk, claimed experience I do not have, or restating the requirements back at them."
},
{
  "id": "career-recommendation-request",
  "section": "career",
  "title_ar": "طلب توصية من مدير أو دكتور",
  "title_en": "Asking for a recommendation",
  "desc_ar": "رسالة طلب توصية بتمهّد للمدير أو الدكتور وتخليه يكتب بسهولة.",
  "desc_en": "A message asking a manager or professor for a recommendation that makes writing it easy for them.",
  "tags_ar": ["توصية",
    "مدير",
    "جامعة",
    "طلب"],
  "tags_en": ["recommendation",
    "manager",
    "university",
    "request"],
  "ar": "عايز أطلب توصية من [المدير / الدكتور / العميل] اسمه [الاسم]، أعرفه من [مدة ومكان]، والتوصية مطلوبة لـ[التقديم على وظيفة / منحة / دراسة].\nالموعد النهائي [التاريخ].\nاكتب لي رسالة طلب:\n1. تحية باسمه، وسطر يقول إني محتاج توصية لإيه بالتحديد ومتى.\n2. تذكير مختصر بمشروع أو موقف اشتغلنا فيه سوا، بسطر واحد، عشان يفتكره من غير إحراج.\n3. اطلب منه يكتب عن نقطتين محددتين أنا عارف إنه شافهم بنفسه: [النقطة الأولى] و[النقطة الثانية].\n4. سهّل عليه: قول إنك هتبعتله مسودة بالمعلومات (التواريخ، المشاريع، المسمى) وهو يعدل زي ما يحب، وإنه لو مشغول تقديري مفهوم.\n5. إقفال بشكر قصير ووسيلة تواصل مباشرة.\nشكل المخرجات: [الرسالة] في حدود 120 كلمة، بعده [ملخص المعلومات] 6 سطور يبعتله مع الطلب، وبعدها [رسالة متابعة] سطرين لو مردش بعد أسبوع.\nممنوع: إلحاح، أو كلام بيقول إن التوصية «هتفرق في حياتي» بشكل مبالغ، أو كتابة التوصية نفسها بدلًا عنه.\nلو محتاج توصية قصيرة على لينكدإن، ده برومبت تاني: «طلب توصية على لينكدإن».",
  "en": "I want to ask [MANAGER / PROFESSOR / CLIENT] named [NAME], whom I have known for [DURATION AND CONTEXT], for a recommendation needed for [JOB APPLICATION / SCHOLARSHIP / STUDY].\nThe deadline is [DATE].\nWrite the request:\n1. Greeting by name and one line stating exactly what I need and when.\n2. One line reminding them of a project or moment we worked on together, so they recall it without awkwardness.\n3. Ask them to cover two specific things I know they saw first-hand: [POINT ONE] and [POINT TWO].\n4. Make it easy: say I will send a summary with dates, projects and my title, that they can edit freely, and that I understand if they are too busy.\n5. Close with brief thanks and a direct way to reach me.\nOutput shape: [MESSAGE] within 120 words, then [SUMMARY TO SEND] in six lines, then [FOLLOW-UP] in two lines if they have not replied after a week.\nForbidden: pressure, dramatic lines about how much it would change my life, or writing the recommendation for them.\nFor a short LinkedIn recommendation, that is a different prompt: «Ask for a LinkedIn recommendation»."
}
);
