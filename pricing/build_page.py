#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني صفحة الخدمة المدفوعة (/pricing/) مع الحفاظ على الهيدر والفوتر بتاع الموقع."""
import re

PATH = "/workspace/repo/pricing/index.html"
SITE = "https://prompti.pages.dev"

src = open(PATH, encoding="utf-8").read()

header_block = re.search(r'<header class="site-header">.*?</header>', src, re.S).group(0)
footer_block = src[src.index('<footer class="site-footer">'):]

TITLE = "برومبت مخصص لشغلك — من ١٤٩ جنيه وتسليم ٢٤ ساعة | برومبتي"
DESC = ("برومبت مكتوب لشغلك إنت، مش منشور في المكتبة. تلات باقات: ١٤٩ و٢٤٩ و٣٥٠ جنيه، "
        "تسليم ٢٤ ساعة من تأكيد الطلب ووصول الدفع، والدفع فودافون كاش بعد ما توافق على السعر.")

CTA = "اطلب برومبتك المخصوص"
CTA_HREF = "../?type=custom#request"

head = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#16130F">
<title>{TITLE}</title>
<meta name="description" content="{DESC}">
<link rel="canonical" href="{SITE}/pricing/">
<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="برومبتي">
<meta property="og:locale" content="ar_EG">
<meta property="og:url" content="{SITE}/pricing/">
<meta property="og:title" content="{TITLE}">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="{SITE}/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{TITLE}">
<meta name="twitter:description" content="{DESC}">
<meta name="twitter:image" content="{SITE}/assets/og-image.png">
<link rel="stylesheet" href="../assets/fonts.css">
<link rel="stylesheet" href="../assets/tokens.css">
<link rel="stylesheet" href="../assets/styles.css">
<link rel="stylesheet" href="../assets/pages.css">
<link rel="stylesheet" href="../assets/reviews.css">
<link rel="stylesheet" href="pricing.css">
<link rel="stylesheet" href="../assets/rating.css">
<script type="application/ld+json">{{"@context":"https://schema.org","@type":"Service","name":"برومبت مخصص لشغلك","serviceType":"كتابة برومبت مخصص","description":"برومبت مكتوب على مقاس شغل العميل، عربي وإنجليزي، ومش بيتنشر في المكتبة. تسليم ٢٤ ساعة من تأكيد الطلب.","provider":{{"@type":"Organization","name":"برومبتي","url":"{SITE}/"}},"areaServed":"EG","offers":[{{"@type":"Offer","name":"الأساسية","price":"149","priceCurrency":"EGP","url":"{SITE}/pricing/"}},{{"@type":"Offer","name":"الكاملة","price":"249","priceCurrency":"EGP","url":"{SITE}/pricing/"}},{{"@type":"Offer","name":"المرافقة","price":"350","priceCurrency":"EGP","url":"{SITE}/pricing/"}}]}}</script>
</head>
<body>
<div class="bg"><div class="bg-glow bg-glow-a"></div><div class="bg-glow bg-glow-b"></div><div class="bg-grid"></div></div>
{header_block}
"""

PLAN_1 = """
      <article class="plan">
        <h3 class="plan-name">الباقة الأساسية</h3>
        <p class="plan-price">١٤٩ <small>جنيه</small></p>
        <p class="plan-diff">برومبت واحد مكتوب لشغلك، وتعديل واحد مجاني بعد التسليم.</p>
        <ul class="plan-list">
          <li>برومبت واحد مكتوب من الأول لاحتياجك</li>
          <li>شرح قصير إزاي تستخدمه</li>
          <li>النسخة العربية والإنجليزية</li>
          <li>تعديل واحد مجاني</li>
        </ul>
        <p class="plan-meta">تسليم ٢٤ ساعة من تأكيد الطلب</p>
      </article>"""

PLAN_2 = """
      <article class="plan is-mid">
        <h3 class="plan-name">الباقة الكاملة</h3>
        <p class="plan-price">٢٤٩ <small>جنيه</small></p>
        <p class="plan-diff">نفس البرومبت، ومعاه دليل استخدام خطوة بخطوة و٣ تعديلات.</p>
        <ul class="plan-list">
          <li>كل اللي في الباقة الأساسية</li>
          <li>دليل استخدام خطوة بخطوة: فين تحطه وإيه اللي تعدّله</li>
          <li>٣ تعديلات مجانية</li>
        </ul>
        <p class="plan-meta">تسليم ٢٤ ساعة من تأكيد الطلب</p>
      </article>"""

PLAN_3 = """
      <article class="plan">
        <h3 class="plan-name">باقة المرافقة</h3>
        <p class="plan-price">٣٥٠ <small>جنيه</small></p>
        <p class="plan-diff">كل اللي في الكاملة، وتعديلات لحد ما تقول تمّام على النتيجة.</p>
        <ul class="plan-list">
          <li>كل اللي في الباقة الكاملة</li>
          <li>تعديلات مجانية لحد ما النسخة تطلع زي ما تحتاج</li>
        </ul>
        <p class="plan-meta">تسليم ٢٤ ساعة من تأكيد الطلب</p>
      </article>"""

main = f"""<main class="page">
  <div class="wrap">
    <nav class="crumbs" aria-label="مسار التنقل"><a href="../">الرئيسية</a><span>/</span><span>برومبت مخصوص</span></nav>

    <header class="svc-hero">
      <span class="svc-tag">خدمة مدفوعة</span>
      <h1 class="page-title">برومبت مخصص لشغلك</h1>
      <p class="page-lede">لو مفيش في المكتبة برومبت بيعمل اللي إنت محتاجه بالظبط، اكتبهولك من الأول: على مقاس شغلك، بمصطلحاتك، وبالطريقة اللي بتشتغل بيها. البرومبت المخصوص مش بيتنشر في المكتبة، وبيبقى لك لوحدك.</p>
      <p class="svc-price"><b>من ١٤٩ جنيه</b><span>·</span><b>تسليم ٢٤ ساعة</b><span>من تأكيد الطلب ووصول الدفع</span></p>
      <div class="svc-act">
        <a class="svc-cta" href="{CTA_HREF}">{CTA}</a>
        <span class="svc-act-note">مفيش دفع قبل ما توافق على السعر النهائي.</span>
      </div>
    </header>

    <section class="svc-block" aria-labelledby="plans-h">
      <h2 class="svc-h2" id="plans-h">الباقات</h2>
      <p class="svc-lede">تلات باقات، والفرق بينهم في عدد التعديلات والدليل اللي بيجي مع البرومبت. تختار باقتك وقت تأكيد الطلب.</p>
      <div class="plans">{PLAN_1}{PLAN_2}{PLAN_3}
      </div>
    </section>

    <section class="svc-block" aria-labelledby="get-h">
      <h2 class="svc-h2" id="get-h">اللي بتاخده بالظبط</h2>
      <div class="svc-facts">
        <div>
          <h3>برومبت لشغلك إنت</h3>
          <p>مكتوب على حالة شغلك، مش نسخة من برومبت في المكتبة، ومش بيتنشر لحد تاني.</p>
        </div>
        <div>
          <h3>عربي وإنجليزي</h3>
          <p>بتاخد النسختين مع بعض، تختار اللي يناسب الأداة اللي بتشتغل عليها.</p>
        </div>
        <div>
          <h3>تسليم ٢٤ ساعة</h3>
          <p>من تأكيد الطلب ووصول الدفع، بيوصلك على إيميلك.</p>
        </div>
        <div>
          <h3>إنت اللي تقول تمّام</h3>
          <p>التعديلات بتخلص لما تقول النسخة وصلت للي محتاجه، مش لما أنا أقرر.</p>
        </div>
      </div>
    </section>

    <section class="svc-block" aria-labelledby="steps-h">
      <h2 class="svc-h2" id="steps-h">الطلب في ٣ خطوات</h2>
      <div class="step">
        <div class="step-head"><span class="step-num">1</span><h2>ابعت طلبك</h2></div>
        <p class="step-why">من فورم الطلب اختار «برومبت مخصوص»، واكتب شغلك ومحتاج البرومبت يعمل إيه، وأي تفاصيل تساعد: الجمهور، الأسلوب، أمثلة، والأداة اللي هتستخدمها. سيب إيميلك، لأنه إجباري في الطلب المدفوع.</p>
      </div>
      <div class="step">
        <div class="step-head"><span class="step-num">2</span><h2>تأكيد السعر والدفع</h2></div>
        <p class="step-why">أرد عليك على الإيميل بتأكيد الباقة والسعر النهائي. بعد موافقتك بس تدفع <b>فودافون كاش</b>، وبعد ما الدفع يوصل بيبدأ الشغل.</p>
      </div>
      <div class="step">
        <div class="step-head"><span class="step-num">3</span><h2>التسليم والتعديلات</h2></div>
        <p class="step-why">بيوصلك البرومبت (والدليل لو باقتك فيها) على إيميلك في ٢٤ ساعة، وبعدها التعديلات اللي في باقتك لحد ما تقول تمّام.</p>
      </div>
    </section>

    <section class="svc-block" aria-labelledby="proof-h">
      <h2 class="svc-h2" id="proof-h">تقييمات العملاء</h2>
      <div data-rating data-title="قيّم الخدمة"></div>
      <div class="proof-empty" id="proofEmpty" style="margin-top:16px">
        <b>لسه مفيش تقييمات منشورة.</b> الخدمة جديدة، ومش هنكتب أرقام ولا آراء من عندنا.
        أول ما أول عميل يستلم شغله ويبعت تقييمه، هيظهر هنا بنصه زي ما كتبه.
        <br>لو إنت استلمت برومبت قبل كده، تقدر تحط تقييمك من <a href="../review/">صفحة التقييم</a>.
      </div>
      <div id="reviewsSection" hidden>
        <div id="reviewsBox"></div>
      </div>
    </section>

    <div class="callout">
      <h2>قبل ما تطلب</h2>
      <ul>
        <li>الطلب المخصوص مش بيتنشر في المكتبة، وبيبقى لك إنت.</li>
        <li>لو طلبك بسيط وممكن يتحط في المكتبة، هقولك اطلبه مجاني، ومش هتستنى تدفع حاجة.</li>
        <li>لو طلبك أكبر من الباقات (مشروع كامل أو عشرات البرومبتات) هقولك السعر قبل ما نبدأ، وإنت اللي تقرر.</li>
        <li>الأسعار بالجنيه المصري.</li>
      </ul>
    </div>

    <div class="callout">
      <h2>لسه عندك سؤال؟</h2>
      <p style="margin:0 0 10px;color:var(--muted);font-size:14px;line-height:1.95">اكتب سؤالك في نفس الفورم من غير ما تدفع، وهرد عليك. ولو عايز تشوف الشغل الأول، المكتبة فيها برومبتات مجانية تقدر تنسخها دلوقتي.</p>
      <ul class="related">
        <li><a href="../">المكتبة المجانية</a></li>
        <li><a href="../terms/">شروط الاستخدام</a></li>
        <li><a href="../privacy/">سياسة الخصوصية</a></li>
      </ul>
      <div class="svc-act" style="margin-top:18px">
        <a class="svc-cta" href="{CTA_HREF}">{CTA}</a>
        <span class="svc-act-note">بيوّدي على نفس فورم الطلب اللي فوق.</span>
      </div>
    </div>

    <p class="updated">آخر تحديث: ٢١ ديسمبر ٢٠٢٦.</p>
  </div>
<script src="../assets/reviews.js" defer></script>
<script src="../assets/rating.js" defer></script>
</main>
"""

doc = head + main + footer_block
open(PATH, "w", encoding="utf-8").write(doc)
print("written", len(doc))
