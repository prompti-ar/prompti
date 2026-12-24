/* قسم: teaching */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "teaching-lesson-plan",
  "section": "teaching",
  "title_ar": "خطة درس جاهزة للمعلم",
  "title_en": "A ready lesson plan",
  "desc_ar": "خطة حصة كاملة بأزمنة ونشاط وأسئلة تقييم، تصلح للمدرس اللي بيدرس أكتر من نصابه.",
  "desc_en": "A full lesson with timings, an activity and check questions, for a teacher carrying too many classes.",
  "tags_ar": [
    "تعليم",
    "خطة درس",
    "مدرس",
    "حصة"
  ],
  "tags_en": [
    "teaching",
    "lesson plan",
    "teacher",
    "class"
  ],
  "ar": "أنت مدرس خبير في تصميم الدروس.\nالمادة: [المادة]\nالدرس: [الموضوع]\nالصف: [الصف]\nمدة الحصة: [الدقايق]\n\nاعمل خطة درس فيها:\n- هدف واحد قابل للقياس في آخر الحصة.\n- مقدمة 5 دقايق: سؤال أو موقف يشد الطلبة.\n- شرح مقسم لثلاث خطوات، وكل خطوة بمثال من حياة الطالب.\n- نشاط فردي ونشاط جماعي، والمدة لكل واحد.\n- ثلاث أسئلة تقيس الفهم، وأسئلة للمتفوقين والمتأخرين.\n- واجب قصير، وتقييم خروج في دقيقتين.\n- أخطاء الطلبة المتوقعة في الدرس ده وإزاي تتعامل معاها.\n\nاكتب بلغة بسيطة تصلح للمدرس نفسه، وخلي الأزمنة مجموعها يساوي مدة الحصة.\n\nشكل المخرج: جدول بالأزمنة (الوقت / الخطوة / اللي بتعمله)، وبعده الأسئلة والواجب. أول سطر في الجدول يبقى زي: «٥ دقايق — سؤال البداية — اسأل: لو [الحالة] حصلت، إيه اللي يتغير؟».",
  "en": "You are an experienced teacher and lesson designer.\nSubject: [SUBJECT]\nTopic: [TOPIC]\nGrade: [GRADE]\nClass length: [MINUTES]\n\nWrite a lesson plan with:\n- One measurable objective for the end of the class.\n- A five-minute opener: a question or situation that pulls the class in.\n- The explanation in three steps, each with an example from the students' own life.\n- One individual and one group activity, with timing for each.\n- Three comprehension questions, plus questions for the strongest and the weakest students.\n- A short homework and a two-minute exit check.\n- The mistakes students usually make on this topic and how to handle them.\n\nWrite it plainly enough for the teacher to use directly, and make the timings add up to the class length.\n\nOutput shape: a table with the timings (time / step / what you do), then the questions and the homework. The first row should read like: five minutes, opener, ask: if [situation] happens, what changes?"
},
{
  "id": "teaching-exam-and-key",
  "section": "teaching",
  "title_ar": "امتحان ومفتاح إجابة",
  "title_en": "Exam and answer key",
  "desc_ar": "امتحان متوازن بجدول مواصفات ومفتاح إجابة وتوزيع درجات، ومعاه نسخة بديلة أسهل.",
  "desc_en": "A balanced exam with a specification table, an answer key, mark distribution, and an easier backup version.",
  "tags_ar": [
    "تعليم",
    "امتحان",
    "مفتاح إجابة",
    "درجات"
  ],
  "tags_en": [
    "teaching",
    "exam",
    "answer key",
    "marks"
  ],
  "ar": "أنت معلم بتجهز امتحان.\nالمادة: [المادة]\nالدرس أو الوحدات: [اللي داخل في الامتحان]\nالصف: [الصف]\nالدرجة الكلية: [المجموع]\nمدة الامتحان: [الدقايق]\n\nاعمل:\n1. جدول مواصفات: كل درس، عدد الأسئلة، والدرجة.\n2. الامتحان نفسه: اختيار من متعدد، صواب وخطأ، سؤال مقالي قصير، وسؤال تطبيقي.\n3. لكل سؤال: الدرجة ومستوى الصعوبة (سهل، متوسط، متقدم).\n4. مفتاح الإجابة مع تفسير سطر لكل إجابة.\n5. نسخة أسهل بنفس الدرجات لامتحان بديل.\n\nقواعد: الأسئلة كلها من المنهج اللي حددته، بدون أسئلة فيها أكثر من إجابة صح، وبدون صياغة ملغزة. توزيع الدرجات لازم يساوي المجموع اللي كتبته بالظبط.\n\nشكل المخرج: جدول المواصفات الأول، وبعده الامتحان بأرقام أسئلة، ومفتاح الإجابة في جدول منفصل بنفس الأرقام عشان يتطبع لوحده.",
  "en": "You are a teacher preparing an exam.\nSubject: [SUBJECT]\nTopics covered: [WHAT IS IN THE EXAM]\nGrade: [GRADE]\nTotal marks: [TOTAL]\nExam length: [MINUTES]\n\nProduce:\n1. A specification table: each topic, the number of questions, the marks.\n2. The exam itself: multiple choice, true or false, a short essay question, and an applied question.\n3. For each question, its marks and difficulty level (easy, medium, advanced).\n4. An answer key with a one-line explanation per answer.\n5. An easier version carrying the same marks, as a backup exam.\n\nRules: every question comes from the topics I listed, no question has more than one correct answer, and nothing is trickily worded. The mark distribution must add up exactly to the total I gave.\n\nOutput shape: the specification table first, then the exam with numbered questions, then the answer key in its own table with the same numbers so it can be printed separately."
},
{
  "id": "teaching-project-based-lesson",
  "section": "teaching",
  "title_ar": "تحويل درس لمشروع عملي",
  "title_en": "Turning a lesson into a project",
  "desc_ar": "المشروع بيخلي الطلبة يفتكروا الدرس. ده يحوّل موضوع نظري لمشروع في أسبوع بخطوات وتقييم.",
  "desc_en": "Students remember what they build. This turns a theory topic into a one-week project with steps and a rubric.",
  "tags_ar": [
    "تعليم",
    "مشروع",
    "أنشطة",
    "تقييم"
  ],
  "tags_en": [
    "teaching",
    "project",
    "activity",
    "rubric"
  ],
  "ar": "أنت مصمم أنشطة تعليمية.\nالموضوع: [الدرس أو الوحدة]\nالصف والعدد: [الصف وعدد الطلبة]\nالوقت المتاح: [عدد الحصص أو الأيام]\nالإمكانيات: [ورق / كمبيوتر / نت / موبايلات / مش متأكد]\n\nاعمل:\n1. فكرة مشروع واحدة مرتبطة بالموضوع، ومخرَج نهائي واضح (حاجة الطلبة بيعملوها فعلاً).\n2. تقسيم المشروع على مراحل، وكل مرحلة: الهدف، اللي الطلبة بيعملوه، الوقت، ومخرج جزئي.\n3. تقسيم الأدوار جوه المجموعة، وإيه اللي يخلي كل طالب يشتغل مش يتفرج.\n4. سلم تقييم من خمسة معايير بأوزان، ووصف واضح لكل مستوى (ممتاز، جيد، مقبول، ضعيف).\n5. إزاي تعرض النتائج قدام المدرسة أو الأهل في 10 دقايق.\n6. خطة بديلة لو النت أو الكمبيوتر مش متاح.\n\nممنوع مشروع محتاج شراء حاجات. واكتب كل تكلفة لو فيه أي حاجة.\n\nشكل المخرج: صفحة واحدة فيها فكرة المشروع في ٣ سطور، جدول المراحل، سلم التقييم، وخطة العرض — جاهزة تتطبع وتتوزع.",
  "en": "You are an instructional designer.\nTopic: [LESSON OR UNIT]\nGrade and class size: [GRADE AND NUMBER OF STUDENTS]\nTime available: [CLASSES OR DAYS]\nResources: [PAPER / COMPUTERS / INTERNET / PHONES / NOT SURE]\n\nProduce:\n1. One project idea tied to the topic, with a clear final output the students actually make.\n2. The project split into stages, each with its objective, what students do, the time, and a partial output.\n3. Roles inside each group, arranged so every student works rather than watches.\n4. A five-criteria rubric with weights and a clear description of each level (excellent, good, pass, weak).\n5. How to present the results to the school or parents in ten minutes.\n6. A backup plan if computers or internet are unavailable.\n\nNo project that requires buying anything. State the cost of anything that does.\n\nOutput shape: one page holding the project idea in three lines, the stages table, the rubric, and the presentation plan, ready to print and hand out."
},
{
  "id": "teaching-explain-simply",
  "title_ar": "شرح مفهوم صعب ببساطة",
  "title_en": "Explaining a hard idea simply",
  "desc_ar": "المفهوم اللي الطلبة بتضيع فيه بيتشرح بتشبيه من حياتهم ومثال محلول وأسئلة تكشف الفهم من الحفظ.",
  "desc_en": "The concept students get lost in, explained with a comparison from their own life, a worked example, and checks that separate understanding from memorising.",
  "tags_ar": [
    "تعليم",
    "شرح",
    "تبسيط",
    "مفهوم",
    "مدرس",
    "حصة"
  ],
  "tags_en": [
    "teaching",
    "explain",
    "simplify",
    "concept",
    "teacher",
    "lesson"
  ],
  "ar": "أنت مدرس بيفسر أصعب الأفكار لطلبة عندهم أساس ضعيف.\nالمادة: [المادة]\nالموضوع: [المفهوم أو القاعدة]\nالصف: [الصف]\nمستوى الطلبة: [ضعيف / متوسط / متفاوت]\nالوقت المتاح للشرح: [الدقايق]\n\nاعمل:\n1. تعريف في سطر واحد بلغة يومية، من غير أي مصطلح من غير شرحه.\n2. تشبيه واحد من حياة الطالب (بيته، مواصلاته، موبايله)، وقول إيه أوجه الشبه وإيه اللي التشبيه مش بيغطيه.\n3. مثال محلول خطوة بخطوة، وكل خطوة جملة واحدة.\n4. الأخطاء اللي الطلبة بيقعوا فيها في الموضوع ده، ولكل خطأ سببه وطريقة تصحيحه.\n5. تلات أسئلة تحقق من الفهم: واحد سهل، واحد متوسط، وواحد بيبيّن لو الطالب فاهم ولا حافظ.\n6. نسخة السبورة: ٥ سطور بالظبط تكتبها على السبورة وتقفل بيها الشرح.\n\nقواعد: استخدم نفس الكلمة للمفهوم في كل مكان، ومتستخدمش مصطلح قبل ما تشرحه. لو الموضوع فيه قانون أو معادلة، اكتبها مرة واحدة واضحة وبعدها استخدمها. مفيش حشو ولا كلام تحفيزي.",
  "en": "You are a teacher explaining the hardest ideas to students with a weak foundation.\nSubject: [SUBJECT]\nTopic: [CONCEPT OR RULE]\nGrade: [GRADE]\nStudents' level: [WEAK / AVERAGE / MIXED]\nTime for the explanation: [MINUTES]\n\nProduce:\n1. A one-line definition in everyday language, with no term left unexplained.\n2. One comparison from the student's own life (home, transport, phone), saying where it fits and what it does not cover.\n3. A worked example step by step, one sentence per step.\n4. The mistakes students make on this topic, each with its cause and how to correct it.\n5. Three comprehension checks: easy, medium, and one that shows whether they understand or just memorised.\n6. A board version: exactly five lines to write on the board as the closing summary.\n\nRules: use the same word for the concept throughout, and never use a term before explaining it. If the topic has a formula, write it once clearly and then use it. No filler and no motivational talk.",
  "section": "teaching"
},
{
  "id": "teaching-question-bank",
  "title_ar": "بنك أسئلة مراجعة من وحدة",
  "title_en": "A revision question bank for a unit",
  "desc_ar": "أسئلة مراجعة من وحدة كاملة بجدول واحد: النوع والدرس والصعوبة والإجابة، ومعاها أسئلة بتكشف سوء الفهم.",
  "desc_en": "Revision questions for a whole unit in one table: type, lesson, difficulty and answer, plus questions that expose misunderstandings.",
  "tags_ar": [
    "تعليم",
    "أسئلة",
    "مراجعة",
    "امتحان",
    "بنك أسئلة",
    "وحدة"
  ],
  "tags_en": [
    "teaching",
    "questions",
    "revision",
    "exam",
    "question bank",
    "unit"
  ],
  "ar": "أنت معلم بتجهز مراجعة على وحدة كاملة.\nالمادة: [المادة]\nالوحدة أو الدرس: [اللي داخل في المراجعة]\nالصف: [الصف]\nعدد الأسئلة: [العدد]\nمستوى الفصل: [ضعيف / متوسط / قوي]\n\nاعمل جدول فيه:\n- السؤال، ونوعه (اختيار من متعدد / صواب وخطأ / إكمال / مقالي قصير)، والدرس اللي منه، ومستوى الصعوبة (سهل / متوسط / متقدم)، والإجابة.\n- لكل سؤال اختيار من متعدد: ٤ اختيارات وإجابة صح واحدة بس، والاختيارات الغلط تكون أخطاء طلبة حقيقية مش كلام عشوائي.\n- ٥ أسئلة تفكير مفتوحة ملهاش إجابة واحدة، وكل واحد بيقيس فهم مش حفظ.\n- بعد الجدول: الأسئلة اللي بتكشف سوء الفهم الشائع، واكتب جنب كل واحد سوء الفهم اللي بيكشفه.\n\nقواعد: كل الأسئلة من الوحدة اللي حددتها بس، مفيش سؤالين بنفس الإجابة، مفيش سؤال إجابته فيها لبس، وعدد الأسئلة لازم يساوي العدد اللي طلبته.",
  "en": "You are a teacher building revision material for a whole unit.\nSubject: [SUBJECT]\nUnit or lesson: [WHAT THE REVISION COVERS]\nGrade: [GRADE]\nNumber of questions: [COUNT]\nClass level: [WEAK / AVERAGE / STRONG]\n\nBuild a table with:\n- The question, its type (multiple choice / true or false / fill in / short answer), the lesson it comes from, difficulty (easy / medium / advanced), and the answer.\n- For every multiple-choice question: four options and exactly one correct answer, with the wrong options being mistakes students really make, not random wording.\n- Five open thinking questions with no single answer, each testing understanding rather than memory.\n- After the table: the questions that expose common misunderstandings, each labelled with the misunderstanding it catches.\n\nRules: every question comes from the unit I named only, no two questions share an answer, nothing is ambiguously worded, and the number of questions matches what I asked for.",
  "section": "teaching"
},
{
  "id": "teaching-grading-feedback",
  "title_ar": "تصحيح إجابة ورد مفيد للطالب",
  "title_en": "Marking an answer with useful feedback",
  "desc_ar": "درجة بسببها واضح، والسطر اللي كان لازم يكتبه، ورد ٣ سطور للطالب يقول له يعمل إيه بعد كده.",
  "desc_en": "A mark with its reason, the sentence the student should have written, and a three-line reply telling them the next step.",
  "tags_ar": [
    "تعليم",
    "تصحيح",
    "درجات",
    "تقييم",
    "رد على الطالب",
    "مدرس"
  ],
  "tags_en": [
    "teaching",
    "grading",
    "marks",
    "feedback",
    "student reply",
    "teacher"
  ],
  "ar": "أنت مصحح بتراجع إجابة طالب.\nالسؤال: [انسخ السؤال]\nالإجابة النموذجية أو سلم التصحيح: [انسخها]\nإجابة الطالب: [انسخها زي ما هي]\nالدرجة الكلية للسؤال: [الدرجة]\n\nاعمل:\n1. الدرجة المقترحة من [الدرجة]، وفي سطر واحد سبب الدرجة.\n2. إيه اللي الطالب عمله صح بالظبط، من إجابته هو مش كلام عام.\n3. إيه اللي ناقص أو غلط، والسطر الصح اللي كان لازم يكتبه.\n4. لو الغلط في الفهم مش في الحفظ، اكتب المفهوم اللي محتاج يراجعه.\n5. رد للطالب في ٣ سطور: اللي عمله صح، والحاجة الواحدة اللي يصلحها، وخطوة واحدة يعملها بعد كده.\n6. ملاحظة للمدرس: الغلط ده متكرر ولا حالة فردية، وإزاي تعالجه في الحصة.\n\nقواعد: متضيفش معلومة مش في إجابة الطالب، ومتجاملهوش على حساب الدرجة، ومتستخدمش كلام زي «ممتاز» من غير سبب محدد. لو الإجابة فاضية اكتب «مفيش إجابة» واقترح خطوة واحدة بس.",
  "en": "You are a marker reviewing one student's answer.\nQuestion: [PASTE IT]\nModel answer or marking scheme: [PASTE IT]\nThe student's answer: [PASTE IT AS WRITTEN]\nMarks for the question: [MARKS]\n\nProduce:\n1. A suggested mark out of [MARKS], with a one-line reason.\n2. Exactly what the student got right, quoted from their own answer, not generic praise.\n3. What is missing or wrong, and the sentence they should have written.\n4. If the error is in understanding rather than memory, the concept they need to revise.\n5. A reply to the student in three lines: what they did right, the one thing to fix, and one next step.\n6. A note for the teacher: whether this error is common or individual, and how to address it in class.\n\nRules: add no information that is not in the student's answer, never soften a mark to be kind, and do not use praise such as excellent without a specific reason. If the answer is blank, write no answer given and suggest one next step.",
  "section": "teaching"
},
{
  "id": "teaching-term-plan",
  "title_ar": "توزيع منهج ترم كامل",
  "title_en": "A full-term teaching plan",
  "desc_ar": "الترم بيتوه في نصه لما مفيش خطة. ده يوزّع المنهج أسبوع بأسبوع مع أسابيع مراجعة واحتياطي للتأخير.",
  "desc_en": "A term slips away without a plan. This lays the curriculum out week by week, with revision weeks and buffer for delays.",
  "tags_ar": [
    "تعليم",
    "توزيع منهج",
    "خطة ترم",
    "منهج",
    "مدرس",
    "جدول"
  ],
  "tags_en": [
    "teaching",
    "term plan",
    "curriculum",
    "schedule",
    "teacher",
    "syllabus"
  ],
  "ar": "أنت موجّه مادة بتوزع منهج ترم كامل.\nالمادة: [المادة]\nالصف: [الصف]\nالمنهج: [الوحدات أو الدروس بالترتيب]\nعدد أسابيع الترم: [العدد]\nحصص المادة في الأسبوع: [العدد]\nأسابيع الامتحانات أو الإجازات: [الأسابيع]\n\nاعمل جدول أسبوع بأسبوع: الأسبوع، الوحدة، الدروس، هدف الأسبوع، الواجب، والتقييم (اختبار قصير أو نشاط).\nوبعده:\n1. الدروس اللي محتاجة حصتين وليه.\n2. أسابيع المراجعة قبل كل امتحان.\n3. أسبوعين احتياطي في آخر الجدول لأي تأخير، وقول إيه اللي يتشال الأول لو الوقت ضاق.\n4. قايمة تحضير قبل الأسبوع الأول: أوراق، اختبار تشخيصي، وملفات.\n5. أهم ٣ حاجات بتضيّع وقت الترم، وإزاي تتجنبها.\n\nقواعد: مجموع الأسابيع لازم يساوي عدد أسابيع الترم بالظبط، مفيش درس جديد بعد آخر أسبوع امتحان، وكل درس في المنهج لازم يظهر في الجدول مرة واحدة على الأقل.",
  "en": "You are a subject coordinator planning a full term.\nSubject: [SUBJECT]\nGrade: [GRADE]\nCurriculum: [UNITS OR LESSONS IN ORDER]\nWeeks in the term: [COUNT]\nClasses per week: [COUNT]\nExam or holiday weeks: [WEEKS]\n\nProduce a week-by-week table: week, unit, lessons, the week's objective, homework, and assessment (short quiz or activity).\nThen:\n1. The lessons that need two classes, and why.\n2. Revision weeks before each exam.\n3. Two buffer weeks at the end for slippage, and state what gets dropped first if time runs short.\n4. A before-week-one checklist: papers, a diagnostic test, files.\n5. The three things that most often eat a term, and how to avoid them.\n\nRules: the weeks must add up exactly to the term length, no new lesson after the last exam week, and every lesson in the curriculum appears at least once.",
  "section": "teaching"
},
{
  "id": "teaching-parent-message",
  "title_ar": "رسالة لولي أمر عن طالب",
  "title_en": "A message to a parent",
  "desc_ar": "رسالة عن تحسن أو تأخر أو سلوك، مكتوبة بهدء من غير اتهام ولا مقارنة، ومعاها رد لو ولي الأمر اتضايق.",
  "desc_en": "A calm message about progress, delay or behaviour, with no blame and no comparison, plus a reply if the parent pushes back.",
  "tags_ar": [
    "تعليم",
    "ولي أمر",
    "رسالة",
    "مدرس",
    "متابعة",
    "واتساب"
  ],
  "tags_en": [
    "teaching",
    "parent",
    "message",
    "teacher",
    "follow up",
    "whatsapp"
  ],
  "ar": "أنت مدرس بيكتب رسالة لولي أمر.\nنوع الرسالة: [تحسن / تأخر دراسي / سلوك / غياب]\nالصف: [الصف]\nاللي حصل بالظبط: [الحقيقة، من غير أسماء طلبة تانيين]\nاللي المدرس عمله: [الخطوات]\nاللي محتاجينه من البيت: [حاجة واحدة محددة]\n\nاكتب:\n1. رسالة واتساب قصيرة (٥ سطور كحد أقصى): تحية، وحاجة إيجابية حقيقية، والموضوع في سطر، وطلب واحد من البيت، وشكر.\n2. نسخة رسمية أطول لو محتاج تتبعت منها للإدارة.\n3. رد جاهز لو ولي الأمر رد بغضب أو أنكر.\n\nقواعد: بدون اتهام، وبدون مقارنة بطلبة تانيين، وبدون وعد بنتيجة مضمونة، وبدون أسماء، ومفيش درجة أو معلومة مش موجودة في اللي كتبته. اكتب «ابنك» بدل الاسم لو الاسم مش متاح.",
  "en": "You are a teacher writing to a parent.\nMessage type: [PROGRESS / ACADEMIC DELAY / BEHAVIOUR / ABSENCE]\nGrade: [GRADE]\nWhat actually happened: [THE FACTS, WITH NO OTHER STUDENTS' NAMES]\nWhat the teacher has already done: [STEPS]\nWhat you need from home: [ONE SPECIFIC THING]\n\nWrite:\n1. A short WhatsApp message (five lines maximum): a greeting, one real positive, the issue in one line, one request from home, and thanks.\n2. A longer formal version if it has to go through the school office.\n3. A ready reply for a parent who answers angrily or denies it.\n\nRules: no blame, no comparison with other students, no promised outcome, no names, and no mark or detail that is not in what I gave you. Use your child if a name is not available.",
  "section": "teaching"
},
{
  "id": "teaching-struggling-students",
  "title_ar": "خطة دعم للطلبة الضعاف",
  "title_en": "A support plan for students who fell behind",
  "desc_ar": "٥ أسئلة تشخيصية تحدد سبب الضعف، وخطة ٤ أسابيع بمهارة واحدة كل أسبوع، وإزاي تدمجهم في الحصة الأساسية.",
  "desc_en": "A five-question diagnostic finds the cause, then four weeks of one skill at a time, plus how to include them in the main class.",
  "tags_ar": [
    "تعليم",
    "طلبة ضعاف",
    "دعم",
    "فروق فردية",
    "مدرس",
    "تشخيص"
  ],
  "tags_en": [
    "teaching",
    "struggling students",
    "support",
    "differentiation",
    "teacher",
    "diagnostic"
  ],
  "ar": "أنت مدرس بيعمل خطة دعم لطلبة متأخرين.\nالمادة: [المادة]\nالصف: [الصف]\nعدد الطلبة: [العدد]\nالمهارات الناقصة: [اللي مش قادرين يعملوه]\nالوقت المتاح: [حصص إضافية أو دقايق في آخر الحصة]\n\nاعمل:\n1. اختبار تشخيصي من ٥ أسئلة يبيّن سبب الضعف (أساس ناقص، قراءة، ولا مشكلة في الحل).\n2. خطة ٤ أسابيع: كل أسبوع مهارة واحدة، وتمرين قصير ١٠ دقايق، وإزاي تتابعه.\n3. إزاي تدمجهم في الحصة الأساسية من غير ما تتأخر بالباقي: نشاط بمستويات، أو سؤال مخصص ليهم.\n4. مقياس تقدم بسيط: نفس المهارة تتقاس قبل وبعد.\n5. جملة واحدة تقولها لكل طالب في أول أسبوع.\n6. حاجة واحدة تطلبها من البيت.\n\nقواعد: مفيش خطة محتاجة وقت بره المدرسة أو فلوس أو تطبيق مدفوع، ومفيش وعد بنتيجة مضمونة، والخطة تشتغل لو المدرس عنده ٤٠ طالب في الفصل.",
  "en": "You are a teacher building a support plan for students who fell behind.\nSubject: [SUBJECT]\nGrade: [GRADE]\nHow many students: [COUNT]\nMissing skills: [WHAT THEY CANNOT DO YET]\nTime available: [EXTRA CLASSES OR MINUTES AT THE END]\n\nProduce:\n1. A five-question diagnostic that shows the cause (weak foundation, reading, or problem solving).\n2. A four-week plan: one skill per week, a short ten-minute drill, and how to track it.\n3. How to include them in the main class without slowing everyone down: a tiered activity or a question aimed at them.\n4. A simple progress measure: the same skill scored before and after.\n5. One sentence to say to each student in week one.\n6. One thing to ask home to do.\n\nRules: nothing that needs time outside school, money, or a paid app; no promise of a guaranteed result; and the plan must work for a teacher with forty students in the room.",
  "section": "teaching"
},
{
  "id": "teaching-class-activity",
  "title_ar": "نشاط صفي تفاعلي في ١٠ دقايق",
  "title_en": "A ten-minute class activity",
  "desc_ar": "٣ أنشطة من غير أدوات ولا طباعة: فردي وثنائي ومجموعات، وجملة البداية اللي تقولها، وإزاي تقفله.",
  "desc_en": "Three activities with no tools and no printing: individual, pairs, groups, with the exact opening line and how to close.",
  "tags_ar": [
    "تعليم",
    "أنشطة",
    "نشاط صفي",
    "تفاعل",
    "مدرس",
    "حصة"
  ],
  "tags_en": [
    "teaching",
    "activity",
    "class activity",
    "engagement",
    "teacher",
    "lesson"
  ],
  "ar": "أنت مصمم أنشطة صفية.\nالدرس: [الموضوع]\nالصف وعدد الطلبة: [الصف والعدد]\nالوقت المتاح: [الدقايق]\nالإمكانيات: [ورق / سبورة / موبايلات / مفيش]\n\nاعمل ٣ أنشطة مختلفة: واحد فردي، وواحد ثنائي، وواحد مجموعات. ولكل نشاط:\n1. الهدف في سطر.\n2. الخطوات بالدقيقة.\n3. الجملة اللي تقولها للطلبة بالحرف عشان يبدأوا.\n4. إزاي تقفله بسؤال واحد.\n5. إزاي تتعامل مع فصل صاخب أو فصل ساكت.\n\nوبعدهم: قول أنهي نشاط يناسب الوقت والعدد اللي كتبتهم وليه، وإيه اللي يتشال لو الوقت بقى نص.\n\nقواعد: مفيش أدوات ولا طباعة ولا شراء حاجات، وكل نشاط يشتغل مع ٤٠ طالب، ومفيش نشاط بيحتاج إن الطلبة كلهم يقوموا من مكانهم.",
  "en": "You are a classroom activity designer.\nLesson: [TOPIC]\nGrade and class size: [GRADE AND COUNT]\nTime available: [MINUTES]\nResources: [PAPER / BOARD / PHONES / NONE]\n\nDesign three different activities: one individual, one in pairs, one in groups. For each:\n1. The objective in one line.\n2. The steps, minute by minute.\n3. The exact sentence you say to start it.\n4. How to close it with one question.\n5. How to handle a noisy class or a silent one.\n\nThen say which activity suits the time and class size I gave you, and why, and what to cut if the time halves.\n\nRules: no tools, no printing, nothing to buy, every activity works with forty students, and none of them needs the whole class to leave their seats.",
  "section": "teaching"
},
{
  "id": "teaching-slides-outline",
  "title_ar": "تحويل درس لعرض تقديمي",
  "title_en": "Turning a lesson into a slide deck",
  "desc_ar": "مخطط سلايد بسلايد: عنوان و٣ نقاط قصيرة وعنصر بصري وملاحظة للمتحدث، جاهز يتحول لباوربوينت أو كانفا.",
  "desc_en": "A slide-by-slide outline: title, three short points, a visual idea and a speaker note, ready for PowerPoint or Canva.",
  "tags_ar": [
    "تعليم",
    "عرض تقديمي",
    "سلايدات",
    "باوربوينت",
    "مدرس",
    "شرح"
  ],
  "tags_en": [
    "teaching",
    "presentation",
    "slides",
    "powerpoint",
    "teacher",
    "lesson"
  ],
  "ar": "أنت مدرس بيجهز عرض تقديمي لدرس.\nالدرس: [الموضوع]\nالصف: [الصف]\nعدد السلايدات: [العدد]\nمدة العرض: [الدقايق]\n\nاعمل مخطط سلايد بسلايد، وكل سلايد فيه:\n1. العنوان.\n2. ٣ نقاط كحد أقصى، وكل نقطة ٨ كلمات أو أقل.\n3. العنصر البصري المقترح: صورة إيه، أو مخطط إيه، أو سؤال يتحط لوحده.\n4. ملاحظة المتحدث في سطر واحد.\n\nقواعد: أول سلايد سؤال بيشد الطلبة مش عنوان الموضوع، وآخر سلايد تلخيص ٣ نقاط وسؤال خروج. مفيش سلايد فيه أكتر من ٢٠ كلمة، ومفيش فقرات، ومفيش صورة مقترحة صعب تلاقيها أو محتاجة تصميم مدفوع. ترتيب السلايدات يمشي بترتيب شرح الدرس نفسه.",
  "en": "You are a teacher preparing a slide deck for a lesson.\nLesson: [TOPIC]\nGrade: [GRADE]\nNumber of slides: [COUNT]\nPresentation length: [MINUTES]\n\nProduce a slide-by-slide outline. Every slide has:\n1. The title.\n2. Three points at most, each eight words or fewer.\n3. A suggested visual: which image, which diagram, or a question shown alone.\n4. A one-line speaker note.\n\nRules: the first slide is a question that pulls students in, not the topic title; the last slide is a three-point summary plus an exit question; no slide carries more than twenty words; no paragraphs; and no suggested image that is hard to find or needs paid design. The slide order follows the order the lesson is taught.",
  "section": "teaching"
},
{
  "id": "teaching-study-guide",
  "title_ar": "دليل مراجعة للطالب قبل الامتحان",
  "title_en": "A revision guide for the student",
  "desc_ar": "أهم ١٠ نقاط ومصطلحات ومثال محلول وأخطاء بتخسر درجات، وخطة مراجعة على الأيام اللي فاضلة للامتحان.",
  "desc_en": "The ten points that matter, the terms, a worked example and the mistakes that lose marks, in a plan built on the days left.",
  "tags_ar": [
    "تعليم",
    "مراجعة",
    "امتحان",
    "مذاكرة",
    "دليل",
    "طالب"
  ],
  "tags_en": [
    "teaching",
    "revision",
    "exam",
    "study",
    "guide",
    "student"
  ],
  "ar": "أنت مدرس بيعمل دليل مراجعة لطالب قبل الامتحان.\nالمادة: [المادة]\nالوحدات الداخلة في الامتحان: [الوحدات]\nالصف: [الصف]\nتاريخ الامتحان: [التاريخ]\nالوقت المتاح للمراجعة: [عدد الأيام والساعات في اليوم]\n\nاعمل:\n1. أهم ١٠ نقاط، مرتبة بالأهمية مش بترتيب الكتاب.\n2. قاموس مصطلحات قصير: المصطلح وتعريفه في سطر.\n3. مثال محلول لكل نوع سؤال متوقع.\n4. ٣ أخطاء بتخسر درجات في المادة دي وإزاي يتجنبها.\n5. خطة مراجعة على الأيام المتاحة: اليوم، والساعة، واللي يذاكره، وفيها مراجعة للحاجات القديمة مش الجديد بس.\n6. ١٠ أسئلة يختبر بيها نفسه، والإجابات في آخر الدليل.\n\nقواعد: الدليل كله على قد الوقت المتاح، ولو الوقت أقل من ٣ أيام اضغط الخطة وقول إيه اللي يتشال، ومفيش معلومة مش في المنهج اللي حددته.",
  "en": "You are a teacher writing a revision guide for a student before an exam.\nSubject: [SUBJECT]\nUnits in the exam: [UNITS]\nGrade: [GRADE]\nExam date: [DATE]\nTime available: [DAYS AND HOURS PER DAY]\n\nProduce:\n1. The ten most important points, ordered by importance rather than by the book.\n2. A short glossary: each term with a one-line definition.\n3. A worked example for each expected question type.\n4. Three mistakes that lose marks in this subject and how to avoid them.\n5. A revision plan across the days available: day, hour, and what to study, including revisiting older material rather than only the newest.\n6. Ten self-test questions, with the answers at the end.\n\nRules: the whole guide fits the time I gave you, and if that is under three days compress the plan and say what to drop; nothing outside the curriculum I named.",
  "section": "teaching"
}
);
