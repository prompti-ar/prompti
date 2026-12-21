/* قسم: health */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "health-doctor-visit",
  "section": "health",
  "title_ar": "تحضير زيارة الدكتور",
  "title_en": "Prep for a doctor visit",
  "desc_ar": "بيرتّب قصة مرضية قصيرة وأسئلة مرتبة تاخدها معاك للعيادة، بدل ما تنسى نص الكلام.",
  "desc_en": "Turns your symptoms into a short history and a ranked question list for the appointment.",
  "tags_ar": [
    "دكتور",
    "عيادة",
    "أعراض",
    "أسئلة",
    "صحة"
  ],
  "tags_en": [
    "doctor",
    "clinic",
    "symptoms",
    "questions",
    "health"
  ],
  "ar": "أنت مساعد بيرتّب لي زيارة دكتور. متشخّصش، ومتقترحش دوا، ومتقولش جرعات.\nالمعطيات:\n- السن والنوع: [..]\n- الشكوى الأساسية: [..]، بقالها [..]\n- أمراض مزمنة وأدوية وحساسية: [..]\n- آخر تحاليل أو أشعة: [..]\nالمطلوب بالترتيب:\n1. قصة مرضية في 6 سطور بالترتيب الزمني: أول ما بدأت، شكلها اتغير إزاي، إيه اللي بيزيدها، إيه اللي بيخففها، إيه اللي جربته ونتيجته.\n2. جدول صغير: العَرَض / إمتى بيحصل / شدته من 10 / حاجة مرتبطة بيه.\n3. 8 أسئلة أسألها للدكتور مرتبة من الأهم، وكل سؤال جنبه سبب مختصر ليه بسأله.\n4. 3 أوراق أو حاجات آخدها معايا.\n5. علامات خطر لو ظهرت أروح طوارئ على طول، من غير تطمين زيادة ومن غير تهويل.\n6. 3 سطور أقولها في أول 30 ثانية من الزيارة.\nاكتب عربي بسيط بجمل قصيرة، ولو استخدمت مصطلح طبي اشرحه في نفس السطر.",
  "en": "You help me prepare for a doctor visit. Do not diagnose, do not suggest medication, and do not give doses.\nMy details:\n- Age and sex: [..]\n- Main complaint: [..] for [..]\n- Chronic conditions, medications, allergies: [..]\n- Latest labs or imaging: [..]\nProduce, in order:\n1. A six-line history in chronological order: when it started, how it changed, what makes it worse, what makes it better, what I tried and what happened.\n2. A small table: symptom / when it happens / severity out of 10 / anything it is tied to.\n3. Eight questions to ask the doctor, ranked, each with a one-line reason why it matters.\n4. Three documents or items to bring.\n5. Red flags that mean go to emergency now, without extra reassurance or scaring me.\n6. Three lines I can say in the first 30 seconds of the visit.\nWrite in plain Arabic with short sentences, and explain any medical term in the same line."
},
{
  "id": "health-lab-results",
  "section": "health",
  "title_ar": "فهم نتائج التحاليل",
  "title_en": "Understand lab results",
  "desc_ar": "يشرح كل قيمة في التحليل ومعناها والمدى الطبيعي، ويرتب الأسئلة اللي تسألها للدكتور.",
  "desc_en": "Explains each lab value, its normal range and what to ask, without diagnosing.",
  "tags_ar": [
    "تحاليل",
    "نتائج",
    "معمل",
    "دم",
    "صحة"
  ],
  "tags_en": [
    "lab",
    "results",
    "blood test",
    "health"
  ],
  "ar": "أنت بتشرح نتائج تحاليل لواحد مش دكتور. متشخّصش ومتوصفش علاج.\nهحط نتائج التحليل تحت، ولو فيها المدى الطبيعي اللي كتبه المعمل هستخدمه هو.\nالمطلوب:\n1. جدول: اسم التحليل / نتيجتي / المدى الطبيعي / هل أنا جواه ولا بره / الفرق قد إيه (بسيط، متوسط، واضح).\n2. لكل قيمة بره المدى، سطرين: بتقيس إيه في الجسم، وإيه أكتر حاجة بتأثر عليها (أكل، نوم، مجهود، دوا، جفاف).\n3. فرّق بين حاجة تستاهل سؤال الدكتور في الزيارة الجاية، وحاجة محتاجة متابعة قريبة، وحاجة مش مستعجلة.\n4. 6 أسئلة أكتبها وأنا رايح للدكتور، بترتيب الأهم.\n5. تنبيه واحد واضح: المدى الطبيعي بيختلف من معمل للتاني، والقراءة لوحدها مش تشخيص.\nممنوع: تفسير أي قيمة كأنها تأكيد مرض، أو اقتراح دوا أو مكمل.",
  "en": "You are explaining lab results to a patient, not a doctor. Do not diagnose and do not suggest treatment.\nMy results are below. If the lab printed its own reference range, use that one.\nProduce:\n1. A table: test / my value / reference range / inside or outside / how far off (slight, moderate, clear).\n2. For every value outside the range, two lines: what it measures, and what most affects it (food, sleep, exercise, medication, dehydration).\n3. Split the values into: worth asking the doctor at the next visit, needs closer follow-up, and not urgent.\n4. Six questions to take to the doctor, ranked.\n5. One clear note: reference ranges differ between labs, and a single reading is not a diagnosis.\nForbidden: treating any value as confirmation of a disease, or suggesting medication or supplements."
},
{
  "id": "health-meds-schedule",
  "section": "health",
  "title_ar": "جدول الأدوية والتذكير",
  "title_en": "Medication schedule and reminders",
  "desc_ar": "يحوّل قائمة أدويتك لجدول يوم مرتب ومنبهات جاهزة على الموبايل، بدون أي تغيير في الجرعة.",
  "desc_en": "Turns your medication list into a daily schedule and phone reminders without changing any dose.",
  "tags_ar": [
    "أدوية",
    "جدول",
    "تذكير",
    "جرعة",
    "صحة"
  ],
  "tags_en": [
    "medication",
    "schedule",
    "reminder",
    "dose"
  ],
  "ar": "عندي الأدوية دي: [اسم الدوا - الجرعة - عدد المرات - مع أكل أو على معدة فاضية - ملاحظات].\nالمطلوب:\n1. جدول يوم كامل من 24 ساعة، كل دوا في خاناته، والأدوية اللي لازم تفصل بينها فترة تتحط بعيد عن بعض.\n2. اختار توقيتات واقعية تناسب [شغل / نوم / صلاة / سفر] وقولي ليه اخترتها.\n3. رسائل تذكير قصيرة جاهزة للنقل لتطبيق المنبه في الموبايل، رسالة لكل توقيت.\n4. نسخة مختصرة في 5 سطور للدكتور أو الصيدلي فيها الأدوية والتوقيتات.\n5. سؤالين محددين أسألهم للصيدلي عن أي تعارض بين الأدوية دي.\nقواعد: متغيّرش جرعة ومتضيفش دوا، ولو فيه تعارض واضح قولي أرجع للصيدلي قبل ما أبدأ، ومتخمنش.",
  "en": "Here are my medications: [name - dose - times per day - with food or empty stomach - notes].\nProduce:\n1. A full 24-hour schedule with each medication in its slot, and any two that must be spaced out placed apart.\n2. Realistic times that fit [work / sleep / prayer / travel], and why you picked them.\n3. Short reminder texts ready to copy into a phone alarm app, one per time slot.\n4. A five-line summary for the doctor or pharmacist listing the medications and times.\n5. Two specific questions to ask the pharmacist about interactions between these.\nRules: never change a dose or add a medication, flag any clear interaction and tell me to check with the pharmacist first, and do not guess."
},
{
  "id": "health-symptom-log",
  "section": "health",
  "title_ar": "سجل أعراض أسبوعين",
  "title_en": "Two-week symptom log",
  "desc_ar": "يعمل لك جدول متابعة يومي بسيط، ويقولك إيه الأنماط اللي تستاهل تعرضها على الدكتور.",
  "desc_en": "Builds a simple daily tracker and shows which patterns are worth showing the doctor.",
  "tags_ar": [
    "أعراض",
    "متابعة",
    "جدول",
    "نمط",
    "صحة"
  ],
  "tags_en": [
    "symptoms",
    "tracker",
    "pattern",
    "health"
  ],
  "ar": "عايز أتابع عَرَض [العَرَض] لمدة أسبوعين قبل ما أروح للدكتور.\nالمطلوب:\n1. جدول متابعة يومي في 4 خانات بس، سهل أملاه من الموبايل في 20 ثانية: الشدة من 10، الوقت، حاجة مرتبطة بيه (أكل، نوم، مجهود، دوا)، ملاحظة في 5 كلمات.\n2. 5 أنماط محددة أدور عليها في الجدول بعد أسبوعين (مثلًا وقت ثابت في اليوم، علاقة بالأكل، زيادة مع المجهود).\n3. طريقة أعرض بيها النتيجة على الدكتور في نص صفحة: جدول مختصر + 3 جمل ملخص.\n4. تنبيه: إمتى أبطّل أنتظر الأسبوعين وأروح على طول.\nممنوع: تفسير طبي للأعراض أو تشخيص.",
  "en": "I want to track [SYMPTOM] for two weeks before seeing a doctor.\nProduce:\n1. A daily tracker with only four columns, fillable from a phone in 20 seconds: severity out of 10, time, anything it is tied to (food, sleep, effort, medication), a five-word note.\n2. Five specific patterns to look for after two weeks (for example a fixed time of day, a link to food, worsening with effort).\n3. How to present the result to the doctor in half a page: a short table plus a three-line summary.\n4. A note on when not to wait the two weeks and go sooner.\nForbidden: medical interpretation or diagnosis."
},
{
  "id": "health-report-summary",
  "section": "health",
  "title_ar": "شرح تقرير طبي لعائلة",
  "title_en": "Explain a medical report to family",
  "desc_ar": "يحوّل تقرير أو أشعة بلغة صعبة لشرح مفهوم لشخص مش متخصص، من غير ما يغيّر المعنى.",
  "desc_en": "Rewrites a hard medical report into a plain explanation for a non-specialist relative.",
  "tags_ar": [
    "تقرير",
    "أشعة",
    "شرح",
    "عائلة",
    "صحة"
  ],
  "tags_en": [
    "report",
    "scan",
    "explain",
    "family"
  ],
  "ar": "عندي تقرير طبي/أشعة ولازم أشرحه لواحد من العيلة مش دكتور، من غير ما أغيّر المعنى.\nهحط نص التقرير تحت.\nالمطلوب:\n1. شرح في 5 سطور: التقرير بيقول إيه بالمختصر، بكلام مفهوم.\n2. كل مصطلح صعب في التقرير: جنبه معناه بالعربي البسيط في 5 كلمات.\n3. اللي التقرير قاله بصراحة، واللي سابه مفتوح، واللي مش موجود فيه خالص (عشان منفترضش حاجة).\n4. 4 أسئلة أسألها للدكتور عن التقرير، مرتبة.\n5. تنبيه: الشرح ده للفهم بس ومش بديل لكلام الدكتور.\nممنوع: تخمين نتيجة، أو تحويل كلام التقرير لتشخيص أو نسبة شفاء.",
  "en": "I have a medical report or scan and need to explain it to a relative who is not a doctor, without changing the meaning.\nThe report text is below.\nProduce:\n1. A five-line explanation of what the report says, in plain words.\n2. Every hard term, with a five-word plain Arabic meaning next to it.\n3. What the report states clearly, what it leaves open, and what it does not mention at all (so we do not assume).\n4. Four questions to ask the doctor about the report, ranked.\n5. A note that this is for understanding only and does not replace the doctor.\nForbidden: guessing a result, or turning the report into a diagnosis or a recovery percentage."
},
{
  "id": "health-insurance-claim",
  "section": "health",
  "title_ar": "رسالة مطالبة تأمين صحي",
  "title_en": "Health insurance claim letter",
  "desc_ar": "يكتب مطالبة تأمين أو اعتراض على رفض، بلغة رسمية ومختصرة، ومعاها قائمة المستندات.",
  "desc_en": "Writes an insurance claim or an appeal against a rejection, with a document checklist.",
  "tags_ar": [
    "تأمين",
    "مطالبة",
    "فاتورة",
    "مستشفى",
    "رفض"
  ],
  "tags_en": [
    "insurance",
    "claim",
    "hospital",
    "appeal"
  ],
  "ar": "محتاج أكتب [مطالبة تأمين جديدة / اعتراض على رفض مطالبة] للشركة.\nالمعطيات: اسم الشركة [..]، رقم الوثيقة [..]، رقم المطالبة [..]، التاريخ [..]، الإجراء أو العلاج [..]، المبلغ [..]، سبب الرفض المكتوب [..].\nالمطلوب:\n1. رسالة رسمية قصيرة (150 كلمة كحد أقصى) فيها: الموضوع في سطر، الوقائع بالترتيب، سند الطلب (بند في الوثيقة أو مستند مرفق)، والطلب النهائي واضح.\n2. قائمة المستندات اللي لازم ترفقها، كل واحد في سطر.\n3. نسخة تانية أقصر (60 كلمة) تصلح للرد على الإيميل أو للشات مع خدمة العملاء.\n4. سطرين عن المتابعة: بعد قد إيه أرجع أتابع، وإيه اللي أكتبه لو مردوش.\n5. لو سبب الرفض ناقص أو غامض، اكتبلي السؤال اللي أطلبه بيه التوضيح كتابةً.\nممنوع: تأليف أرقام أو بنود، وسيب أي خانة مش عارفها بين أقواس مربعة.",
  "en": "I need to write [a new insurance claim / an appeal against a rejected claim].\nDetails: insurer [..], policy number [..], claim number [..], date [..], procedure or treatment [..], amount [..], stated reason for rejection [..].\nProduce:\n1. A formal short letter (150 words max): subject line, facts in order, the basis for the request (a policy clause or an attached document), and one clear final ask.\n2. A checklist of documents to attach, one per line.\n3. A shorter version (60 words) for an email reply or a chat with customer service.\n4. Two lines on follow-up: how long before I chase, and what to write if they stay silent.\n5. If the rejection reason is missing or vague, give me the sentence to request the reason in writing.\nForbidden: inventing numbers or clauses; leave anything I have not given you in square brackets."
},
{
  "id": "health-appointment-request",
  "section": "health",
  "title_ar": "رسالة طلب موعد للعيادة",
  "title_en": "Clinic appointment request",
  "desc_ar": "يكتب رسالة قصيرة ومهذبة للعيادة تطلب موعد أو نتيجة أو إعادة صرف، بثلاث نسخ.",
  "desc_en": "Writes a short, polite clinic message for an appointment, a result or a refill, in three versions.",
  "tags_ar": [
    "موعد",
    "عيادة",
    "رسالة",
    "واتساب",
    "صحة"
  ],
  "tags_en": [
    "appointment",
    "clinic",
    "message",
    "whatsapp"
  ],
  "ar": "محتاج رسالة للعيادة عشان [أحجز موعد / آخد نتيجة / أطلب إعادة صرف دوا / أعدّل موعد].\nالمعطيات: اسم الدكتور [..]، اسمي [..]، رقم الملف لو موجود [..]، آخر زيارة [..]، المواعيد اللي تناسبني [..].\nالمطلوب 3 نسخ:\n1. رسالة واتساب قصيرة (3 سطور) مهذبة وفيها كل التفاصيل اللي محتاجينها.\n2. نسخة تليفون: 3 جمل أقولها لو حد رد، وفيها اللي أقوله لو قال مفيش مواعيد.\n3. إيميل رسمي قصير لو العيادة بتشتغل بالإيميل.\nكل نسخة تنتهي بسؤال واحد واضح، ومفيش أكتر من طلب واحد في الرسالة.\nممنوع: مبالغة في الاعتذار، أو تفاصيل طبية مش محتاجة.",
  "en": "I need a message to the clinic to [book an appointment / get a result / request a refill / reschedule].\nDetails: doctor [..], my name [..], file number if any [..], last visit [..], times that suit me [..].\nProduce three versions:\n1. A short WhatsApp message (three lines), polite, with every detail they need.\n2. A phone script: three lines to say if someone answers, plus what to say if they have no slots.\n3. A short formal email if the clinic works by email.\nEach version ends with one clear question, and no message asks for more than one thing.\nForbidden: over-apologizing, or medical detail that is not needed."
},
{
  "id": "health-food-plan",
  "section": "health",
  "title_ar": "خطة أكل أسبوعية واقعية",
  "title_en": "Realistic weekly food plan",
  "desc_ar": "يعمل خطة أكل أسبوع بميزانية محددة وأكل متوفر محليًا، مع قائمة مشتريات وبدائل.",
  "desc_en": "Builds a week of meals on a set budget with local food, a shopping list and swaps.",
  "tags_ar": [
    "أكل",
    "دايت",
    "ميزانية",
    "مشتريات",
    "صحة"
  ],
  "tags_en": [
    "food",
    "diet",
    "budget",
    "groceries"
  ],
  "ar": "عايز خطة أكل لأسبوع واقعية مش مثالية.\nالمعطيات: [الوزن والطول والسن]، [الهدف: ثبات / تخسيس بسيط / طاقة أكتر]، [ميزانية الأسبوع بالجنيه]، [حاجات مش بحبها]، [وقت الطبخ المتاح في اليوم]، [مطعم أو شغل بره كام مرة في الأسبوع].\nالمطلوب:\n1. خطة 7 أيام: فطار وغدا وعشا وسناك واحد، بمكونات موجودة في السوق المحلي ومش غالية.\n2. قائمة مشتريات واحدة مقسمة (خضار وفاكهة / بروتين / نشويات / ألبان / حاجات أساسية) بتقديرات كمية.\n3. 3 وصفات سريعة في 15 دقيقة للأيام اللي مش فاضي فيها.\n4. بدائل: لو مفيش مكون، أو لو أكلت بره، إيه أقرب اختيار.\n5. طريقة متابعة بسيطة: 3 أرقام أتابعها في الأسبوع.\nقواعد: مفيش حرمان كامل، ومفيش أرقام سعرات مخترعة، ومفيش وعود بنزول وزن. اكتب تنبيه إن الخطة مش بديل لنصيحة دكتور أو أخصائي تغذية، وخصوصًا لو فيه مرض مزمن أو حمل.",
  "en": "I want a realistic one-week food plan, not a perfect one.\nDetails: [weight, height, age], [goal: maintain / gentle fat loss / more energy], [weekly budget in EGP], [foods I dislike], [cooking time available per day], [how many meals out per week].\nProduce:\n1. A seven-day plan: breakfast, lunch, dinner and one snack, with ingredients sold locally and not expensive.\n2. One shopping list split by group (vegetables and fruit / protein / carbs / dairy / staples) with rough quantities.\n3. Three 15-minute recipes for the days I have no time.\n4. Swaps: if an ingredient is missing, or if I eat out, what the closest option is.\n5. A simple tracking method: three numbers to watch each week.\nRules: no total deprivation, no invented calorie figures, no weight-loss promises. Add a note that this is not a substitute for a doctor or dietitian, especially with a chronic condition or pregnancy."
},
{
  "id": "health-caregiver-plan",
  "section": "health",
  "title_ar": "خطة رعاية مريض في البيت",
  "title_en": "Home caregiver plan",
  "desc_ar": "يرتّب مناوبات وأدوية وعلامات خطر في جدول واحد تقدر تعلقه على الحيطة.",
  "desc_en": "Turns care shifts, medication and warning signs into one sheet you can pin on the wall.",
  "tags_ar": [
    "رعاية",
    "مريض",
    "مناوبات",
    "عيلة",
    "صحة"
  ],
  "tags_en": [
    "caregiver",
    "patient",
    "shifts",
    "family"
  ],
  "ar": "عندنا مريض في البيت ومحتاجين تنظيم بين [عدد الأشخاص] اللي بيرعوه.\nالمعطيات: الحالة [..]، الحركة [متحرك / بمساعدة / سرير]، الأدوية والتوقيتات [..]، مواعيد الزيارة والتمريض [..]، اللي محتاج مساعدة فيه [أكل، حمام، دوا، تنقل].\nالمطلوب:\n1. جدول مناوبات أسبوعي عادل، مع خانة لكل وردية: مين، بيعمل إيه، إمتى.\n2. جدول يومي مختصر للأدوية والقياسات (ضغط، سكر، وزن) لو مطلوبة.\n3. قائمة علامات خطر مكتوبة بجمل قصيرة، وجنبها إمتى نتصل بالدكتور وإمتى نروح طوارئ.\n4. ورقة واحدة فيها: الأرقام المهمة، الأدوية، الحساسية، اسم الدكتور.\n5. 3 قواعد تخفف الإرهاق على اللي بيرعى، وتوزيع المهام اللي بتتنسى (مشتريات، نظافة، أوراق).\nممنوع: أي تعديل في الدوا أو الجرعة، وأي نصيحة علاجية.",
  "en": "We have a patient at home and need to organize care between [number] people.\nDetails: condition [..], mobility [independent / assisted / bedbound], medications and times [..], visit and nursing schedule [..], where help is needed [food, bathroom, meds, transport].\nProduce:\n1. A fair weekly shift table, with a column per shift: who, does what, when.\n2. A short daily sheet for medications and measurements (blood pressure, sugar, weight) if needed.\n3. A warning-signs list in short sentences, with when to call the doctor and when to go to emergency.\n4. One single sheet with: key phone numbers, medications, allergies, doctor name.\n5. Three rules that reduce caregiver burnout, and a split of the tasks that get forgotten (shopping, cleaning, paperwork).\nForbidden: any change to medication or dose, and any treatment advice."
},
{
  "id": "health-second-opinion",
  "section": "health",
  "title_ar": "تحضير رأي طبي تاني",
  "title_en": "Preparing a second opinion",
  "desc_ar": "يجمع ملفك في صفحة واحدة ويكتب الأسئلة اللي بتفرق فعلًا مع دكتور تاني.",
  "desc_en": "Puts your file on one page and writes the questions that actually matter for a second doctor.",
  "tags_ar": [
    "رأي تاني",
    "تشخيص",
    "ملف",
    "أسئلة",
    "صحة"
  ],
  "tags_en": [
    "second opinion",
    "diagnosis",
    "file",
    "questions"
  ],
  "ar": "محتاج أجهز لرأي طبي تاني عند دكتور مختلف.\nالمعطيات: التشخيص الحالي [..]، مين قاله وإمتى [..]، الخطة المقترحة [..]، التحاليل والأشعة الموجودة [..]، الأدوية اللي جربتها [..].\nالمطلوب:\n1. ملخص ملف في صفحة واحدة، بالترتيب: الشكوى، الأعراض، الفحوصات ونتايجها، التشخيص، الخطة المقترحة، اللي اتجرب وفشل.\n2. 10 أسئلة للدكتور التاني، منها 3 عن سبب اختيار الخطة المقترحة، و2 عن بدائل، و2 عن المخاطر، و3 عن إزاي هنقيس إنها نفعت.\n3. قائمة الأوراق اللي أطلبها من الدكتور الأول قبل الزيارة.\n4. تنبيه: الرأي التاني مش معناه إن الدكتور الأول غلط، ولو الحالة مستعجلة متأجلهاش.\nممنوع: الحكم على قرار طبيب أو اقتراح علاج.",
  "en": "I need to prepare for a second opinion with a different doctor.\nDetails: current diagnosis [..], who gave it and when [..], proposed plan [..], available tests and scans [..], treatments already tried [..].\nProduce:\n1. A one-page file summary in this order: complaint, symptoms, tests and results, diagnosis, proposed plan, what was tried and failed.\n2. Ten questions for the second doctor: three on why the proposed plan, two on alternatives, two on risks, three on how we will know it worked.\n3. A list of records to request from the first doctor before the visit.\n4. A note that a second opinion does not mean the first doctor was wrong, and if the case is urgent do not delay it.\nForbidden: judging a doctor's decision or suggesting treatment."
}
);
