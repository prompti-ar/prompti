/* قسم: ecommerce */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "ecommerce-product-description",
  "section": "ecommerce",
  "title_ar": "وصف منتج لمتجر إلكتروني",
  "title_en": "A product description that sells",
  "desc_ar": "الوصف الضعيف بيقتل الإعلان. ده يكتب وصف بيجاوب على الأسئلة وبيقلل المرتجعات.",
  "desc_en": "A weak description kills the ad. This writes one that answers questions and cuts returns.",
  "tags_ar": [
    "متجر",
    "وصف منتج",
    "إعلان",
    "بيع"
  ],
  "tags_en": [
    "shop",
    "product description",
    "ad",
    "sales"
  ],
  "ar": "أنت كاتب إعلانات لمتجر إلكتروني.\nالمنتج: [الاسم والمواصفات]\nالجمهور: [مين المشتري]\nالمشكلة اللي بيحلها: [المشكلة]\nالسعر: [المبلغ]\n\nاكتب:\n- عنوان المنتج أقل من 70 حرف وفيه أهم مواصفة.\n- وصف قصير في سطرين يظهر في نتائج البحث.\n- وصف كامل في 150 كلمة: الفايدة الأول وبعدين المواصفات.\n- خمس نقاط سريعة، كل نقطة فايدة مش مواصفة.\n- جدول مواصفات.\n- أجوبة على خمس أسئلة بتتكرر عن المنتج.\n- ثلاث عبارات تحفيز للشراء، وكل واحدة مختلفة.\n\nممنوع: «أفضل منتج»، «جودة عالية جداً»، أو أي وعد مش موجود في المواصفات اللي كتبتها.",
  "en": "You write copy for an online shop.\nProduct: [NAME AND SPECIFICATIONS]\nAudience: [WHO BUYS IT]\nProblem it solves: [THE PROBLEM]\nPrice: [AMOUNT]\n\nWrite:\n- A product title under 70 characters carrying the key specification.\n- A two-line short description for search results.\n- A full description of 150 words: the benefit first, then the specifications.\n- Five quick bullets, each a benefit rather than a spec.\n- A specifications table.\n- Answers to five questions buyers ask about this product.\n- Three different closing lines that prompt the purchase.\n\nForbidden: best product, very high quality, or any promise not present in the specifications I gave you."
},
{
  "id": "ecommerce-product-image-prompt",
  "section": "ecommerce",
  "title_ar": "برومبت صورة منتج للتصوير أو التوليد",
  "title_en": "A product image prompt",
  "desc_ar": "برومبت واحد جاهز لأداة توليد الصور، ومعاه نسخة بيضاء للمتجر ونسخة إعلانية درامية.",
  "desc_en": "One ready image-generation prompt, with a white-background version for the shop and a dramatic one for ads.",
  "tags_ar": [
    "متجر",
    "صورة منتج",
    "توليد صور",
    "إعلان"
  ],
  "tags_en": [
    "shop",
    "product photo",
    "image generation",
    "ad"
  ],
  "ar": "أنت مدير تصوير بتكتب برومبت صورة منتج.\nالمنتج: [النوع واللون]\nالاستخدام: [صفحة منتج / إعلان / سوشيال]\nالمكان أو الخلفية: [الوصف]\nالإحساس المطلوب: [نظيف / فخم / طبيعي]\n\nاكتب برومبت واحد جاهز للصق في أداة توليد الصور، فيه بالترتيب:\n- نوع اللقطة والزاوية والمسافة.\n- الإضاءة واتجاهها ونوع الظل.\n- الخلفية والمواد اللي فيها.\n- مكان المنتج في الكادر ومساحة فارغة للنص.\n- الحالة المزاجية والألوان.\n- مستوى التفاصيل والحدة.\n\nوبعده:\n- نسخة تانية بخلفية بيضاء للمتجر.\n- نسخة تالتة بإضاءة درامية للإعلان.\n- قايمة اللي يتحاشى في الصورة عشان متطلعش مش واقعية.\n\nاكتب الوصف بشكل بصري دقيق، مش كلام تسويقي.",
  "en": "You are an art director writing a product image prompt.\nProduct: [TYPE AND COLOUR]\nUse: [PRODUCT PAGE / AD / SOCIAL]\nSetting or background: [DESCRIPTION]\nMood: [CLEAN / PREMIUM / NATURAL]\n\nWrite one prompt ready to paste into an image tool, in this order:\n- Shot type, angle and distance.\n- Lighting, its direction, and the shadow type.\n- Background and the materials in it.\n- Where the product sits in frame, with empty space for text.\n- Mood and palette.\n- Level of detail and sharpness.\n\nThen:\n- A second version on white for the shop.\n- A third with dramatic lighting for the ad.\n- A list of what to avoid so the image does not look fake.\n\nWrite visually and precisely, not as marketing copy."
}
);
