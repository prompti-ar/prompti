/* قسم: travel */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "travel-itinerary",
  "section": "travel",
  "title_ar": "خطة رحلة يوم بيوم",
  "title_en": "Day-by-day trip plan",
  "desc_ar": "يطلع خطة أيام بأوقات وتنقل وبدائل للمطر، على قد الميزانية والوقت اللي عندك.",
  "desc_en": "Builds a day-by-day plan with times, transport and rain backups that fits your budget.",
  "tags_ar": [
    "رحلة",
    "خطة",
    "جدول",
    "ميزانية",
    "سفر"
  ],
  "tags_en": [
    "trip",
    "itinerary",
    "plan",
    "budget",
    "travel"
  ],
  "ar": "اعمل لي خطة رحلة واقعية.\nالمعطيات: المدينة [..]، عدد الأيام [..]، تواريخ الوصول والمغادرة [..]، مين مسافر معايا [..]، الميزانية لكل يوم [..]، وتيرة اليوم اللي تريحني [هادية / متوسطة / مضغوطة]، وحاجات مش مهتم بيها [..].\nالمطلوب:\n1. خطة يوم بيوم: الصبح، الضهر، العصر، بليل، وكل فترة فيها مكان واحد أساسي وواحد اختياري قريب منه.\n2. لكل يوم: وقت التنقل المتوقع، وسيلة المواصلات، وتكلفتها التقديرية في حدود الميزانية.\n3. يوم أول ويوم آخر أخف، لأن الوصول والمغادرة بياخدوا وقت.\n4. بديل لكل يوم في حالة مطر أو إلغاء، ويكون بديل جوه أو قريب.\n5. جملة في آخر كل يوم: لو اليوم ده اتلغى، إيه اللي مش هيتعوض.\nقواعد: مفيش أماكن مخترعة، ولو محتاج تتأكد من مواعيد أو أسعار اكتبها كسؤال أراجعه بنفسي، ومفيش حشو كلام عن المدينة.",
  "en": "Build me a realistic trip plan.\nDetails: city [..], number of days [..], arrival and departure dates [..], who is travelling [..], budget per day [..], pace I enjoy [relaxed / medium / packed], things I am not interested in [..].\nProduce:\n1. A day-by-day plan: morning, midday, afternoon, evening, each block with one main place and one optional stop nearby.\n2. For each day: expected travel time, transport mode, and its estimated cost within the budget.\n3. A lighter first day and last day, since arrival and departure eat time.\n4. One rain-or-cancellation backup per day, indoors or close by.\n5. One line at the end of each day: if this day were lost, what could not be replaced.\nRules: do not invent places; where opening hours or prices need checking, write them as a question for me to verify; no filler about the city."
},
{
  "id": "travel-packing",
  "section": "travel",
  "title_ar": "قائمة شنطة السفر",
  "title_en": "Travel packing list",
  "desc_ar": "قائمة شنطة على قد الجو والمدة ونوع الرحلة، مقسمة شنطة كبيرة وشنطة يد.",
  "desc_en": "A packing list sized to the weather, length and type of trip, split into hold and carry-on.",
  "tags_ar": [
    "شنطة",
    "سفر",
    "قائمة",
    "تجهيز",
    "جو"
  ],
  "tags_en": [
    "packing",
    "list",
    "luggage",
    "travel"
  ],
  "ar": "اعمل لي قائمة شنطة سفر.\nالمعطيات: الوجهة [..]، المدة [..]، الجو المتوقع [..]، نوع الرحلة [شغل / سياحة / مناسبات]، غسيل متاح ولا لأ، شنطة كابينة ولا مسجلة، وحاجات معايا ثابتة [دوا / لابتوب / كاميرا].\nالمطلوب:\n1. قائمة مقسمة: لبس (بالعدد مش بالكلام العام)، أحذية، مستحضرات، أدوية، إلكترونيات وموصلات، أوراق، وحاجات صغيرة بتتنسى.\n2. شنطة اليد لوحدها: اللي مش مسموح يتحط في الشنطة الكبيرة، واللي محتاجه في أول 24 ساعة.\n3. خطة لبس بالتنسيق: ٥ تنسيقات كاملة من عدد أقل من القطع، وكل قطعة بتتلبس أكتر من مرة.\n4. اللي مش محتاج تشيله وخليه في البيت.\n5. قائمة تحقق قصيرة قبل الخروج من البيت: 8 حاجات أساسية.\nقواعد: راعي حدود السوائل وحدود الوزن الشائعة، ولو فيه قاعدة خاصة بالوجهة اكتبها كسؤال أراجعه.",
  "en": "Make me a travel packing list.\nDetails: destination [..], length [..], expected weather [..], trip type [business / leisure / events], laundry available or not, carry-on only or checked bag, fixed items I always take [medication / laptop / camera].\nProduce:\n1. A list split into: clothing (with counts, not vague advice), shoes, toiletries, medication, electronics and chargers, documents, and the small things people forget.\n2. A separate carry-on list: what is not allowed in the hold, and what I need in the first 24 hours.\n3. A capsule plan: five outfits from fewer items, each item worn more than once.\n4. What not to bring, and should stay home.\n5. A short final check before leaving the house: eight essentials.\nRules: respect common liquid and weight limits, and where a destination-specific rule applies, write it as a question for me to verify."
},
{
  "id": "travel-budget",
  "section": "travel",
  "title_ar": "ميزانية رحلة بجدول",
  "title_en": "Trip budget sheet",
  "desc_ar": "يقسّم ميزانية الرحلة على بنود بنسب واقعية، ويحدد الاحتياطي وإمتى توقف عن الصرف.",
  "desc_en": "Splits a trip budget across lines with realistic shares, a buffer, and a daily spending ceiling.",
  "tags_ar": [
    "ميزانية",
    "سفر",
    "تكلفة",
    "جدول",
    "احتياطي"
  ],
  "tags_en": [
    "budget",
    "travel",
    "cost",
    "spreadsheet"
  ],
  "ar": "اعمل ميزانية رحلة.\nالمعطيات: إجمالي الميزانية [..] بالعملة [..]، عدد الأيام [..]، عدد الأشخاص [..]، الطيران مدفوع ولا لأ [..]، الإقامة [فندق / شقة / عند أهل]، وأسلوب الصرف [اقتصادي / متوسط].\nالمطلوب:\n1. جدول بنود: طيران، إقامة، تنقل داخلي، أكل، أنشطة، تسوق، تأمين ورسوم، متنوعات. لكل بند مبلغ ونسبة من الإجمالي.\n2. احتياطي 10٪ على الأقل، وسطر يقول إمتى أستخدمه وإمتى لأ.\n3. سقف صرف يومي، وطريقة بسيطة أحسب بيها هل أنا ماشي صح ولا لأ في نص الرحلة.\n4. 3 قرارات توفير حقيقية على الرحلة دي بالتحديد، مش نصايح عامة.\n5. نسخة مختصرة في 5 سطور أبعتها للي مسافر معايا.\nقواعد: الأرقام تقديرية واكتبها كده، ومتخترعش أسعار مؤكدة، ولو محتاج سعر صرف حديث اكتبه كسؤال أراجعه.",
  "en": "Build a trip budget.\nDetails: total budget [..] in [currency], days [..], travellers [..], flights already paid or not [..], accommodation [hotel / apartment / staying with family], spending style [budget / mid].\nProduce:\n1. A table: flights, accommodation, local transport, food, activities, shopping, insurance and fees, misc. Each line with an amount and a share of the total.\n2. A buffer of at least 10%, and one line on when to use it and when not to.\n3. A daily spending ceiling, and a simple way to check mid-trip whether I am on track.\n4. Three real savings decisions for this specific trip, not generic tips.\n5. A five-line version to send to whoever is travelling with me.\nRules: treat figures as estimates and say so, do not invent confirmed prices, and if a current exchange rate is needed, write it as a question for me to check."
},
{
  "id": "travel-visa-docs",
  "section": "travel",
  "title_ar": "أوراق الفيزا والتحقق منها",
  "title_en": "Visa paperwork checklist",
  "desc_ar": "قائمة أوراق الفيزا بترتيبها، وجدول تحقق، وأسئلة للسفارة بدل التخمين.",
  "desc_en": "Orders your visa documents, adds a verification table and the questions to ask the embassy.",
  "tags_ar": [
    "فيزا",
    "سفارة",
    "أوراق",
    "تأشيرة",
    "سفر"
  ],
  "tags_en": [
    "visa",
    "embassy",
    "documents",
    "travel"
  ],
  "ar": "محتاج أجهز أوراق فيزا.\nالمعطيات: الجنسية [..]، الوجهة [..]، نوع الفيزا [سياحة / زيارة / عمل / دراسة]، مدة السفر [..]، أول مرة أقدم ولا لأ، وحالة الشغل [..].\nالمطلوب:\n1. قائمة أوراق مقسمة: أساسية، مالية، سكن، عمل أو دراسة، ولو محتاج دعوة أو تأمين.\n2. جدول تحقق لكل ورقة: اسمها، مين بيطلعها، بتاخد قد إيه، ومدة صلاحيتها، وحالة الورقة عندي (جاهزة / ناقصة / مش متأكد).\n3. الأوراق اللي بتترفض أكتر من غيرها وإزاي أتجنب الرفض فيها.\n4. 6 أسئلة أسألها للسفارة أو المكتب المعتمد، بالصيغة اللي أكتبها بيها.\n5. خط زمني من النهاردة لتاريخ التقديم، بالأسابيع.\nقواعد: القواعد بتتغير، فاكتب جنب كل معلومة إنها لازم تتأكد من الموقع الرسمي للسفارة، ومتوعدنيش بقبول.",
  "en": "I need to prepare visa paperwork.\nDetails: nationality [..], destination [..], visa type [tourist / visit / work / study], trip length [..], first application or not, employment status [..].\nProduce:\n1. A document list split into: core, financial, accommodation, work or study, and anything like an invitation or insurance.\n2. A verification table per document: name, who issues it, how long it takes, validity, and its status for me (ready / missing / unsure).\n3. The documents most often rejected, and how to avoid that rejection.\n4. Six questions for the embassy or an accredited agency, written the way I would send them.\n5. A timeline from today to the submission date, in weeks.\nRules: rules change, so mark every item as needing confirmation on the embassy's official site, and do not promise approval."
},
{
  "id": "travel-hotel-questions",
  "section": "travel",
  "title_ar": "أسئلة قبل حجز فندق",
  "title_en": "Questions before booking a hotel",
  "desc_ar": "يفحص شروط الحجز ويطلع الأسئلة اللي بتوفر فلوس وتمنع مفاجآت عند الوصول.",
  "desc_en": "Checks the booking terms and produces the questions that save money and avoid arrival surprises.",
  "tags_ar": [
    "فندق",
    "حجز",
    "شروط",
    "إلغاء",
    "سفر"
  ],
  "tags_en": [
    "hotel",
    "booking",
    "terms",
    "cancellation"
  ],
  "ar": "قبل ما أحجز فندق، عايز أفهم الشروط وأسأل صح.\nالمعطيات: الفندق [..]، التواريخ [..]، عدد الأفراد [..]، نوع الغرفة [..]، السعر المعروض [..] وشامل إيه، وسياسة الإلغاء المكتوبة [..].\nالمطلوب:\n1. 12 سؤال أسألهم للفندق قبل الحجز، كل سؤال في سطر، ومرتب من الأهم.\n2. 6 بنود في الشروط أراجعها بعيني في صفحة الحجز (ضرايب، رسوم خدمة، مبلغ تأمين، وقت الدخول والخروج، سرير إضافي، إفطار).\n3. رسالة قصيرة للفندق فيها أهم 5 أسئلة، ومكتوبة بحيث الرد الكتابي يبقى دليل.\n4. قائمة إشارات خطر في الإعلان: صور مش مطابقة، تقييمات جديدة كلها متشابهة، سعر أقل بكتير من السوق.\n5. خطة احتياطية لو الحجز اتلغى من طرفهم.\nممنوع: تأكيد إن الفندق كويس أو وحش، لأن ده مش من نص الإعلان.",
  "en": "Before I book a hotel I want to understand the terms and ask the right questions.\nDetails: hotel [..], dates [..], guests [..], room type [..], quoted price [..] and what it includes, the written cancellation policy [..].\nProduce:\n1. Twelve questions to ask the hotel before booking, one per line, ranked.\n2. Six terms to read myself on the booking page (taxes, service fees, deposit, check-in and check-out times, extra bed, breakfast).\n3. A short message to the hotel with the top five questions, worded so the written reply becomes proof.\n4. A list of red flags in the listing: mismatched photos, a batch of identical new reviews, a price far below the market.\n5. A backup plan if they cancel on me.\nForbidden: declaring the hotel good or bad, since that cannot be judged from the listing."
},
{
  "id": "travel-family-kids",
  "section": "travel",
  "title_ar": "خطة سفر مع أطفال",
  "title_en": "Travel plan with kids",
  "desc_ar": "يرتّب يوم الرحلة حوالين نوم الأطفال وأكلهم، ويقلل الزن والمفاجآت.",
  "desc_en": "Shapes the travel day around kids' sleep and food, cutting meltdowns and surprises.",
  "tags_ar": [
    "أطفال",
    "سفر",
    "رحلة",
    "عيلة",
    "خطة"
  ],
  "tags_en": [
    "kids",
    "family",
    "travel",
    "plan"
  ],
  "ar": "مسافر مع أطفال ومحتاج خطة على قدهم.\nالمعطيات: أعمار الأطفال [..]، مدة السفر والتنقل [..]، الوجهة [..]، مواعيد النوم عندهم [..]، أكلهم [..]، وحاجات بتزعلهم [..].\nالمطلوب:\n1. خطة اليوم مقسمة على مواعيد نوم وأكل الأطفال، مش على مواعيد الأماكن.\n2. لكل فترة تنقل: حاجة تشغلهم، وسناك، وخطة لو زهقوا.\n3. شنطة اليوم الواحد: 10 حاجات أساسية للأطفال.\n4. 3 مواقف متوقعة (تأخير، زحمة، جو وحش) وإيه أعمل في كل واحد بالترتيب.\n5. قواعد بسيطة للعيلة كلها قبل السفر: مين مسؤول عن إيه.\nقواعد: مفيش وعود إن الرحلة هتكون سهلة، وخلي الخطة فيها وقت فراغ مش كلها أنشطة.",
  "en": "I am travelling with kids and need a plan built around them.\nDetails: kids' ages [..], travel and transit time [..], destination [..], their sleep times [..], their food [..], things that upset them [..].\nProduce:\n1. A day plan built around the kids' sleep and meal times, not around the sights.\n2. For each transit block: something to keep them busy, a snack, and a plan if they get bored.\n3. A day bag list: ten essentials for the kids.\n4. Three likely situations (delay, crowds, bad weather) and what to do in each, in order.\n5. Simple rules for the whole family before the trip: who owns what.\nRules: do not promise the trip will be easy, and leave empty time in the plan instead of filling it with activities."
},
{
  "id": "travel-backup-plan",
  "section": "travel",
  "title_ar": "خطة بديلة لو الرحلة اتلخبطت",
  "title_en": "Backup plan for a disrupted trip",
  "desc_ar": "قرارات جاهزة لتأخير طيران أو إلغاء أو مرض، بدل ما تتصرف وأنت مضغوط.",
  "desc_en": "Pre-made decisions for delays, cancellations or illness, so you are not improvising under pressure.",
  "tags_ar": [
    "طيران",
    "تأخير",
    "إلغاء",
    "طوارئ",
    "سفر"
  ],
  "tags_en": [
    "flight",
    "delay",
    "cancellation",
    "backup"
  ],
  "ar": "عايز خطة بديلة جاهزة قبل ما أسافر.\nالمعطيات: خط السير [..]، شركة الطيران [..]، لو فيه ترانزيت ومدته [..]، حجز الفندق [..]، وميزانية الطوارئ [..].\nالمطلوب:\n1. 5 سيناريوهات: تأخير 3 ساعات، إلغاء رحلة، فوات ترانزيت، شنطة ضاعت، مرض بسيط. لكل سيناريو: أول 3 خطوات بالترتيب، ومين أكلم، وإيه اللي محتاج أحتفظ بيه (إيصالات، صور، أرقام).\n2. لكل سيناريو: التكلفة المتوقعة، وإيه اللي ممكن أطلبه من الشركة أو التأمين.\n3. رسالة قصيرة جاهزة أبعتها للشركة أو الفندق في كل حالة.\n4. 3 حاجات أعملها قبل السفر تخلّي التصرف أسهل (تأمين، نسخ من الأوراق، أرقام محفوظة أوفلاين).\n5. سطر واحد: إمتى أوقف المحاولة وأدفع وأكمل، عشان مفيش حد يعلق يوم كامل في مطار.\nممنوع: وعود بتعويض مضمون، لأن ده بيرجع لشروط الشركة.",
  "en": "I want a ready backup plan before I travel.\nDetails: route [..], airline [..], any layover and its length [..], hotel booking [..], emergency budget [..].\nProduce:\n1. Five scenarios: a three-hour delay, a cancelled flight, a missed connection, a lost bag, a mild illness. For each: the first three steps in order, who to call, and what to keep (receipts, photos, numbers).\n2. For each scenario: the expected cost, and what I can ask the airline or insurance for.\n3. A short ready-to-send message to the airline or hotel for each case.\n4. Three things to do before the trip that make handling easier (insurance, copies of documents, numbers saved offline).\n5. One line on when to stop trying and just pay and move on, so nobody loses a whole day in an airport.\nForbidden: promising guaranteed compensation, since that depends on the airline's terms."
},
{
  "id": "travel-local-food",
  "section": "travel",
  "title_ar": "دليل أكل محلي بميزانية",
  "title_en": "Local food guide on a budget",
  "desc_ar": "يقولك تجرب إيه في البلد، وبكام، وإزاي تسأل عن مكونات مش متأكد منها.",
  "desc_en": "Tells you what to try, roughly what it costs, and how to ask about ingredients you are unsure of.",
  "tags_ar": [
    "أكل",
    "مطاعم",
    "سفر",
    "ميزانية",
    "محلي"
  ],
  "tags_en": [
    "food",
    "restaurants",
    "travel",
    "budget"
  ],
  "ar": "مسافر [المدينة] وعايز آكل محلي حقيقي مش سياحي.\nالمعطيات: ميزانية الأكل في اليوم [..]، عدد الوجبات بره [..]، حاجات مش بكلها [..]، ومستوى حساسية للتجربة [متحفظ / متوسط / منفتح].\nالمطلوب:\n1. 8 أطباق أو أكلات محلية لازم أجربها، كل واحد بسطر: إيه هو، إمتى بيتاكل، وفي أي نوع مكان أدوره.\n2. ميزانية يومية: فطار، غدا، عشا، وسناك، بأرقام تقديرية وواضحة إنها تقديرية.\n3. 6 جمل بلغة البلد أو بالإنجليزي أستخدمها أسأل بيها عن مكونات أو حساسية أو حار.\n4. علامات مكان كويس (زحمة محليين، منيو قصير، دوران سريع) وعلامات مكان سياحي غالي.\n5. خطة أكل يوم كامل نموذجية بميزانية محددة.\nممنوع: اختراع أسماء مطاعم أو أسعار مؤكدة، واكتب أي حاجة محتاجة تأكيد كسؤال أراجعه.",
  "en": "I am travelling to [CITY] and want real local food, not tourist food.\nDetails: daily food budget [..], meals eaten out per day [..], things I do not eat [..], openness to trying new food [cautious / medium / open].\nProduce:\n1. Eight local dishes worth trying, one line each: what it is, when it is eaten, and what kind of place to look for.\n2. A daily budget: breakfast, lunch, dinner and a snack, with figures clearly marked as estimates.\n3. Six phrases in the local language or English to ask about ingredients, allergies or spice.\n4. Signs of a good place (locals queuing, short menu, fast turnover) and signs of an overpriced tourist spot.\n5. One model full day of eating at a set budget.\nForbidden: inventing restaurant names or confirmed prices; write anything that needs checking as a question for me to verify."
},
{
  "id": "travel-cancel-request",
  "section": "travel",
  "title_ar": "رسالة تعديل أو إلغاء حجز",
  "title_en": "Change or cancel a booking",
  "desc_ar": "رسالة للفندق أو الطيران، بنسخة مهذبة ونسخة حازمة، وطلب استرداد واضح.",
  "desc_en": "A hotel or airline message in a polite and a firm version, with a clear refund ask.",
  "tags_ar": [
    "حجز",
    "إلغاء",
    "استرداد",
    "فندق",
    "طيران"
  ],
  "tags_en": [
    "booking",
    "cancel",
    "refund",
    "hotel",
    "flight"
  ],
  "ar": "محتاج أعدّل أو ألغي حجز.\nالمعطيات: الجهة [فندق / طيران / منصة]، رقم الحجز [..]، التواريخ [..]، المبلغ المدفوع [..]، سياسة الإلغاء المكتوبة [..]، والسبب [..].\nالمطلوب:\n1. نسخة مهذبة قصيرة (80 كلمة): التحية، رقم الحجز، الطلب في سطر واحد، السند (سياسة الإلغاء أو ظرف خاص)، والطلب النهائي.\n2. نسخة حازمة (120 كلمة) لو مردوش أو رفضوا، بنفس الوقائع من غير تهجم، وفيها طلب تصعيد للمشرف.\n3. قائمة اللي أرفقه: تأكيد الحجز، إيصال الدفع، وأي مراسلة سابقة.\n4. 3 جمل أستخدمها في التليفون لو الرسالة مردتش.\n5. سطرين: إمتى ألجأ لجهة أعلى (البنك / جهة حماية المستهلك) وده بيتوقف على إيه.\nممنوع: تهديد، أو ادعاء حق مش موجود في السياسة، أو تأليف أرقام.",
  "en": "I need to change or cancel a booking.\nDetails: provider [hotel / airline / platform], booking number [..], dates [..], amount paid [..], written cancellation policy [..], reason [..].\nProduce:\n1. A short polite version (80 words): greeting, booking number, the request in one line, the basis (the cancellation policy or the specific circumstance), and the final ask.\n2. A firm version (120 words) for when they ignore or refuse, with the same facts and no hostility, including a request to escalate to a supervisor.\n3. What to attach: booking confirmation, payment receipt, and any earlier correspondence.\n4. Three sentences for a phone call if the message gets no reply.\n5. Two lines on when to escalate to a higher body (bank / consumer protection) and what that depends on.\nForbidden: threats, claiming a right that is not in the policy, or inventing figures."
},
{
  "id": "travel-first-day",
  "section": "travel",
  "title_ar": "خطة أول يوم بعد الوصول",
  "title_en": "First-day arrival plan",
  "desc_ar": "أول 6 ساعات بعد الوصول: مواصلات، أساسيات، وتعب سفر، من غير ما تحرق اليوم.",
  "desc_en": "The first six hours after landing: transport, essentials, jet lag, without burning the day.",
  "tags_ar": [
    "وصول",
    "مطار",
    "أول يوم",
    "تعب السفر",
    "سفر"
  ],
  "tags_en": [
    "arrival",
    "airport",
    "first day",
    "jet lag"
  ],
  "ar": "هوصل [المدينة] الساعة [..] ومحتاج خطة أول يوم واقعية.\nالمعطيات: عدد ساعات الطيران [..]، الفرق في التوقيت [..]، معايا شنطة مسجلة ولا لأ، وسيلة الوصول للفندق المتاحة [..].\nالمطلوب:\n1. خطة أول 6 ساعات بعد الهبوط، بالترتيب: إجراءات المطار، مواصلات، تسجيل دخول، أول أكل، أول نوم.\n2. 8 حاجات أعملها في أول ساعتين (شريحة أو إنترنت، كاش، مية، موصل شحن، أرقام مهمة، نسخة من العنوان).\n3. خطة تعب السفر: إمتى أفضل أصحى، إمتى أنام، وإيه اللي أعمله أول ليلة عشان الساعة البيولوجية تظبط بسرعة.\n4. قرار واحد مهم: أستريح في الفندق ولا أنزل مشوار خفيف، والسبب على حسب وصولي.\n5. 3 أخطاء بتخلي أول يوم يتلخبط، وإزاي أتجنبها.\nقواعد: مفيش وعود بمواعيد مواصلات مؤكدة، وأي حاجة محتاجة تأكيد اكتبها كسؤال.",
  "en": "I land in [CITY] at [..] and need a realistic first-day plan.\nDetails: flight length [..], time difference [..], checked bag or not, transport options to the hotel [..].\nProduce:\n1. A plan for the first six hours after landing, in order: airport formalities, transport, check-in, first meal, first sleep.\n2. Eight things to do in the first two hours (SIM or internet, cash, water, charger, key numbers, a copy of the address).\n3. A jet-lag plan: when to stay awake, when to sleep, and what to do the first night so the body clock settles fast.\n4. One key decision: rest at the hotel or go for a light walk, and why, based on my arrival time.\n5. Three mistakes that wreck the first day, and how to avoid them.\nRules: no promises about exact transport times, and anything that needs checking written as a question."
}
);
