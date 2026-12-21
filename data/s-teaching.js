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
  "ar": "أنت مدرس خبير في تصميم الدروس.\nالمادة: [المادة]\nالدرس: [الموضوع]\nالصف: [الصف]\nمدة الحصة: [الدقايق]\n\nاعمل خطة درس فيها:\n- هدف واحد قابل للقياس في آخر الحصة.\n- مقدمة 5 دقايق: سؤال أو موقف يشد الطلبة.\n- شرح مقسم لثلاث خطوات، وكل خطوة بمثال من حياة الطالب.\n- نشاط فردي ونشاط جماعي، والمدة لكل واحد.\n- ثلاث أسئلة تقيس الفهم، وأسئلة للمتفوقين والمتأخرين.\n- واجب قصير، وتقييم خروج في دقيقتين.\n- أخطاء الطلبة المتوقعة في الدرس ده وإزاي تتعامل معاها.\n\nاكتب بلغة بسيطة تصلح للمدرس نفسه، وخلي الأزمنة مجموعها يساوي مدة الحصة.",
  "en": "You are an experienced teacher and lesson designer.\nSubject: [SUBJECT]\nTopic: [TOPIC]\nGrade: [GRADE]\nClass length: [MINUTES]\n\nWrite a lesson plan with:\n- One measurable objective for the end of the class.\n- A five-minute opener: a question or situation that pulls the class in.\n- The explanation in three steps, each with an example from the students' own life.\n- One individual and one group activity, with timing for each.\n- Three comprehension questions, plus questions for the strongest and the weakest students.\n- A short homework and a two-minute exit check.\n- The mistakes students usually make on this topic and how to handle them.\n\nWrite it plainly enough for the teacher to use directly, and make the timings add up to the class length."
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
  "ar": "أنت معلم بتجهز امتحان.\nالمادة: [المادة]\nالدرس أو الوحدات: [اللي داخل في الامتحان]\nالصف: [الصف]\nالدرجة الكلية: [المجموع]\nمدة الامتحان: [الدقايق]\n\nاعمل:\n1. جدول مواصفات: كل درس، عدد الأسئلة، والدرجة.\n2. الامتحان نفسه: اختيار من متعدد، صواب وخطأ، سؤال مقالي قصير، وسؤال تطبيقي.\n3. لكل سؤال: الدرجة ومستوى الصعوبة (سهل، متوسط، متقدم).\n4. مفتاح الإجابة مع تفسير سطر لكل إجابة.\n5. نسخة أسهل بنفس الدرجات لامتحان بديل.\n\nقواعد: الأسئلة كلها من المنهج اللي حددته، بدون أسئلة فيها أكثر من إجابة صح، وبدون صياغة ملغزة. توزيع الدرجات لازم يساوي المجموع اللي كتبته بالظبط.",
  "en": "You are a teacher preparing an exam.\nSubject: [SUBJECT]\nTopics covered: [WHAT IS IN THE EXAM]\nGrade: [GRADE]\nTotal marks: [TOTAL]\nExam length: [MINUTES]\n\nProduce:\n1. A specification table: each topic, the number of questions, the marks.\n2. The exam itself: multiple choice, true or false, a short essay question, and an applied question.\n3. For each question, its marks and difficulty level (easy, medium, advanced).\n4. An answer key with a one-line explanation per answer.\n5. An easier version carrying the same marks, as a backup exam.\n\nRules: every question comes from the topics I listed, no question has more than one correct answer, and nothing is trickily worded. The mark distribution must add up exactly to the total I gave."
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
  "ar": "أنت مصمم أنشطة تعليمية.\nالموضوع: [الدرس أو الوحدة]\nالصف والعدد: [الصف وعدد الطلبة]\nالوقت المتاح: [عدد الحصص أو الأيام]\nالإمكانيات: [ورق / كمبيوتر / نت / موبايلات / مش متأكد]\n\nاعمل:\n1. فكرة مشروع واحدة مرتبطة بالموضوع، ومخرَج نهائي واضح (حاجة الطلبة بيعملوها فعلاً).\n2. تقسيم المشروع على مراحل، وكل مرحلة: الهدف، اللي الطلبة بيعملوه، الوقت، ومخرج جزئي.\n3. تقسيم الأدوار جوه المجموعة، وإيه اللي يخلي كل طالب يشتغل مش يتفرج.\n4. سلم تقييم من خمسة معايير بأوزان، ووصف واضح لكل مستوى (ممتاز، جيد، مقبول، ضعيف).\n5. إزاي تعرض النتائج قدام المدرسة أو الأهل في 10 دقايق.\n6. خطة بديلة لو النت أو الكمبيوتر مش متاح.\n\nممنوع مشروع محتاج شراء حاجات. واكتب كل تكلفة لو فيه أي حاجة.",
  "en": "You are an instructional designer.\nTopic: [LESSON OR UNIT]\nGrade and class size: [GRADE AND NUMBER OF STUDENTS]\nTime available: [CLASSES OR DAYS]\nResources: [PAPER / COMPUTERS / INTERNET / PHONES / NOT SURE]\n\nProduce:\n1. One project idea tied to the topic, with a clear final output the students actually make.\n2. The project split into stages, each with its objective, what students do, the time, and a partial output.\n3. Roles inside each group, arranged so every student works rather than watches.\n4. A five-criteria rubric with weights and a clear description of each level (excellent, good, pass, weak).\n5. How to present the results to the school or parents in ten minutes.\n6. A backup plan if computers or internet are unavailable.\n\nNo project that requires buying anything. State the cost of anything that does."
}
);
