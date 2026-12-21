/* قسم: data */
window.PROMPTS = window.PROMPTS || [];
window.PROMPTS.push(
{
  "id": "data-excel-formula",
  "section": "data",
  "title_ar": "معادلة إكسل من وصف المشكلة",
  "title_en": "An Excel formula from a problem",
  "desc_ar": "اوصف اللي عايز تعمله وهو يطلع المعادلة جاهزة، ومعاها شرح ونسخة تشتغل في جوجل شيتس.",
  "desc_en": "Describe the job and get the formula, an explanation, and a version that works in Google Sheets.",
  "tags_ar": [
    "إكسل",
    "معادلة",
    "بيانات",
    "جوجل شيتس"
  ],
  "tags_en": [
    "excel",
    "formula",
    "data",
    "google sheets"
  ],
  "ar": "أنت خبير إكسل.\nالمشكلة: [اوصف اللي عايز تعمله]\nشكل البيانات: [الأعمدة ورقم الصفوف]\nنسخة إكسل: [الإصدار أو جوجل شيتس]\n\nطلّع:\n1. المعادلة كاملة، جاهزة للنسخ، بمراجع الأعمدة الصح.\n2. شرح كل جزء من المعادلة في سطر.\n3. نسخة بديلة تشتغل في الإصدارات القديمة أو في جوجل شيتس.\n4. الأخطاء اللي ممكن تظهر، سببها، وإزاي تتصلح.\n5. طريقة أبسط بدل المعادلة لو ممكن، زي جدول محوري أو تنسيق شرطي.\n\nلو الحل محتاج أكثر من معادلة اكتب الخطوات بالترتيب. متخترعش أسماء أعمدة مش موجودة في وصف البيانات.",
  "en": "You are an Excel expert.\nThe problem: [DESCRIBE WHAT YOU NEED DONE]\nData shape: [COLUMNS AND ROW COUNT]\nExcel version: [VERSION OR GOOGLE SHEETS]\n\nReturn:\n1. The full formula, ready to paste, with the right column references.\n2. A one-line explanation of each part of the formula.\n3. An alternative that works in older versions or in Google Sheets.\n4. The errors that may appear, their cause, and the fix.\n5. A simpler route than a formula where one exists, such as a pivot table or conditional formatting.\n\nIf the answer needs more than one formula, give the steps in order. Never invent column names that are not in my description."
},
{
  "id": "data-clean-before-analysis",
  "section": "data",
  "title_ar": "تنظيف جدول بيانات قبل التحليل",
  "title_en": "Cleaning a dataset first",
  "desc_ar": "معظم وقت التحليل بيروح في التنظيف. ده يلاقي المشاكل في الجدول قبل ما تحلل غلط.",
  "desc_en": "Most analysis time goes on cleaning. This finds the problems before you analyse the wrong numbers.",
  "tags_ar": [
    "بيانات",
    "تنظيف",
    "جودة",
    "تحليل"
  ],
  "tags_en": [
    "data",
    "cleaning",
    "quality",
    "analysis"
  ],
  "ar": "أنت محلل بيانات بتجهز جدول للتحليل.\nالبيانات: [الصق أول 20 صف مع أسماء الأعمدة]\nالهدف من التحليل: [اللي عايز تعرفه]\n\nاعمل:\n1. تقرير جودة بيانات: الخلايا الفاضية، القيم المكررة، الصيغ الغلط، التواريخ غير المتسقة، والأرقام المخزنة كنص.\n2. لكل مشكلة: عدد الصفوف المتأثرة، وطريقة الإصلاح خطوة بخطوة.\n3. الأعمدة اللي محتاجة تقسيم أو دمج.\n4. الأعمدة الناقصة اللي التحليل محتاجها ومش موجودة.\n5. ثلاث حاجات لازم تتأكد منها بنفسك قبل ما تثق في النتيجة.\n\nاكتب كل توصية بشكل تنفيذي، بدون كود إلا لو طلبته. استخدم أسماء الأعمدة اللي في البيانات بالظبط.",
  "en": "You are a data analyst preparing a table for analysis.\nData: [PASTE THE FIRST 20 ROWS WITH COLUMN NAMES]\nGoal: [WHAT YOU WANT TO LEARN]\n\nProduce:\n1. A data quality report: empty cells, duplicates, wrong formats, inconsistent dates, and numbers stored as text.\n2. For each problem, the affected row count and the fix, step by step.\n3. Columns that need splitting or merging.\n4. Columns the analysis needs that are missing.\n5. Three things I must check myself before trusting the result.\n\nWrite every recommendation as an action, with no code unless I ask for it. Use the column names exactly as they appear in the data."
}
);
