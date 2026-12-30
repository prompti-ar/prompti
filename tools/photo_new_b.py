# -*- coding: utf-8 -*-
# برومبتات تصوير جديدة (٣٠ ديسمبر ٢٠٢٦) — الجزء الثاني
PHOTO_NEW_B = [
{
 "id": "photo-arabic-text",
 "title_ar": "نص عربي على صورة",
 "title_en": "Arabic text on an image",
 "desc_ar": "برومبت يخلي أداة الصور تكتب عربي صح: حروف متصلة، من غير تقطيع أو كلام مقلوب.",
 "desc_en": "Gets image tools to render Arabic correctly: connected letters, nothing broken or mirrored.",
 "tags_ar": ["نص عربي", "بوستر", "إعلان", "تصميم صور"],
 "tags_en": ["arabic text", "poster", "ad creative", "image design"],
 "ar": """اعمل صورة [بوستر / إعلان / صورة سوشيال] فيها نص عربي، والنص بالحرف:
«[النص العربي بالظبط]»
قواعد النص (الأهم في البرومبت ده):
1. عربي فصيح مكتوب من اليمين للشمال، والحروف متصلة زي الكتابة اليدوية، مش منفصلة ولا مقلوبة.
2. ممنوع أي حرف زيادة أو ناقص، وممنوع تشكيل غير اللي كتبته، وممنوع كلام تاني في الصورة غير النص ده.
3. النص في [أعلى / وسط / أسفل] الصورة، والمساحة الفاضية حواليه [النسبة]%، والحجم يخلي أول كلمة تقرأ من مسافة.
4. الخط: [عريض نظيف / نسخي كلاسيكي]، لون [اللون]، وتباين عالي مع الخلفية.
الخلفية: [وصف المشهد أو اللون] من غير تفاصيل تحت النص تشوّش عليه.
الإخراج: صورة [1:1 / 4:5 / 9:16] بدقة عالية.
لو الأداة مش بتكتب عربي صح: اطلعلي نسخة من غير نص، واكتب لي النص جاهز أضيفه في كانفا أو فوتوشوب بالخط والمقاس."""
 ,
 "en": """Create a [poster / ad / social image] with Arabic text, and the text exactly as written:
«[ARABIC TEXT]»
Text rules (the core of this prompt):
1. Arabic written right to left, with connected letters as in handwriting, not isolated or mirrored.
2. No added or missing letters, no diacritics beyond what I wrote, and no other words anywhere in the image.
3. Text at the [top / middle / bottom], with [PERCENT]% clear space around it, sized so the first word reads from a distance.
4. Typeface: [bold clean / classic naskh], color [COLOR], high contrast against the background.
Background: [scene or color description] with no busy detail under the text.
Output: [1:1 / 4:5 / 9:16] high resolution.
If the tool cannot render Arabic correctly: give me a clean version with no text, plus the text ready for me to place in Canva or Photoshop with the font and size."""
},
{
 "id": "photo-group-fix",
 "title_ar": "تصليح صورة جماعية",
 "title_en": "Fixing a group photo",
 "desc_ar": "يصلّح العيون المقفولة والوش اللي بيتكلم والضوء الغلط في صورة العيلة أو الفريق.",
 "desc_en": "Fixes closed eyes, a talking face and bad light in a family or team photo.",
 "tags_ar": ["صورة جماعية", "تصليح صور", "عيلة", "فريق"],
 "tags_en": ["group photo", "photo fix", "family", "team"],
 "ar": """عندي صورة جماعية [عدد] أشخاص، وعايز أصلّحها من غير ما أغيّر حد.
1. العيون المقفولة: افتحها من صورة تانية لنفس الشخص لو عندي، أو من نفس الصورة لو عينه مفتوحة في لقطة قريبة. لو مفيش، قولي إنك هتخمّن ولون العين.
2. الوش اللي بيتكلم أو بياكل: رجّعه لوضع طبيعي بفم مقفول وتعبير محايد، وبنفس زاوية الراس.
3. الإضاءة: وحّد سطوع الوشوش — اللي في الشمس واللي في الظل يبقوا متقاربين، من غير ما تفقد تفاصيل الهدوم.
4. الحدود: متزوّدش ولا تشيل حد من الصورة، ومتقصش إيد أو كتف حد على الطرف.
5. البشرة: نظّف العرق واللمعة بس، من غير تنعيم بيشيل ملمس الوش.
الإخراج: نسخة معدّلة كاملة، وقايمة قصيرة بكل حاجة اتغيّرت وبأي دليل (صورة مرجعية أو تخمين)."""
 ,
 "en": """I have a group photo with [NUMBER] people and want it fixed without changing who anyone is.
1. Closed eyes: open them from another photo of the same person if I have one, or from the same shot if their eyes are open in a nearby frame. If neither exists, tell me you are guessing the eye color.
2. The person mid-speech or eating: bring them back to a natural closed-mouth, neutral expression at the same head angle.
3. Light: even out the faces so those in sun and those in shade sit close together, without losing detail in the clothing.
4. Frame: do not add or remove anyone, and do not crop anyone's hand or shoulder at the edge.
5. Skin: remove sweat and shine only, with no smoothing that erases skin texture.
Output: the full edited image, plus a short list of everything changed and the evidence for each (reference photo or guess)."""
},
{
 "id": "photo-pet-portrait",
 "title_ar": "بورتريه حيوان أليف",
 "title_en": "A pet portrait",
 "desc_ar": "لقطة بورتريه لقطة أو كلب بفراء حقيقي وعيون حية، مش صورة كرتونية.",
 "desc_en": "A portrait of a cat or dog with real fur and lively eyes, not a cartoon.",
 "tags_ar": ["حيوان أليف", "بورتريه", "قطة", "كلب"],
 "tags_en": ["pet portrait", "portrait", "cat", "dog"],
 "ar": """اعمل بورتريه لـ[قطة / كلب] من نوع [النوع]، بلون [اللون]، والعمر [صغير / كبير].
1. الكادر: الراس والصدر، والعينين في الثلث الأعلى، والعين في بؤرة التركيز حادة جداً.
2. الفراء: خصلات فردية واضحة، واتجاه نمو الشعر طبيعي، وتفاصيل الشوارب وخيوط اللمعة حوالين الأنف.
3. العين: فيها انعكاس صغير واضح لمصدر الضوء، وقرنية لامعة — ده اللي بيخلي الصورة حية.
4. الإضاءة: نافذة جانبية ناعمة، وظل خفيف تحت الرقبة، وخلفية [سادة غامقة / غرفة بيت مموّهة].
5. الحالة: [هادي وباصص للكاميرا / بيلعب / نايم]، والوضع طبيعي مش متكلف.
الإخراج: صورة مربعة 1:1 بدقة عالية.
ممنوع: فراء بيبان زي الفرو الصناعي، عيون زجاجية، أو ملامح بشرية على وش الحيوان."""
 ,
 "en": """Create a portrait of a [cat / dog], breed [BREED], color [COLOR], age [young / senior].
1. Framing: head and chest, eyes in the top third, with the eye at the sharpest point of focus.
2. Fur: individual strands visible, natural growth direction, and real detail in the whiskers and the shine around the nose.
3. Eyes: a small clear catchlight from the light source and a glossy cornea; that is what makes the shot feel alive.
4. Light: soft window light from the side, a light shadow under the neck, and a [plain dark / softly blurred room] background.
5. Pose: [calm, looking at the camera / playing / asleep], natural and not staged.
Output: square 1:1, high resolution.
Never: fur that reads as synthetic, glassy eyes, or human features on the animal's face."""
},
{
 "id": "photo-shadow-reflection",
 "title_ar": "ظل وانعكاس واقعي للمنتج",
 "title_en": "Realistic shadow and reflection for a product",
 "desc_ar": "يضيف ظل أرضي وانعكاس على السطح يخلي المنتج مقنع في المكان اللي حواليه.",
 "desc_en": "Adds a ground shadow and a surface reflection that make the product sit believably in the scene.",
 "tags_ar": ["ظل المنتج", "انعكاس", "دمج", "صور المنتجات"],
 "tags_en": ["product shadow", "reflection", "compositing", "product photos"],
 "ar": """خد صورة المنتج المرفقة وحطها على [سطح رخام / خشب / زجاج / ترابيزة بيضاء]، وأهم حاجة: الظل والانعكاس يبانوا حقيقيين.
1. الظل: ظل أساسي ناعم تحت المنتج بيتحرك في عكس اتجاه مصدر الضوء، وظل تاني أغمق وأصغر عند نقط التلامس بس (contact shadow). الظل بيخف كل ما يبعد.
2. الانعكاس: على السطح اللامع بس، انعكاس باهت بنسبة [النسبة]% من وضوح المنتج، ومقطوع عند خط التلامس، ومتشوّه قليل زي الزجاج الحقيقي.
3. اللون المنعكس: لو السطح ملوّن، المنتج بياخد صبغة خفيفة من لونه في الظل.
4. ممنوع: ظل أبيض أو رمادي مسطح، ظل في اتجاه الضوء، انعكاس بكامل وضوح المنتج، أو ظل منفصل عن المنتج بمسافة.
5. الإخراج: صورة 1:1 بدقة عالية، والمنتج بنفس حجمه وألوانه الأصلية.
الإخراج البديل: لو عايز أستخدمها في المتجر، اطلعلي كمان نسخة بخلفية بيضاء نضيفة والظل بس."""
 ,
 "en": """Take the attached product photo and place it on a [marble / wood / glass / white table] surface. The point is a believable shadow and reflection.
1. Shadow: one soft key shadow under the product cast away from the light, plus a smaller darker contact shadow only where it touches the surface. It fades as it travels.
2. Reflection: on the glossy surface only, a faint mirror image at [PERCENT]% of the product's clarity, cut off at the contact line and slightly distorted like real glass.
3. Bounce color: on a colored surface, the product picks up a faint tint of that color inside its shadow.
4. Never: a flat white or gray shadow, a shadow pointing toward the light, a fully sharp reflection, or a shadow detached from the product.
5. Output: 1:1, high resolution, with the product at its original size and colors.
Alternate output: if this is for my store, also give me a clean white-background version with the shadow only."""
},
]
