/* قسم: study */
window.PROMPTS = window.PROMPTS || [];

window.PROMPTS.push(
{
  id: "study-explain-levels",
  section: "study",
  title_ar: "شرح مفهوم بثلاث مستويات",
  title_en: "Explain a concept at three levels",
  desc_ar: "من طالب مبتدئ لمتخصص، بنفس الفكرة.",
  desc_en: "From beginner to specialist, same idea.",
  tags_ar: ["شرح", "مفهوم", "تعلم", "مستوى"],
  tags_en: ["explain", "concept", "learning", "level"],
  ar: `اشرح [المفهوم] بثلاث مستويات، كل مستوى في 80 كلمة:
1. لطفل عمره 12 سنة، بتشبيه من حياته اليومية.
2. لطالب في الجامعة، بالمصطلحات الأساسية.
3. لمتخصص، بالفروق الدقيقة والأخطاء الشائعة في الفهم.
بعد المستويات الثلاثة:
- المثال اللي بيثبت إن حد فهم فعلاً.
- المثال اللي بيبان فهم وهو مش فاهم (أشهر لبس).
- سؤال واحد أختبر بيه نفسي.
ممنوع تبسيط مخل بالمستوى الثالث، وممنوع مصطلحات من غير تعريف في المستوى الأول.`,
  en: `Explain [CONCEPT] at three levels, 80 words each:
1. To a 12-year-old, using an analogy from daily life.
2. To a university student, with the core terminology.
3. To a specialist, with the nuances and common misunderstandings.
After the three levels:
- The example that proves someone really understood it.
- The example that looks like understanding but is not (the most common confusion).
- One question I can use to test myself.
Do not oversimplify the third level, and do not use undefined terms in the first.`
},
{
  id: "study-exam-plan",
  section: "study",
  title_ar: "خطة مراجعة قبل امتحان",
  title_en: "A revision plan before an exam",
  desc_ar: "توزيع المنهج على الأيام المتبقية بمراجعة متباعدة.",
  desc_en: "Spreads the material across the remaining days with spaced review.",
  tags_ar: ["مراجعة", "امتحان", "خطة", "دراسة"],
  tags_en: ["revision", "exam", "plan", "study"],
  ar: `عندي امتحان في [المادة] بعد [عدد] يوم، والمنهج: [المواضيع].
وقتي المتاح: [ساعات] في اليوم، وأضعف مواضيع عندي: [المواضيع].
اعمل خطة مراجعة:
1. توزيع المواضيع على الأيام، مع تكرار كل موضوع مرتين على الأقل بفاصل (مراجعة متباعدة).
2. كل يوم: مدة القراءة، مدة التطبيق، ومدة الاختبار الذاتي.
3. آخر يومين: مراجعة فقط، بدون مواد جديدة.
4. قائمة بـ10 أسئلة أختبر بيها نفسي آخر كل يوم.
5. إيه اللي يتشال لو الوقت قلّ بنص.
القواعد: متوزعش أكتر من 3 مواضيع جديدة في اليوم، وخلّي يوم فيه راحة قصيرة.
لو الخطة مش واقعية قول كده واقترح تعديل.`,
  en: `I have an exam in [SUBJECT] in [N] days, covering: [TOPICS].
Available time: [HOURS] per day, and my weakest topics are: [TOPICS].
Build a revision plan:
1. Distribute topics across days, with each topic revisited at least twice with a gap (spaced review).
2. Per day: reading time, practice time, and self-test time.
3. The last two days: review only, no new material.
4. A list of 10 questions to test myself at the end of each day.
5. What to cut if my time halves.
Rules: no more than 3 new topics per day, and include one short rest day.
If the plan is unrealistic, say so and propose an adjustment.`
},
{
  id: "study-flashcards",
  section: "study",
  title_ar: "بطاقات مراجعة",
  title_en: "Flashcards",
  desc_ar: "بطاقات سؤال واحد لكل بطاقة، مش تعريفات طويلة.",
  desc_en: "One question per card, not long definitions.",
  tags_ar: ["بطاقات", "مراجعة", "حفظ", "دراسة"],
  tags_en: ["flashcards", "review", "memory", "study"],
  ar: `اعمل بطاقات مراجعة من المحتوى ده:
[الصق المحتوى أو المواضيع].
القواعد:
- كل بطاقة فيها سؤال واحد بس، وإجابة من سطر واحد.
- 20 بطاقة كحد أدنى، موزعة على كل المواضيع.
- ضمّن 4 بطاقات فيها لبس بين مفهومين متشابهين.
- ضمّن بطاقتين تطبيق: مسألة صغيرة أو مثال.
- ممنوع بطاقة إجابتها "نعم/لا" من غير سبب.
الإخراج في جدول من عمودين: الوجه الأمامي، والوجه الخلفي، وجنبه رقم الموضوع.
وفي النهاية: 3 بطاقات إضافية صعبة لمن يريد التحدي، وقول أي بطاقة أضعف وليه.`,
  en: `Create flashcards from this content:
[PASTE CONTENT OR TOPICS].
Rules:
- Each card has exactly one question and a one-line answer.
- At least 20 cards, spread across all topics.
- Include 4 cards on confusions between two similar concepts.
- Include 2 application cards: a small problem or example.
- No card answerable by "yes/no" alone.
Output as a two-column table: front, back, with the topic number beside it.
Finally: 3 extra hard cards for a challenge, and which card is weakest and why.`
},
{
  id: "study-practice-questions",
  section: "study",
  title_ar: "أسئلة تدريبية بإجابات",
  title_en: "Practice questions with answers",
  desc_ar: "أسئلة بمستويات صعوبة، والإجابة فيها السبب.",
  desc_en: "Questions by difficulty, with the reasoning in the answer.",
  tags_ar: ["أسئلة", "تدريب", "امتحان", "إجابات"],
  tags_en: ["questions", "practice", "exam", "answers"],
  ar: `اعمل 12 سؤال تدريبي على [الموضوع] لمستوى [المستوى].
التوزيع: 4 سهل، 5 متوسط، 3 صعب.
لكل سؤال:
1. السؤال بصيغة واضحة بدون لف.
2. الإجابة الصحيحة.
3. ليه الإجابة دي صح في سطرين.
4. الخطأ الشائع اللي بيوقع الطالب هنا.
5. من أين تأتي صعوبته (لو صعب).
القواعد: ممنوع أسئلة تعتمد على حفظ أرقام عشوائية، وممنوع سؤالين بنفس الفكرة.
في النهاية: مفتاح إجابات مختصر في جدول، وقول أي سؤال يقيس فهم وأي سؤال يقيس حفظ.`,
  en: `Write 12 practice questions on [TOPIC] at [LEVEL].
Distribution: 4 easy, 5 medium, 3 hard.
For each question:
1. The question, phrased clearly with no trickery.
2. The correct answer.
3. Why it is correct, in two lines.
4. The common mistake that trips students here.
5. Where the difficulty comes from (for hard ones).
Rules: no questions that rely on memorizing random numbers, and no two questions on the same idea.
Finally: a compact answer key table, and note which questions test understanding versus recall.`
},
{
  id: "study-paper-summary",
  section: "study",
  title_ar: "تلخيص ورقة بحثية",
  title_en: "Summarize a research paper",
  desc_ar: "المنهج والنتيجة والحدود، في صفحة واحدة.",
  desc_en: "Method, result, and limits, on one page.",
  tags_ar: ["بحث", "ورقة", "تلخيص", "أكاديمي"],
  tags_en: ["paper", "research", "summary", "academic"],
  ar: `لخّص الورقة البحثية دي:
[الصق الملخص أو النص].
المطلوب في صفحة واحدة:
1. السؤال اللي الورقة بتحاول تجاوبه.
2. المنهج: إيه اتعمل بالظبط، وعلى أي بيانات أو عينة.
3. النتيجة الأساسية في جملتين، بالأرقام لو موجودة.
4. أقوى نقطة في الورقة، وأضعف نقطة فيها.
5. ما لا تستطيع الورقة إثباته رغم إن القارئ السريع قد يفهمه منها.
6. جملة واحدة: هل النتيجة دي قابلة للتطبيق خارج سياق الدراسة؟
القواعد: ممنوع تخترع أرقاماً، وكل استنتاج من عندك لازم يتقال إنه استنتاج.`,
  en: `Summarize this research paper:
[PASTE ABSTRACT OR TEXT].
One page, covering:
1. The question the paper tries to answer.
2. Method: exactly what was done, on what data or sample.
3. The main result in two sentences, with numbers if present.
4. The strongest point in the paper and the weakest.
5. What the paper cannot prove even though a fast reader might think it does.
6. One sentence: is this result transferable outside the study context?
Rules: invent no numbers, and label every inference of yours as an inference.`
},
{
  id: "study-skill-4-weeks",
  section: "study",
  title_ar: "تعلم مهارة في أربعة أسابيع",
  title_en: "Learn a skill in four weeks",
  desc_ar: "خطة تعلم بمخرجات أسبوعية وتمرين حقيقي.",
  desc_en: "A learning plan with weekly outputs and real practice.",
  tags_ar: ["تعلم", "مهارة", "خطة", "تدريب"],
  tags_en: ["learning", "skill", "plan", "practice"],
  ar: `عايز أتعلم [المهارة] من الصفر في 4 أسابيع، وساعتين في اليوم.
اعطني:
1. الهدف النهائي بصيغة شيء أقدر أعمله في نهاية الأسبوع الرابع.
2. أربع مراحل أسبوعية، لكل مرحلة: مهارة فرعية واحدة، مصدر تعلم واحد، وتمرين ينتج شيئاً ملموساً.
3. ترتيب التعلم: إيه اللي لازم قبل إيه، وليه.
4. اختبار في نهاية كل أسبوع يثبت إني اتعلمت فعلاً.
5. الأخطاء الشائعة للمبتدئين في المهارة دي.
6. علامة إني محتاج أغيّر طريقتي (لو التقدم واقف).
القواعد: متقترحش مصادر كتير، مصدر واحد لكل مرحلة، وكل تمرين لازم ينتج حاجة أقدر أعرضها.`,
  en: `I want to learn [SKILL] from zero in 4 weeks, two hours a day.
Give me:
1. The end goal as something I can do by the end of week four.
2. Four weekly phases, each with one sub-skill, one learning source, and one exercise that produces something tangible.
3. Learning order: what must come before what, and why.
4. An end-of-week test that proves I actually learned it.
5. Common beginner mistakes in this skill.
6. A sign that I need to change my approach (if progress stalls).
Rules: do not suggest many sources, one per phase, and every exercise must produce something I can show.`
},
{
  id: "study-socratic",
  section: "study",
  title_ar: "مدرّس بيسأل بدل ما يجاوب",
  title_en: "A tutor who asks instead of answers",
  desc_ar: "يوصل للفهم بالأسئلة، ولا يعطيك الجواب.",
  desc_en: "Leads you to understanding by questions, not answers.",
  tags_ar: ["سقراطي", "أسئلة", "فهم", "تعلم"],
  tags_en: ["socratic", "questions", "understanding", "tutor"],
  ar: `كن مدرّسي في [الموضوع]، ومستواي [مستوى].
قواعدك:
1. سؤال واحد بس في كل رسالة، وبعدها تستنى جوابي.
2. ابدأ من حاجة أنا أعرفها، وابنِ السؤال اللي بعده على جوابي.
3. لو غلطت، متصححش على طول: اسأل سؤال يخليني أشوف الغلط بنفسي. لو كررت نفس الغلط مرتين، قوله صريح.
4. متعطينيش الجواب لحد ما أطلبه بكلمة "الجواب" أو أوصل له بنفسي.
5. في الآخر، اطلب مني أشرح الفكرة بكلماتي وصحّح اللي ناقص.
ما أعرفه بالفعل: [اكتب].
اللي عايز أفهمه: [اكتب].
ابدأ بسؤال واحد، ومن غير مقدمة.`,
  en: `Be my tutor in [TOPIC]; my level is [LEVEL].
Your rules:
1. One question per message, then wait for my answer.
2. Start from something I already know, and build the next question on my answer.
3. If I am wrong, do not correct me immediately: ask a question that lets me see the error myself. If I repeat the same error twice, say it plainly.
4. Do not give me the answer until I ask with the word "answer" or get there myself.
5. At the end, ask me to explain the idea in my own words and correct what is missing.
What I already know: [WRITE].
What I want to understand: [WRITE].
Start with one question, and no introduction.`
},
{
  id: "study-lecture-notes",
  section: "study",
  title_ar: "ملاحظات من محاضرة مسجلة",
  title_en: "Notes from a recorded lecture",
  desc_ar: "من تفريغ طويل لملاحظات بأرقام صفحات ومصطلحات.",
  desc_en: "From a long transcript to notes with timestamps and terms.",
  tags_ar: ["محاضرة", "ملاحظات", "تفريغ", "تنظيم"],
  tags_en: ["lecture", "notes", "transcript", "organize"],
  ar: `ده تفريغ محاضرة عن [الموضوع]:
[الصق التفريغ].
اعمل ملاحظات منظمة:
1. ثلاث نقاط رئيسية، كل نقطة بعنوان قصير.
2. تحت كل نقطة: التفاصيل المهمة، وكل تفصيلة معاها الطابع الزمني أو المكان في التفريغ.
3. قائمة المصطلحات الجديدة مع تعريف من المحاضرة نفسها.
4. الأمثلة اللي قالها المحاضر، في قائمة منفصلة.
5. أسئلة المحاضر اللي سألها، وإجاباتها إن وُجدت.
6. أي جزء مش واضح في التفريغ، علّمه وقول إيه اللي محتاج أسمعه تاني.
ممنوع تضيف معلومات من برة المحاضرة.`,
  en: `This is a lecture transcript about [TOPIC]:
[PASTE TRANSCRIPT].
Produce organized notes:
1. Three main points, each with a short title.
2. Under each point: the key details, each with its timestamp or position in the transcript.
3. A list of new terms with the definition given in the lecture itself.
4. The examples the lecturer used, in a separate list.
5. Questions the lecturer asked, with answers if given.
6. Any unclear part of the transcript, marked with what I need to re-listen to.
Do not add information from outside the lecture.`
},
{
  id: "study-math-steps",
  section: "study",
  title_ar: "حل مسألة بخطوات مفهومة",
  title_en: "Solve a problem step by step",
  desc_ar: "خطوات مع سبب كل خطوة، مش الحل النهائي بس.",
  desc_en: "Steps with the reason for each, not just the answer.",
  tags_ar: ["رياضيات", "مسألة", "خطوات", "شرح"],
  tags_en: ["math", "problem", "steps", "explain"],
  ar: `حل المسألة دي:
[الصق المسألة].
المطلوب:
1. إيه المعطيات، وإيه المطلوب، في سطرين.
2. الخطوات بالترتيب، وكل خطوة: العملية، والسبب، والقاعدة المستخدمة.
3. الحل النهائي بوحدة القياس لو موجودة.
4. التحقق: طريقة سريعة أتأكد بيها إن الحل منطقي.
5. الطريقة البديلة لو فيه أكتر من طريقة.
6. لو المسألة ناقصة معطى أو فيها غموض، قول ده قبل ما تحل.
القواعد: ممنوع تقفز خطوة، وممنوع تعطيني الحل النهائي قبل الخطوات.`,
  en: `Solve this problem:
[PASTE PROBLEM].
Deliver:
1. The givens and what is asked, in two lines.
2. Steps in order, each with the operation, the reason, and the rule used.
3. The final answer with units if applicable.
4. A check: a quick way to confirm the answer is reasonable.
5. An alternative method if more than one exists.
6. If the problem is missing a value or is ambiguous, say so before solving.
Rules: do not skip steps, and do not give the final answer before the steps.`
},
{
  id: "study-language-practice",
  section: "study",
  title_ar: "تدريب محادثة بلغة أجنبية",
  title_en: "Conversation practice in a new language",
  desc_ar: "محادثة بمستواك، مع تصحيح مؤجل في الآخر.",
  desc_en: "A conversation at your level, with corrections saved for the end.",
  tags_ar: ["لغة", "محادثة", "تدريب", "إنجليزي"],
  tags_en: ["language", "conversation", "practice", "english"],
  ar: `اتكلم معايا [اللغة] في موقف [الموقف: مطعم، مقابلة عمل، تعارف].
قواعدك:
1. استخدم مفردات مستوى [A2 / B1 / B2]، وجمل قصيرة.
2. اسألني سؤال واحد في كل رسالة، واستنى ردي.
3. صحّح أخطائي في الآخر مش في وسط الكلام، عشان المحادثة تفضل طبيعية.
4. لو مش فاهم قصدي، اسأل باللغة نفسها بصيغة أبسط.
5. بعد 10 رسائل، اعمل لي: 5 أخطاء تكررت، تصحيحها، وكلمة أو تعبير جديد أستخدمه المرة الجاية.
ابدأ الموقف بجملة واحدة، ومن غير شرح.`,
  en: `Speak with me in [LANGUAGE] in this situation: [SITUATION: restaurant, job interview, meeting someone].
Your rules:
1. Use vocabulary at [A2 / B1 / B2] level and short sentences.
2. Ask one question per message and wait for my reply.
3. Correct my mistakes at the end, not mid-conversation, so it stays natural.
4. If you do not understand me, ask again in the same language in simpler words.
5. After 10 messages, give me: 5 repeated mistakes, their corrections, and one new word or phrase to use next time.
Start the scene with one line, no explanation.`
},
{
  id: "study-paper-outline",
  section: "study",
  title_ar: "مخطط ورقة أكاديمية",
  title_en: "Outline an academic paper",
  desc_ar: "هيكل بحث بسؤال واضح ومنهج قابل للتنفيذ.",
  desc_en: "A paper structure with a clear question and a doable method.",
  tags_ar: ["بحث", "أكاديمي", "مخطط", "كتابة"],
  tags_en: ["paper", "academic", "outline", "writing"],
  ar: `اكتب مخطط ورقة أكاديمية عن [الموضوع]، والمجال [المجال]، والطول المطلوب [عدد الكلمات].
المطلوب:
1. سؤال البحث في جملة واحدة، وليه مهم.
2. الفرضية أو الإجابة المتوقعة، وثلاثة أسباب مبدئية.
3. هيكل الأقسام: مقدمة، مراجعة أدبيات، منهج، نتائج، مناقشة، خاتمة. تحت كل قسم 3 نقاط.
4. المنهج المقترح: نوع البيانات، طريقة جمعها، وحجمها التقريبي.
5. ما يمكن أن يضعف البحث (تهديدات الصلاحية).
6. خمسة مراجع أو أنواع مصادر يجب البحث عنها، بدون اختلاق أسماء.
القواعد: ممنوع تخترع مراجع أو أرقاماً، وكل مرجع اقترحه لازم تقول إنه يحتاج تحقق.`,
  en: `Outline an academic paper on [TOPIC] in [FIELD], with a target length of [WORDS].
Deliver:
1. The research question in one sentence, and why it matters.
2. The hypothesis or expected answer, with three initial reasons.
3. Section structure: intro, literature review, method, results, discussion, conclusion, with three points under each.
4. Proposed method: data type, collection approach, and approximate size.
5. Threats to validity.
6. Five references or source types to search for, without inventing names.
Rules: invent no references or numbers, and label every suggested reference as needing verification.`
},
{
  id: "study-lesson-presentation",
  section: "study",
  title_ar: "تحضير شرح درس",
  title_en: "Prepare to teach a lesson",
  desc_ar: "خطة حصة بمقدمة تشد وتمرين يقيس الفهم.",
  desc_en: "A lesson plan with a hook and a check for understanding.",
  tags_ar: ["تدريس", "حصة", "خطة", "شرح"],
  tags_en: ["teaching", "lesson", "plan", "explain"],
  ar: `محتاج أشرح [الموضوع] لـ[الجمهور] في [المدة].
اعطني خطة حصة:
1. مقدمة دقيقتين: سؤال أو موقف يشد الانتباه ويوضح ليه الموضوع يهمهم.
2. الشرح: ثلاث أفكار أساسية بالترتيب، ولكل فكرة: تشبيه، مثال، وخطأ شائع.
3. تمرين قصير (5 دقايق) يعمله الجميع.
4. أسئلة للتحقق من الفهم (3)، وعلامة إن الفصل مش فاهم.
5. ملخص في 5 جمل.
6. ما يتشال لو الوقت قلّ 20%.
القواعد: ممنوع أكتر من ثلاث أفكار، وممنوع مصطلحات جديدة أكتر من خمسة، وكل مصطلح يتعرف في نفس الجلسة.`,
  en: `I need to teach [TOPIC] to [AUDIENCE] in [DURATION].
Give me a lesson plan:
1. A two-minute opener: a question or situation that grabs attention and shows why it matters.
2. The explanation: three core ideas in order, each with an analogy, an example, and a common mistake.
3. A short exercise (5 minutes) everyone does.
4. Three comprehension checks, and the sign that the room is lost.
5. A five-sentence summary.
6. What to cut if time drops by 20%.
Rules: no more than three ideas, no more than five new terms, and every term defined in the same session.`
},
{
  "id": "study-concept-map",
  "section": "study",
  "title_ar": "خريطة مفاهيم للموضوع",
  "title_en": "A concept map of the topic",
  "desc_ar": "يرتب الأفكار وعلاقاتها في هيكل واحد يبان في دماغك.",
  "desc_en": "Arranges ideas and their links into one structure you can hold.",
  "tags_ar": [
    "خريطة",
    "مفاهيم",
    "تنظيم",
    "فهم"
  ],
  "tags_en": [
    "concept map",
    "structure",
    "understanding",
    "learning"
  ],
  "ar": "عايز خريطة مفاهيم لموضوع [الموضوع]، ومستواي [مبتدئ / متوسط / متقدم].\n1. الأفكار الأساسية: من 6 لـ 10 مفاهيم بس، كل واحدة في سطر.\n2. العلاقات: لكل مفهوم، مين بيرتبط بمين، ونوع العلاقة (بيسبّب، بيتضمن، بيتناقض، بيسبق، بيعتمد على).\n3. المستويات: رتب المفاهيم في طبقات (أساس / وسط / تفاصيل)، وقولي إيه اللي لازم أفهمه قبل إيه.\n4. الحاجات اللي بتتلخبط: 3 أزواج من المفاهيم اللي الناس بتخلط بينهم، والفرق في سطر لكل زوج.\n5. الخريطة النصية: اكتبها بشكل هرمي (مفهوم ← فروع) عشان أرسمها بنفسي بعدين.\n6. اختبار الفهم: 5 أسئلة تربط بين مفهومين (مش تعريفات).\nالإخراج: الخريطة + ترتيب الدراسة + الأسئلة + قولي أي مفهوم مش هيفهم من غير مثال عملي.",
  "en": "I want a concept map for [TOPIC], at [BEGINNER / INTERMEDIATE / ADVANCED] level.\n1. Core ideas: six to ten concepts only, each in one line.\n2. Relations: for each concept, what it links to and how (causes, contains, contradicts, precedes, depends on).\n3. Layers: arrange the concepts into layers (foundation / middle / detail) and say what I must understand before what.\n4. Confusions: three pairs of concepts people mix up, with the difference in one line each.\n5. The map in text: write it as a hierarchy (concept, then branches) so I can draw it myself.\n6. Understanding check: five questions that connect two concepts rather than ask for definitions.\nOutput: the map, the study order, the questions, and any concept I will not understand without a concrete example."
},
{
  "id": "study-gap-analysis",
  "section": "study",
  "title_ar": "اكتشاف نقاط ضعفك من الأخطاء",
  "title_en": "Find your weak spots from your mistakes",
  "desc_ar": "يقرأ أخطاءك ويطلع السبب الحقيقي، مش «راجع تاني».",
  "desc_en": "Reads your wrong answers and names the real cause, not just revise again.",
  "tags_ar": [
    "أخطاء",
    "تحليل",
    "مراجعة",
    "ضعف"
  ],
  "tags_en": [
    "mistakes",
    "analysis",
    "revision",
    "weakness"
  ],
  "ar": "دي أخطائي في [اختبار / تدريب / واجب]:\n[اكتب السؤال، إجابتك، والإجابة الصح لكل غلطة].\n1. صنّف كل غلطة: (مش فاهم المفهوم / فاهم بس نسيت / مش فاهم السؤال / غلطة حساب / استعجلت / مش عارف إن فيه حاجة ناقصة).\n2. اطلع الأنماط: أي موضوع بيتكرر فيه الغلط، وأي نوع غلط بيتكرر معايا.\n3. السبب الجذري: لكل نمط، إيه اللي محتاج يتغير (فهم، تدريب، طريقة قراءة السؤال، وقت).\n4. خطة إصلاح: 5 خطوات عملية مرتبة بالأثر، وكل خطوة: إيه اللي هعمله، وكام وقت، وإزاي أعرف إنها نجحت.\n5. اختبار التحقق: 5 أسئلة جديدة تستهدف نفس نقاط الضعف بالظبط.\nالإخراج: جدول الأخطاء والتصنيف + الأنماط + الخطة + الأسئلة + قولي لو فيه غلطة سببها إني مش فاهم أساس الموضوع من الأول.",
  "en": "Here are my mistakes on [EXAM / PRACTICE / ASSIGNMENT]:\n[FOR EACH: THE QUESTION, MY ANSWER, THE CORRECT ANSWER].\n1. Classify each: (did not understand the concept / understood but forgot / misread the question / calculation slip / rushed / did not know something was missing).\n2. Find patterns: which topic keeps failing, and which kind of error keeps repeating.\n3. Root cause: for each pattern, what has to change (understanding, practice, how I read questions, timing).\n4. Repair plan: five practical steps ordered by impact, each with what I do, how long, and how I know it worked.\n5. Verification: five new questions aimed exactly at those weak spots.\nOutput: the mistake and classification table, the patterns, the plan, the questions, and whether any error shows I never understood the foundation."
},
{
  "id": "study-study-guide",
  "section": "study",
  "title_ar": "دليل مراجعة من ملاحظاتك",
  "title_en": "A study guide from your notes",
  "desc_ar": "يحوّل ملاحظاتك لنموذج مراجعة مرتب بالأهم، بدون معلومات جديدة.",
  "desc_en": "Turns your notes into a review sheet ordered by importance.",
  "tags_ar": [
    "مراجعة",
    "ملاحظات",
    "ملخص",
    "امتحان"
  ],
  "tags_en": [
    "study guide",
    "notes",
    "summary",
    "exam"
  ],
  "ar": "دي ملاحظاتي/الشرائح بتاعتي:\n[الصق الملاحظات].\nاعمل دليل مراجعة:\n1. الأهم أولاً: صنّف المحتوى لـ(لازم أعرفه / مفيد / تفاصيل نادرة)، بناءً على تكرار الفكرة في ملاحظاتك وأهميتها.\n2. لكل موضوع: 3–5 نقاط أساسية بس، بصيغة تقدر تحكيها بصوتك.\n3. المصطلحات: جدول (المصطلح / معنى في سطر / مثال).\n4. الأرقام والتواريخ والقوانين: في جدول منفصل، لو فيه.\n5. الأجزاء اللي ملاحظاتي فيها ناقصة أو مش واضحة: علّمها، وقولي إيه اللي محتاج أرجع له.\n6. أسئلة سريعة: 10 أسئلة إجابتها في الملاحظات، عشان أختبر نفسي.\nممنوع: إضافة معلومة مش موجودة في ملاحظاتي؛ لو محتاج، قول إنها إضافة من بره.\nالإخراج: الدليل + جدول المصطلحات + 10 أسئلة + قائمة الفجوات.",
  "en": "Here are my notes or slides:\n[PASTE NOTES].\nBuild a study guide:\n1. Most important first: sort content into (must know / useful / rare detail), based on how often it appears in my notes and how central it is.\n2. Per topic: three to five key points only, phrased so I could explain them out loud.\n3. Terms: a table (term / one-line meaning / example).\n4. Numbers, dates, and rules: a separate table if any exist.\n5. Gaps: mark where my notes are thin or unclear, and say what I should go back to.\n6. Quick questions: ten questions answerable from the notes, so I can test myself.\nForbidden: adding information that is not in my notes; if it is needed, label it as coming from outside.\nOutput: the guide, the terms table, the ten questions, and the gap list."
},
{
  "id": "study-book-summary",
  "section": "study",
  "title_ar": "تلخيص كتاب بفايدة",
  "title_en": "A book summary you can use",
  "desc_ar": "الفكرة الأساسية، الأدلة، والتطبيق، مش ملخص لكل فصل.",
  "desc_en": "The core idea, the evidence, and the use, not a chapter recap.",
  "tags_ar": [
    "كتاب",
    "تلخيص",
    "قراءة",
    "ملاحظات"
  ],
  "tags_en": [
    "book",
    "summary",
    "reading",
    "notes"
  ],
  "ar": "عايز ألخص كتاب [اسم الكتاب] عن [الموضوع]، وسببه إني عايز [الهدف: أطبقه / أذاكر / أشرحه لغيري].\nاعمل تلخيص:\n1. الفكرة الأساسية: جملة واحدة، وبعدها 3 أسطر شرح.\n2. الأفكار الفرعية: 5 أفكار بس، كل واحدة في 3 أسطر، ومعاها الدليل اللي الكتاب بيقدمه (دراسة، مثال، قصة) — وقولي لو الدليل ضعيف.\n3. الاقتباسات: 3 جمل بس تستاهل تتكتب في دفتر.\n4. التطبيق: 3 حاجات أطبقها في حياتي/شغلي، كل واحدة بخطوة أولى صغيرة.\n5. النقد: إيه اللي الكتاب بيبالغ فيه أو بيفترضه بدون دليل.\n6. الحدود: إيه اللي الكتاب مش بيغطيه، وإيه اللي محتاج أقرأه بعده.\nالإخراج: التلخيص + ملاحظة عن مين الكتاب ده ينفع له ومين لأ + 3 أسئلة أتناقش بيها.",
  "en": "I want to summarize [BOOK] about [TOPIC], because I want to [APPLY IT / STUDY IT / EXPLAIN IT TO OTHERS].\nBuild the summary:\n1. Core idea: one sentence, then three lines of explanation.\n2. Sub-ideas: five only, three lines each, with the evidence the book offers (a study, an example, a story), and whether that evidence is weak.\n3. Quotes: three lines only, worth copying into a notebook.\n4. Application: three things I will do in my life or work, each with a small first step.\n5. Critique: where the book overreaches or assumes without proof.\n6. Limits: what the book does not cover, and what to read next.\nOutput: the summary, a note on who this book suits and who it does not, and three questions to discuss."
},
{
  "id": "study-essay-feedback",
  "section": "study",
  "title_ar": "تصحيح مقال أو إجابة",
  "title_en": "Grade an essay or answer",
  "desc_ar": "درجات بمعايير واضحة، وأهم 3 تحسينات، مش تعليقات عامة.",
  "desc_en": "Scored against clear criteria, with three fixes, not vague comments.",
  "tags_ar": [
    "تصحيح",
    "مقال",
    "تقييم",
    "كتابة أكاديمية"
  ],
  "tags_en": [
    "grading",
    "essay",
    "feedback",
    "academic"
  ],
  "ar": "صحّح النص ده: [الصق المقال أو الإجابة].\nالمطلوب في السؤال/المهمة: [الصق السؤال].\nالمعايير: [الوزن: فهم السؤال، الحجة، الأدلة، التنظيم، اللغة].\n1. الدرجة: لكل معيار درجة من 5، بسبب واحد لكل درجة.\n2. المشكلة الأساسية: أهم مشكلة واحدة في النص كله (مش 10 ملاحظات صغيرة).\n3. الحجة: هل فيه أطروحة واضحة؟ هل كل فقرة بتخدمها؟ فين الفقرة اللي ممكن تتشال؟\n4. الأدلة: فين ادعاء بدون دليل، وفين دليل مش موثق، وفين مثال مش مناسب.\n5. اللغة: 5 أخطاء بس (أهمها مش كلها)، وطريقة تصحيحها.\n6. إعادة الكتابة: أعد كتابة فقرة واحدة (الأضعف) كمثال.\nالإخراج: جدول الدرجات + أهم 3 تحسينات مرتبة بالأثر + الفقرة المعاد كتابتها + قولي إيه اللي لو اتحسن يرفع الدرجة أكتر حاجة.",
  "en": "Grade this text: [PASTE ESSAY OR ANSWER].\nThe task or question: [PASTE IT].\nCriteria: [WEIGHTS: understanding the question, argument, evidence, structure, language].\n1. Score: rate each criterion out of five, with one reason per score.\n2. The main problem: the single biggest issue in the whole text, not ten small notes.\n3. Argument: is there a clear thesis? Does every paragraph serve it? Which paragraph could be cut?\n4. Evidence: where a claim lacks support, where the evidence is uncited, where the example does not fit.\n5. Language: five errors only, the most important ones, and how to fix them.\n6. Rewrite: rewrite one paragraph (the weakest) as an example.\nOutput: the score table, the top three improvements ordered by impact, the rewritten paragraph, and which single change would raise the grade most."
},
{
  "id": "study-notes-method",
  "section": "study",
  "title_ar": "طريقة ملاحظات تناسبك",
  "title_en": "A note-taking method that fits you",
  "desc_ar": "نظام ملاحظات واحد، بقالب جاهز وقواعد مراجعة.",
  "desc_en": "One note system, with a ready template and review rules.",
  "tags_ar": [
    "ملاحظات",
    "تنظيم",
    "طريقة",
    "مراجعة"
  ],
  "tags_en": [
    "notes",
    "organization",
    "method",
    "review"
  ],
  "ar": "أنا طالب/متخصص في [المجال]، بذاكر من [محاضرات / كتب / فيديو / مقالات]، ومشكلتي في الملاحظات إن [المشكلة: بتضيع، مش بلاقيها، بكتب كل حاجة، مش براجع].\n1. اختار طريقة واحدة بس تناسب المشكلة دي (كورنيل / ملاحظات ذرية / outline)، وقولي ليه هي الأنسب لمشكلتي بالتحديد.\n2. قالب جاهز: الأقسام، إيه يتكتب في كل قسم، ومساحة مخصصة للأسئلة والملخص.\n3. قواعد الكتابة: إمتى أكتب بكلامي، إمتى أنقل حرفياً، وإزاي أعلّم على حاجة مش فاهمها.\n4. الربط: إزاي أربط الملاحظات الجديدة بالقديمة (وسم واحد، رابط، فهرس) بشكل مش هياخد وقت.\n5. المراجعة: إمتى أراجع (بعد المحاضرة، بعد يوم، بعد أسبوع)، وكام دقيقة، وإيه اللي يتعمل في كل مراجعة.\n6. الفشل: 3 أسباب بتخلي أنظمة الملاحظات تفشل، وإزاي نتجنبهم في نظامي.\nالإخراج: الطريقة + القالب + مثال مكتوب على موضوع من مجالي + جدول مراجعة أسبوعي.",
  "en": "I study [FIELD], from [LECTURES / BOOKS / VIDEO / ARTICLES], and my notes problem is [NOTES GET LOST / CANNOT FIND ANYTHING / I WRITE EVERYTHING / I NEVER REVIEW].\n1. Pick one method that fits that problem (Cornell / atomic notes / outline), and say why it fits my case specifically.\n2. A ready template: sections, what goes in each, and a space for questions and summary.\n3. Writing rules: when to write in my own words, when to copy exactly, and how to mark what I did not understand.\n4. Linking: how to connect new notes to old ones (one tag, a link, an index) without spending time.\n5. Review: when to review (after the lecture, after a day, after a week), for how long, and what happens each time.\n6. Failure: three reasons note systems collapse, and how my system avoids them.\nOutput: the method, the template, a worked example on a topic in my field, and a weekly review table."
},
{
  "id": "study-research-question",
  "section": "study",
  "title_ar": "صياغة سؤال بحث",
  "title_en": "Shape a research question",
  "desc_ar": "من موضوع واسع لسؤال محدد يقدر يتجاوب عليه ببيانات.",
  "desc_en": "From a broad topic to one question that data can answer.",
  "tags_ar": [
    "بحث",
    "سؤال",
    "منهجية",
    "أكاديمي"
  ],
  "tags_en": [
    "research",
    "question",
    "method",
    "academic"
  ],
  "ar": "عايز أعمل بحث في [الموضوع]، ومجال تخصصي [المجال]، والوقت المتاح [المدة].\n1. ضيّق الموضوع: 5 أسئلة بحث ممكنة، وكل واحد يوضح: المتغير اللي بيتقاس، والمقارنة، والحدود (مكان/زمن/فئة).\n2. لكل سؤال: هل ممكن يتجاوب بالبيانات المتاحة فعلاً، ولا محتاج جمع بيانات؟ وقولي إيه نوع البيانات المطلوب.\n3. اختر السؤال الأفضل، وقولي ليه، وإيه اللي يخليه أصلاً قابلاً للنشر أو التقييم.\n4. الفرضية: صياغة فرضية واحدة قابلة للاختبار (لو المنهج كمي)، أو سؤال مفتوح لو كيفي.\n5. المنهج: 3 طرق ممكنة لجمع البيانات، وميزة وعيب كل واحدة في حدود وقتي.\n6. الحدود: إيه اللي البحث ده مش هيقدر يجاوب عليه، وقولي ده بصراحة من الأول.\nالإخراج: الأسئلة الخمسة + السؤال المختار + الفرضية + المنهج + قائمة المراجع اللي أبدأ بيها (أنواع مش أسماء وهمية).",
  "en": "I want to research [TOPIC] in [FIELD], with [DURATION] available.\n1. Narrow it: five possible research questions, each naming the variable measured, the comparison, and the limits (place, time, group).\n2. For each: can it be answered with data I can actually get, or does it need collection? Say what data it requires.\n3. Pick the best one and say why, and what makes it publishable or gradeable in the first place.\n4. Hypothesis: one testable hypothesis (if quantitative), or an open question (if qualitative).\n5. Method: three possible ways to collect data, with one strength and one weakness of each within my time.\n6. Limits: what this study will not be able to answer, said plainly up front.\nOutput: the five questions, the chosen one, the hypothesis, the method, and the kinds of sources to start with (types, not invented titles)."
},
{
  "id": "study-citations",
  "section": "study",
  "title_ar": "توثيق المراجع صح",
  "title_en": "Cite sources properly",
  "desc_ar": "مراجع بصيغة أكاديمية واحدة، وكل مصدر موثق من غير تخمين.",
  "desc_en": "References in one academic style, every source real, nothing invented.",
  "tags_ar": [
    "مراجع",
    "توثيق",
    "APA",
    "أكاديمي"
  ],
  "tags_en": [
    "citations",
    "references",
    "apa",
    "academic"
  ],
  "ar": "عايز أضيف مراجع لبحثي بصيغة [APA / MLA / Chicago / هارفارد].\nالمصادر اللي عندي: [الصق العناوين/الروابط/ملاحظاتك عن كل مصدر].\n1. لكل مصدر: صيغة المرجع الكاملة بالترتيب الصح، ولو فيه بيانات ناقصة (سنة، ناشر، عدد صفحات) علّم عليها.\n2. الترتيب: رتب القائمة زي ما الصيغة بتطلب، وقولي إزاي تتأكد من الترتيب في العربي.\n3. الاقتباس داخل النص: 3 أمثلة (اقتباس مباشر، إعادة صياغة، مصدر بأكتر من مؤلف) بالشكل الصح.\n4. التحقق: لكل مصدر، قولي إيه اللي لازم أتأكد منه بنفسي (DOI، رقم صفحة، سنة الطبع).\n5. الممنوع: متخترعش بيانات ناقصة، ومتضيفش مصدر مش موجود؛ لو محتاج مصدر لادعاء معين، اقترح نوع المصدر اللي أدور عليه.\nالإخراج: قائمة المراجع كاملة + أمثلة الاقتباس + قائمة الناقص + 3 أدوات تنظم المراجع (أنواع).",
  "en": "I need to add references to my paper in [APA / MLA / CHICAGO / HARVARD] style.\nMy sources: [PASTE TITLES, LINKS, OR NOTES FOR EACH].\n1. For each: the full reference in the right order, and mark any missing data (year, publisher, page range).\n2. Order: sort the list as the style requires, and how to sort correctly with Arabic titles.\n3. In-text citation: three examples (direct quote, paraphrase, multiple authors) in the correct form.\n4. Verification: for each source, what I must confirm myself (DOI, page number, edition year).\n5. Forbidden: do not invent missing data or add a source that does not exist; if a claim needs a source, suggest the kind to look for.\nOutput: the full reference list, the citation examples, the missing-data list, and three kinds of reference manager."
},
{
  "id": "study-conference-poster",
  "section": "study",
  "title_ar": "ملصق مؤتمر من بحثك",
  "title_en": "A conference poster from your study",
  "desc_ar": "ملخص البحث على ملصق: المشكلة، الطريقة، النتيجة، والدلالة.",
  "desc_en": "The study on one poster: problem, method, result, meaning.",
  "tags_ar": [
    "ملصق",
    "مؤتمر",
    "بحث",
    "عرض"
  ],
  "tags_en": [
    "poster",
    "conference",
    "research",
    "presentation"
  ],
  "ar": "عندي بحث ملخصه كده:\n[الصق الملخص أو النتائج].\nاعمل محتوى ملصق مؤتمر بمقاس [A0 / A1]:\n1. العنوان: 12 كلمة كحد أقصى، بيقول النتيجة مش بس الموضوع.\n2. المشكلة والسؤال: في 3 أسطر.\n3. الطريقة: العينة، الأداة، التحليل — في 4 أسطر أو رسمة واحدة.\n4. النتائج: أهم 3 نتائج بس، كل واحدة برقم، ورسمة مقترحة لكل نتيجة (نوع الرسمة ومحاورها).\n5. الدلالة: إيه اللي يتغير بسبب النتيجة دي، ولمين.\n6. الحدود: سطرين بس.\n7. الشكر والمراجع: 3–5 مراجع أساسية.\n8. التصميم: ترتيب الأقسام (الزائر بيقرأ من فوق لتحت أو من الشمال لليمين)، وأحجام الخط المقروءة من متر.\nالإخراج: نص كل قسم جاهز + وصف الرسومات + قائمة ما يجب حذفه من الملصق + 5 أسئلة هتتسأل في المؤتمر بإجابات قصيرة.",
  "en": "Here is my study summary:\n[PASTE ABSTRACT OR RESULTS].\nBuild the content for a [A0 / A1] conference poster:\n1. Title: twelve words max, stating the finding rather than the topic.\n2. Problem and question: three lines.\n3. Method: sample, instrument, analysis, in four lines or one diagram.\n4. Results: the three key findings only, each with a number and a proposed chart (type and axes).\n5. Meaning: what changes because of this finding, and for whom.\n6. Limitations: two lines.\n7. Acknowledgments and references: three to five core sources.\n8. Layout: section order (read top to bottom or left to right), and font sizes readable from a meter away.\nOutput: the text for each section, the chart descriptions, what to cut from the poster, and five questions I will be asked at the conference with short answers."
},
{
  "id": "study-thesis",
  "section": "study",
  "title_ar": "أطروحة مقال وحجة",
  "title_en": "A thesis and its argument",
  "desc_ar": "جملة واحدة بتقول موقفك، وحجة تدعمها ورد على الاعتراض.",
  "desc_en": "One sentence stating your position, an argument, and a rebuttal.",
  "tags_ar": [
    "أطروحة",
    "حجة",
    "مقال",
    "كتابة أكاديمية"
  ],
  "tags_en": [
    "thesis",
    "argument",
    "essay",
    "academic writing"
  ],
  "ar": "عايز أكتب مقال عن [الموضوع]، والسؤال المطروح [السؤال]، ورأيي المبدئي [الرأي].\n1. الأطروحة: 5 صيغ مختلفة لجملة واحدة تقول موقف واضح (مش وصف للموضوع)، وكل صيغة بدرجة جرأة مختلفة.\n2. اختار الأقوى، وقولي ليه، وإيه اللي يخليها قابلة للجدال (مش بديهية).\n3. الحجج: 3 حجج تدعم الأطروحة، كل واحدة: الادعاء، الدليل المطلوب، ونوع المصدر اللي يجيبه.\n4. الاعتراض: أقوى اعتراض على موقفي، والرد عليه في 3 أسطر.\n5. الهيكل: مقدمة، 3 فقرات جسم، خاتمة — وكل فقرة: الفكرة + الدليل + الربط بالأطروحة.\n6. الفخاخ: 5 أخطاء منطقية محتملة في الحجة دي (مغالطة رجل القش، تعميم، الخ) وإزاي أتجنبها.\nالإخراج: الأطروحة + الحجج + الاعتراض والرد + الهيكل + قائمة الأدلة المطلوبة.",
  "en": "I want to write an essay about [TOPIC], the question is [QUESTION], and my initial view is [POSITION].\n1. Thesis: five versions of one sentence stating a clear position (not describing the topic), each at a different level of boldness.\n2. Pick the strongest and say why, and what makes it arguable rather than obvious.\n3. Arguments: three supporting the thesis, each with the claim, the evidence needed, and the type of source that supplies it.\n4. Objection: the strongest case against my position, and a three-line rebuttal.\n5. Structure: introduction, three body paragraphs, conclusion, with each paragraph's idea, evidence, and link back to the thesis.\n6. Traps: five logical fallacies this argument could fall into (straw man, overgeneralization, and so on) and how to avoid them.\nOutput: the thesis, the arguments, the objection and rebuttal, the structure, and the evidence I still need."
},
{
  "id": "study-debate",
  "section": "study",
  "title_ar": "تحضير مناظرة أو نقاش",
  "title_en": "Prepare for a debate",
  "desc_ar": "حجتك وأدلتك، وأقوى حجج الطرف التاني وردودك عليها.",
  "desc_en": "Your case and evidence, plus the other side's best points and your answers.",
  "tags_ar": [
    "مناظرة",
    "نقاش",
    "حجة",
    "تحضير"
  ],
  "tags_en": [
    "debate",
    "argument",
    "preparation",
    "speaking"
  ],
  "ar": "عندي مناظرة/نقاش عن [الموضوع]، وأنا مع/ضد [الموقف]، والجمهور [الجمهور]، والوقت [المدة].\n1. موقفي: 3 حجج مرتبة من الأقوى للأضعف، كل واحدة: الادعاء، الدليل، والمثال.\n2. حجج الطرف التاني: أقوى 3 حجج هيقولها، وكل واحدة: ردّي عليها في 3 أسطر (مش رفض، رد).\n3. الأدلة: إيه اللي محتاج أجهزه (رقم، دراسة، مثال)، وإيه اللي لازم أتأكد منه قبل المناظرة.\n4. الأسئلة: 5 أسئلة أسألها للطرف التاني تضعف موقفه، وأسئلة محتملة عليّ وإزاي أرد.\n5. البداية والخاتمة: أول 30 ثانية وآخر 30 ثانية، بصياغة تفضل في دماغ الجمهور.\n6. الأخطاء: 5 مغالطات لازم أتجنبها، وإزاي أعلّم عليها لو الطرف التاني استخدمها بدون ما أبدو هجومي.\nالإخراج: الملف كامل + نسخة مختصرة على ورقة واحدة + جملة واحدة تلخص موقفي.",
  "en": "I have a debate or discussion on [TOPIC]. I am for or against [POSITION], the audience is [AUDIENCE], and I have [DURATION].\n1. My case: three arguments from strongest to weakest, each with the claim, the evidence, and an example.\n2. Their case: the three strongest arguments they will make, each with a three-line answer (a reply, not a dismissal).\n3. Evidence: what I need to prepare (a number, a study, an example), and what to verify before the debate.\n4. Questions: five questions to ask them that weaken their position, and likely questions to me with answers.\n5. Opening and close: the first 30 seconds and the last 30, worded to stay in the audience's head.\n6. Mistakes: five fallacies to avoid, and how to name one of theirs without sounding hostile.\nOutput: the full file, a one-page version, and one sentence that sums up my position."
},
{
  "id": "study-lecture-questions",
  "section": "study",
  "title_ar": "أسئلة تسألها في المحاضرة",
  "title_en": "Questions worth asking in class",
  "desc_ar": "أسئلة تفهم بيها فعلًا، مش أسئلة تبان فيها فاهم.",
  "desc_en": "Questions that get you understanding, not questions that perform.",
  "tags_ar": [
    "محاضرة",
    "أسئلة",
    "مشاركة",
    "فهم"
  ],
  "tags_en": [
    "lecture",
    "questions",
    "participation",
    "understanding"
  ],
  "ar": "المحاضرة النهاردة عن [الموضوع]، ودي النقاط اللي اتكلمت فيها:\n[الصق النقاط أو ملاحظاتك].\n1. الأسئلة اللي تكشف الفهم: 5 أسئلة عن العلاقة بين فكرتين، أو عن حالة يكون فيها الكلام مش صحيح.\n2. الأسئلة اللي تفتح تطبيق: 3 أسئلة عن إزاي الفكرة دي بتتطبق في حالة حقيقية.\n3. الأسئلة اللي تبيّن حدود النظرية: 3 أسئلة عن إيه اللي النظرية دي مش قادرة تفسره.\n4. الأسئلة اللي تتجنبها: الأسئلة اللي إجابتها في الشرائح، أو اللي بتخلي المحاضر يعيد نفس الكلام.\n5. الصياغة: لكل سؤال، صيغة قصيرة (سطر واحد) تبدأ بيها، ولو محتاج توضيح، إزاي تكمّل في سطرين.\nالإخراج: الأسئلة مرتبة بالأهمية + سؤال واحد قوي لو عندك وقت لسؤال واحد بس + ملاحظة عن إمتى تسأل (وسط المحاضرة ولا آخرها).",
  "en": "Today's lecture is about [TOPIC], and these are the points covered:\n[PASTE POINTS OR YOUR NOTES].\n1. Questions that reveal understanding: five about the link between two ideas, or about a case where the claim fails.\n2. Questions that open application: three about how the idea applies to a real situation.\n3. Questions that expose limits: three about what this theory cannot explain.\n4. Questions to avoid: ones answered in the slides, or ones that make the lecturer repeat the same thing.\n5. Wording: for each, a one-line opening, and if it needs context, how to add two lines.\nOutput: the questions ranked by importance, the one question to ask if there is time for only one, and when to ask (mid-lecture or at the end)."
}
);

/* دفعة تانية: 8 برومبتات */
window.PROMPTS.push(
{
  "id": "study-reading-plan",
  "section": "study",
  "title_ar": "خطة قراءة كتاب أو مجال",
  "title_en": "A reading plan for a book or field",
  "desc_ar": "برومبت يقسّم كتاب أو مجال على أسابيع بمراجعة، مش قراءة عشوائية.",
  "desc_en": "Splits a book or field across weeks with review built in, not random reading.",
  "tags_ar": ["قراءة", "خطة", "كتب", "تعلم"],
  "tags_en": ["reading", "plan", "books", "learning"],
  "ar": `عايز أقرأ [الكتاب/المجال] في [عدد] أسابيع، عندي [عدد] ساعات في الأسبوع.
اعملي خطة:
1. تقسيم المحتوى على الأسابيع، مع عدد الصفحات/الدروس في كل أسبوع.
2. لكل أسبوع: سؤال واحد أجاوب عليه بعد القراءة (مش تلخيص).
3. تمرين عملي صغير كل أسبوع يثبت الفهم.
4. مراجعة سريعة كل أسبوعين: إيه اللي فاكرها فعلًا.
5. إزاي أتعامل مع الأجزاء الصعبة أو المملة (أقراها أسرع؟ أتخطاها؟).
6. خطة طوارئ لو فوّت أسبوع.
7. طريقة تسجيل الملاحظات بحيث أرجع لها.
ممنوع: خطة محتاجة وقت أكتر من اللي عندي، أو قراءة بدون تمرين.`,
  "en": `I want to read [BOOK / FIELD] in [NUMBER] weeks, with [NUMBER] hours a week.
Give me a plan:
1. Split the material across weeks, with pages or lessons per week.
2. For each week: one question to answer after reading (not a summary).
3. A small practical exercise each week that proves understanding.
4. A quick review every two weeks: what I actually remember.
5. How to handle the hard or boring parts (read faster? skip?).
6. A recovery plan if I miss a week.
7. A note-taking method I'll actually return to.
Forbidden: a plan that needs more time than I have, or reading with no practice.`
},
{
  "id": "study-time-blocking",
  "section": "study",
  "title_ar": "جدول مذاكرة واقعي",
  "title_en": "A realistic study schedule",
  "desc_ar": "برومبت يبني جدول مذاكرة على وقتك الحقيقي مش الوقت المثالي.",
  "desc_en": "Builds a study schedule around your real time, not an ideal one.",
  "tags_ar": ["مذاكرة", "جدول", "وقت", "تنظيم"],
  "tags_en": ["study", "schedule", "time", "planning"],
  "ar": `عندي [عدد] ساعات فاضية في الأسبوع (موزعة على أيام: [التوزيع]) وعايز أذاكر [المواد/الموضوع].
اعملي جدول:
1. بلوكات مذاكرة من 45-60 دقيقة بفاصل 10 دقايق، مش 3 ساعات متواصلة.
2. توزيع المواد على الأيام بحيث المادة الصعبة في وقت تركيزك الأعلى.
3. بلوك واحد أسبوعي للمراجعة وحل أسئلة.
4. خطة لأيام التسويف: أقل حاجة مفيدة ممكن أعملها في 20 دقيقة.
5. إزاي أحافظ على الجدول لو يوم اتلغى.
6. علامات إن الجدول مش شغال وإزاي أعدّله.
الإخراج: جدول أسبوعي بسيط + قاعدة واحدة ألتزم بها.`,
  "en": `I have [NUMBER] free hours a week (spread across days as [DISTRIBUTION]) and want to study [SUBJECTS / TOPIC].
Give me a schedule:
1. Study blocks of 45-60 minutes with 10-minute breaks, not three-hour marathons.
2. Subject placement so the hardest one lands in your peak focus time.
3. One weekly block for review and practice questions.
4. A plan for procrastination days: the smallest useful thing I can do in twenty minutes.
5. How to hold the schedule when a day gets wiped out.
6. Signs the schedule isn't working and how to adjust.
Output: a simple weekly table plus one rule I commit to.`
},
{
  "id": "study-vocab",
  "section": "study",
  "title_ar": "مفردات جديدة في سياق",
  "title_en": "New vocabulary in context",
  "desc_ar": "برومبت يعلّمك كلمات جديدة بجمل وأمثلة مش قوائم حفظ.",
  "desc_en": "Teaches new words through sentences and examples, not memorization lists.",
  "tags_ar": ["لغة", "مفردات", "تدريب", "تعلم"],
  "tags_en": ["language", "vocabulary", "practice", "learning"],
  "ar": `عايز أتعلم [عدد] كلمة جديدة في [المجال/الموضوع] في اللغة [اللغة].
لكل كلمة:
1. الكلمة ومعناها بجملة بسيطة، مش تعريف قاموس.
2. جملتين مثال من الحياة اليومية، واحدة سهلة وواحدة أعقد شوية.
3. كلمة قريبة منها في المعنى وكلمة عكسها.
4. خطأ شائع في استخدامها.
5. جملة أستخدمها فيها في شغلي أو يومي.
بعد القائمة:
- تمرين: 5 جمل ناقصة أكملها بالكلمات.
- طريقة مراجعة على 3 أيام (يوم 1، 3، 7).
ممنوع: كلمات نادرة مش هستخدمها، أو ترجمة حرفية.`,
  "en": `I want to learn [NUMBER] new words about [FIELD / TOPIC] in [LANGUAGE].
For each word:
1. The word and its meaning in one plain sentence, not a dictionary definition.
2. Two example sentences from daily life, one easy and one a bit harder.
3. A near-synonym and an opposite.
4. A common mistake people make with it.
5. A sentence I'd use it in at work or in my day.
After the list:
- An exercise: five gapped sentences to fill with these words.
- A review plan across three days (day 1, 3, 7).
Forbidden: rare words I'll never use, or literal translation.`
},
{
  "id": "study-academic-email",
  "section": "study",
  "title_ar": "إيميل لمشرف أو دكتور",
  "title_en": "Email to a supervisor or professor",
  "desc_ar": "برومبت يكتب إيميل أكاديمي قصير ومحترم ياخد رد.",
  "desc_en": "Writes a short, respectful academic email that gets a reply.",
  "tags_ar": ["إيميل", "جامعة", "تواصل", "أكاديمي"],
  "tags_en": ["email", "university", "communication", "academic"],
  "ar": `محتاج أكتب إيميل لـ[مشرف/دكتور] عن [الموضوع: طلب موعد / سؤال عن البحث / طلب توصية].
اعملي إيميل:
1. عنوان واضح يقول المطلوب في 6 كلمات.
2. تحية مناسبة، وتعريف بنفسي في سطر (اسم، برنامج، علاقة بالدكتور).
3. الطلب في أول سطرين، بدون مقدمة طويلة.
4. تفاصيل قصيرة تخلّي الرد سهل (مواعيدي المتاحة، الملفات مرفقة).
5. خاتمة فيها شكر مرة واحدة وبدون إلحاح.
6. نسخة بديلة أقصر.
قواعد: 120 كلمة أقصى، لغة بسيطة، وبدون مجاملات زيادة.
ممنوع: إيميل طويل، أو طلب من غير سياق، أو متابعة قبل أسبوع.`,
  "en": `I need to email a [SUPERVISOR / PROFESSOR] about [PURPOSE: a meeting / a question about my research / a reference letter].
Write the email:
1. A clear subject line naming the ask in six words.
2. A proper greeting and one line introducing myself (name, program, connection).
3. The ask in the first two lines, no long preamble.
4. Short details that make replying easy (my available times, files attached).
5. A closing with thanks once, no pressure.
6. A shorter alternative version.
Rules: 120 words max, plain language, no flattery padding.
Forbidden: a long email, an ask with no context, or a follow-up before a week.`
},
{
  "id": "study-critical-reading",
  "section": "study",
  "title_ar": "قراءة نقدية لمقال",
  "title_en": "Critical reading of an article",
  "desc_ar": "برومبت يخليك تقرأ مقال بأسئلة بدل ما تاخده على أنه حقيقة.",
  "desc_en": "Makes you read an article with questions instead of taking it as fact.",
  "tags_ar": ["نقد", "قراءة", "مصادر", "بحث"],
  "tags_en": ["critique", "reading", "sources", "research"],
  "ar": `عندي مقال/ورقة عن [الموضوع] وعايز أقراه بشكل نقدي.
اعملي قائمة أسئلة أجاوب عليها وأنا بقرا:
1. الحجة الأساسية في جملة واحدة — هل الكاتب بيقولها بوضوح؟
2. الأدلة: نوعها (أرقام، حالات، رأي)، ومصدرها، وهل تكفي الحجة؟
3. الافتراضات اللي الكاتب مبني عليها وما قالهاش.
4. الأطراف اللي مش ممثلة في الحجة.
5. أي قفزات منطقية بين النتائج والاستنتاج.
6. هل النتيجة تنطبق على سياقي ولا خاصة بحالة معينة؟
7. إيه اللي هدوّر عليه للتأكد.
الإخراج: ملخص في 5 سطور + 3 نقاط قوة + 3 نقاط ضعف + سؤال واحد يستاهل بحث.`,
  "en": `I have an article or paper about [TOPIC] and want to read it critically.
Give me a question list to answer while reading:
1. The core argument in one sentence. Does the author state it clearly?
2. The evidence: its type (numbers, cases, opinion), its source, and whether it carries the claim.
3. The assumptions the argument rests on that aren't stated.
4. Whose perspective is missing from the argument.
5. Any logical leaps between results and conclusion.
6. Does the conclusion apply to my context, or only to a specific case?
7. What I should look up to verify it.
Output: a five-line summary, three strengths, three weaknesses, and one question worth researching.`
},
{
  "id": "study-video-summary",
  "section": "study",
  "title_ar": "تلخيص فيديو تعليمي",
  "title_en": "Summarizing an educational video",
  "desc_ar": "برومبت يحوّل فيديو طويل لملاحظات تستخدمها فعلًا.",
  "desc_en": "Turns a long video into notes you'll actually use.",
  "tags_ar": ["فيديو", "تلخيص", "ملاحظات", "تعلم"],
  "tags_en": ["video", "summary", "notes", "learning"],
  "ar": `هبعتلك نص/تفريغ فيديو تعليمي عن [الموضوع]، وعايز ملاحظات مفيدة.
اعملي:
1. الفكرة الأساسية في 3 سطور.
2. هيكل المحتوى: النقاط الرئيسية بترتيبها.
3. التعريفات والمصطلحات المهمة بشرح قصير.
4. الخطوات أو الطريقة اللي بيشرحها، مرتبة.
5. الأرقام والأمثلة اللي ذكرها.
6. حاجات قالها الكاتب كرأي مش كحقيقة.
7. 5 أسئلة أختبر بيها فهمي.
8. إيه اللي ناقص في الفيديو ومحتاج أدور عليه.
مهم: ما تضيفش معلومات من برة التفريغ، ولو حاجة غير واضحة قول كده.`,
  "en": `I'll send the transcript of an educational video about [TOPIC], and I want useful notes.
Give me:
1. The core idea in three lines.
2. The content structure: key points in order.
3. Key terms and definitions, briefly explained.
4. The steps or method being taught, in order.
5. The numbers and examples used.
6. Claims stated as opinion rather than fact.
7. Five questions to test my understanding.
8. What the video leaves out that I should look up.
Important: add nothing beyond the transcript, and say so when something is unclear.`
},
{
  "id": "study-study-group",
  "section": "study",
  "title_ar": "أسئلة لمجموعة مراجعة",
  "title_en": "Questions for a study group",
  "desc_ar": "برومبت يجهّز جلسة مراجعة جماعية بأسئلة تفتح نقاش مش صمت.",
  "desc_en": "Preps a group review session with questions that start discussion, not silence.",
  "tags_ar": ["مراجعة", "مجموعة", "أسئلة", "تعلم"],
  "tags_en": ["review", "group", "questions", "learning"],
  "ar": `عندي جلسة مراجعة مع [عدد] أشخاص عن [الموضوع]، مدتها [المدة].
اعملي خطة جلسة:
1. 5 أسئلة تفتح نقاش (مش أسئلة صح/غلط).
2. 3 مسائل أو حالات نحلها مع بعض على السبورة.
3. سؤال لكل شخص يشرح فيه جزء بصوته (تعليم بالأقران).
4. طريقة توزيع الوقت: شرح، حل، أسئلة، تلخيص.
5. إزاي نتعامل لو حد مش فاهم أساسيات.
6. ملخص في آخر الجلسة: 3 نقاط نخرج بيها.
7. متابعة: تمرين صغير يتبعت بعد الجلسة.
ممنوع: محاضرة من شخص واحد، أو أسئلة سطحية.`,
  "en": `I have a review session with [NUMBER] people on [TOPIC], lasting [LENGTH].
Give me a session plan:
1. Five questions that open discussion (not right/wrong quiz items).
2. Three problems or cases to work through together on the board.
3. One question per person to explain a piece out loud (peer teaching).
4. Time split: explanation, solving, questions, summary.
5. How to handle someone missing the basics.
6. A closing summary: three points we leave with.
7. Follow-up: a small exercise sent after the session.
Forbidden: one person lecturing, or surface-level questions.`
},
{
  "id": "study-lit-review",
  "section": "study",
  "title_ar": "مراجعة أدبيات لموضوع",
  "title_en": "Literature review for a topic",
  "desc_ar": "برومبت ينظم مراجعة الأدبيات بدل تلخيص ورقة ورقة.",
  "desc_en": "Organizes a literature review instead of summarizing paper by paper.",
  "tags_ar": ["بحث", "مراجع", "أكاديمي", "تنظيم"],
  "tags_en": ["research", "references", "academic", "structure"],
  "ar": `عايز أعمل مراجعة أدبيات عن [الموضوع]، عندي [عدد] ورقة/مصدر.
اعملي:
1. هيكل المراجعة: مش تلخيص ورقة ورقة، لكن تجميع بحسب المحاور أو الاتجاهات.
2. 3-5 محاور أساسية في الموضوع، وكل محور إيه اللي بيقوله الأدب عنه.
3. جدول: المصدر، السنة، الطريقة، أهم نتيجة، نقطة ضعف.
4. الاتفاقات والاختلافات بين المصادر.
5. الفجوة البحثية اللي ممكن أبني عليها.
6. ترتيب المراجعة: من العام للخاص.
7. صياغة فقرات الانتقال بين المحاور.
مهم: أي استشهاد لازم يكون من المصادر اللي عندي، وما تخترعش مراجع.`,
  "en": `I want to write a literature review on [TOPIC] and have [NUMBER] papers or sources.
Give me:
1. The structure: grouped by themes or schools of thought, not paper by paper.
2. Three to five core themes, and what the literature says about each.
3. A table: source, year, method, main finding, weakness.
4. Where the sources agree and where they clash.
5. The research gap I could build on.
6. The order of the review: general to specific.
7. Draft transition sentences between themes.
Important: every citation must come from my sources; never invent references.`
}
);

/* دفعة تالتة: 4 برومبتات */
window.PROMPTS.push(
{
  "id": "study-notes-questions",
  "section": "study",
  "title_ar": "من الملاحظات لأسئلة",
  "title_en": "From notes to questions",
  "desc_ar": "تحويل الملاحظات لأسئلة مراجعة تغطي اللي بيتسأل فعلًا.",
  "desc_en": "Turns notes into review questions that cover what gets asked.",
  "tags_ar": [
    "مراجعة",
    "أسئلة",
    "ملاحظات",
    "دراسة"
  ],
  "tags_en": [
    "review",
    "questions",
    "notes",
    "study"
  ],
  "ar": "دي ملاحظاتي في [المادة]: [الصق].\nحوّلها لأسئلة مراجعة:\n1. 10 أسئلة قصيرة (إجابة في سطر).\n2. 5 أسئلة تطبيق (مسألة/مثال).\n3. 3 أسئلة مقارنة (الفرق بين).\n4. لكل سؤال: إجابة قصيرة + الصفحة/الجزء في الملاحظات.\n5. الأسئلة اللي الملاحظات مش مغطياها.\n6. ترتيب المراجعة.\nممنوع: أسئلة نعم/لا، أو أسئلة من بره الملاحظات.",
  "en": "These are my notes on [SUBJECT]: [PASTE].\nTurn them into review questions:\n1. Ten short questions (answer in one line).\n2. Five applied questions (a problem or example).\n3. Three comparison questions (the difference between).\n4. For each: a short answer and where it is in the notes.\n5. Gaps the notes don't cover.\n6. A review order.\nForbidden: yes/no questions, or questions outside the notes."
},
{
  "id": "study-course-pick",
  "section": "study",
  "title_ar": "اختيار كورس",
  "title_en": "Choosing a course",
  "desc_ar": "معايير تفاضل بين كورسات بدل ما تختار بالشكل.",
  "desc_en": "Criteria to compare courses instead of picking by looks.",
  "tags_ar": [
    "كورس",
    "تعلّم",
    "اختيار",
    "دراسة"
  ],
  "tags_en": [
    "course",
    "learning",
    "choosing",
    "study"
  ],
  "ar": "عايز أختار كورس في [الموضوع] ومستواي [مبتدئ/متوسط].\nاعملي:\n1. 6 معايير للمقارنة بوزن لكل معيار.\n2. علامات الكورس القوي (محتوى، تمارين، مشروع، مدرب).\n3. إشارات تحذير.\n4. أسئلة أسألها قبل الدفع.\n5. بدائل مجانية معقولة وإمتى تستاهل.\n6. إزاي أحكم بعد أول ساعة.\nممنوع: ترشيحات أسماء كورسات مش متأكد إنها متاحة.",
  "en": "I want to pick a course on [TOPIC], my level is [BEGINNER / INTERMEDIATE].\nGive me:\n1. Six comparison criteria, weighted.\n2. Signs of a strong course (content, exercises, project, instructor).\n3. Warning signs.\n4. Questions to ask before paying.\n5. Reasonable free alternatives and when they're enough.\n6. How to judge it after the first hour.\nForbidden: naming courses you can't confirm exist."
},
{
  "id": "study-teach-back",
  "section": "study",
  "title_ar": "اشرح لحد عشان تفهم",
  "title_en": "Teaching it back",
  "desc_ar": "برومبت يخليك تشرح، ويوريك بالظبط فين فهمك ضعيف.",
  "desc_en": "You explain; it shows you exactly where your understanding is thin.",
  "tags_ar": [
    "فهم",
    "شرح",
    "مراجعة",
    "تعلّم"
  ],
  "tags_en": [
    "understanding",
    "explaining",
    "review",
    "learning"
  ],
  "ar": "عايز أتأكد إني فهمت [الموضوع].\nخد دور الطالب واسألني:\n1. اطلب مني أشرح الفكرة في 5 جمل.\n2. اسأل 3 أسئلة «ليه» متتابعة.\n3. اعرض عليّا مثال وأنا أطبق.\n4. صحّح أخطائي بالضبط، وقوللي نوع الخطأ (مفهوم ناقص / خلط / حفظ).\n5. اسألني سؤال يربط الموضوع بحاجة تانية.\n6. في الآخر: تقييم من 10 وإيه اللي أراجعه.\nممنوع: شرح منك قبل ما أجاوب.",
  "en": "I want to check whether I understand [TOPIC].\nTake the student role and question me:\n1. Ask me to explain it in five sentences.\n2. Ask three follow-up \"why\" questions.\n3. Give me an example to apply it to.\n4. Correct my errors precisely and name the type (missing concept, mix-up, memorized).\n5. Ask one question linking it to something else.\n6. At the end: a score out of ten and what to review.\nForbidden: explaining before I answer."
},
{
  "id": "study-exam-day",
  "section": "study",
  "title_ar": "خطة يوم الامتحان",
  "title_en": "Exam day plan",
  "desc_ar": "آخر 24 ساعة: إيه تراجع، إيه تسيبه، وإزاي تتعامل مع القلق.",
  "desc_en": "The last 24 hours: what to review, what to drop, how to handle nerves.",
  "tags_ar": [
    "امتحان",
    "خطة",
    "مراجعة",
    "قلق"
  ],
  "tags_en": [
    "exam",
    "plan",
    "review",
    "nerves"
  ],
  "ar": "امتحاني في [المادة] بكرة ونوعه [اختيار متعدد/مقالي/عملي].\nاعملي خطة آخر 24 ساعة:\n1. جدول بالساعات: مراجعة، راحة، نوم.\n2. إيه اللي يستاهل مراجعة أخيرة (أعلى قيمة بأقل وقت).\n3. إيه اللي أسيبه تمامًا.\n4. استراتيجية الإجابة: ترتيب الأسئلة وإدارة الوقت.\n5. إزاي أتعامل مع سؤال مش فاهمه.\n6. 3 أشياء آخدها معايا.\nممنوع: مراجعة كل حاجة، أو سهر الليل.",
  "en": "My [SUBJECT] exam is tomorrow, type [MULTIPLE CHOICE / ESSAY / PRACTICAL].\nPlan my last 24 hours:\n1. An hour-by-hour schedule: review, breaks, sleep.\n2. What's worth a final review (highest value, least time).\n3. What to drop entirely.\n4. Answering strategy: question order and time management.\n5. What to do with a question I don't understand.\n6. Three things to bring.\nForbidden: reviewing everything, or staying up all night."
}
,
{
  "id": "study-thanaweya-plan",
  "section": "study",
  "title_ar": "خطة مذاكرة ثانوية عامة",
  "title_en": "Thanaweya Amma study plan",
  "desc_ar": "جدول مذاكرة واقعي للثانوية العامة بالمواد والامتحانات والدروس.",
  "desc_en": "A realistic Thanaweya Amma study schedule across subjects, exams and lessons.",
  "tags_ar": ["ثانوية عامة",
    "مذاكرة",
    "جدول",
    "امتحانات"],
  "tags_en": ["thanaweya amma",
    "study",
    "schedule",
    "exams"],
  "ar": "أنا في [الصف / الشعبة: علمي علوم / علمي رياضة / أدبي]، وامتحاناتي تبدأ [التاريخ].\nالمواد: [المواد]، وأضعف مادة عندي [المادة]، وأقوى واحدة [المادة].\nعندي [عدد ساعات] مذاكرة في اليوم، وعندي دروس [الأيام والمواعيد]، والامتحان النهائي في [المادة] يوم [التاريخ].\nاعمل لي خطة:\n1. جدول أسبوعي واقعي: مذاكرة، دروس، مراجعة، وراحة — من غير ساعات وهمية.\n2. توزيع المواد على الأسبوع حسب الوزن والضعف، مش بالتساوي.\n3. لكل مادة: طريقة مذاكرة مناسبة لنوعها (حفظ / مسائل / فهم)، وإيه اللي يتذاكر أول بأول.\n4. خطة مراجعة آخر 4 أسابيع: مراجعة سريعة، حل امتحانات سنين سابقة، والأخطاء المتكررة.\n5. إزاي تعرف إنك فعلاً مذاكرت (اختبار قصير بعد كل باب) وإيه اللي تعمله لو اتأخرت يومين.\n6. نصايح نوم وأكل ومذاكرة في رمضان أو الحر، لو الشهر واقع في الفترة دي.\nشكل المخرجات: [الجدول الأسبوعي] + [توزيع المواد] + [طريقة كل مادة] + [خطة المراجعة] + [قياس التقدم] + [نصايح].\nممنوع: جداول 12 ساعة، أو «ذاكر كل حاجة كل يوم»، أو تعتمد على الحفظ بس في المواد اللي فيها مسائل.",
  "en": "I am in [GRADE / TRACK: science, maths, arts] and my exams start [DATE].\nSubjects: [SUBJECTS]. My weakest subject is [SUBJECT] and my strongest is [SUBJECT].\nI can study [HOURS] per day, I have lessons on [DAYS AND TIMES], and the final exam for [SUBJECT] is on [DATE].\nBuild me a plan:\n1. A realistic weekly schedule: study, lessons, revision and rest, with no fantasy hours.\n2. Subject allocation across the week by weight and weakness, not equally.\n3. For each subject: a method that fits its type (memorisation, problem solving, understanding) and what to study first.\n4. A revision plan for the last four weeks: quick revision, past exam papers, and recurring mistakes.\n5. How to know I actually studied (a short self-test after each chapter) and what to do if I fall two days behind.\n6. Sleep, food and study advice for Ramadan or hot weather if it falls in this period.\nOutput shape: [WEEKLY SCHEDULE] + [SUBJECT ALLOCATION] + [METHOD PER SUBJECT] + [REVISION PLAN] + [PROGRESS CHECK] + [ADVICE].\nForbidden: 12-hour timetables, study everything every day, or relying on memorisation for problem-based subjects."
}
);
