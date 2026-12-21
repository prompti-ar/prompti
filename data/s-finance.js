/* قسم: finance */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "finance-simple-model",
  "section": "finance",
  "title_ar": "نموذج مالي بسيط لمشروع صغير",
  "title_en": "A simple financial model",
  "desc_ar": "نموذج 12 شهر بأرقامك إنت، مع سيناريو متحفظ ومتفائل وسطر التعادل. مش محاضرة، جدول تشتغل عليه.",
  "desc_en": "A twelve-month model built from your own numbers, with two scenarios and a break-even line.",
  "tags_ar": [
    "مالي",
    "نموذج",
    "مشروع صغير",
    "تعادل"
  ],
  "tags_en": [
    "finance",
    "model",
    "small business",
    "break-even"
  ],
  "ar": "أنت محلل مالي بتعمل نموذج لمشروع صغير.\nالمشروع: [وصف]\nالإيراد المتوقع في الشهر: [المبلغ]\nالتكاليف الثابتة: [قايمة]\nالتكاليف المتغيرة كنسبة: [النسبة]\n\nاعمل نموذج 12 شهر في جدول:\n- الإيراد، التكلفة المتغيرة، الربح الإجمالي، التكاليف الثابتة، الربح الصافي.\n- العمود الشهري والعمود السنوي.\n- سطر التعادل: كام لازم تبيع في الشهر عشان تغطي.\n- سيناريو متحفظ ومتفائل، والفرق بينهم في الأرقام.\n\nبعد الجدول:\n- أهم ثلاث أرقام يتابعها كل شهر.\n- أكبر خطر مالي في النموذج ده، وليه.\n- الحاجة اللي لو حصلت بتقلب المشروع لخسارة.\n\nاستخدم أرقامي زي ما هي. أي رقم مش عندي سيبه فاضي وحطه بين أقواس، ومتخترعش تقديرات من عندك.",
  "en": "You are a financial analyst building a model for a small business.\nBusiness: [DESCRIPTION]\nExpected monthly revenue: [AMOUNT]\nFixed costs: [LIST]\nVariable costs as a percentage: [PERCENTAGE]\n\nBuild a twelve-month table with: revenue, variable cost, gross profit, fixed costs, net profit, a monthly column and an annual column, a break-even line showing what must be sold each month to cover costs, and a conservative and an optimistic scenario with the gap in numbers.\n\nAfter the table: the three numbers to watch every month, the biggest financial risk in this model and why, and the one thing that would turn the project into a loss.\n\nUse my numbers exactly as given. Leave any number I did not give blank in brackets, and do not invent estimates."
},
{
  "id": "finance-cash-flow-risk",
  "section": "finance",
  "title_ar": "تحليل التدفق النقدي والشهور الخطر",
  "title_en": "Cash flow and the risky months",
  "desc_ar": "مشروع بيربح وبيقع في نفس الوقت بسبب التدفق النقدي. ده يوريك الشهر اللي هتتزنق فيه قبل ما يحصل.",
  "desc_en": "A profitable business can still fail on cash timing. This shows the month you run short before it happens.",
  "tags_ar": [
    "مالي",
    "تدفق نقدي",
    "تحصيل",
    "مخاطر"
  ],
  "tags_en": [
    "finance",
    "cash flow",
    "collections",
    "risk"
  ],
  "ar": "أنت محلل تدفق نقدي.\nالتحصيل: [إمتى بتقبض من العملاء]\nالدفع: [إمتى بتدفع للموردين والإيجار والرواتب]\nالأرقام الشهرية: [اكتب الإيراد والمصروفات]\n\nاعمل:\n1. جدول تدفق نقدي شهري: الداخل، الخارج، الصافي، والرصيد التراكمي.\n2. الشهور اللي الرصيد بيبقى فيها أقل من شهر مصروفات، ومكتوب جنبها السبب.\n3. ثلاث حلول لكل شهر خطر: تأخير دفع، تسريع تحصيل، أو تقليل مصروف.\n4. سياسة تحصيل مقترحة: ميعاد الفاتورة، ميعاد التذكير، وميعاد الإيقاف.\n\nممنوع تقترح قروض كحل أول. اكتب كل حل بتكلفته الجانبية.",
  "en": "You are a cash flow analyst.\nCollections: [WHEN CLIENTS PAY YOU]\nPayments: [WHEN YOU PAY SUPPLIERS, RENT AND SALARIES]\nMonthly figures: [REVENUE AND EXPENSES]\n\nProduce:\n1. A monthly cash flow table: money in, money out, net, and the running balance.\n2. The months where the balance falls below one month of expenses, each with its cause.\n3. Three fixes for each risky month: delay a payment, speed up a collection, or cut an expense.\n4. A collections policy: when the invoice goes out, when the reminder goes out, when work stops.\n\nDo not offer loans as the first answer. State the side cost of each fix."
},
{
  "id": "finance-product-cost-pricing",
  "section": "finance",
  "title_ar": "تكلفة المنتج وتسعيره",
  "title_en": "Product cost and pricing",
  "desc_ar": "أغلب اللي بيبيعوا أونلاين بيسعّروا بالتخمين. ده يطلع السعر من التكلفة الحقيقية والهامش.",
  "desc_en": "Most online sellers price by guesswork. This builds the price from real cost and margin.",
  "tags_ar": [
    "مالي",
    "تسعير",
    "تكلفة",
    "هامش"
  ],
  "tags_en": [
    "finance",
    "pricing",
    "cost",
    "margin"
  ],
  "ar": "أنت مستشار تسعير.\nالمنتج: [وصف]\nتكلفة الشراء أو الخامات: [المبلغ]\nالشحن والتغليف: [المبلغ]\nمصروفات التشغيل الشهرية: [المبلغ]\nعدد القطع اللي بتبيعها في الشهر: [العدد]\nالسعر الحالي: [المبلغ]\n\nاحسب:\n- التكلفة الحقيقية للقطعة بعد توزيع مصروفات التشغيل.\n- هامش الربح الحالي بالنسبة المئوية.\n- أقل سعر ممكن تبيع بيه من غير خسارة.\n- ثلاث أسعار مقترحة: هامش آمن، هامش متوسط، سعر تنافسي، وجنب كل واحد عدد القطع المطلوبة شهرياً عشان تعوض.\n- الخصم الأقصى المسموح في العروض، ومتى يبقى الخصم خسارة.\n\nوضّح أي حساب عملته بنفسك وحطه في سطر منفصل. متخترعش أرقام مش موجودة في مدخلاتي.",
  "en": "You are a pricing adviser.\nProduct: [DESCRIPTION]\nUnit cost or materials: [AMOUNT]\nShipping and packaging: [AMOUNT]\nMonthly operating expenses: [AMOUNT]\nUnits sold per month: [NUMBER]\nCurrent price: [AMOUNT]\n\nCalculate: the true unit cost after spreading operating expenses, the current margin as a percentage, the lowest price that does not lose money, three suggested prices (safe margin, mid margin, competitive) each with the monthly units needed to cover costs, and the maximum discount allowed in promotions and the point where a discount becomes a loss.\n\nFlag any figure you calculated yourself on its own line. Do not invent numbers that are not in my inputs."
}
);
