/* قسم: podcast */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "podcast-episode-plan",
  "section": "podcast",
  "title_ar": "خطة حلقة بودكاست كاملة",
  "title_en": "Full podcast episode plan",
  "desc_ar": "يطلع خطة حلقة: هوك، محاور، توقيتات، نقاط قطع، ونهاية تخلّي المستمع يتابع.",
  "desc_en": "Builds an episode plan: hook, segments, timings, break points and an ending that keeps listeners.",
  "tags_ar": [
    "بودكاست",
    "حلقة",
    "خطة",
    "محتوى"
  ],
  "tags_en": [
    "podcast",
    "episode",
    "plan",
    "content"
  ],
  "ar": "اعمل خطة حلقة بودكاست عن [الموضوع]، مدتها [٢٠ / ٣٠ / ٤٥] دقيقة، لجمهور [الجمهور]، وأسلوبي [تعليمي / حواري / قصصي].\nالمطلوب:\n1. هوك أول ٣٠ ثانية: جملة واحدة تخلّي المستمع يفضل، من غير مبالغة.\n2. ٤ لـ٦ محاور بالترتيب، وكل محور: السؤال اللي بيتفتح بيه، واللي المفروض المستمع يخرج بيه.\n3. توقيت تقريبي لكل محور، ونقطة قطع واحدة في النص لو هتحط إعلان.\n4. ٣ نقاط إعادة تشغيل (حاجات المستمع هيرجع يسمعها تاني).\n5. نهاية: خلاصة في ٣ سطور + حاجة واحدة يعملها المستمع بعد الحلقة.\n6. قايمة ٥ حاجات مش هقولها (كلام عام، وعود، مواضيع مش جاهز ليها).\nقواعد: مفيش معلومة مخترعة، ولو محتاج رقم أو مصدر اكتبه كسؤال أراجعه.",
  "en": "Build a podcast episode plan about [TOPIC], [20 / 30 / 45] minutes long, for [AUDIENCE], in a [teaching / conversational / storytelling] style.\nProduce:\n1. A 30-second hook: one line that makes people stay, without exaggeration.\n2. Four to six segments in order, each with its opening question and what the listener should take away.\n3. An approximate time per segment, and one break point in case I add an ad.\n4. Three replay moments (parts listeners will go back to).\n5. An ending: a three-line summary plus one thing the listener should do next.\n6. A list of five things I will not say (filler, promises, topics I am not ready for).\nRules: no invented facts; if a number or source is needed, write it as a question for me to check."
},
{
  "id": "podcast-interview-questions",
  "section": "podcast",
  "title_ar": "أسئلة مقابلة للبودكاست",
  "title_en": "Podcast interview questions",
  "desc_ar": "أسئلة مقابلة مرتبة من السهل للعميق، مع أسئلة إغلاق وأسئلة تتجنبها.",
  "desc_en": "Interview questions ordered from easy to deep, with closing questions and ones to avoid.",
  "tags_ar": [
    "مقابلة",
    "بودكاست",
    "أسئلة",
    "ضيف"
  ],
  "tags_en": [
    "interview",
    "podcast",
    "questions",
    "guest"
  ],
  "ar": "عندي ضيف في حلقة بودكاست، ومحتاج أسئلة مقابلة.\nالمعطيات: مين الضيف [نبذة سطرين]، موضوع الحلقة [الموضوع]، ومدة المقابلة [المدة].\nالمطلوب:\n1. ٣ أسئلة افتتاحية سهلة بتخلي الضيف يتكلم براحته.\n2. ٨ أسئلة جوهرية مرتبة من الأعمق للأقل، وكل سؤال جنبه إيه اللي بيطلع منه.\n3. سؤالين صعبين بس، وطريقة تقديمهم بشكل محترم.\n4. ٣ أسئلة إغلاق، منها سؤال يخلي الضيف يقول حاجة عملية للمستمع.\n5. ٥ أسئلة أتجنبها (شخصية، سياسية، أو بتتكرر في كل بودكاست).\n6. خطة إن الضيف اختصر: سؤال بديل لكل سؤال أساسي.\nقواعد: مفيش سؤال مبني على معلومة مش متأكد منها عن الضيف.",
  "en": "I have a guest on a podcast episode and need interview questions.\nDetails: who the guest is [two-line bio], episode topic [TOPIC], interview length [LENGTH].\nProduce:\n1. Three easy openers that get the guest talking comfortably.\n2. Eight core questions ordered from deepest to lightest, each with what it draws out.\n3. Two hard questions only, with a respectful way to ask them.\n4. Three closing questions, one of which leaves the listener with something practical.\n5. Five questions to avoid (personal, political, or asked on every podcast).\n6. A fallback plan if the guest is brief: an alternative for each core question.\nRules: no question built on a fact about the guest I am not sure of."
},
{
  "id": "podcast-show-notes",
  "section": "podcast",
  "title_ar": "ملاحظات الحلقة وفصولها للنشر",
  "title_en": "Show notes and chapters",
  "desc_ar": "يحوّل تفريغ الحلقة لعنوان وملخص وفصول بتوقيتات واقتباسات جاهزة للنشر.",
  "desc_en": "Turns an episode transcript into a title, summary, timed chapters and pull quotes.",
  "tags_ar": [
    "بودكاست",
    "ملاحظات",
    "فصول",
    "نشر"
  ],
  "tags_en": [
    "podcast",
    "show notes",
    "chapters",
    "publish"
  ],
  "ar": "هحط تفريغ حلقة بودكاست، وعايز ملاحظات جاهزة للنشر.\nالمطلوب:\n1. ٥ عناوين مقترحة للحلقة، كل واحد أقل من ٦٠ حرف، ومن غير كليشيهات.\n2. ملخص في ٤ سطور يفهم منه اللي مقراش يسمع ولا لأ.\n3. فصول بتوقيتات (كل ٣ لـ٧ دقايق فصل)، واسم كل فصل بيدل على اللي جواه.\n4. ٣ اقتباسات حرفية قصيرة من كلام الضيف، من غير تغيير في المعنى.\n5. وصف للنشر على يوتيوب (سطرين) + وصف على السوشيال (سطر واحد).\n6. كلمات مفتاحية من الحلقة نفسها، مش من التخمين.\nقواعد: مفيش اقتباس مش موجود في التفريغ، ومفيش مبالغة في العنوان.",
  "en": "I will paste a podcast transcript and want publish-ready show notes.\nProduce:\n1. Five episode titles, each under 60 characters, no clichés.\n2. A four-line summary that tells someone whether to listen.\n3. Timed chapters (one every 3 to 7 minutes), each named for what is inside.\n4. Three short verbatim quotes from the guest, without changing the meaning.\n5. A YouTube description (two lines) and a social description (one line).\n6. Keywords taken from the episode itself, not guessed.\nRules: no quote that is not in the transcript, and no exaggerated title."
},
{
  "id": "podcast-voiceover",
  "section": "podcast",
  "title_ar": "بريف تعليق صوتي (TTS)",
  "title_en": "Voiceover brief for TTS",
  "desc_ar": "يجهّز نص تعليق صوتي بوقفات ونبرة، مناسب لأداة تحويل النص لصوت.",
  "desc_en": "Prepares a voiceover script with pauses and tone for a text-to-speech tool.",
  "tags_ar": [
    "تعليق صوتي",
    "TTS",
    "بودكاست",
    "صوت"
  ],
  "tags_en": [
    "voiceover",
    "tts",
    "podcast",
    "audio"
  ],
  "ar": "محتاج نص تعليق صوتي لفيديو [الموضوع]، مدته [المدة]، بيتكلم بلهجة [مصرية / فصحى] بنبرة [ودودة / جدية / متحمسة].\nالمطلوب:\n1. النص مقسم لمقاطع قصيرة (سطر أو سطرين)، وكل مقطع جنبه توقيت تقريبي.\n2. علامات الأداء: [وقفة] بعد الجمل المهمة، و[تشديد] على الكلمات اللي محتاجة وزن، من غير رموز غريبة.\n3. نسخة من غير علامات، لو الأداة مش بتفهمها.\n4. كلمات ممنوعة أستبدلها قبل التوليد (أرقام طويلة، اختصارات إنجليزي، أسماء صعبة) وبدايلها.\n5. إزاي أختبر المقطع الأول بس، قبل ما أولّد الفيديو كله.\nقواعد: جمل قصيرة، ومفيش كلام بيلف ويدور، والشرح بالعربي.",
  "en": "I need a voiceover script for a [TOPIC] video, [LENGTH], spoken in [Egyptian / formal Arabic] with a [friendly / serious / excited] tone.\nProduce:\n1. The script split into short blocks (one or two lines), each with an approximate timecode.\n2. Performance marks: [pause] after key lines and [emphasis] on words that need weight, using no odd symbols.\n3. A clean version without marks, in case the tool cannot read them.\n4. Words to replace before generating (long numbers, English abbreviations, hard names) and their substitutes.\n5. How to test the first block only, before generating the whole video.\nRules: short sentences, no filler, explanation in Arabic."
}
);
