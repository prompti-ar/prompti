/* قسم: photo — إضافات (خلفيات ومواقف) */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "photo-3d-background",
  "section": "photo",
  "title_ar": "خلفية 3D للصورة",
  "title_en": "3D background for a photo",
  "desc_ar": "برومبت يحوّل خلفية صورة عادية لمشهد 3D مقنع بإضاءة متطابقة.",
  "desc_en": "Turns a flat photo background into a believable 3D scene with matching light.",
  "tags_ar": [
    "خلفية",
    "3D",
    "مجسم",
    "إضاءة"
  ],
  "tags_en": [
    "background",
    "3d",
    "render",
    "lighting"
  ],
  "ar": "عندي صورة [شخص/منتج] وعايز أستبدل الخلفية بمشهد 3D.\nاعملي برومبت جاهز للنسخ بيوصف:\n1. المشهد 3D بالتفصيل: [استوديو مجرد / غرفة / مدينة / طبيعة]، والخامات (خشب، معدن، زجاج، خرسانة).\n2. زاوية الكاميرا والارتفاع والمسافة عن الشخص، بحيث تتطابق مع الصورة الأصلية.\n3. الإضاءة: اتجاه مصدر الضوء في الأصل، ولون ضوء المشهد، وقوة الظل، والانعكاسات.\n4. العمق: إيه اللي قريب وإيه اللي بعيد، وعمق الميدان.\n5. إيه اللي ممنوع يتغير: ملامح الشخص، لون البشرة، تفاصيل المنتج.\nشكل المخرجات: [البرومبت] في بلوك واحد جاهز للنسخ، بعده [إعدادات] 3 سطور (نسبة الأبعاد، الأسلوب، قوة الالتزام بالصورة الأصلية). لو [نوع الصورة] مش واضح، اسأل سؤال واحد قبل ما تبدأ.\nممنوع: وصف عام زي «خلفية ثلاثية الأبعاد جميلة» بدون تفاصيل خامات وإضاءة.",
  "en": "I have a photo of a [PERSON / PRODUCT] and want to replace the background with a 3D scene.\nWrite me a ready-to-copy prompt describing:\n1. The 3D scene in detail: [plain studio / room / city / nature], with materials (wood, metal, glass, concrete).\n2. Camera angle, height, and distance from the subject, matching the original photo.\n3. Lighting: the direction of the original light source, the scene light colour, shadow strength, and reflections.\n4. Depth: what sits close and what sits far, and the depth of field.\n5. What must not change: the subject's features, skin tone, product details.\nOutput shape: [PROMPT] as one ready-to-copy block, then [SETTINGS] in three lines (aspect ratio, style, how strictly to keep the original photo). If [PHOTO TYPE] is unclear, ask one question before starting.\nForbidden: vague wording like \"a beautiful 3D background\" with no materials or lighting detail."
},
{
  "id": "photo-beach-scene",
  "section": "photo",
  "title_ar": "شخص على البحر",
  "title_en": "Person at the beach",
  "desc_ar": "لقطة شخص على الشاطئ بإضاءة شمس حقيقية وملمس رمل ومية.",
  "desc_en": "A person on the beach with real sunlight, sand texture, and water.",
  "tags_ar": [
    "بحر",
    "شاطئ",
    "لقطة خارجية",
    "شمس"
  ],
  "tags_en": [
    "beach",
    "sea",
    "outdoor",
    "sunlight"
  ],
  "ar": "عايز صورة [شخص] على البحر، بجو [غروب / نهار مشمس / يوم غايم] ومزاج [هادي / حيوي].\nاعملي برومبت بيوصف:\n1. المكان: نوع الشاطئ (رمل ناعم / حصى / صخور)، ولون المية، وحركة الموج.\n2. الشخص: اللبس، الوضع، نظرة العين، واتجاه الريح في الشعر والهدوم.\n3. الإضاءة: موقع الشمس، والظل على الرمل، ونوع الانعكاس على المية.\n4. تفاصيل تصدّق المشهد: رمل على الجلد، رطوبة، لون بشرة متأثر بالشمس.\n5. الكادر: واسع يوضح المكان ولا قريب على الشخص، وزاوية الكاميرا.\nشكل المخرجات: [البرومبت] بلوك جاهز للنسخ، بعده [بدائل] 3 سطور: نسخة غروب، نسخة نهار، ونسخة قريبة على الوش.\nممنوع: بحر مسطح أو لامع بشكل مصطنع، أو شخص باين إنه ملزوق على الخلفية.",
  "en": "I want a photo of a [PERSON] at the beach, with a [sunset / sunny day / overcast] mood and a [calm / lively] feel.\nWrite a prompt describing:\n1. The place: beach type (soft sand / pebbles / rocks), water colour, and wave movement.\n2. The person: outfit, pose, where they look, and the wind in hair and clothes.\n3. Lighting: sun position, shadow on the sand, and the kind of reflection on the water.\n4. Details that sell the scene: sand on skin, dampness, skin tone affected by the sun.\n5. Framing: wide to show the place or tight on the person, and the camera angle.\nOutput shape: [PROMPT] as a ready-to-copy block, then [VARIANTS] in three lines: a sunset version, a daytime version, and a close-up on the face.\nForbidden: flat or fake-shiny water, or a person who looks pasted onto the background."
},
{
  "id": "photo-desert-scene",
  "section": "photo",
  "title_ar": "شخص في الصحراء",
  "title_en": "Person in the desert",
  "desc_ar": "مشهد صحراوي بكثبان وضوء شمس حاد وملمس رمل حقيقي.",
  "desc_en": "A desert scene with dunes, hard sunlight, and real sand texture.",
  "tags_ar": [
    "صحراء",
    "رمال",
    "كثبان",
    "لقطة خارجية"
  ],
  "tags_en": [
    "desert",
    "sand",
    "dunes",
    "outdoor"
  ],
  "ar": "عايز صورة [شخص] في الصحراء، بوقت [الفجر / الضهر / الغروب] ومزاج [مهيب / هادي / مغامرة].\nاعملي برومبت بيوصف:\n1. التضاريس: كثبان، صخور، أو سهل رملي، ولون الرمل (أصفر، أحمر، فاتح).\n2. الشخص: اللبس المناسب للجو، الوضع، وحجمه في الكادر مقابل اتساع المكان.\n3. الإضاءة والظل: زاوية الشمس، طول الظل، وحرارة اللون.\n4. تفاصيل واقعية: خطوط الريح على الرمل، غبار خفيف في الهوا، تدرج الأفق.\n5. الكادر: واسع يبيّن المساحة أو متوسط يوضح الشخص.\nشكل المخرجات: [البرومبت] بلوك جاهز، بعده [بدائل] 3 سطور: ضهر، غروب، وليل بنجوم.\nممنوع: رمل بلا ملمس أو ظل ناقص، أو ألوان نيون مش موجودة في الطبيعة.",
  "en": "I want a photo of a [PERSON] in the desert, at [dawn / noon / sunset], with a [grand / calm / adventurous] feel.\nWrite a prompt describing:\n1. The terrain: dunes, rocks, or a flat sand plain, and the sand colour (yellow, red, pale).\n2. The person: clothing suited to the climate, pose, and their size in frame against the space.\n3. Light and shadow: sun angle, shadow length, and colour temperature.\n4. Realistic detail: wind lines in the sand, light dust in the air, a graded horizon.\n5. Framing: wide to show the space or medium to show the person.\nOutput shape: [PROMPT] as a ready block, then [VARIANTS] in three lines: noon, sunset, and a night sky with stars.\nForbidden: textureless sand or missing shadows, or neon colours that do not exist in nature."
},
{
  "id": "photo-party-scene",
  "section": "photo",
  "title_ar": "شخص في حفلة",
  "title_en": "Person at a party",
  "desc_ar": "لقطة حفلة بإضاءة ملوّنة وحركة طبيعية وسط ناس.",
  "desc_en": "A party shot with coloured light and natural movement among people.",
  "tags_ar": [
    "حفلة",
    "احتفال",
    "إضاءة ملوّنة",
    "ناس"
  ],
  "tags_en": [
    "party",
    "celebration",
    "coloured light",
    "people"
  ],
  "ar": "عايز صورة [شخص] في [حفلة عيد ميلاد / حفلة شغل / سهرة أصدقاء]، والجو [حماسي / دافي / رايق].\nاعملي برومبت بيوصف:\n1. المكان والديكور: بالونات، ديسكو، طاولة كيك، أو مكان مفتوح.\n2. الإضاءة: المصدر الأساسي (سترة، لمبات ملوّنة، فلاش) وإزاي بيلمع على الوش والهدوم.\n3. الناس: كام شخص في الخلفية، ودرجة عدم التركيز عليهم.\n4. تفاصيل تصدّق اللقطة: حركة إيد، ضحك، انعكاس ضوء، اهتزاز بسيط.\n5. الكادر والزاوية: من مستوى العين، لقطة وسط، أو كادر عريض للحفلة.\nشكل المخرجات: [البرومبت] بلوك جاهز، بعده [بدائل] 3 سطور: لقطة قريبة، لقطة للحفلة كلها، ولقطة بالأبيض والأسود.\nممنوع: وجوه مشوّهة أو ناس واقفين زي التماثيل، أو إضاءة ملوّنة بلا مصدر واضح.",
  "en": "I want a photo of a [PERSON] at a [birthday party / work party / friends' night], with a [high-energy / warm / laid-back] feel.\nWrite a prompt describing:\n1. The place and decor: balloons, disco light, cake table, or an open space.\n2. Lighting: the main source (spotlight, coloured bulbs, flash) and how it lands on faces and clothes.\n3. People: how many in the background, and how out of focus they are.\n4. Details that sell the shot: hand movement, laughter, light reflections, slight motion blur.\n5. Framing and angle: eye level, medium shot, or a wide frame of the whole party.\nOutput shape: [PROMPT] as a ready block, then [VARIANTS] in three lines: a close shot, the whole party, and a black-and-white version.\nForbidden: distorted faces, people standing like statues, or coloured light with no visible source."
},
{
  "id": "photo-plain-backdrop",
  "section": "photo",
  "title_ar": "بورتريه بخلفية سادة",
  "title_en": "Portrait on a plain backdrop",
  "desc_ar": "صورة شخصية بخلفية بيضاء أو ملوّنة نظيفة تصلح للمحتوى والبروفايل.",
  "desc_en": "A portrait on a clean white or coloured backdrop for content and profiles.",
  "tags_ar": [
    "بورتريه",
    "خلفية سادة",
    "خلفية بيضاء",
    "بروفايل"
  ],
  "tags_en": [
    "portrait",
    "plain background",
    "white background",
    "profile"
  ],
  "ar": "عايز بورتريه لـ[شخص] بخلفية [بيضاء / رمادية / ملوّنة: اللون] للاستخدام في [بروفايل / محتوى / إعلان].\nاعملي برومبت بيوصف:\n1. الخلفية: اللون، ودرجة السطوع، وهل فيها تدرج خفيف ولا مسطحة تماماً.\n2. الإضاءة: نوعها (ناعمة / درامية)، وموقعها، وهل فيه ضوء فاصل بين الشخص والخلفية.\n3. الشخص: الوضع، اتجاه الجسم، والتعبير المطلوب.\n4. الهدوم: ألوان تتباين مع الخلفية بدل ما تذوب فيها.\n5. الحدود بين الشعر والخلفية: إزاي تفضل نظيفة من غير هالة.\nشكل المخرجات: [البرومبت] بلوك جاهز، بعده [بدائل] 3 سطور: خلفية بيضاء للمقاسات الرسمية، خلفية رمادية للبروفايل، وخلفية ملوّنة للسوشيال.\nممنوع: خلفية بيضاء محروقة أو ظل مقطوع تحت الشخص.",
  "en": "I want a portrait of a [PERSON] on a [white / grey / coloured: name it] backdrop, for use in [a profile / content / an ad].\nWrite a prompt describing:\n1. The backdrop: colour, brightness, and whether it has a soft gradient or is perfectly flat.\n2. Lighting: type (soft / dramatic), position, and whether a light separates the subject from the background.\n3. The person: pose, body direction, and the expression needed.\n4. Clothing: colours that contrast with the backdrop instead of blending into it.\n5. The hair-to-background edge: how to keep it clean with no halo.\nOutput shape: [PROMPT] as a ready block, then [VARIANTS] in three lines: white for official formats, grey for profiles, and a coloured one for social.\nForbidden: a blown-out white background or a cut-out shadow under the subject."
}
,
{
  "id": "photo-cartoon-style",
  "section": "photo",
  "title_ar": "تحويل صورة لستايل كرتوني",
  "title_en": "Turn a photo into a cartoon style",
  "desc_ar": "برومبت يحوّل صورة شخصية لستايل كرتوني مع الحفاظ على الملامح.",
  "desc_en": "A prompt that turns a portrait into a cartoon style while keeping the person recognizable.",
  "tags_ar": ["كرتون",
    "ستايل",
    "بورتريه",
    "تحويل"],
  "tags_en": ["cartoon",
    "style",
    "portrait",
    "transform"],
  "ar": "عندي صورة [شخص] وعايز أحولها لستايل كرتوني [3D بأسلوب أفلام الأنيميشن / رسم يدوي / كوميك / بيكسار زي].\nاعملي برومبت بيوصف:\n1. الستايل بالتفصيل: نوع الرسم، سماكة الخطوط، عدد الألوان، وطريقة تظليل الوش.\n2. الملامح اللي لازم تفضل زي ما هي: شكل العين، المسافة بين العينين، شكل الأنف، الشفايف، ولون البشرة.\n3. الشعر والهدوم: إزاي يترسموا في الستايل ده، وإيه اللي يتغير في التفاصيل الصغيرة.\n4. الخلفية المناسبة للستايل (بسيطة أو فيها عنصر واحد) وإضاءة كرتونية مقنعة.\n5. الكادر ونسبة الأبعاد المناسبة للاستخدام [بروفايل / بوست / طباعة].\nشكل المخرجات: [البرومبت] في بلوك واحد جاهز للنسخ، بعده [إعدادات] 3 سطور (نسبة الأبعاد، درجة الالتزام بالصورة الأصلية، والأسلوب)، وبعده [نسخة بديلة] أهدى لو النتيجة طلعت مبالغ فيها.\nممنوع: تغيير لون البشرة أو الملامح الأساسية، أو تشويه الوش، أو إضافة تفاصيل مش في الصورة الأصلية.",
  "en": "I have a photo of [PERSON] and I want it turned into a cartoon style: [3D animated-film look / hand-drawn / comic / Pixar-like].\nWrite me a prompt that describes:\n1. The style in detail: drawing type, line weight, colour count, and how faces are shaded.\n2. The features that must stay as they are: eye shape, distance between the eyes, nose shape, lips, and skin tone.\n3. Hair and clothing: how they are drawn in this style and what changes in the small details.\n4. A background that suits the style (simple or with one element) and believable cartoon lighting.\n5. Framing and aspect ratio for the intended use [PROFILE / POST / PRINT].\nOutput shape: [PROMPT] as one ready-to-copy block, then [SETTINGS] in three lines (aspect ratio, how strictly to follow the original, and the style), then [ALTERNATIVE VERSION] that is subtler if the result is too much.\nForbidden: changing skin tone or key features, distorting the face, or adding details that are not in the original photo."
},
{
  "id": "photo-watermark",
  "section": "photo",
  "title_ar": "علامة مائية على صورك",
  "title_en": "Watermark your photos",
  "desc_ar": "برومبت يضيف علامة مائية واضحة ومش مشوهة للصورة، وتنفع لكل الصور.",
  "desc_en": "A prompt that adds a clear, non-intrusive watermark that works across all your photos.",
  "tags_ar": ["علامة مائية",
    "حقوق",
    "حماية",
    "متجر"],
  "tags_en": ["watermark",
    "rights",
    "protection",
    "store"],
  "ar": "عندي صور [منتجات / شغل / تصوير] وعايز أضيف عليها علامة مائية قبل ما أنشرها.\nاسم العلامة: [الاسم]، واللوجو [موجود / نص بس]، وبلون [اللون].\nاعملي برومبت/خطوات بتعمل:\n1. مكان العلامة: أركان مقترحة وسبب اختيار كل واحد (عشان تبان ومتتشالش بسهولة ومتغطيش المنتج).\n2. الحجم والشفافية المناسبة: نسبة من عرض الصورة، ودرجة الشفافية، وإزاي تفضل مقروءة على خلفية فاتحة وغامقة.\n3. نسختين: واحدة قوية للصور اللي بتتنشر على السوشيال، وواحدة خفيفة للموقع.\n4. إزاي تعملها دفعة واحدة على مجموعة صور بنفس المكان والحجم.\n5. طريقة تخزين الأصل من غير علامة عشان يفضل عندك.\nشكل المخرجات: [الخطوات] + [إعدادات العلامة] + [نسخة السوشيال] + [نسخة الموقع] + [طريقة الدفعة] + [تحذير التخزين].\nممنوع: علامة في نص الصورة بتغطي المنتج، أو شفافية عالية لدرجة إنها متبانش، أو علامة سهلة تتشال بالقص.",
  "en": "I have photos of [PRODUCTS / WORK / PHOTOGRAPHY] and I want to add a watermark before publishing.\nBrand name: [NAME]. Logo: [EXISTS / TEXT ONLY]. Colour: [COLOUR].\nGive me a prompt or steps that:\n1. Choose the position: suggested corners and why each works (visible, hard to crop out, does not cover the product).\n2. Set size and opacity: a percentage of image width, the opacity level, and how to stay readable on light and dark backgrounds.\n3. Produce two versions: a stronger one for social media and a subtle one for the website.\n4. Apply it to a whole batch of photos with the same position and size.\n5. Keep the clean original stored separately.\nOutput shape: [STEPS] + [WATERMARK SETTINGS] + [SOCIAL VERSION] + [WEBSITE VERSION] + [BATCH METHOD] + [STORAGE WARNING].\nForbidden: a watermark across the middle covering the product, opacity so low it is invisible, or a placement that is easy to crop off."
},
{
  "id": "photo-car-listing",
  "section": "photo",
  "title_ar": "صور عربية للبيع",
  "title_en": "Photos of a car for sale",
  "desc_ar": "برومبت لتصوير عربية للبيع بزوايا وإضاءة تخلي الإعلان يتفتح.",
  "desc_en": "A prompt for photographing a car for sale, with angles and lighting that get the listing opened.",
  "tags_ar": ["عربيات",
    "بيع",
    "إعلان",
    "تصوير"],
  "tags_en": ["cars",
    "selling",
    "listing",
    "photography"],
  "ar": "عايز أصوّر [نوع العربية وسنة الصنع] عشان أبيعها، واللون [اللون]، والحالة [الحالة].\nاعملي برومبت/دليل تصوير بيوصف:\n1. الزوايا الست الأساسية اللي أي مشتري بيدور عليها: أمامي 3/4، خلفي 3/4، جانب كامل، تابلوه، عدادات، وشنطة.\n2. الإضاءة: أفضل وقت في اليوم، وطريقة تقليل الانعكاسات على البوية والزجاج، ومكان التصوير (مكان فاضي بخلفية بسيطة).\n3. تفاصيل لازم تتصور قريبة: الكاوتش، الفوانيس، أي خدش أو صدمة (بصراحة عشان الثقة)، والفرش من جوه.\n4. الترتيب اللي تتحط بيه الصور في الإعلان، وإيه اللي تبقى الصورة الأولى.\n5. إعدادات الكاميرا الموبايل: شبكة التقسيم، تثبيت، وعدم استخدام الفلاش.\n6. إزاي تعدل الصور تعديل بسيط (قص، سطوع) من غير ما تغيّر الحقيقة.\nشكل المخرجات: [قائمة الزوايا] + [الإضاءة والمكان] + [لقطات قريبة] + [ترتيب الإعلان] + [إعدادات] + [حدود التعديل].\nممنوع: تغطية الخدوش أو تعديل لون العربية، أو صور بفلاش، أو خلفية فيها ناس أو لوحات أرقام واضحة.",
  "en": "I want to photograph a [MAKE, MODEL AND YEAR] to sell it. Colour: [COLOUR]. Condition: [CONDITION].\nGive me a photography prompt or guide that covers:\n1. The six core angles any buyer looks for: front three-quarter, rear three-quarter, full side, dashboard, odometer, and boot.\n2. Lighting: the best time of day, how to reduce reflections on paint and glass, and where to shoot (open space, simple background).\n3. Close-ups that must be included: tyres, lights, any scratch or dent (honestly, for trust), and the interior.\n4. The order to place the photos in the listing and which one goes first.\n5. Phone camera settings: grid on, steady shots, no flash.\n6. How to do light edits only (crop, brightness) without changing the truth.\nOutput shape: [ANGLE LIST] + [LIGHT AND LOCATION] + [CLOSE-UPS] + [LISTING ORDER] + [SETTINGS] + [EDIT LIMITS].\nForbidden: hiding scratches or altering the car's colour, flash photos, or backgrounds with people or readable number plates."
}
);
