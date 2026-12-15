/* قسم: image-edit — أوامر تحرير الصور (٥٠ أمر) */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "image-edit-depth-of-field",
  "section": "image-edit",
  "title_ar": "التحكم بعمق المجال",
  "title_en": "Depth of field",
  "desc_ar": "بيخلي حاجة في الصورة حادة والباقي مشوّش. أسرع طريقة تخلي الشخص هو البطل ومفيش حاجة تسحب العين عنه.",
  "desc_en": "Keeps one thing sharp and softly blurs the rest, so the eye lands where you want.",
  "tags_ar": [
    "عمق المجال",
    "خلفية مشوشة",
    "عزل",
    "بورتريه"
  ],
  "tags_en": [
    "depth of field",
    "bokeh",
    "blur",
    "portrait"
  ],
  "ar": "/depth of field\nعدّل الصورة دي وخلي [الشخص/المنتج] حاد بالكامل، والخلفية ناعمة ومشوّشة بتدرّج طبيعي.\nالتفاصيل:\n1. الضبابية تزيد كل ما بعدنا، ومفيش خط حاد فاصل بين الحاد والمشوّش.\n2. ملامح الوش والشعر والهدوم تفضل زي ما هي بالظبط، من غير تنعيم ولا تغيير.\n3. لو فيه عنصر في الخلفية محتاج يبان (لوجو أو منظر)، سيبه أوضح شوية من الباقي.\nمثال: صورة [شخص واقف في شارع] + «خلي الشارع اللي وراه مشوّش خفيف».\nممنوع: تشويش على حدود الشخص، أو ضبابية تخلي الخلفية بلا معنى.",
  "en": "/depth of field\nEdit this photo so [SUBJECT] is fully sharp and the background is soft and blurred with a natural falloff.\nDetails:\n1. Blur grows with distance, with no hard line between the sharp and the soft areas.\n2. Keep the face, hair and clothes exactly as they are, with no smoothing or changes.\n3. If a background element must stay readable (a logo or a view), leave it a little sharper than the rest.\nExample: [PERSON IN A STREET] + \"blur the street behind them slightly\".\nForbidden: blur creeping onto the subject's edges, or blur so heavy the background loses its meaning."
},
{
  "id": "image-edit-lens-blur",
  "section": "image-edit",
  "title_ar": "ضبابية تحاكي العدسة",
  "title_en": "Lens blur",
  "desc_ar": "ضبابية شكلها عدسة حقيقية مش فلتر. بتستخدمها لما الصورة تطلع حادة زيادة وباردة شكلاً.",
  "desc_en": "Blur that looks like real glass, not a filter. Use it when a shot feels too sharp and cold.",
  "tags_ar": [
    "ضبابية",
    "بوكيه",
    "عدسة",
    "عمق"
  ],
  "tags_en": [
    "lens blur",
    "bokeh",
    "glass",
    "depth"
  ],
  "ar": "/lens blur\nضيف ضبابية ناعمة على الصورة كأنها متصورة بعدسة [85mm] بفتحة [f/1.4].\nالتفاصيل:\n1. الضبابية تبدأ من الأطراف وتقل ناحية [مركز الاهتمام].\n2. البوكيه دواير ضوء ناعمة في [الأنوار/الانعكاسات]، من غير حواف حادة ولا شكل مربع.\n3. [الوش/المنتج] يفضل حاد بالكامل.\nمثال: صورة ليلية فيها أنوار عربيات + «ضبابية عدسة 85mm على الأنوار».\nممنوع: ضبابية موحدة على الصورة كلها، أو بوكيه شكله صناعي.",
  "en": "/lens blur\nAdd soft blur to this photo as if it were shot on an [85mm] lens at [f/1.4].\nDetails:\n1. Blur starts at the edges and eases off toward [FOCAL POINT].\n2. Bokeh: soft light circles in the [lights / reflections], with no hard or square edges.\n3. Keep [FACE / PRODUCT] fully sharp.\nExample: a night photo with car lights + \"85mm lens blur on the lights\".\nForbidden: one flat blur over the whole image, or bokeh that looks synthetic."
},
{
  "id": "image-edit-background-replace",
  "section": "image-edit",
  "title_ar": "استبدال الخلفية",
  "title_en": "Background replace",
  "desc_ar": "بيشيل الخلفية القديمة ويحط مكانها منظر تاني تحدده، ويسيب حواف الشخص نضيفة.",
  "desc_en": "Swaps the old background for a new scene you name, keeping the subject's edges clean.",
  "tags_ar": [
    "خلفية",
    "استبدال",
    "قص",
    "منظر"
  ],
  "tags_en": [
    "background",
    "replace",
    "cutout",
    "scene"
  ],
  "ar": "/background replace\nشيل الخلفية الحالية واستبدلها بـ[منظر جديد: استوديو / بحر / مكتب / مدينة].\nالتفاصيل:\n1. حواف [الشخص] تبقى نضيفة، والشعر يطلع طبيعي من غير خط قص.\n2. الإضاءة في الخلفية الجديدة تتطابق مع إضاءة الشخص: نفس اتجاه الضوء ولون الضوء.\n3. ظل بسيط تحت الشخص لو الأرض في المنظر الجديد بتستقبل ظل.\n4. ملامح الشخص ولون البشرة والهدوم زي ما هي.\nمثال: [صورة شخص في أوضة] + «خلفية استوديو رمادي فاتح بنفس إضاءة الصورة».\nممنوع: خلفية مسطحة بلا عمق، أو خط أبيض حوالين الشخص.",
  "en": "/background replace\nRemove the current background and replace it with [NEW SCENE: studio / beach / office / city].\nDetails:\n1. Keep [SUBJECT] edges clean, with hair that looks natural and no cut-out line.\n2. Match the new scene's lighting to the subject: same light direction and colour.\n3. Add a soft contact shadow if the new ground would catch one.\n4. Keep the subject's features, skin tone and clothes unchanged.\nExample: [PERSON IN A ROOM] + \"light grey studio background with the same lighting\".\nForbidden: a flat background with no depth, or a white halo around the subject."
},
{
  "id": "image-edit-background-change",
  "section": "image-edit",
  "title_ar": "تغيير الخلفية",
  "title_en": "Background change",
  "desc_ar": "مش بيغيّر المكان، بس بيغيّر لون أو درجة الخلفية اللي موجودة عشان تليق بالصورة.",
  "desc_en": "Keeps the same place but shifts its colour or tone so the shot works better.",
  "tags_ar": [
    "خلفية",
    "لون",
    "درجة",
    "تعديل"
  ],
  "tags_en": [
    "background",
    "colour",
    "tone",
    "change"
  ],
  "ar": "/background change\nغيّر لون الخلفية الحالية لـ[لون/درجة] وسيب كل حاجة تانية زي ما هي.\nالتفاصيل:\n1. الخلفية تفضل بنفس التفاصيل والملمس، بس اللون أو الدرجة تتغير.\n2. لون الخلفية الجديد ميأثرش على لون [الشخص/المنتج]، وميحطش لون على الوش.\n3. الفرق بين الشخص والخلفية يبان، عشان الصورة متبقاش باهتة.\nمثال: [صورة منتج على ترابيزة خشب] + «خلي الخلفية أزرق كحلي هادي».\nممنوع: تفتيح أو تغميق الشخص نفسه، أو لون خلفية فاقع يسرق العين.",
  "en": "/background change\nChange the existing background to [COLOUR / TONE] and leave everything else untouched.\nDetails:\n1. Keep the same detail and texture in the background, only shift its colour or tone.\n2. The new colour must not tint [SUBJECT] or cast colour onto the face.\n3. Keep clear separation between subject and background so the photo stays crisp.\nExample: [PRODUCT ON A WOODEN TABLE] + \"make the background a calm navy\".\nForbidden: brightening or darkening the subject itself, or a loud background colour that steals attention."
},
{
  "id": "image-edit-object-remove",
  "section": "image-edit",
  "title_ar": "إزالة عنصر من الصورة",
  "title_en": "Object remove",
  "desc_ar": "بيشيل حاجة عمالة تشتت (سلك، كيس، شخص في الخلفية) ويقفل مكانها بشكل طبيعي.",
  "desc_en": "Erases a distracting object and rebuilds what was behind it so nothing looks patched.",
  "tags_ar": [
    "إزالة",
    "تنظيف",
    "عنصر",
    "خلفية"
  ],
  "tags_en": [
    "remove",
    "object",
    "cleanup",
    "inpaint"
  ],
  "ar": "/object remove\nشيل [العنصر] من الصورة، وكمّل اللي وراه بشكل طبيعي.\nالتفاصيل:\n1. العنصر اللي بيتشال: [سلك / كيس / شخص في الخلفية / عربية].\n2. املا مكانه بملمس الخلفية نفسه: نفس الإضاءة ونفس النويز.\n3. متلمسش أي حاجة حواليه غير اللي لازم.\nمثال: [صورة شخص في شارع] + «شيل الراجل اللي واقف في الخلفية».\nممنوع: أثر طمس أو بقعة لون، أو تغيير في تفاصيل الشخص الأساسي.",
  "en": "/object remove\nRemove [OBJECT] from the photo and rebuild what was behind it naturally.\nDetails:\n1. The object to remove: [a cable / a bag / a person in the background / a car].\n2. Fill the gap with the same background texture: same lighting, same grain.\n3. Do not touch anything around it beyond what is needed.\nExample: [PERSON IN A STREET] + \"remove the man standing in the background\".\nForbidden: smudge marks or colour patches, or any change to the main subject."
},
{
  "id": "image-edit-photo-cleanup",
  "section": "image-edit",
  "title_ar": "تنظيف عيوب الصورة",
  "title_en": "Photo cleanup",
  "desc_ar": "بيمسح البقع والخدوش والنويز والعلامات اللي بتخلي الصورة تبان قديمة أو مش مهنية.",
  "desc_en": "Clears spots, scratches, noise and marks that make a photo look old or unprofessional.",
  "tags_ar": [
    "تنظيف",
    "نويز",
    "بقع",
    "خدوش"
  ],
  "tags_en": [
    "cleanup",
    "noise",
    "spots",
    "scratches"
  ],
  "ar": "/photo cleanup\nنضّف الصورة من العيوب دي: [بقع / خدوش / نويز / بصمات على العدسة]، وسيب المحتوى زي ما هو.\nالتفاصيل:\n1. شيل العيوب بس، من غير تنعيم للبشرة ولا تغيير في الملامح.\n2. حافظ على ملمس الصورة الطبيعي: الحبيبات والتفاصيل الدقيقة تفضل موجودة.\n3. لو فيه جزء من الصورة ناقص أو متشقق، اكمله بتفاصيل منطقية مش مخترعة.\nمثال: [سكان صورة قديمة] + «شيل النقط البيضا والخدوش».\nممنوع: بشرة بلاستيك، أو فقدان تفاصيل مهمة زي الكتابة على وثيقة.",
  "en": "/photo cleanup\nClean these defects from the photo: [spots / scratches / noise / lens smudges], leaving the content untouched.\nDetails:\n1. Remove only the defects, with no skin smoothing and no change to features.\n2. Keep the photo's natural texture: grain and fine detail stay.\n3. If an area is missing or cracked, fill it with plausible detail, not invented content.\nExample: [SCAN OF AN OLD PHOTO] + \"remove the white spots and scratches\".\nForbidden: plastic skin, or losing important detail such as text on a document."
},
{
  "id": "image-edit-brightness-restore",
  "section": "image-edit",
  "title_ar": "تصحيح سطوع الصورة",
  "title_en": "Brightness restore",
  "desc_ar": "لو الصورة غامقة أو مطفيّة، بيرجّع النور من غير ما يبيّض الوش ولا يحرق التفاصيل.",
  "desc_en": "Brings light back to a dark or dull shot without blowing out the highlights.",
  "tags_ar": [
    "سطوع",
    "إضاءة",
    "تفتيح",
    "غامق"
  ],
  "tags_en": [
    "brightness",
    "exposure",
    "light",
    "dark"
  ],
  "ar": "/brightness restore\nالصورة دي غامقة. رجّع لها النور الطبيعي من غير ما تبيّض الوش أو تحرق التفاصيل.\nالتفاصيل:\n1. افتح [الظلال / الوش / المنتج] بشكل متوازن، ومتفقدش تفاصيل في المناطق الغامقة.\n2. الإضاءة العالية (زي السما أو اللمعة) متبقاش أبيض مقطوع.\n3. حافظ على الأجواء الأصلية: لو الصورة ليل، متخليهاش تبان نهار.\nمثال: [صورة أوضة إضاءتها ضعيفة] + «فتّح الصورة من غير ما تبان مصطنعة».\nممنوع: سطوع موحد يمسح الظلال، أو أبيض محروق في الوش.",
  "en": "/brightness restore\nThis photo is too dark. Bring back natural light without washing out the face or clipping detail.\nDetails:\n1. Lift [shadows / face / product] evenly, without losing detail in the dark areas.\n2. Keep the highlights (sky, shine) from clipping to pure white.\n3. Preserve the original mood: a night shot should not turn into daylight.\nExample: [A POORLY LIT ROOM] + \"brighten it without looking artificial\".\nForbidden: flat brightness that erases shadows, or blown-out white on the face."
},
{
  "id": "image-edit-contrast-boost",
  "section": "image-edit",
  "title_ar": "تعزيز التباين",
  "title_en": "Contrast boost",
  "desc_ar": "بيخلي الصورة فيها حياة: الغامق أغمق والفاتح أفتح، من غير ما يحروق أي تفصيلة.",
  "desc_en": "Adds life by deepening darks and lifting lights, without burning any detail.",
  "tags_ar": [
    "تباين",
    "حيوية",
    "وضوح",
    "تعديل"
  ],
  "tags_en": [
    "contrast",
    "punch",
    "clarity",
    "tone"
  ],
  "ar": "/contrast boost\nزوّد التباين في الصورة دي بشكل طبيعي: الغامق يغمق شوية والفاتح يفتح شوية.\nالتفاصيل:\n1. متوصلش للأسود الكامل ولا للأبيض الكامل، عشان التفاصيل تفضل موجودة.\n2. البشرة تفضل ناعمة، ومتبقاش فيها بقع غامقة أو فاتحة.\n3. لو الصورة فيها ضباب أو بخار، سيبه يبان.\nمثال: [صورة طعام] + «تباين أقوى شوية عشان الألوان تبان».\nممنوع: تباين عالي يخلي الصورة قاسية، أو خطوط سودة حوالين الحواف.",
  "en": "/contrast boost\nRaise the contrast of this photo naturally: darks a touch deeper, lights a touch brighter.\nDetails:\n1. Never reach pure black or pure white, so detail survives.\n2. Keep skin smooth, with no dark or light blotches.\n3. If there is haze or steam in the shot, keep it visible.\nExample: [FOOD PHOTO] + \"a bit more contrast so the colours read\".\nForbidden: contrast so strong the image feels harsh, or dark halos around edges."
},
{
  "id": "image-edit-export-art",
  "section": "image-edit",
  "title_ar": "تجهيز العمل للتصدير",
  "title_en": "Export art",
  "desc_ar": "بيجهّز الصورة للنشر أو الطباعة: المقاس، الدقة، هامش الأمان، والملف النهائي.",
  "desc_en": "Prepares the file for print or posting: size, resolution, safe margin and final format.",
  "tags_ar": [
    "تصدير",
    "طباعة",
    "مقاس",
    "دقة"
  ],
  "tags_en": [
    "export",
    "print",
    "size",
    "resolution"
  ],
  "ar": "/export art\nجهّز الصورة دي للتصدير لـ[الطباعة / انستجرام / موقع / إعلان].\nالتفاصيل:\n1. المقاس النهائي: [1080×1350 / A4 / 3000×3000] بكسل، والدقة [72 / 300] DPI.\n2. هامش أمان [5%] من كل ناحية، ومفيش نص أو وش قريب من الحافة.\n3. نظام اللون: [RGB للنشر / CMYK للطباعة]، والملف [PNG / JPG بجودة عالية / PDF].\n4. اتأكد إن النص العربي واضح ومش مقطوع.\nمثال: [تصميم بوست] + «صدّره 1080×1350 PNG».\nممنوع: قص جزء من التصميم، أو تصدير بجودة منخفضة.",
  "en": "/export art\nPrepare this image for export to [PRINT / INSTAGRAM / A WEBSITE / AN AD].\nDetails:\n1. Final size: [1080x1350 / A4 / 3000x3000] px at [72 / 300] DPI.\n2. A safe margin of [5%] on every side, with no text or face near the edge.\n3. Colour mode: [RGB for screens / CMYK for print], file type [PNG / high-quality JPG / PDF].\n4. Check that all text is legible and not cut off.\nExample: [A POST DESIGN] + \"export it as 1080x1350 PNG\".\nForbidden: cropping part of the design, or exporting at low quality."
},
{
  "id": "image-edit-resolution-boost",
  "section": "image-edit",
  "title_ar": "رفع دقة الصورة",
  "title_en": "Resolution boost",
  "desc_ar": "بيكبّر الصورة من غير ما تتبكسل، وبيرجّع تفاصيل الوش والنص بدل ما يسيّحها.",
  "desc_en": "Upscales without the mush, rebuilding face and text detail instead of smearing it.",
  "tags_ar": [
    "دقة",
    "تكبير",
    "HD",
    "وضوح"
  ],
  "tags_en": [
    "resolution",
    "upscale",
    "hd",
    "sharp"
  ],
  "ar": "/resolution boost\nكبّر الصورة دي لـ[2x / 4K] وخلي التفاصيل حقيقية مش مسطحة.\nالتفاصيل:\n1. رجّع تفاصيل الوش: العين، الرموش، ملمس البشرة، والشعر.\n2. النص والكتابة في الصورة تفضل واضحة وحادة، ومتسيّحش.\n3. ممنوع إضافة تفاصيل مش موجودة أصلاً (زي حبوب أو وشم).\n4. لو الصورة فيها نويز، نضّفه قبل التكبير مش بعده.\nمثال: [صورة قديمة صغيرة] + «كبّرها 4K للطباعة».\nممنوع: تنعيم زايد يخلي الصورة تبان مرسومة.",
  "en": "/resolution boost\nUpscale this image to [2x / 4K] and keep the detail real, not flat.\nDetails:\n1. Rebuild face detail: eyes, lashes, skin texture, hair.\n2. Text in the image must stay crisp, never smeared.\n3. Do not invent detail that is not there (new moles, tattoos).\n4. If the image has noise, clean it before upscaling, not after.\nExample: [A SMALL OLD PHOTO] + \"upscale to 4K for print\".\nForbidden: heavy smoothing that makes it look painted."
},
{
  "id": "image-edit-color-restore",
  "section": "image-edit",
  "title_ar": "استعادة الألوان",
  "title_en": "Color restore",
  "desc_ar": "للصور الباهتة أو القديمة اللي الألوان فيها ضاعت، بيرجّعها طبيعية من غير مبالغة.",
  "desc_en": "Brings believable colour back to faded or old photos without going garish.",
  "tags_ar": [
    "ألوان",
    "ترميم",
    "باهت",
    "قديم"
  ],
  "tags_en": [
    "colour",
    "restore",
    "faded",
    "old"
  ],
  "ar": "/color restore\nالألوان في الصورة دي باهتة. رجّعها طبيعية من غير مبالغة.\nالتفاصيل:\n1. رجّع لون البشرة الحقيقي، ومتخليهوش برتقالي ولا أحمر.\n2. لو الصورة أبيض وأسود، لوّنها بألوان محتملة للفترة اللي اتصورت فيها.\n3. حافظ على الإضاءة الأصلية، ومتضفش إشباع زيادة.\nمثال: [صورة عائلية قديمة باهتة] + «رجّع ألوانها زي زمان».\nممنوع: ألوان نيون، أو تلوين هدوم بلون مش منطقي.",
  "en": "/color restore\nThe colours in this photo have faded. Bring them back naturally, with no exaggeration.\nDetails:\n1. Restore true skin tone, never orange or red.\n2. If it is black and white, colourise with tones plausible for the period it was shot.\n3. Keep the original lighting and do not oversaturate.\nExample: [A FADED OLD FAMILY PHOTO] + \"restore the colours as they were\".\nForbidden: neon colours, or clothing coloured implausibly."
},
{
  "id": "image-edit-color-pop",
  "section": "image-edit",
  "title_ar": "إبراز الألوان",
  "title_en": "Color pop",
  "desc_ar": "بيشد لون واحد ويبرزه والباقي يهدى، زي صورة منتج لونه هو البطل.",
  "desc_en": "Pushes one colour forward and calms the rest, so the product colour is the star.",
  "tags_ar": [
    "لون",
    "إبراز",
    "منتج",
    "تباين"
  ],
  "tags_en": [
    "colour",
    "pop",
    "product",
    "accent"
  ],
  "ar": "/color pop\nبرّز [اللون] في الصورة وخلي باقي الألوان أهدى.\nالتفاصيل:\n1. اللون المطلوب: [أحمر / تركواز / لون العلامة] يبقى أقوى لون في الكادر.\n2. باقي الصورة تقلّ إشباعها شوية، من غير ما تبقى أبيض وأسود.\n3. لون البشرة يفضل طبيعي.\nمثال: [صورة منتج] + «برّز التركواز وخلي الخلفية هادية».\nممنوع: إشباع زايد يطلع الألوان فاقعة، أو تغيير لون المنتج نفسه.",
  "en": "/color pop\nMake [COLOUR] the loudest thing in this photo and calm the rest.\nDetails:\n1. The target colour: [red / turquoise / brand colour] becomes the strongest in frame.\n2. Desaturate the rest slightly, without turning it black and white.\n3. Keep skin tones natural.\nExample: [PRODUCT SHOT] + \"pop the turquoise and calm the background\".\nForbidden: oversaturation that looks garish, or changing the product's own colour."
},
{
  "id": "image-edit-natural-colors",
  "section": "image-edit",
  "title_ar": "ألوان طبيعية",
  "title_en": "Natural colors",
  "desc_ar": "بيصلّح الألوان المشبعة زيادة والصفرة، ويرجّع لون البشرة الحقيقي.",
  "desc_en": "Fixes oversaturated or yellow-tinted shots and returns true skin colour.",
  "tags_ar": [
    "ألوان",
    "طبيعي",
    "بشرة",
    "توازن"
  ],
  "tags_en": [
    "natural",
    "colours",
    "skin",
    "white balance"
  ],
  "ar": "/natural colors\nظبّط ألوان الصورة دي تبقى طبيعية: شيل الصفرة أو الزرقة، وقلّل الإشباع الزايد.\nالتفاصيل:\n1. لون البشرة يبقى حقيقي مش برتقالي ولا رمادي.\n2. الأبيض يبقى أبيض، والأسود يبقى أسود، من غير ميول لونية.\n3. الأخضر (زرع أو نبات) يبقى طبيعي مش فسفوري.\nمثال: [صورة داخل البيت بضوء لمبة صفرا] + «ظبّط الألوان تبان طبيعية».\nممنوع: تصحيح يخلي الصورة باردة زيادة، أو إشباع منخفض يخليها مطفية.",
  "en": "/natural colors\nCorrect this photo to natural colour: remove the yellow or blue cast and dial back oversaturation.\nDetails:\n1. Skin tone stays true, never orange or grey.\n2. Whites read white and blacks read black, with no colour cast.\n3. Greens (plants, foliage) look natural, not neon.\nExample: [AN INDOOR SHOT UNDER A WARM BULB] + \"make the colours look natural\".\nForbidden: a correction that turns it cold, or low saturation that makes it look flat."
},
{
  "id": "image-edit-color-grading",
  "section": "image-edit",
  "title_ar": "تعديل الطابع اللوني",
  "title_en": "Color grading",
  "desc_ar": "بيدي الصورة مزاج لوني واحد (دافي، بارد، باهت) زي اللي المونتير بيعمله في الفيلم.",
  "desc_en": "Gives the whole frame one colour mood, the way a film colourist does.",
  "tags_ar": [
    "لون",
    "مزاج",
    "تدريج",
    "سينما"
  ],
  "tags_en": [
    "grading",
    "mood",
    "tone",
    "cinema"
  ],
  "ar": "/color grading\nاعمل تدريج لوني للصورة بمزاج [دافي / بارد / باهت / غامق].\nالتفاصيل:\n1. الظلال تاخد [أزرق / أخضر]، والإضاءة تاخد [برتقالي / أصفر] حسب المزاج المطلوب.\n2. الدرجة تبقى واحدة على الصورة كلها، من غير بقع لون.\n3. البشرة تفضل محترمة، مش خضرا ولا زرقا.\nمثال: [صورة شارع] + «تدريج بارد بلمسة فيلم».\nممنوع: لون واحد يغطي الصورة كلها، أو بشرة غريبة اللون.",
  "en": "/color grading\nGrade this photo toward a [warm / cool / faded / moody] look.\nDetails:\n1. Shadows lean [blue / green] and highlights lean [orange / yellow], as the mood needs.\n2. One consistent grade across the frame, with no colour patches.\n3. Keep skin believable, never green or blue.\nExample: [STREET PHOTO] + \"a cool grade with a film feel\".\nForbidden: a single colour washing over everything, or odd skin colour."
},
{
  "id": "image-edit-cinematic-grading",
  "section": "image-edit",
  "title_ar": "معالجة لونية سينمائية",
  "title_en": "Cinematic grading",
  "desc_ar": "اللوك اللي بتشوفه في الأفلام: ظلال مايلة للأزرق وإضاءة دافية على الوش.",
  "desc_en": "The film look: blue-leaning shadows and warm light on the face.",
  "tags_ar": [
    "سينما",
    "لون",
    "فيلم",
    "تدريج"
  ],
  "tags_en": [
    "cinematic",
    "grade",
    "film",
    "teal"
  ],
  "ar": "/cinematic grading\nاعمل معالجة لونية سينمائية للصورة: ظلال مايلة للتركواز، وإضاءة دافية على [الوش].\nالتفاصيل:\n1. أسود عميق مش رمادي، وظلال فيها لمسة تركواز.\n2. الإضاءة على الوش دافية، ومش محروقة.\n3. تباين عالي شوية مع حفاظ على التفاصيل.\n4. جراين خفيف جداً لو الصورة محتاجة إحساس فيلم.\nمثال: [بورتريه بالليل] + «لوك سينمائي تركواز وأورنج».\nممنوع: تركواز فاقع على البشرة، أو أسود مسدود بلا تفاصيل.",
  "en": "/cinematic grading\nGive this photo a cinematic grade: teal-leaning shadows and warm light on [THE FACE].\nDetails:\n1. Deep blacks, not grey, with a hint of teal in the shadows.\n2. Warm highlights on the face, never clipped.\n3. Slightly higher contrast while keeping detail.\n4. Very light grain if the shot needs a film feel.\nExample: [NIGHT PORTRAIT] + \"teal and orange cinematic look\".\nForbidden: teal spilling onto skin, or crushed blacks with no detail."
},
{
  "id": "image-edit-fashion-photography",
  "section": "image-edit",
  "title_ar": "أسلوب تصوير الأزياء",
  "title_en": "Fashion photography",
  "desc_ar": "لوك مجلات الموضة: إضاءة نضيفة، وضعية جسم مدروسة، وألوان هادية.",
  "desc_en": "Magazine fashion look: clean light, deliberate posing, quiet colours.",
  "tags_ar": [
    "موضة",
    "أزياء",
    "مجلة",
    "بورتريه"
  ],
  "tags_en": [
    "fashion",
    "editorial",
    "magazine",
    "portrait"
  ],
  "ar": "/fashion photography\nحوّل الصورة دي لأسلوب تصوير أزياء مجلات: إضاءة نضيفة، وضعية مدروسة، وألوان هادية.\nالتفاصيل:\n1. الإضاءة: مصدر ناعم كبير من [الجانب]، وظل ناعم على الوش.\n2. الوضعية: جسم مايل شوية، كتف منزّل، والهدوم باينة بتفاصيلها.\n3. الخلفية بسيطة (استوديو أو حيطة سادة) عشان الهدوم تبقى البطل.\n4. ألوان هادية، والبشرة بملمس طبيعي.\nمثال: [صورة شخص بلبس عادي] + «خليها لوك مجلة موضة».\nممنوع: أوضاع جسم غير طبيعية، أو إضاءة قاسية تعمل ظل قوي على الوش.",
  "en": "/fashion photography\nTurn this photo into a magazine fashion shot: clean light, deliberate pose, quiet colour.\nDetails:\n1. Lighting: one large soft source from [THE SIDE] and a gentle shadow on the face.\n2. Pose: slight angle through the body, shoulder dropped, the clothes reading in detail.\n3. A simple background (studio or plain wall) so the outfit is the subject.\n4. Quiet colour, natural skin texture.\nExample: [SOMEONE IN EVERYDAY CLOTHES] + \"make it a fashion editorial look\".\nForbidden: unnatural body poses, or harsh light casting a hard shadow on the face."
},
{
  "id": "image-edit-luxury-color-grade",
  "section": "image-edit",
  "title_ar": "معالجة لونية فاخرة",
  "title_en": "Luxury color grade",
  "desc_ar": "ألوان هادية وغنية، أسود عميق، ولمسة ذهبي ناعمة. اللوك اللي بيبيع الفخامة.",
  "desc_en": "Rich muted colour, deep blacks and a soft gold cast. The look that sells luxury.",
  "tags_ar": [
    "فخامة",
    "لوكس",
    "لون",
    "ذهبي"
  ],
  "tags_en": [
    "luxury",
    "premium",
    "grade",
    "gold"
  ],
  "ar": "/luxury color grade\nاعمل معالجة لونية فاخرة: ألوان هادية غنية، أسود عميق، ولمسة ذهبي ناعمة.\nالتفاصيل:\n1. قلّل الإشباع شوية وزوّد العمق، مع الحفاظ على تفاصيل الخامات (جلد، معدن، قماش).\n2. الإضاءة تاخد ميل ذهبي ناعم، والظلال تفضل محايدة.\n3. تفاصيل المنتج (نقشة، خياطة، لوجو) تبقى حادة وواضحة.\nمثال: [صورة ساعة أو شنطة] + «معالجة فاخرة هادية».\nممنوع: ذهبي قوي يغيّر لون المنتج، أو أسود يمسح التفاصيل.",
  "en": "/luxury color grade\nApply a luxury grade: rich muted colour, deep blacks, a soft gold cast.\nDetails:\n1. Slightly lower saturation with more depth, keeping material detail (leather, metal, fabric).\n2. Highlights lean softly gold; shadows stay neutral.\n3. Product detail (pattern, stitching, logo) stays sharp and readable.\nExample: [A WATCH OR A BAG] + \"a calm luxury grade\".\nForbidden: heavy gold that changes the product's colour, or blacks that swallow detail."
},
{
  "id": "image-edit-travel-portrait",
  "section": "image-edit",
  "title_ar": "صورة بأجواء السفر",
  "title_en": "Travel portrait",
  "desc_ar": "بيحوّل صورة عادية لبورتريه سفر: مكان، شمس، وإحساس رحلة حقيقية.",
  "desc_en": "Turns a plain portrait into a travel shot: place, sun, and a real trip feel.",
  "tags_ar": [
    "سفر",
    "بورتريه",
    "شمس",
    "منظر"
  ],
  "tags_en": [
    "travel",
    "portrait",
    "sun",
    "place"
  ],
  "ar": "/travel portrait\nحوّل الصورة دي لبورتريه سفر في [المكان: معبد / سوق / جبل / كورنيش].\nالتفاصيل:\n1. ضيف عناصر المكان بشكل طبيعي ورا [الشخص]، مش ملزوقة.\n2. إضاءة شمس حقيقية: ضوء من [الجانب] وظل طبيعي على الأرض.\n3. تفاصيل السفر: شنطة، هدوم مناسبة للمكان، وإحساس الجو.\n4. حافظ على ملامح الشخص زي ما هي.\nمثال: [صورة شخص في الشارع] + «خليه في سوق قديم في أسوان وقت العصر».\nممنوع: منظر سياحي فاضي، أو إضاءة مصطنعة مش متطابقة.",
  "en": "/travel portrait\nTurn this into a travel portrait in [A PLACE: temple / market / mountain / seafront].\nDetails:\n1. Place elements sit naturally behind [SUBJECT], never pasted on.\n2. Real sun: light from [THE SIDE] with a believable shadow on the ground.\n3. Travel cues: a bag, clothes that suit the place, a sense of the air there.\n4. Keep the person's features exactly as they are.\nExample: [SOMEONE IN A STREET] + \"put them in an old market in Aswan at golden hour\".\nForbidden: an empty tourist backdrop, or lighting that does not match."
},
{
  "id": "image-edit-professional-look",
  "section": "image-edit",
  "title_ar": "مظهر احترافي",
  "title_en": "Professional look",
  "desc_ar": "بيخلي الصورة تبان لصورة شغل: إضاءة نضيفة، ملمس مرتب، وحدّة محترمة.",
  "desc_en": "Makes the shot read as work-ready: clean light, tidy texture, honest sharpness.",
  "tags_ar": [
    "احترافي",
    "شغل",
    "لينكدإن",
    "بورتريه"
  ],
  "tags_en": [
    "professional",
    "work",
    "linkedin",
    "portrait"
  ],
  "ar": "/professional look\nخلي الصورة دي تبان احترافية للشغل، من غير ما تغيّر شكل [الشخص].\nالتفاصيل:\n1. إضاءة ناعمة موزعة، ظل خفيف تحت الذقن، ومفيش لمعة على الوش.\n2. هدوم مرتبة ومكوية، وخلفية محايدة أو مكتب هادي.\n3. حدة على العين، وملمس بشرة طبيعي مش ناعم زيادة.\nمثال: [سيلفي عادي] + «خليه صورة بروفايل شغل».\nممنوع: تغيير ملامح الوش، أو فلتر يخلي الصورة مصطنعة.",
  "en": "/professional look\nMake this photo read as professional, without changing how [THE PERSON] looks.\nDetails:\n1. Soft even lighting, a light shadow under the chin, no shine on the face.\n2. Tidy clothes, a neutral background or a quiet office.\n3. Sharp eyes and natural skin texture, not over-smoothed.\nExample: [A CASUAL SELFIE] + \"make it a work profile photo\".\nForbidden: changing facial features, or a filter that makes it look fake."
},
{
  "id": "image-edit-nature-portrait",
  "section": "image-edit",
  "title_ar": "صورة وسط الطبيعة",
  "title_en": "Nature portrait",
  "desc_ar": "خضرة وضوء شمس متسلل، وإحساس إن الشخص في مكان حقيقي بره.",
  "desc_en": "Greenery and dappled sun, so the person is clearly somewhere real outdoors.",
  "tags_ar": [
    "طبيعة",
    "خضرة",
    "شمس",
    "بورتريه"
  ],
  "tags_en": [
    "nature",
    "green",
    "sun",
    "portrait"
  ],
  "ar": "/nature portrait\nحط [الشخص] في مشهد طبيعة: [حديقة / غابة / حقل]، بضوء شمس متسلل من بين الشجر.\nالتفاصيل:\n1. خضرة حقيقية بدرجات مختلفة، وعمق في الخلفية.\n2. ضوء متسلل على الهدوم والوش، من غير بقع قوية.\n3. تفاصيل طبيعية: ورق، تراب، إحساس رطوبة في الهوا.\nمثال: [بورتريه استوديو] + «خليه في حديقة وقت الصبح».\nممنوع: خضرة فسفورية، أو خلفية مسطحة زي كروت التصوير.",
  "en": "/nature portrait\nPlace [SUBJECT] in a nature scene: [garden / forest / field], with sunlight filtering through leaves.\nDetails:\n1. Real greens in several tones, with depth in the background.\n2. Dappled light on clothes and face, without heavy blotches.\n3. Natural detail: leaves, soil, a sense of damp air.\nExample: [A STUDIO PORTRAIT] + \"put them in a garden in the morning\".\nForbidden: neon green, or a flat backdrop that looks like a photo-wall."
},
{
  "id": "image-edit-landscape-portrait",
  "section": "image-edit",
  "title_ar": "بورتريه بمنظر طبيعي",
  "title_en": "Landscape portrait",
  "desc_ar": "منظر واسع ورا الشخص، والاتنين متوازنين في الكادر مش واحد مكلبش التاني.",
  "desc_en": "A wide view behind the person, both balanced in frame instead of one swallowing the other.",
  "tags_ar": [
    "منظر",
    "واسع",
    "بورتريه",
    "كادر"
  ],
  "tags_en": [
    "landscape",
    "wide",
    "portrait",
    "framing"
  ],
  "ar": "/landscape portrait\nاعمل بورتريه والمنظر الطبيعي [جبل / بحر / صحرا / حقول] باين ورا [الشخص] بشكل واسع.\nالتفاصيل:\n1. الكادر يتقسم: [الشخص] في التلت، والمنظر واخد الباقي.\n2. عمق: حاجة قريبة، الشخص في النص، والمنظر بعيد.\n3. إضاءة واحدة تحكم الصورة، ومفيش تعارض بين ضوء الشخص وضوء المنظر.\nمثال: [صورة شخص] + «خليه واقف قدام جبل وقت الغروب».\nممنوع: منظر مقطوع من النص، أو شخص صغير لدرجة إنه يضيع.",
  "en": "/landscape portrait\nMake a portrait with [A LANDSCAPE: mountain / sea / desert / fields] visible behind [SUBJECT], wide.\nDetails:\n1. Split the frame: [SUBJECT] on one third, the landscape taking the rest.\n2. Depth: something near, the person mid, the view far.\n3. One light governs the shot, with no clash between subject light and landscape light.\nExample: [A PORTRAIT] + \"standing in front of a mountain at sunset\".\nForbidden: a view cut in half by the person, or a subject so small they get lost."
},
{
  "id": "image-edit-mountain-portrait",
  "section": "image-edit",
  "title_ar": "صورة بخلفية جبلية",
  "title_en": "Mountain portrait",
  "desc_ar": "جبال وهوا بارد وضوء حاد، وحس إن الصورة من رحلة مش من استوديو.",
  "desc_en": "Mountains, cold air and hard light, so it reads as a trip, not a studio.",
  "tags_ar": [
    "جبل",
    "جبال",
    "بارد",
    "رحلة"
  ],
  "tags_en": [
    "mountain",
    "cold",
    "trip",
    "altitude"
  ],
  "ar": "/mountain portrait\nحط [الشخص] في مشهد جبلي: قمم، صخور، وهوا بارد.\nالتفاصيل:\n1. الجبال بطبقات (قريب واضح، بعيد فيه ضباب جوي).\n2. إضاءة حادة من [الجانب]، وظل طويل، وألوان باردة.\n3. تفاصيل: هدوم مناسبة للبرد، ونَفَس باين في الهوا لو الجو ساقع.\nمثال: [بورتريه] + «خليه في جبال سيناء وقت الفجر».\nممنوع: جبل شكله كرتون، أو إضاءة دافية في مشهد جبلي ساقع.",
  "en": "/mountain portrait\nPlace [SUBJECT] in a mountain scene: peaks, rock, cold air.\nDetails:\n1. Layered mountains (near and sharp, far with atmospheric haze).\n2. Hard side light, long shadows, cool colours.\n3. Detail: clothes that suit the cold, visible breath if it is freezing.\nExample: [A PORTRAIT] + \"in the Sinai mountains at dawn\".\nForbidden: cartoon-looking mountains, or warm light in a cold mountain scene."
},
{
  "id": "image-edit-city-portrait",
  "section": "image-edit",
  "title_ar": "صورة بأجواء المدينة",
  "title_en": "City portrait",
  "desc_ar": "شوارع ونور مدينة وحياة ورا الشخص، من غير ما الكادر يبقى زحمة.",
  "desc_en": "Streets, city light and life behind the person, without cluttering the frame.",
  "tags_ar": [
    "مدينة",
    "شارع",
    "ليل",
    "بورتريه"
  ],
  "tags_en": [
    "city",
    "street",
    "night",
    "portrait"
  ],
  "ar": "/city portrait\nحط [الشخص] في مشهد مدينة: [شارع / ميدان / كوبري]، بضوء المدينة.\nالتفاصيل:\n1. الخلفية فيها حياة (عربيات، أنوار، ناس بعيد) بس مش زحمة ولا بتسرق العين.\n2. إضاءة: [ليل بنيون / نهار بضوء مباني]، والوش مقروء.\n3. انعكاسات على الأسفلت أو الزجاج لو المشهد ليلي.\nمثال: [صورة شخص] + «خليه في شارع وسط البلد بالليل».\nممنوع: زحمة تفاصيل، أو نيون يغيّر لون الوش.",
  "en": "/city portrait\nPlace [SUBJECT] in a city scene: [street / square / bridge] with city light.\nDetails:\n1. The background has life (cars, lights, distant people) but is not cluttered or competing.\n2. Lighting: [night with neon / day with building light], with the face readable.\n3. Reflections on asphalt or glass if the scene is at night.\nExample: [A PORTRAIT] + \"on a downtown street at night\".\nForbidden: visual clutter, or neon that recolours the face."
},
{
  "id": "image-edit-urban-look",
  "section": "image-edit",
  "title_ar": "طابع حضري",
  "title_en": "Urban look",
  "desc_ar": "طابع الشارع: خرسانة، جرافيتي، إضاءة قوية، وستايل حضري جريء.",
  "desc_en": "Street attitude: concrete, graffiti, bold light and a raw urban style.",
  "tags_ar": [
    "حضري",
    "شارع",
    "جرافيتي",
    "خرسانة"
  ],
  "tags_en": [
    "urban",
    "street",
    "graffiti",
    "concrete"
  ],
  "ar": "/urban look\nادي الصورة طابع حضري جريء: خرسانة، جرافيتي، وإضاءة قوية.\nالتفاصيل:\n1. الخلفية: حيطة خرسانة أو جرافيتي، بتفاصيل حقيقية.\n2. إضاءة قوية من [فوق / الجانب] وظلال حادة.\n3. الستايل: هدوم شارع، وضعية واثقة، وألوان باردة.\nمثال: [بورتريه عادي] + «خليه لوك شارع».\nممنوع: جرافيتي فيه كلام مسيء أو لوجوهات علامات.",
  "en": "/urban look\nGive this photo a bold urban feel: concrete, graffiti, strong light.\nDetails:\n1. Background: a concrete wall or graffiti, with real detail.\n2. Strong light from [ABOVE / THE SIDE] with hard shadows.\n3. Style: streetwear, a confident pose, cool colours.\nExample: [AN ORDINARY PORTRAIT] + \"make it a street look\".\nForbidden: graffiti with offensive words, or other brands' logos."
},
{
  "id": "image-edit-aesthetic-portrait",
  "section": "image-edit",
  "title_ar": "صورة بلمسة جمالية",
  "title_en": "Aesthetic portrait",
  "desc_ar": "تناسق لوني هادي وتفاصيل مرتبة، اللوك اللي بياخد حفظات على بينتريست.",
  "desc_en": "Calm colour harmony and tidy detail, the look people save on Pinterest.",
  "tags_ar": [
    "جمالي",
    "هادي",
    "تناسق",
    "بينتريست"
  ],
  "tags_en": [
    "aesthetic",
    "calm",
    "harmony",
    "pinterest"
  ],
  "ar": "/aesthetic portrait\nادي الصورة لمسة جمالية: ألوان متناسقة هادية وتفاصيل مرتبة.\nالتفاصيل:\n1. اختار لوحة ألوان واحدة (بيج وترابي / باستيل / أبيض وأزرق) والتزم بيها.\n2. الإضاءة ناعمة ومتساوية، والظلال خفيفة.\n3. تفاصيل قليلة بس مقصودة: كوباية، كتاب، وردة، ضوء من شباك.\n4. الخلفية نضيفة ومفيش فيها حاجة عشوائية.\nمثال: [صورة شخص على مكتبه] + «لوك بينتريست هادي».\nممنوع: ألوان كتير متضاربة، أو تفاصيل زحمة.",
  "en": "/aesthetic portrait\nGive this photo an aesthetic feel: a calm colour palette and tidy detail.\nDetails:\n1. Pick one palette (beige and earth / pastel / white and blue) and stick to it.\n2. Soft even light with gentle shadows.\n3. A few deliberate props: a cup, a book, flowers, window light.\n4. A clean background with nothing random in it.\nExample: [SOMEONE AT A DESK] + \"a calm Pinterest look\".\nForbidden: many clashing colours, or a busy frame."
},
{
  "id": "image-edit-cartoonematic",
  "section": "image-edit",
  "title_ar": "طابع كرتوني سينمائي",
  "title_en": "Cartoonematic",
  "desc_ar": "شخصية كرتون بس بإضاءة وتفاصيل سينما، مش كرتون أطفال.",
  "desc_en": "A cartoon character lit and detailed like a film frame, not a kids' cartoon.",
  "tags_ar": [
    "كرتون",
    "سينما",
    "رسم",
    "ستايل"
  ],
  "tags_en": [
    "cartoon",
    "cinematic",
    "style",
    "render"
  ],
  "ar": "/cartoonematic\nحوّل الصورة لطابع كرتوني سينمائي: شخصية كرتون بإضاءة وتفاصيل فيلم.\nالتفاصيل:\n1. ملامح كرتونية مبسطة، بس بنسب جسم طبيعية مش كاريكاتير.\n2. إضاءة سينمائية: مصدر قوي من الجانب وظل مدروس.\n3. خلفية مرسومة بعمق، مش لون سادة.\n4. حافظ على الهوية: لون الشعر، شكل النظارة، الهدوم.\nمثال: [صورة شخص] + «خليه شخصية كرتون فيلم أنيميشن».\nممنوع: كاريكاتير بيضحك من الشخص، أو ألوان أطفال فاقعة.",
  "en": "/cartoonematic\nTurn this photo into a cinematic cartoon: a cartoon character lit and detailed like a film frame.\nDetails:\n1. Simplified cartoon features, but natural body proportions, not caricature.\n2. Cinematic light: a strong side source with a considered shadow.\n3. A painted background with depth, not a flat colour.\n4. Keep identity: hair colour, glasses shape, clothes.\nExample: [A PHOTO OF A PERSON] + \"make them an animated-film character\".\nForbidden: a caricature that mocks the person, or loud kids' colours."
},
{
  "id": "image-edit-bluxe-cinematic",
  "section": "image-edit",
  "title_ar": "طابع سينمائي فاخر",
  "title_en": "Bluxe cinematic",
  "desc_ar": "سينمائي غامق فخم: أسود عميق، إضاءة جانبية، وتفاصيل غنية.",
  "desc_en": "A dark, rich cinematic look: deep blacks, side light, luxurious detail.",
  "tags_ar": [
    "سينما",
    "فخم",
    "غامق",
    "إضاءة"
  ],
  "tags_en": [
    "cinematic",
    "luxury",
    "dark",
    "lighting"
  ],
  "ar": "/bluxe cinematic\nادي الصورة طابع سينمائي فاخر: غامق، غني، وإضاءة جانبية قوية.\nالتفاصيل:\n1. أسود عميق مع تفاصيل محفوظة، ومفيش رمادي مسطح.\n2. إضاءة رئيسية من الجانب، ولمسة إضاءة خلفية تفصل [الشخص] عن الخلفية.\n3. خامات غنية: قماش، معدن، دخان خفيف.\n4. ألوان محدودة (أسود، نحاسي، كريمي).\nمثال: [بورتريه] + «لوك إعلان فخم».\nممنوع: سواد مسدود، أو إضاءة قوية تحرق الوش.",
  "en": "/bluxe cinematic\nGive this photo a luxurious cinematic look: dark, rich, strong side light.\nDetails:\n1. Deep blacks that keep detail, with no flat grey.\n2. A side key light plus a rim light that separates [SUBJECT] from the background.\n3. Rich materials: fabric, metal, a little haze.\n4. A limited palette (black, copper, cream).\nExample: [A PORTRAIT] + \"a premium ad look\".\nForbidden: crushed blacks, or light so strong it burns the face."
},
{
  "id": "image-edit-photo-photography",
  "section": "image-edit",
  "title_ar": "أسلوب فوتوغرافي",
  "title_en": "Photo photography",
  "desc_ar": "بيرجّع الصورة لشكل صورة كاميرا حقيقية: تفاصيل، حبيبات خفيفة، وتباين طبيعي.",
  "desc_en": "Makes it read like a real camera photo: detail, light grain, natural contrast.",
  "tags_ar": [
    "فوتوغرافي",
    "كاميرا",
    "واقعي",
    "تفاصيل"
  ],
  "tags_en": [
    "photographic",
    "camera",
    "real",
    "detail"
  ],
  "ar": "/photo photography\nخلي الصورة تبان صورة كاميرا حقيقية، مش مولّدة.\nالتفاصيل:\n1. تفاصيل طبيعية: مسام البشرة، خيوط القماش، انعكاس الضوء على المعدن.\n2. حبيبات خفيفة جداً (grain) زي أفلام الكاميرا.\n3. تباين طبيعي، وألوان واقعية مش مشبعة.\n4. عمق ميدان بسيط: حاجة حادة وحاجة ناعمة.\nمثال: [صورة مولّدة بالذكاء الاصطناعي] + «خليها تبان صورة كاميرا».\nممنوع: لمعة صناعية أو بشرة بلاستيك.",
  "en": "/photo photography\nMake this image read as a real camera photograph, not a generated one.\nDetails:\n1. Natural detail: skin pores, fabric threads, light bouncing off metal.\n2. Very light grain, like film.\n3. Natural contrast and realistic, unsaturated colour.\n4. Simple depth: something sharp, something soft.\nExample: [AN AI-GENERATED IMAGE] + \"make it look like a camera photo\".\nForbidden: plastic shine or plastic skin."
},
{
  "id": "image-edit-product-shot",
  "section": "image-edit",
  "title_ar": "تصوير منتج",
  "title_en": "Product shot",
  "desc_ar": "صورة منتج نظيفة للبيع: خلفية بسيطة، إضاءة تجارية، وحدّة على التفاصيل.",
  "desc_en": "A clean selling shot: simple backdrop, commercial light, sharp detail.",
  "tags_ar": [
    "منتج",
    "متجر",
    "إضاءة",
    "بيع"
  ],
  "tags_en": [
    "product",
    "ecommerce",
    "lighting",
    "sale"
  ],
  "ar": "/product shot\nاعمل صورة منتج جاهزة للبيع لـ[المنتج].\nالتفاصيل:\n1. خلفية بسيطة [أبيض / رمادي / لون العلامة]، ومن غير أي عناصر.\n2. إضاءة تجارية ناعمة من أعلى اليسار، وعاكس يفتّح الظل.\n3. ظل قصير ناعم تحت المنتج، ومساحة تنفس حواليه.\n4. حافظ على شكل المنتج ولونه والكتابة عليه زي ما هي.\nمثال: [صورة منتج بالموبايل] + «خليها صورة متجر».\nممنوع: انعكاسات قوية، أو تغيير في تصميم المنتج.",
  "en": "/product shot\nMake a selling-ready product photo of [PRODUCT].\nDetails:\n1. A simple backdrop [white / grey / brand colour] with nothing else in frame.\n2. Soft commercial light from upper left and a bounce to lift the shadow.\n3. A short soft shadow under the product and breathing room around it.\n4. Keep the product's shape, colour and printed text unchanged.\nExample: [A PHONE PHOTO OF A PRODUCT] + \"make it a store photo\".\nForbidden: harsh reflections, or changes to the product's design."
},
{
  "id": "image-edit-product-studio",
  "section": "image-edit",
  "title_ar": "تصوير منتج باستوديو",
  "title_en": "Product studio",
  "desc_ar": "نفس المنتج بس بإعداد استوديو كامل: خلفية ملونة، ظل مدروس، وانعكاس بسيط.",
  "desc_en": "The same product in a full studio set: coloured sweep, planned shadow, a simple reflection.",
  "tags_ar": [
    "استوديو",
    "منتج",
    "خلفية",
    "احترافي"
  ],
  "tags_en": [
    "studio",
    "product",
    "backdrop",
    "pro"
  ],
  "ar": "/product studio\nصوّر [المنتج] في استوديو كامل: خلفية ملونة، أرضية ناعمة، وظل مدروس.\nالتفاصيل:\n1. خلفية متصلة بالأرضية (sweep) بلون [رمادي فاتح / بيج / كحلي].\n2. إضاءة ثلاثية: رئيسية، مالئة، وخلفية تفصل المنتج عن الخلفية.\n3. انعكاس بسيط على الأرضية لو المنتج لامع.\n4. تفاصيل المنتج تبقى حادة: خياطة، أزرار، كتابة.\nمثال: [صورة شنطة] + «استوديو بخلفية بيج».\nممنوع: ظلال متعددة، أو خلفية فيها عناصر تشتت.",
  "en": "/product studio\nShoot [PRODUCT] in a full studio set: coloured backdrop, soft floor, planned shadow.\nDetails:\n1. A seamless sweep in [light grey / beige / navy].\n2. Three-point light: key, fill, and a background light separating the product.\n3. A subtle reflection on the floor if the product is glossy.\n4. Keep product detail sharp: stitching, buttons, printed text.\nExample: [A BAG] + \"studio with a beige backdrop\".\nForbidden: multiple shadows, or a background with distracting props."
},
{
  "id": "image-edit-social-media-photo",
  "section": "image-edit",
  "title_ar": "صورة للتواصل الاجتماعي",
  "title_en": "Social media photo",
  "desc_ar": "مقاس وإضاءة وألوان مظبوطة للنشر، مع مساحة محجوزة للنص.",
  "desc_en": "Right size, light and colour for posting, with space kept for text.",
  "tags_ar": [
    "سوشيال",
    "بوست",
    "مقاس",
    "نشر"
  ],
  "tags_en": [
    "social",
    "post",
    "size",
    "publish"
  ],
  "ar": "/social media photo\nجهّز الصورة للنشر على [انستجرام / فيسبوك / لينكدإن] بمقاس [1080×1350].\nالتفاصيل:\n1. [الشخص/المنتج] في التلت العلوي أو الجانبي، وسيب مساحة نضيفة للنص.\n2. ألوان واضحة على شاشة الموبايل: تباين كويس وإشباع معقول.\n3. حدّة كفاية إن التفاصيل تبان في صورة مصغرة.\n4. مفيش نص أو وش قريب من الحواف عشان القص.\nمثال: [صورة منتج] + «جهّزها بوست انستجرام».\nممنوع: ألوان باهتة، أو حشو الصورة كلها بالتفاصيل.",
  "en": "/social media photo\nPrepare this photo for [INSTAGRAM / FACEBOOK / LINKEDIN] at [1080x1350].\nDetails:\n1. Put [SUBJECT] in the upper or side third and leave clean space for text.\n2. Colours that read on a phone screen: solid contrast, sensible saturation.\n3. Sharp enough that detail survives as a thumbnail.\n4. No text or face close to the edges where it gets cropped.\nExample: [A PRODUCT PHOTO] + \"set it up as an Instagram post\".\nForbidden: washed-out colour, or filling the whole frame with detail."
},
{
  "id": "image-edit-lifestyle-photography",
  "section": "image-edit",
  "title_ar": "تصوير أسلوب الحياة",
  "title_en": "Lifestyle photography",
  "desc_ar": "المنتج أو الشخص في استخدام حقيقي، مش واقف على خلفية بيضا.",
  "desc_en": "The product or person actually in use, not standing against a white wall.",
  "tags_ar": [
    "لايف ستايل",
    "استخدام",
    "حياة",
    "منتج"
  ],
  "tags_en": [
    "lifestyle",
    "in use",
    "real",
    "product"
  ],
  "ar": "/lifestyle photography\nصوّر [المنتج/الشخص] في موقف استخدام حقيقي: [في المطبخ / على القهوة / في الشارع].\nالتفاصيل:\n1. إيد بتستخدم المنتج، أو الشخص بيعمل حاجة طبيعية.\n2. المكان فيه تفاصيل حياة: ترابيزة، كوباية، ضوء شباك.\n3. إضاءة طبيعية، من غير فلاش.\n4. المنتج يفضل واضح ومقروء، مش مدفون في الزحمة.\nمثال: [صورة كوباية] + «خليها على ترابيزة قهوة الصبح».\nممنوع: ترتيب مثالي مصطنع، أو منتج مش باين.",
  "en": "/lifestyle photography\nShow [PRODUCT / PERSON] in a real moment of use: [in a kitchen / over coffee / on a street].\nDetails:\n1. A hand using the product, or the person doing something natural.\n2. A place with life in it: a table, a cup, window light.\n3. Natural light, no flash.\n4. The product stays clear and readable, not lost in clutter.\nExample: [A CUP] + \"on a coffee table in the morning\".\nForbidden: a staged, too-perfect set, or a product you can barely see."
},
{
  "id": "image-edit-instagram-portrait",
  "section": "image-edit",
  "title_ar": "بورتريه لإنسجرام",
  "title_en": "Instagram portrait",
  "desc_ar": "كادر 4:5، ألوان جذابة، وتفاصيل كفاية للموبايل.",
  "desc_en": "A 4:5 frame with appealing colour and detail that holds up on a phone.",
  "tags_ar": [
    "انستجرام",
    "بورتريه",
    "مقاس",
    "موبايل"
  ],
  "tags_en": [
    "instagram",
    "portrait",
    "ratio",
    "mobile"
  ],
  "ar": "/instagram portrait\nاعمل بورتريه مناسب لإنسجرام بمقاس 4:5.\nالتفاصيل:\n1. كادر من [نص الجسم / الركبة] لفوق، والوش في التلت العلوي.\n2. خلفية فيها لون أو عمق، مش حيطة سادة.\n3. ألوان دافية جذابة، وتفاصيل حادة على الموبايل.\n4. سيب مساحة تحت أو فوق لو حبيت تكتب كابشن على الصورة.\nمثال: [صورة شخص] + «خليها بورتريه انستجرام».\nممنوع: قص جزء من الراس، أو كادر مربع مش 4:5.",
  "en": "/instagram portrait\nMake a portrait that suits Instagram at 4:5.\nDetails:\n1. Frame from [waist / knee] up, face in the upper third.\n2. A background with colour or depth, not a bare wall.\n3. Warm, appealing colour and detail that stays sharp on a phone.\n4. Leave space above or below if text goes on the image.\nExample: [A PHOTO OF A PERSON] + \"make it an Instagram portrait\".\nForbidden: cropping the top of the head, or a square frame instead of 4:5."
},
{
  "id": "image-edit-instagram-story",
  "section": "image-edit",
  "title_ar": "تصميم ستوري إنسجرام",
  "title_en": "Instagram story",
  "desc_ar": "كادر 9:16 طويل، مساحة فاضية للنص، وعناصر مرفوعة لفوق عشان شريط الستوري.",
  "desc_en": "A tall 9:16 frame with space for text and elements kept clear of the story UI.",
  "tags_ar": [
    "ستوري",
    "انستجرام",
    "9:16",
    "تصميم"
  ],
  "tags_en": [
    "story",
    "instagram",
    "9:16",
    "design"
  ],
  "ar": "/instagram story\nجهّز الصورة كستوري إنسجرام بمقاس 1080×1920.\nالتفاصيل:\n1. [الشخص/المنتج] في النص، وسيب [20%] فوق و[15%] تحت فاضيين.\n2. العناصر المهمة بعيدة عن الحواف عشان أزرار الستوري.\n3. ألوان قوية تبان على الشاشة، وخط كبير لو فيه كلام.\n4. خلفية فيها تدرّج أو لون واحد قوي.\nمثال: [صورة منتج] + «خليها ستوري بعرض».\nممنوع: نص قريب من فوق، أو كادر عريض يتقص.",
  "en": "/instagram story\nSet this up as an Instagram story at 1080x1920.\nDetails:\n1. [SUBJECT] in the middle, with [20%] clear at the top and [15%] at the bottom.\n2. Key elements away from the edges, clear of the story buttons.\n3. Strong colour that reads on a screen, and large type if there is text.\n4. A background with a gradient or one bold colour.\nExample: [A PRODUCT PHOTO] + \"make it a full-screen story\".\nForbidden: text near the top edge, or a wide frame that gets cropped."
},
{
  "id": "image-edit-realistic-look",
  "section": "image-edit",
  "title_ar": "مظهر واقعي",
  "title_en": "Realistic look",
  "desc_ar": "بيشيل اللمعة الصناعية والبشرة البلاستيك ويرجّع ملمس حقيقي.",
  "desc_en": "Removes the plastic shine and returns real texture to the skin and surfaces.",
  "tags_ar": [
    "واقعي",
    "بشرة",
    "طبيعي",
    "ملمس"
  ],
  "tags_en": [
    "realistic",
    "skin",
    "natural",
    "texture"
  ],
  "ar": "/realistic look\nخلي الصورة تبان واقعية: شيل اللمعة الصناعية وارجّع ملمس حقيقي.\nالتفاصيل:\n1. بشرة فيها مسام وتفاصيل طبيعية، مش ناعمة زي البلاستيك.\n2. عين فيها انعكاس طبيعي، وشعر بخيوط مش كتلة واحدة.\n3. إضاءة منطقية، وظلال ليها سبب.\n4. أي تفاصيل مولّدة بالذكاء الاصطناعي (أصابع، نص، حواف) تتصلّح.\nمثال: [صورة AI] + «خليها واقعية ١٠٠٪».\nممنوع: تنعيم زايد، أو تفاصيل غريبة مش منطقية.",
  "en": "/realistic look\nMake this photo look real: strip the plastic shine and bring back honest texture.\nDetails:\n1. Skin with pores and natural detail, not smoothed like plastic.\n2. Eyes with natural catchlights, hair with individual strands, not one mass.\n3. Plausible lighting, with shadows that have a cause.\n4. Fix any AI artefacts (fingers, text, edges).\nExample: [AN AI IMAGE] + \"make it fully realistic\".\nForbidden: over-smoothing, or detail that does not make sense."
},
{
  "id": "image-edit-profile-picture",
  "section": "image-edit",
  "title_ar": "صورة للملف الشخصي",
  "title_en": "Profile picture",
  "desc_ar": "قص آمن للدايرة، وش واضح في النص، وخلفية ما تشتتش.",
  "desc_en": "A safe crop for a circle, face centred and a background that does not distract.",
  "tags_ar": [
    "بروفايل",
    "دائري",
    "وش",
    "حساب"
  ],
  "tags_en": [
    "profile",
    "circle",
    "face",
    "account"
  ],
  "ar": "/profile picture\nاعمل من الصورة دي صورة بروفايل تنفع للقص الدائري.\nالتفاصيل:\n1. الوش في نص الكادر، والمسافة حواليه كفاية عشان القص الدائري.\n2. عين على مستوى أعلى تلت الصورة، ومفيش جزء من الراس مقصوص.\n3. خلفية بسيطة أو ضبابية خفيفة، ومفيش عناصر بتسرق العين.\n4. إضاءة على الوش، وتعبير طبيعي.\nمثال: [صورة شخص كاملة] + «قصها بروفايل».\nممنوع: وش صغير في الكادر، أو خلفية زحمة.",
  "en": "/profile picture\nTurn this into a profile photo that survives a circular crop.\nDetails:\n1. Face centred, with enough room around it for the circle.\n2. Eyes on the upper third, and no part of the head cropped.\n3. A simple or lightly blurred background with nothing competing.\n4. Light on the face and a natural expression.\nExample: [A FULL-LENGTH PHOTO] + \"crop it as a profile picture\".\nForbidden: a small face in frame, or a busy background."
},
{
  "id": "image-edit-professional-headshot",
  "section": "image-edit",
  "title_ar": "صورة وجه احترافية",
  "title_en": "Professional headshot",
  "desc_ar": "هيدشوت للشغل: خلفية محايدة، إضاءة ناعمة، وملابس مرتبة.",
  "desc_en": "A work headshot: neutral background, soft light, tidy clothes.",
  "tags_ar": [
    "هيدشوت",
    "وجه",
    "شغل",
    "احترافي"
  ],
  "tags_en": [
    "headshot",
    "face",
    "work",
    "pro"
  ],
  "ar": "/professional headshot\nحوّل الصورة لهيدشوت احترافي.\nالتفاصيل:\n1. كادر من الصدر لفوق، والوش واضح وحاد.\n2. إضاءة ناعمة من [45 درجة]، ولمعة خفيفة في العين.\n3. خلفية محايدة [رمادي / أوف وايت] أو ضبابية.\n4. ملابس مرتبة، وقفة مستقيمة، ونظرة للكاميرا.\n5. ملامح الشخص زي ما هي بالظبط.\nمثال: [سيلفي] + «خليه هيدشوت لينكدإن».\nممنوع: تغيير شكل الوش، أو خلفية فيها مكتب زحمة.",
  "en": "/professional headshot\nTurn this photo into a professional headshot.\nDetails:\n1. Frame from the chest up, face clear and sharp.\n2. Soft light from [45 degrees] with a catchlight in the eye.\n3. A neutral background [grey / off-white] or a soft blur.\n4. Tidy clothes, upright posture, looking at the camera.\n5. Keep the person's features exactly as they are.\nExample: [A SELFIE] + \"make it a LinkedIn headshot\".\nForbidden: changing the shape of the face, or a cluttered office background."
},
{
  "id": "image-edit-corporate-portrait",
  "section": "image-edit",
  "title_ar": "صورة شخصية للعمل",
  "title_en": "Corporate portrait",
  "desc_ar": "بورتريه مؤسسي: وقفة رسمية، خلفية مكتب أو لون الشركة.",
  "desc_en": "A corporate portrait: formal stance, office or brand-colour background.",
  "tags_ar": [
    "مؤسسي",
    "شركة",
    "رسمي",
    "مكتب"
  ],
  "tags_en": [
    "corporate",
    "company",
    "formal",
    "office"
  ],
  "ar": "/corporate portrait\nاعمل بورتريه مؤسسي رسمي لـ[الشخص].\nالتفاصيل:\n1. وقفة رسمية: جسم مايل شوية، إيدين طبيعية، ونظرة واثقة.\n2. بدلة أو لبس رسمي مرتب، وتفاصيل مكوية.\n3. خلفية: مكتب هادي أو لون الشركة [كحلي / رمادي].\n4. إضاءة ناعمة موزعة، وظل خفيف تحت الذقن.\nمثال: [صورة شخص] + «خليها صورة رسمية للشركة».\nممنوع: خلفية فيها لوجوهات شركات تانية أو ورق مكشوف.",
  "en": "/corporate portrait\nMake a formal corporate portrait of [PERSON].\nDetails:\n1. Formal stance: slight body angle, relaxed hands, confident gaze.\n2. A suit or formal wear, pressed and tidy.\n3. Background: a quiet office or the brand colour [navy / grey].\n4. Soft even light with a light shadow under the chin.\nExample: [A PHOTO OF A PERSON] + \"make it a company portrait\".\nForbidden: backgrounds with other companies' logos or visible documents."
},
{
  "id": "image-edit-wedding-portrait",
  "section": "image-edit",
  "title_ar": "صورة بأجواء الزفاف",
  "title_en": "Wedding portrait",
  "desc_ar": "إضاءة ناعمة، ألوان دافية، وتفاصيل فرح من غير زحمة.",
  "desc_en": "Soft light, warm colour and wedding detail without the clutter.",
  "tags_ar": [
    "زفاف",
    "فرح",
    "ناعم",
    "دافي"
  ],
  "tags_en": [
    "wedding",
    "bride",
    "soft",
    "warm"
  ],
  "ar": "/wedding portrait\nحوّل الصورة لبورتريه زفاف بأجواء ناعمة.\nالتفاصيل:\n1. إضاءة ناعمة دافية، وظل خفيف جداً.\n2. ألوان: أبيض، كريمي، وردي باهت، وذهبي خفيف.\n3. تفاصيل: باقة، طرح، أو ديكور فرح بعيد شوية.\n4. ملامح الشخص زي ما هي، ومفيش مبالغة في التنعيم.\nمثال: [صورة شخص] + «خليها بأجواء فرح».\nممنوع: زحمة ديكور، أو تنعيم يخلي الوش بلا تفاصيل.",
  "en": "/wedding portrait\nTurn this into a wedding portrait with a soft mood.\nDetails:\n1. Soft warm light with a very light shadow.\n2. Palette: white, cream, pale pink, a little gold.\n3. Detail: a bouquet, a veil, or wedding décor a little further back.\n4. Keep the person's features, with no heavy smoothing.\nExample: [A PHOTO OF A PERSON] + \"give it a wedding mood\".\nForbidden: cluttered décor, or smoothing that erases the face's detail."
},
{
  "id": "image-edit-festive-portrait",
  "section": "image-edit",
  "title_ar": "صورة بأجواء احتفالية",
  "title_en": "Festive portrait",
  "desc_ar": "ألوان مبهجة وإضاءة احتفال، من غير ما تبقى فاقعة.",
  "desc_en": "Cheerful colour and party light, kept short of garish.",
  "tags_ar": [
    "احتفال",
    "عيد",
    "مبهج",
    "إضاءة"
  ],
  "tags_en": [
    "festive",
    "party",
    "cheerful",
    "lights"
  ],
  "ar": "/festive portrait\nادي الصورة أجواء احتفالية: ألوان مبهجة وإضاءة فرح.\nالتفاصيل:\n1. إضاءة فيها زينة أو أنوار صغيرة (string lights) في الخلفية.\n2. ألوان دافية ومبهجة، من غير إشباع زايد.\n3. تفاصيل مناسبة: بالونات، كيك، زينة، أو لبس احتفالي.\n4. الوش يفضل مقروء ومش متأثر بلون الأنوار.\nمثال: [صورة شخص] + «خليها صورة عيد ميلاد».\nممنوع: ألوان فاقعة، أو إضاءة ملونة تغطي الوش.",
  "en": "/festive portrait\nGive this photo a festive mood: cheerful colour and party light.\nDetails:\n1. Lighting with decoration or small lights (string lights) in the background.\n2. Warm, cheerful colour without oversaturation.\n3. Fitting detail: balloons, cake, decorations or party clothes.\n4. Keep the face readable, not tinted by the lights.\nExample: [A PHOTO OF A PERSON] + \"make it a birthday photo\".\nForbidden: garish colour, or coloured light washing over the face."
},
{
  "id": "image-edit-traditional-portrait",
  "section": "image-edit",
  "title_ar": "صورة بطابع تقليدي",
  "title_en": "Traditional portrait",
  "desc_ar": "لبس وطابع بلدي أصيل، بإضاءة وألوان تحترم التفاصيل.",
  "desc_en": "Traditional dress and local character, with light and colour that respect the detail.",
  "tags_ar": [
    "تقليدي",
    "تراث",
    "بلدي",
    "أصيل"
  ],
  "tags_en": [
    "traditional",
    "heritage",
    "local",
    "authentic"
  ],
  "ar": "/traditional portrait\nادي الصورة طابع تقليدي أصيل: [لبس بلدي / جلابية / زيّ شعبي].\nالتفاصيل:\n1. اللبس بتفاصيله الحقيقية: تطريز، ألوان، وقماش.\n2. خلفية مناسبة للطابع: حيطة طوب، خشب، أو سوق قديم.\n3. إضاءة طبيعية، وألوان ترابية.\n4. احترام الثقافة: مفيش خلط بين زيين مختلفين.\nمثال: [صورة شخص] + «خليها بطابع صعيدي».\nممنوع: زي فيه إساءة أو خلط غير منطقي، أو ألوان نيون.",
  "en": "/traditional portrait\nGive this photo an authentic traditional feel: [local dress / a galabeya / folk costume].\nDetails:\n1. The garment with real detail: embroidery, colour, fabric.\n2. A background that fits: brick, wood, or an old market.\n3. Natural light and earthy colour.\n4. Respect the culture: do not mix two different traditional styles.\nExample: [A PHOTO OF A PERSON] + \"give it an Upper Egypt feel\".\nForbidden: a costume that reads as a mockery, illogical mixing, or neon colour."
},
{
  "id": "image-edit-royal-portrait",
  "section": "image-edit",
  "title_ar": "صورة بطابع ملكي",
  "title_en": "Royal portrait",
  "desc_ar": "إضاءة دراماتيك، ألوان غامقة، وإحساس اللوحات الملكية.",
  "desc_en": "Dramatic light, deep colour and the feel of an old royal painting.",
  "tags_ar": [
    "ملكي",
    "دراماتيك",
    "فخم",
    "لوحة"
  ],
  "tags_en": [
    "royal",
    "dramatic",
    "regal",
    "painting"
  ],
  "ar": "/royal portrait\nحوّل الصورة لبورتريه بطابع ملكي.\nالتفاصيل:\n1. إضاءة دراماتيك من جانب واحد، وظل غني على الجانب التاني.\n2. ألوان: أحمر غامق، كحلي، ذهبي، وأسود.\n3. خلفية: ستارة غامقة أو جدار مزخرف بزخرفة بسيطة.\n4. وضعية مستقيمة، وراس مرفوعة، وهدوم فخمة.\nمثال: [بورتريه] + «خليه لوحة ملكية».\nممنوع: زخرفة زيادة تسرق العين، أو تيجان كرتونية.",
  "en": "/royal portrait\nTurn this into a portrait with a royal character.\nDetails:\n1. Dramatic light from one side, with rich shadow on the other.\n2. Palette: deep red, navy, gold, black.\n3. Background: a dark drape or a wall with simple ornament.\n4. Upright pose, chin up, rich clothing.\nExample: [A PORTRAIT] + \"make it a royal painting\".\nForbidden: ornament that competes with the subject, or cartoonish crowns."
},
{
  "id": "image-edit-creative-portrait",
  "section": "image-edit",
  "title_ar": "صورة شخصية إبداعية",
  "title_en": "Creative portrait",
  "desc_ar": "فكرة غريبة في الكادر، مش بورتريه عادي. بتفكر في الصورة قبل ما تاخدها.",
  "desc_en": "A strange idea in the frame, not another plain portrait. It makes you think.",
  "tags_ar": [
    "إبداعي",
    "فكرة",
    "غريب",
    "بورتريه"
  ],
  "tags_en": [
    "creative",
    "idea",
    "concept",
    "portrait"
  ],
  "ar": "/creative portrait\nاعمل بورتريه إبداعي فيه فكرة واحدة واضحة.\nالتفاصيل:\n1. الفكرة: [انعكاس في مراية / ظل بيعمل حاجة تانية / جزء مخفي].\n2. تنفيذ الفكرة بشكل بصري واضح، من غير شرح.\n3. إضاءة وألوان تخدم الفكرة.\n4. الوش يفضل مقروء.\nمثال: [بورتريه] + «ظل الشخص بيعمل حركة مختلفة».\nممنوع: فكرة مش مفهومة، أو تأثيرات كتير على حساب الوش.",
  "en": "/creative portrait\nMake a creative portrait built on one clear idea.\nDetails:\n1. The idea: [a reflection in a mirror / a shadow doing something else / a hidden half].\n2. Execute it visually and clearly, with no explanation needed.\n3. Light and colour that serve the idea.\n4. Keep the face readable.\nExample: [A PORTRAIT] + \"their shadow doing something different\".\nForbidden: an idea nobody can read, or effects piled on top of the face."
},
{
  "id": "image-edit-premium-touch",
  "section": "image-edit",
  "title_ar": "إضافة لمسة فاخرة",
  "title_en": "Premium touch",
  "desc_ar": "لمسة أخيرة: خامات أغلى، إضاءة أنضف، وتفاصيل محددة. مش فلتر.",
  "desc_en": "A final pass: richer materials, cleaner light, sharper detail. Not a filter.",
  "tags_ar": [
    "فخم",
    "لمسة",
    "خامات",
    "تنظيف"
  ],
  "tags_en": [
    "premium",
    "polish",
    "materials",
    "finish"
  ],
  "ar": "/premium touch\nادي الصورة لمسة فاخرة أخيرة من غير ما تغيّر محتواها.\nالتفاصيل:\n1. نضّف التفاصيل: شيل النويز والبقع، وسيب الملمس الطبيعي.\n2. إضاءة أنضف: مصدر واضح، وظل واحد.\n3. خامات أغلى في الشكل: قماش أنعم، معدن ألمع بشكل بسيط.\n4. تباين وحدّة معقولين، من غير حدة زايدة.\nمثال: [صورة منتج أو شخص] + «لمسة فاخرة».\nممنوع: تغيير المنتج أو الوش، أو حدة زايدة تعمل خطوط بيضا.",
  "en": "/premium touch\nGive this photo a final premium pass without changing its content.\nDetails:\n1. Clean up: remove noise and spots, keep natural texture.\n2. Cleaner light: one clear source, one shadow.\n3. Richer-looking materials: softer fabric, a subtle sheen on metal.\n4. Sensible contrast and sharpness, with no over-sharpening.\nExample: [A PRODUCT OR PORTRAIT] + \"a premium finish\".\nForbidden: changing the product or face, or sharpening that adds white edges."
},
{
  "id": "image-edit-viral-photo-look",
  "section": "image-edit",
  "title_ar": "أسلوب ملفت للمشاركة",
  "title_en": "Viral photo look",
  "desc_ar": "صورة بتوقف السكرول: تباين عالي، لون قوي، وفكرة واضحة في نص ثانية.",
  "desc_en": "A scroll-stopping shot: strong contrast, bold colour, clear in half a second.",
  "tags_ar": [
    "فيرال",
    "ملفت",
    "تباين",
    "سوشيال"
  ],
  "tags_en": [
    "viral",
    "scroll-stopping",
    "contrast",
    "social"
  ],
  "ar": "/viral photo look\nادي الصورة أسلوب يوقف السكرول من غير ما تبقى رخيصة.\nالتفاصيل:\n1. مركز اهتمام واحد واضح، ومفيش تفاصيل بتشتت.\n2. تباين عالي، وألوان قوية بس مش فاقعة.\n3. تعبير وش قوي لو فيه شخص.\n4. الصورة تتقرأ وهي صغيرة (thumbnail).\nمثال: [صورة منتج أو شخص] + «خليها لافتة للناس».\nممنوع: ألوان نيون، أو نص مكتوب على الصورة بشكل عشوائي.",
  "en": "/viral photo look\nGive this photo a scroll-stopping style without making it cheap.\nDetails:\n1. One clear focal point, with nothing to distract.\n2. High contrast and bold colour, but not garish.\n3. A strong facial expression if a person is in it.\n4. The image must read at thumbnail size.\nExample: [A PRODUCT OR PERSON] + \"make it grab attention\".\nForbidden: neon colour, or text slapped on at random."
},
{
  "id": "image-edit-photorealistic",
  "section": "image-edit",
  "title_ar": "واقعية فوتوغرافية",
  "title_en": "Photorealistic",
  "desc_ar": "لما الصورة تبان حقيقية ١٠٠٪: ملمس بشرة، مسام، وإضاءة طبيعية.",
  "desc_en": "When the image must pass as real: skin texture, pores, natural light.",
  "tags_ar": [
    "واقعية",
    "حقيقي",
    "بشرة",
    "تفاصيل"
  ],
  "tags_en": [
    "photorealistic",
    "real",
    "skin",
    "detail"
  ],
  "ar": "/photorealistic\nخلي الصورة واقعية بدرجة فوتوغرافية: تفاصيل حقيقية وإضاءة منطقية.\nالتفاصيل:\n1. بشرة فيها مسام وتفاصيل دقيقة، وعين فيها انعكاس.\n2. شعر بخيوط منفصلة، وحواجب طبيعية.\n3. إضاءة ليها مصدر واضح، وظلال ليها سبب.\n4. مفيش تنعيم زايد، ومفيش تفاصيل مولّدة غريبة.\nمثال: [صورة AI] + «خليها تبان صورة حقيقية».\nممنوع: بشرة بلاستيك، أو إضاءة مش منطقية.",
  "en": "/photorealistic\nMake this image photographically real: true detail and plausible light.\nDetails:\n1. Skin with pores and fine detail, eyes with catchlights.\n2. Hair in separate strands, natural brows.\n3. Light with a clear source and shadows with a cause.\n4. No over-smoothing and no strange generated artefacts.\nExample: [AN AI IMAGE] + \"make it pass as a real photo\".\nForbidden: plastic skin, or lighting that makes no sense."
},
{
  "id": "image-edit-film-like-headshot",
  "section": "image-edit",
  "title_ar": "صورة وجه بطابع فيلمي",
  "title_en": "Film-like headshot",
  "desc_ar": "حبيبات فيلم، ألوان باهتة، وإضاءة سينما قديمة.",
  "desc_en": "Film grain, muted colour and the light of old cinema.",
  "tags_ar": [
    "فيلم",
    "هيدشوت",
    "جراين",
    "سينما"
  ],
  "tags_en": [
    "film",
    "headshot",
    "grain",
    "cinema"
  ],
  "ar": "/film-like headshot\nادي الصورة طابع فيلم قديم: حبيبات، ألوان باهتة، وإضاءة سينما.\nالتفاصيل:\n1. جراين واضح بس مش مزعج، زي فيلم [35mm].\n2. ألوان باهتة مايلة للدافي، وأسود مش عميق أوي.\n3. إضاءة ناعمة من جانب واحد.\n4. الوش واضح، والتفاصيل المهمة محفوظة.\nمثال: [بورتريه] + «خليه لوك صورة فيلم من السبعينات».\nممنوع: جراين كثيف يمسح الملامح، أو ألوان مطفية لدرجة الضياع.",
  "en": "/film-like headshot\nGive this photo an old film look: grain, muted colour, cinema light.\nDetails:\n1. Visible but gentle grain, like [35mm] film.\n2. Muted colour leaning warm, with blacks that are not too deep.\n3. Soft light from one side.\n4. Keep the face clear and important detail intact.\nExample: [A PORTRAIT] + \"a 1970s film still look\".\nForbidden: heavy grain that erases features, or colour so flat the image dies."
},
{
  "id": "image-edit-youtube-thumbnail",
  "section": "image-edit",
  "title_ar": "صورة مصغرة ليوتيوب",
  "title_en": "YouTube thumbnail",
  "desc_ar": "وش قريب بتعبير قوي، تباين عالي، ومساحة للنص، مقاس 16:9.",
  "desc_en": "A close face with a strong expression, high contrast, room for text, 16:9.",
  "tags_ar": [
    "يوتيوب",
    "ثمبنيل",
    "16:9",
    "نص"
  ],
  "tags_en": [
    "youtube",
    "thumbnail",
    "16:9",
    "text"
  ],
  "ar": "/YouTube thumbnail\nاعمل من الصورة دي صورة مصغرة ليوتيوب بمقاس 1280×720.\nالتفاصيل:\n1. الوش قريب وواضح، بتعبير قوي (اندهاش، تركيز، سؤال).\n2. تباين عالي، وألوان قوية، وخلفية بسيطة أو ضبابية.\n3. سيب مساحة فاضية [يمين / شمال] لنص كبير.\n4. حدة كفاية إن الصورة تتقرأ وهي صغيرة.\nمثال: [صورة شخص] + «خليها ثمبنيل لفيديو شحن موبايل».\nممنوع: نص كتير، أو خلفية زحمة، أو وش صغير.",
  "en": "/YouTube thumbnail\nTurn this into a YouTube thumbnail at 1280x720.\nDetails:\n1. Face close and clear with a strong expression (surprise, focus, a question).\n2. High contrast, bold colour, a simple or blurred background.\n3. Leave clear space [right / left] for large text.\n4. Sharp enough to read at small size.\nExample: [A PHOTO OF A PERSON] + \"a thumbnail for a phone-charging video\".\nForbidden: too much text, a busy background, or a small face."
},
{
  "id": "image-edit-mood-portrait",
  "section": "image-edit",
  "title_ar": "صورة تعكس حالة شعورية",
  "title_en": "Mood portrait",
  "desc_ar": "الصورة بتحكي إحساس: حزن، هدوء، شوق. اللون والإضاءة هما اللي بيقولوا.",
  "desc_en": "The image carries a feeling: sadness, calm, longing. Colour and light say it.",
  "tags_ar": [
    "مزاج",
    "إحساس",
    "حزن",
    "هدوء"
  ],
  "tags_en": [
    "mood",
    "feeling",
    "calm",
    "emotion"
  ],
  "ar": "/mood portrait\nاعمل بورتريه بيحكي إحساس [وحدة / هدوء / شوق / قوة].\nالتفاصيل:\n1. اللون والإضاءة هما اللي يوصلوا الإحساس، مش التعبير بس.\n2. خلفية بسيطة فيها مساحة فاضية (negative space).\n3. وضعية هادية، ونظرة مش للكاميرا.\n4. إضاءة واحدة، وظل طويل.\nمثال: [بورتريه] + «خليه إحساس هدوء الصبح».\nممنوع: إضاءة ملونة قوية، أو تفاصيل بتشتت الإحساس.",
  "en": "/mood portrait\nMake a portrait that carries a feeling of [loneliness / calm / longing / strength].\nDetails:\n1. Colour and light carry the feeling, not the expression alone.\n2. A simple background with negative space.\n3. A quiet pose, gaze away from the camera.\n4. One light, one long shadow.\nExample: [A PORTRAIT] + \"the feeling of a quiet morning\".\nForbidden: strong coloured light, or detail that breaks the mood."
},
{
  "id": "image-edit-cinematic-selfie",
  "section": "image-edit",
  "title_ar": "سيلفي بطابع سينمائي",
  "title_en": "Cinematic selfie",
  "desc_ar": "سيلفي من إيدك بس بلوك سينما: إضاءة جانبية، ألوان فيلم، وعمق.",
  "desc_en": "A selfie taken by hand, but graded like a film: side light, film colour, depth.",
  "tags_ar": [
    "سيلفي",
    "سينما",
    "ليل",
    "بورتريه"
  ],
  "tags_en": [
    "selfie",
    "cinematic",
    "night",
    "portrait"
  ],
  "ar": "/cinematic selfie\nخلي السيلفي دي تبان لقطة سينمائية، مع إنها متصورة بالموبايل.\nالتفاصيل:\n1. إضاءة جانبية قوية من [نور الشارع / لمبة / شمس الغروب].\n2. ألوان فيلم: ظلال مايلة للأزرق وإضاءة دافية.\n3. عمق: الخلفية فيها أنوار أو شارع بعيد.\n4. ملامح طبيعية، من غير تنعيم ولا فلتر.\nمثال: [سيلفي بالليل] + «لوك سينما».\nممنوع: فلتر بيّاع، أو بشرة ناعمة بشكل مصطنع.",
  "en": "/cinematic selfie\nMake this selfie read as a film frame, even though it was shot on a phone.\nDetails:\n1. Strong side light from [a streetlight / a lamp / the setting sun].\n2. Film colour: shadows leaning blue, warm highlights.\n3. Depth: lights or a distant street in the background.\n4. Natural features, with no smoothing and no filter.\nExample: [A NIGHT SELFIE] + \"a cinema look\".\nForbidden: an obvious filter, or artificially smooth skin."
}
);
