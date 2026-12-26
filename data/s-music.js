/* قسم: music */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "music-jingle",
  "section": "music",
  "title_ar": "جنجل لمشروعك في ١٠ ثواني",
  "title_en": "10-second brand jingle",
  "desc_ar": "برومبت يعمل جنجل قصير باسم المشروع وطابعه، يصلح لبداية الريل أو نهاية الفيديو.",
  "desc_en": "Writes a short jingle prompt with the brand name and mood, for a reel intro or video outro.",
  "tags_ar": [
    "جنجل",
    "موسيقى",
    "براند",
    "سونو",
    "إعلان"
  ],
  "tags_en": [
    "jingle",
    "music",
    "brand",
    "suno",
    "ad"
  ],
  "ar": "اعمل جنجل قصير لمشروع اسمه [اسم المشروع]، بيبيع [المنتج أو الخدمة].\nالمعطيات: الطابع [مرح / فخم / هادي / طاقة]، اللهجة [مصري / فصحى]، ومدة الجنجل [٥ / ١٠ / ١٥ ثانية].\nالمطلوب:\n1. وصف ستايل بالإنجليزي من ٢٥ كلمة كحد أقصى: النوع الموسيقي، الآلات، سرعة الإيقاع (BPM)، والمزاج. من غير أسماء فنانين.\n2. كلمات الجنجل: سطرين بالكتير، فيهم اسم المشروع مرة واحدة، والفايدة في سطر.\n3. نسخة بديلة للكلمات بمزاج مختلف (عشان أقارن).\n4. تعليمات الإخراج: instrumental في الأول، وصوت داخل في الثانية [رقم]، ونهاية نظيفة من غير fade طويل.\n5. لو النتيجة مش عاجباني: إيه اللي أغيّره الأول (الإيقاع، الآلة، أو سرعة الغناء) وإيه اللي مش هيأثر.\nقواعد: متستخدمش لحن أغنية معروفة، ومتقلدش صوت مغني حقيقي، واكتب كل حاجة بالعربي ما عدا وصف الستايل.",
  "en": "Make a short jingle for a brand called [BRAND] that sells [PRODUCT OR SERVICE].\nDetails: mood [playful / premium / calm / energetic], language [Egyptian Arabic / formal Arabic], length [5 / 10 / 15 seconds].\nProduce:\n1. An English style description of 25 words max: genre, instruments, tempo in BPM, mood. No artist names.\n2. Jingle lyrics: two lines at most, with the brand name once and the benefit in one line.\n3. A second lyric version with a different mood, for comparison.\n4. Production notes: instrumental intro, voice enters at second [N], clean ending without a long fade.\n5. If I do not like the result: what to change first (tempo, instrument, or vocal pace) and what will not matter.\nRules: do not use a known melody, do not imitate a real singer's voice, and write everything in Arabic except the style description."
},
{
  "id": "music-reel-bg",
  "section": "music",
  "title_ar": "موسيقى خلفية للريل",
  "title_en": "Background music for a reel",
  "desc_ar": "برومبت يوصف موسيقى خلفية هادية تحت الكلام، من غير ما تغطي الصوت.",
  "desc_en": "Describes background music that sits under the voice without fighting it.",
  "tags_ar": [
    "ريلز",
    "موسيقى خلفية",
    "فيديو",
    "سونو"
  ],
  "tags_en": [
    "reels",
    "background music",
    "video",
    "suno"
  ],
  "ar": "محتاج موسيقى خلفية لريل مدته [المدة] عن [الموضوع]، والكلام عليها أهم من الموسيقى.\nالمطلوب:\n1. وصف ستايل بالإنجليزي: نوع، إيقاع [BPM]، آلات قليلة، ومن غير أصوات حادة في نفس مدى الصوت البشري.\n2. اختار مزاج يخدم الفكرة: [حماس / هدوء / فضول]، وقولي ليه.\n3. تعليمات مزج: الموسيقى تبقى تحت الكلام بـ[عدد] ديسيبل، وتهدى شوية في اللحظة اللي بقول فيها [النقطة المهمة].\n4. نسخة تانية أخف، لو الكلام كتير والريل سريع.\n5. إمتى أفضل أستخدم موسيقى مجانية جاهزة بدل التوليد، وإمتى التوليد أوفر.\nقواعد: من غير كلام في الموسيقى، ومن غير تغيير مفاجئ في الإيقاع بيفصل التركيز.",
  "en": "I need background music for a [LENGTH] reel about [TOPIC], and the voiceover matters more than the music.\nProduce:\n1. An English style description: genre, tempo in BPM, few instruments, nothing harsh in the vocal frequency range.\n2. Pick a mood that serves the idea: [energetic / calm / curious], and explain why.\n3. Mix notes: keep the music [N] dB under the voice, and duck it slightly at the moment I say [KEY POINT].\n4. A lighter second version for a fast reel with lots of talking.\n5. When to use free library music instead of generating, and when generating is the better deal.\nRules: no vocals in the music, and no sudden tempo changes that break attention."
},
{
  "id": "music-song-lyrics",
  "section": "music",
  "title_ar": "أغنية كاملة من فكرة",
  "title_en": "Full song from one idea",
  "desc_ar": "يطلع كلمات أغنية كاملة بمقاطع وكورس، مع وصف ستايل جاهز للتوليد.",
  "desc_en": "Writes full lyrics with verses and a chorus, plus a style description ready to generate.",
  "tags_ar": [
    "أغنية",
    "كلمات",
    "سونو",
    "موسيقى"
  ],
  "tags_en": [
    "song",
    "lyrics",
    "suno",
    "music"
  ],
  "ar": "عايز أغنية عن [الفكرة]، باللهجة [المصرية / الفصحى]، وطابع [حزين / فرح / ساخر / وطني].\nالمطلوب:\n1. ستايل بالإنجليزي: نوع، BPM، آلات، نوع الصوت (راجل/ست)، ومزاج.\n2. كلمات كاملة: مقطع أول، كورس، مقطع تاني، كورس، وبريدج قصير. الكورس بيتكرر بنفس الكلمات.\n3. كل سطر قصير (٦ كلمات أو أقل) وسهل يتغنى، ومفيش كلمة صعبة في نهاية السطر.\n4. هيكل واضح: اكتب [Verse] [Chorus] [Bridge] قبل كل جزء.\n5. ٣ بدائل لسطر الكورس الأول، عشان أختار أقواهم.\nقواعد: مفيش اقتباس من أغنية موجودة، ومفيش أسماء أشخاص حقيقيين، ومفيش كلام مسيء أو سياسي.",
  "en": "I want a song about [IDEA], in [Egyptian Arabic / formal Arabic], with a [sad / happy / satirical / patriotic] tone.\nProduce:\n1. An English style line: genre, BPM, instruments, vocal type (male/female), mood.\n2. Full lyrics: verse one, chorus, verse two, chorus, short bridge. The chorus repeats with the same words.\n3. Short lines (six words or fewer) that are easy to sing, with no hard word at the end of a line.\n4. Clear structure: label each part [Verse] [Chorus] [Bridge].\n5. Three alternatives for the first chorus line so I can pick the strongest.\nRules: no quoting an existing song, no real people's names, and nothing offensive or political."
},
{
  "id": "music-ad-30",
  "section": "music",
  "title_ar": "موسيقى إعلان ٣٠ ثانية",
  "title_en": "30-second ad music",
  "desc_ar": "يبني موسيقى إعلان بتصعيد، مع نقاط قطع على مشاهد الإعلان.",
  "desc_en": "Builds ad music with a rise and cut points that match the ad scenes.",
  "tags_ar": [
    "إعلان",
    "موسيقى",
    "فيديو",
    "تسويق"
  ],
  "tags_en": [
    "ad",
    "music",
    "video",
    "marketing"
  ],
  "ar": "محتاج موسيقى إعلان مدته ٣٠ ثانية لمنتج [المنتج]، والمشاهد مقسمة كده: [المشهد ١ بالثانية] [المشهد ٢] [المشهد ٣] [الشعار].\nالمطلوب:\n1. ستايل بالإنجليزي يناسب نوع المنتج، ومزاج يبدأ [هادي] ويوصل لـ[طاقة] في النهاية.\n2. خريطة زمنية: كل ٥ ثواني فيها إيه موسيقيًا (دخول آلة، إيقاع، وقفة، تصعيد).\n3. نقطة واحدة قوية (hit) تيجي بالظبط مع ظهور الشعار في الثانية [رقم].\n4. نسخة أهدى لنفس الإعلان، لو الجمهور بيكره الصوت العالي.\n5. ٣ كلمات وصف لو النتيجة طلعت عامة، عشان أضيفها وأخليها محددة أكتر.\nقواعد: مفيش موسيقى معروفة، ومفيش صوت بيقلد علامة تانية، والوصف بالإنجليزي والشرح بالعربي.",
  "en": "I need 30 seconds of ad music for [PRODUCT], with scenes cut like this: [SCENE 1 at second] [SCENE 2] [SCENE 3] [LOGO].\nProduce:\n1. An English style description that fits the product type, with a mood that starts [calm] and reaches [energy] at the end.\n2. A time map: what happens musically every five seconds (instrument entry, beat, pause, build).\n3. One strong hit timed exactly with the logo at second [N].\n4. A calmer version for audiences who dislike loud music.\n5. Three descriptive words to add if the result sounds generic, to make it more specific.\nRules: no known music, no sound-alike of another brand, English style line and Arabic explanation."
},
{
  "id": "music-kids",
  "section": "music",
  "title_ar": "أغنية أطفال تعليمية",
  "title_en": "Educational kids song",
  "desc_ar": "أغنية قصيرة بتعلّم حاجة واحدة، بكلمات بسيطة وإيقاع سهل يتردد.",
  "desc_en": "A short song that teaches one thing, with simple words and an easy rhythm.",
  "tags_ar": [
    "أطفال",
    "تعليم",
    "أغنية",
    "موسيقى"
  ],
  "tags_en": [
    "kids",
    "education",
    "song",
    "music"
  ],
  "ar": "اعمل أغنية أطفال بتعلّم [الحاجة: حروف / أرقام / عادة / معلومة]، للأعمار من [سن] لـ[سن].\nالمطلوب:\n1. ستايل بالإنجليزي: موسيقى بسيطة، إيقاع [BPM] متوسط، آلات واضحة، وصوت ودود.\n2. كلمات من ٨ لـ١٢ سطر، كل سطر ٥ كلمات أو أقل، وفيهم تكرار يساعد الحفظ.\n3. الفكرة التعليمية واحدة بس، وبتتكرر في الكورس بنفس الصيغة.\n4. حركة أو إشارة باليد مع كل سطر (عشان يتفاعلوا).\n5. نسخة أهدى للأطفال الصغيرين، ونسخة أسرع لو هي فيديو قصير.\nقواعد: مفيش كلمات مخيفة، مفيش سرعة عالية، ومفيش كلام عن أكل غير صحي أو عنف.",
  "en": "Make a kids song that teaches [LETTERS / NUMBERS / A HABIT / A FACT], for ages [N] to [N].\nProduce:\n1. An English style line: simple music, moderate tempo in BPM, clear instruments, friendly voice.\n2. Lyrics of 8 to 12 lines, five words or fewer per line, with repetition that helps memory.\n3. One teaching idea only, repeated in the chorus in the same phrasing.\n4. A hand gesture or movement for each line, so kids can join in.\n5. A calmer version for younger kids, and a faster one for a short video.\nRules: no scary words, no fast tempo, and nothing about junk food or violence."
},
{
  "id": "music-podcast-intro",
  "section": "music",
  "title_ar": "تتر بودكاست أو قناة",
  "title_en": "Podcast or channel intro",
  "desc_ar": "موسيقى تتر قصيرة بهوية ثابتة، تنفع تتكرر كل حلقة.",
  "desc_en": "A short intro theme with a fixed identity, reusable every episode.",
  "tags_ar": [
    "بودكاست",
    "تتر",
    "قناة",
    "موسيقى"
  ],
  "tags_en": [
    "podcast",
    "intro",
    "channel",
    "music"
  ],
  "ar": "محتاج تتر موسيقي لـ[بودكاست / قناة يوتيوب] اسمه [الاسم]، عن [الموضوع]، ومدته [٥ / ١٠ / ١٥ ثانية].\nالمطلوب:\n1. ستايل بالإنجليزي: نوع موسيقي، BPM، آلات، ومزاج يعبّر عن الموضوع مش عن شخصي.\n2. وصف ثابت (٣ سطور) أقدر أستخدمه كل مرة عشان الحلقات تبقى بنفس الهوية.\n3. ٣ نسخ: نسخة افتتاحية، نسخة أقصر للانتقال بين الأقسام، ونسخة نهاية هادية.\n4. نصيحة مزج: التتر يبقى أعلى من الكلام في الأول وبعدين ينزل بسرعة عشان المتكلم يبدأ.\n5. إزاي أحافظ على نفس الصوت لو غيّرت الأداة اللي بتولّد، من غير ما أعيد الاختيار من الصفر.\nقواعد: من غير كلام في التتر، ومن غير لحن مشهور، والوصف بالإنجليزي.",
  "en": "I need an intro theme for a [PODCAST / YOUTUBE CHANNEL] called [NAME] about [TOPIC], [5 / 10 / 15] seconds long.\nProduce:\n1. An English style line: genre, BPM, instruments, and a mood that reflects the topic, not my personality.\n2. A fixed three-line description I can reuse every time so all episodes share one identity.\n3. Three versions: opener, a shorter transition sting, and a calm outro.\n4. Mix advice: the theme sits louder at the start then drops quickly so the host can speak.\n5. How to keep the same sound if I switch generation tools, without starting over.\nRules: no vocals in the theme, no famous melody, and the style line in English."
},
{
  "id": "music-occasion",
  "section": "music",
  "title_ar": "أغنية مناسبة خاصة",
  "title_en": "Song for a special occasion",
  "desc_ar": "أغنية لفرح أو تخرج أو عيد ميلاد، باسم صاحب المناسبة ومن غير كليشيهات.",
  "desc_en": "A song for a wedding, graduation or birthday, with the person's name and no clichés.",
  "tags_ar": [
    "مناسبات",
    "فرح",
    "تخرج",
    "أغنية"
  ],
  "tags_en": [
    "occasion",
    "wedding",
    "graduation",
    "song"
  ],
  "ar": "اعمل أغنية لمناسبة [فرح / تخرج / عيد ميلاد / نجاح مشروع] لشخص اسمه [الاسم]، وأهم حاجة فيه [صفة أو موقف حقيقي].\nالمطلوب:\n1. ستايل بالإنجليزي مناسب للمناسبة والجو [عائلي / شبابي / هادي].\n2. كلمات: مقطع أول بيحكي الموقف الحقيقي، كورس فيه الاسم والتهنئة، ومقطع تاني بيتمنى للمستقبل.\n3. من غير كليشيهات: مفيش «أحلى منك»، مفيش «يا رب يخليك»، ومفيش جمل تنفع لأي حد. كل سطر خاص بالشخص ده.\n4. نسخة قصيرة ٣٠ ثانية تنفع واتساب، ونسخة كاملة للفيديو.\n5. سؤالين أسألهم لصاحب المناسبة قبل التوليد عشان الكلمات تبقى أدق.\nقواعد: مفيش معلومات شخصية حساسة، ومفيش سخرية، والوصف بالإنجليزي.",
  "en": "Write a song for a [WEDDING / GRADUATION / BIRTHDAY / BUSINESS MILESTONE] for someone called [NAME], and the one thing that matters most about them is [TRAIT OR REAL MOMENT].\nProduce:\n1. An English style line that fits the occasion and the vibe [family / young / calm].\n2. Lyrics: a first verse about the real moment, a chorus with the name and congratulations, and a second verse wishing them well.\n3. No clichés: nothing that could fit anyone else. Every line is specific to this person.\n4. A 30-second version for WhatsApp, and a full version for video.\n5. Two questions to ask the person before generating, so the words land.\nRules: no sensitive personal details, no mockery, English style line."
},
{
  "id": "music-loop",
  "section": "music",
  "title_ar": "لوب موسيقى للفيديو الطويل",
  "title_en": "Looping music for long video",
  "desc_ar": "موسيقى ٣ لـ٥ دقايق ثابتة المزاج، مفيش تغيير يفصل التركيز في فيديو طويل.",
  "desc_en": "Three to five minutes of steady music with no distracting changes for long videos.",
  "tags_ar": [
    "لوب",
    "فيديو طويل",
    "موسيقى",
    "خلفية"
  ],
  "tags_en": [
    "loop",
    "long video",
    "music",
    "background"
  ],
  "ar": "محتاج موسيقى خلفية لمدة [٣ / ٥] دقايق لفيديو [شرح / تدريب / جلسة عمل]، والموسيقى مش هي البطل.\nالمطلوب:\n1. ستايل بالإنجليزي: ambient أو lo-fi، إيقاع هادي [BPM]، آلات قليلة، ومن غير أصوات مفاجئة.\n2. وصف بيتكرر كل ٣٠ ثانية تقريبًا، عشان المونتاج يقدر يعمل لوب من غير ما يبان القطع.\n3. تعليمات: من غير انتقالات قوية، من غير دخول وخروج آلات، ومن غير صوت بيشبه التنبيه.\n4. إزاي أختبر اللوب: اسمع ٣ دقايق وأنا بشتغل، لو انتبهت للموسيقى يبقى عالية أو فيها تفاصيل كتير.\n5. نسخة أخف لمكالمات أو تسجيل شاشة.\nقواعد: من غير كلام، ومن غير إيقاع سريع، والوصف بالإنجليزي.",
  "en": "I need [3 / 5] minutes of background music for a [TUTORIAL / TRAINING / FOCUS] video where the music is not the star.\nProduce:\n1. An English style line: ambient or lo-fi, calm tempo in BPM, few instruments, no sudden sounds.\n2. A pattern that repeats roughly every 30 seconds so the edit can loop it without a visible cut.\n3. Notes: no strong transitions, no instrument entries or exits, and nothing that sounds like a notification.\n4. How to test the loop: listen for three minutes while working; if you notice the music, it is too loud or too busy.\n5. A lighter version for calls or screen recordings.\nRules: no vocals, no fast beat, English style line."
},
{
  "id": "music-voiceover",
  "section": "music",
  "title_ar": "بريف تعليق صوتي (TTS)",
  "title_en": "Voiceover brief for TTS",
  "desc_ar": "يجهّز نص تعليق صوتي بوقفات ونبرة، مناسب لأداة تحويل النص لصوت.",
  "desc_en": "Prepares a voiceover script with pauses and tone for a text-to-speech tool.",
  "tags_ar": [
    "تعليق صوتي",
    "TTS",
    "فيديو",
    "صوت"
  ],
  "tags_en": [
    "voiceover",
    "tts",
    "video",
    "audio"
  ],
  "ar": "محتاج نص تعليق صوتي لفيديو [الموضوع]، مدته [المدة]، بيتكلم بلهجة [مصرية / فصحى] بنبرة [ودودة / جدية / متحمسة].\nالمطلوب:\n1. النص مقسم لمقاطع قصيرة (سطر أو سطرين)، وكل مقطع جنبه توقيت تقريبي.\n2. علامات الأداء: [وقفة] بعد الجمل المهمة، و[تشديد] على الكلمات اللي محتاجة وزن، من غير رموز غريبة.\n3. نسخة من غير علامات، لو الأداة مش بتفهمها.\n4. كلمات ممنوعة أستبدلها قبل التوليد (أرقام طويلة، اختصارات إنجليزي، أسماء صعبة) وبدايلها.\n5. إزاي أختبر المقطع الأول بس، قبل ما أولّد الفيديو كله.\nقواعد: جمل قصيرة، ومفيش كلام بيلف ويدور، والشرح بالعربي.",
  "en": "I need a voiceover script for a [TOPIC] video, [LENGTH], spoken in [Egyptian / formal Arabic] with a [friendly / serious / excited] tone.\nProduce:\n1. The script split into short blocks (one or two lines), each with an approximate timecode.\n2. Performance marks: [pause] after key lines and [emphasis] on words that need weight, using no odd symbols.\n3. A clean version without marks, in case the tool cannot read them.\n4. Words to replace before generating (long numbers, English abbreviations, hard names) and their substitutes.\n5. How to test the first block only, before generating the whole video.\nRules: short sentences, no filler, explanation in Arabic."
},
{
  "id": "music-fix",
  "section": "music",
  "title_ar": "إصلاح أغنية مولّدة طلعت ضعيفة",
  "title_en": "Fixing a weak generated track",
  "desc_ar": "تشخيص لنتيجة مش عاجباك، وتعديل موجّه بدل إعادة التوليد عشوائي.",
  "desc_en": "Diagnoses a track you dislike and fixes it with a targeted change instead of random retries.",
  "tags_ar": [
    "موسيقى",
    "تعديل",
    "سونو",
    "تجربة"
  ],
  "tags_en": [
    "music",
    "fix",
    "suno",
    "iterate"
  ],
  "ar": "طلعت أغنية مش عاجباني، ومش عارف أغير إيه. دي تفاصيلها: [الستايل اللي كتبته] [النتيجة: الكلام مش واضح / الإيقاع مكسور / الصوت مزعج / ممل / مش زي اللي طلبته].\nالمطلوب:\n1. تشخيص: أكتر ٣ أسباب محتملة للمشكلة، مرتبة من الأرجح.\n2. لكل سبب: تعديل واحد محدد في الوصف (كلمة تتشال، كلمة تتضاف، رقم BPM يتغير).\n3. ترتيب التجربة: إيه أغيّره الأول، وإيه اللي مش هيأثر، وإيه اللي هيبوظ حاجة تانية.\n4. وصف جديد جاهز بعد التعديل، بالإنجليزي، في ٣٠ كلمة.\n5. علامة توقف: بعد كام محاولة أبطّل أحاول بنفس الوصف وأغيّر الفكرة نفسها.\nقواعد: متقوليش «جرب تاني» من غير سبب، وكل تعديل لازم يكون له تفسير.",
  "en": "A track came out wrong and I do not know what to change. Details: [MY STYLE LINE] and [RESULT: unclear vocals / broken rhythm / harsh sound / boring / not what I asked].\nProduce:\n1. Diagnosis: the three most likely causes, most likely first.\n2. For each cause: one specific change to the description (a word to remove, a word to add, a BPM shift).\n3. Test order: what to change first, what will not matter, and what could break something else.\n4. A new ready-to-use style line in English, 30 words, after the change.\n5. A stop rule: after how many attempts to stop rewriting the same description and change the idea itself.\nRules: never say \"just try again\" without a reason, and every change needs an explanation."
}
);
