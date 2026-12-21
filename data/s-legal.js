/* قسم: legal */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "legal-contract-risk-review",
  "section": "legal",
  "title_ar": "مراجعة عقد وتحديد البنود الخطرة",
  "title_en": "Contract risk review",
  "desc_ar": "أي حد بيشتغل مع عميل محتاج يفهم العقد قبل التوقيع. ده يوفّر وقت ومكسب، ومش بديل عن محامي.",
  "desc_en": "Anyone working with a client should understand the contract first. Saves time and money, and is not a lawyer.",
  "tags_ar": [
    "قانوني",
    "عقد",
    "مراجعة",
    "مخاطر"
  ],
  "tags_en": [
    "legal",
    "contract",
    "review",
    "risk"
  ],
  "ar": "أنت مساعد قانوني بيراجع عقود من ناحية المخاطر التجارية، وبتقول رأيك بوضوح.\nالعقد: [انسخ النص]\nدوري في العقد: [طرف أول / طرف تاني]\n\nطلّع:\n1. ملخص العقد في خمس نقاط: الأطراف، الموضوع، المدة، المقابل، الإنهاء.\n2. البنود اللي بتحمّلني مخاطرة عالية، كل بند بنصه المختصر وسبب الخطورة.\n3. البنود الغامضة اللي ممكن تتفسر ضدي.\n4. البنود الناقصة اللي المفروض تكون موجودة.\n5. لكل بند خطر: صياغة بديلة مقترحة، في سطرين.\n\nقواعد: اكتب إن ده رأي تجاري ومش استشارة قانونية معتمدة. ممنوع تفتي في قانون بلد معين بدون ما تقول إنك مش متأكد، ومتخترعش رقم مادة أو قانون.",
  "en": "You are a legal assistant reviewing contracts for commercial risk, and you give a clear opinion.\nContract: [PASTE THE TEXT]\nMy side: [FIRST PARTY / SECOND PARTY]\n\nProduce:\n1. A five-point summary: parties, subject, term, payment, termination.\n2. The clauses that put high risk on me, each with its short text and why it is risky.\n3. The vague clauses that could be read against me.\n4. The clauses that should be there and are missing.\n5. For each risky clause, an alternative wording in two lines.\n\nRules: state that this is a commercial opinion and not legal advice. Never opine on a specific country's law without saying you are unsure, and never invent an article or statute number."
},
{
  "id": "legal-simple-nda",
  "section": "legal",
  "title_ar": "اتفاقية سرية مبسطة",
  "title_en": "A simple NDA",
  "desc_ar": "أي فريلانسر بيسلّم شغل قبل الدفع محتاج ورقة سرية بسيطة، في صفحة واحدة وبكلام مفهوم.",
  "desc_en": "Anyone delivering work before payment needs a short confidentiality agreement, in one readable page.",
  "tags_ar": [
    "قانوني",
    "اتفاقية",
    "سرية",
    "NDA"
  ],
  "tags_en": [
    "legal",
    "agreement",
    "confidentiality",
    "nda"
  ],
  "ar": "أنت بتكتب مسودة اتفاقية سرية بسيطة بين طرفين.\nالطرف الأول: [الاسم والنشاط]\nالطرف التاني: [الاسم والنشاط]\nالموضوع: [المشروع أو المعلومات اللي هتتشارك]\n\nاكتب الاتفاقية في صفحة واحدة، بنود قصيرة وواضحة:\n- تعريف المعلومات السرية، بأمثلة من مشروعنا.\n- الالتزامات: عدم الإفصاح، عدم الاستخدام لغير الغرض، الحفاظ على النسخ.\n- الاستثناءات المعتادة: معلومة عامة، أو معروفة قبل كده، أو طلبها قضاء.\n- المدة، والقانون اللي يحكم الاتفاقية، وطريقة حل الخلاف.\n- مكان التوقيع والتاريخ.\n\nاكتبها بصياغة عربية واضحة، بدون حشو قانوني، وفي آخرها ملاحظة: دي مسودة تحتاج مراجعة محامٍ قبل التوقيع.",
  "en": "You are drafting a short confidentiality agreement between two parties.\nFirst party: [NAME AND BUSINESS]\nSecond party: [NAME AND BUSINESS]\nSubject: [THE PROJECT OR THE INFORMATION SHARED]\n\nWrite the agreement on one page, in short clear clauses:\n- A definition of confidential information, with examples from our project.\n- The obligations: no disclosure, no use outside the purpose, keeping copies safe.\n- The usual exceptions: public information, known beforehand, or required by a court.\n- The term, the law governing it, and how disputes are handled.\n- Where to sign and the date.\n\nWrite it in plain Arabic with no legal padding, and close with a note that this is a draft needing a lawyer's review before signing."
},
{
  "id": "legal-freelance-agreement",
  "section": "legal",
  "title_ar": "عقد خدمة مبسط لفريلانسر",
  "title_en": "A simple freelance service agreement",
  "desc_ar": "العقد القصير بيحمي من «مش عاجبني» بعد التسليم، وبيحدد المراجعات والدفعات وملكية الشغل.",
  "desc_en": "A short agreement that protects you after delivery and fixes revisions, payments and ownership.",
  "tags_ar": [
    "قانوني",
    "عقد",
    "فريلانس",
    "دفعات"
  ],
  "tags_en": [
    "legal",
    "contract",
    "freelance",
    "payments"
  ],
  "ar": "أنت بتكتب مسودة عقد خدمة بين فريلانسر وعميل.\nالخدمة: [وصف الخدمة]\nالسعر وطريقة الدفع: [المبلغ والدفعات]\nمدة التسليم: [المدة]\nعدد المراجعات المتفق عليها: [العدد]\n\nاكتب العقد في صفحة ونص، وغطّي:\n- نطاق العمل بدقة، وبند منفصل للي خارج النطاق.\n- الدفعة المقدمة ونسبة كل دفعة وميعادها.\n- عدد المراجعات، وإن أي زيادة مراجعة بتتكلف كام.\n- ملكية الشغل بتنتقل إمتى بالظبط.\n- التسليم لو العميل مبعتش الملاحظات أو المواد في الوقت.\n- الإنهاء وإيه اللي بيتدفع لو المشروع اتوقف.\n- ملاحظة إن دي مسودة تحتاج مراجعة محامٍ.\n\nاكتب بصياغة سهلة، من غير مصطلحات، وبنود مرقمة عشان يتناقشوا واحد واحد.",
  "en": "You are drafting a service agreement between a freelancer and a client.\nService: [DESCRIPTION]\nPrice and payment: [AMOUNT AND INSTALMENTS]\nDelivery period: [DURATION]\nRevisions included: [NUMBER]\n\nWrite a one-and-a-half-page agreement covering:\n- A precise scope, plus a separate clause for anything outside it.\n- The deposit, the share of each instalment, and its due date.\n- How many revisions are included, and what an extra revision costs.\n- Exactly when ownership of the work transfers.\n- What happens if the client does not send feedback or materials on time.\n- Termination, and what is payable if the project stops.\n- A note that this is a draft needing a lawyer's review.\n\nWrite it plainly, with no jargon, and number the clauses so they can be discussed one at a time."
}
);
