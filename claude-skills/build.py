#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني صفحات قسم «مهارات كلود» من ملفات SKILL.md."""
import html
import json
import os
import re
import zipfile

BASE = os.path.dirname(os.path.abspath(__file__))
SITE = "https://prompti.pages.dev"
URL = SITE + "/claude-skills/"
TODAY = "2026-12-21"

GROUPS = [
    ("work", "شغل ومكتب", "حاجات بتتكرر كل أسبوع في الشغل، من الإيميل لحد مراجعة الأداء."),
    ("content", "محتوى وكتابة", "سكريبتات وكابشنات ومقالات، مكتوبة بصياغة تنشر مش تتقرا."),
    ("data", "بيانات وقرارات", "أرقام وعقود ومنافسين، تتقرا وتطلع منها قرار."),
    ("study", "دراسة وتعلّم", "دروس ومراجعة ولغات، بخطة على قد الوقت الحقيقي."),
    ("code", "برمجة", "مراجعة كود وتتبع أخطاء وتوثيق، قبل ما الكود يطلع للسيرفر."),
    ("life", "حياة ومصاريف", "ميزانية وشكوى وسفرة، الحاجات اللي محدش بيعملها لوحده."),
]

SKILLS = [
    # slug, title, one-liner, group
    ("interview-prep", "تحضير مقابلة عمل", "أسئلة متوقعة وإجابات من خبرتك الحقيقية، وأسئلة إنت تسألها للشركة.", "work"),
    ("cv-writer", "سيرة ذاتية تعدّي فلتر ATS", "CV مرتب بكلمات الوظيفة، من غير أي خبرة أو شهادة مخترعة.", "work"),
    ("formal-email", "إيميل رسمي", "طلب أو متابعة أو اعتذار أو شكوى، بنبرة على قد الجهة اللي بتبعتلها.", "work"),
    ("meeting-decisions", "من الاجتماع لقرارات", "ملاحظات الاجتماع تتحول لقرارات ومهام بأسماء ومواعيد، والناقص مكتوب إنه ناقص.", "work"),
    ("proposal-writer", "عرض سعر", "نطاق شغل واضح وسعر وشروط، وقايمة باللي مش داخل في العرض.", "work"),
    ("presentation-maker", "بريزنتيشن", "هيكل الشرائح ونص كل شريحة، واللي هتقوله شفهي جنب كل واحدة.", "work"),
    ("weekly-planner", "خطة الأسبوع", "مهامك مرتّبة بالأولوية وموزّعة على وقتك الحقيقي مش على يوم مثالي.", "work"),
    ("performance-review", "تقرير إنجاز وتقييم ذاتي", "شغلك في الشهر مكتوب بأرقام ونتايج، جاهز لمراجعة الأداء أو طلب زيادة.", "work"),

    ("youtube-script", "سكريبت يوتيوب", "هوك ومتن وقفلة، بتوقيتات وملاحظات تصوير، بالعامية اللي بتتقال.", "content"),
    ("content-plan", "خطة محتوى شهر", "٣٠ يوم أفكار ومواعيد نشر، وهدف مكتوب لكل بوست.", "content"),
    ("product-description", "وصف منتج", "عنوان ووصف يبيع، ونقاط سريعة، ورد على اعتراضات المشتري.", "content"),
    ("social-captions", "كابشنات سوشيال", "تلات نسخ لكل منصة، بالطول والنبرة اللي تناسبها.", "content"),
    ("blog-article", "مقال مدونة", "مقال بعناوين فرعية ووصف ميتا، مبني على مصادر مش على كلام مرسل.", "content"),
    ("long-doc-summary", "تلخيص ملف طويل", "ملف كبير يتحول لملخص وأرقام والتزامات وفجوات، مع الصفحات اللي تقراها بنفسك.", "content"),

    ("excel-analysis", "تحليل بيانات إكسل", "أرقام ونماذج وتوصيات من الشيت، وطريقة حساب كل رقم جنبه.", "data"),
    ("contract-review", "مراجعة عقد", "بنود الخطر بلغة بسيطة وصياغة بديلة، والبنود اللي ناقصة في العقد.", "data"),
    ("competitor-scan", "تحليل منافسين", "أسعار وعروض ونقاط ضعف، والفراغ اللي تقدر تدخله في السوق.", "data"),

    ("lesson-plan", "تحضير درس", "أهداف وشرح وتدريب وتقييم، في وقت الحصة الحقيقي.", "study"),
    ("language-learning", "تعلّم لغة", "خطة أربع أسابيع بتمارين يومية ومعيار تقدم واضح.", "study"),
    ("book-summary", "ملخص كتاب", "الفكرة المركزية وسبع أفكار عملية تنفّذها الأسبوع ده.", "study"),
    ("exam-prep", "مراجعة قبل امتحان", "خطة مذاكرة على قد الوقت المتاح، وأسئلة تدريب من المنهج.", "study"),

    ("code-review", "مراجعة كود", "أخطاء وأمان وأداء مرتّبين بالأهمية، مع الكود البديل جاهز.", "code"),
    ("debug-helper", "تتبع خطأ في كود", "سبب الخطأ بخطوات تتأكد منها، بدل ما تخمّن وتعدّل.", "code"),
    ("readme-writer", "توثيق مشروع", "README يخلي أي حد يشغّل مشروعك من غير ما يسألك.", "code"),

    ("budget-planner", "ميزانية شهر", "فلوسك تتحسب صح، وتخفيضات واقعية بالمبلغ، وخطة سداد.", "life"),
    ("complaint-letter", "شكوى رسمية", "وقائع بالأرقام وطلب واضح، بنبرة هادية وحازمة.", "life"),
    ("travel-plan", "خطة سفر", "أيام مرتّبة جغرافياً، وميزانية تقديرية، وليستة اللي تحجزه قبل السفر.", "life"),
]

NAV = [
    ("", "المكتبة"),
    ("tasks/", "مهام جاهزة"),
    ("tools/", "أدوات"),
    ("ai-tools/", "أدوات الذكاء الاصطناعي"),
    ("image-tools/", "أدوات الصور"),
    ("instinct/", "برومبتات إنستكت"),
    ("claude-skills/", "مهارات كلود"),
    ("youtube/", "قناة يوتيوب"),
    ("courses/", "كورسات مجانية"),
    ("content-guide/", "دليل المحتوى"),
    ("courses/programming-security/", "برمجة وأمن"),
    ("income/", "إزاي تزود دخلك"),
]


def ar(n):
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))


def esc(t):
    return html.escape(t, quote=False)


def head(title, desc, canonical, prefix, extra=""):
    return f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#080B10">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canonical}">
<link rel="icon" href="{prefix}assets/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="article">
<meta property="og:site_name" content="برومبتي">
<meta property="og:locale" content="ar_EG">
<meta property="og:url" content="{canonical}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE}/assets/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{SITE}/assets/og-image.png">
<link rel="stylesheet" href="{prefix}assets/fonts.css">
<link rel="stylesheet" href="{prefix}assets/tokens.css">
<link rel="stylesheet" href="{prefix}assets/styles.css">
<link rel="stylesheet" href="{prefix}assets/pages.css">
<link rel="stylesheet" href="{prefix}claude-skills/skills.css">
{extra}</head>"""


def header(prefix, active):
    links = []
    for href, label in NAV:
        cls = ' class="is-active"' if href == active else ""
        links.append(f'      <a href="{prefix}{href}"{cls}>{label}</a>')
    nav = "\n".join(links)
    return f"""<body>
<div class="bg"><div class="bg-glow bg-glow-a"></div><div class="bg-glow bg-glow-b"></div><div class="bg-grid"></div></div>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="{prefix}" aria-label="برومبتي — الصفحة الرئيسية">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h4.2c.8 0 1.6.3 2.2.9l.6.6c.6.6 1.4.9 2.2.9h2.8A2.5 2.5 0 0 1 21 9.9v7.6A2.5 2.5 0 0 1 18.5 20h-12A2.5 2.5 0 0 1 4 17.5v-10Z"/><path d="M8.5 13.5h7M8.5 16h4"/></svg></span>
      <span class="brand-name">برومبتي</span>
    </a>
    <nav class="top-nav" aria-label="أقسام الموقع">
{nav}
    </nav>
  </div>
</header>"""


def footer(prefix):
    return f"""<footer class="site-footer">
  <div class="wrap footer-inner">
    <span class="footer-brand">برومبتي</span>
    <span class="footer-note">برومبتات عربية مجانية للنسخ</span>
    <span class="footer-links">
      <a class="footer-link" href="https://t.me/prompti_ar" target="_blank" rel="noopener">قناة تليجرام</a>
      <a class="footer-link" href="https://t.me/prompti_ar_bot" target="_blank" rel="noopener">بوت تليجرام</a>
      <a class="footer-link" href="{prefix}claude-skills/">مهارات كلود</a>
      <a class="footer-link" href="{prefix}instinct/">برومبتات إنستكت</a>
      <a class="footer-link" href="{prefix}youtube/">قناة يوتيوب</a>
      <a class="footer-link" href="{prefix}income/">إزاي تزود دخلك</a>
      <a class="footer-link" href="{prefix}privacy/">سياسة الخصوصية</a>
      <a class="footer-link" href="{prefix}terms/">شروط الاستخدام</a>
    </span>
  </div>
  <div class="wrap footer-legal"><p class="footer-copy">© 2026 برومبتي — جميع الحقوق محفوظة. المحتوى ممنوع نقله أو إعادة نشره بدون إذن.</p></div>
</footer>
<script src="{prefix}claude-skills/skills.js" defer></script>
</body>
</html>"""


SPARK = ('<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" '
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
         '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>'
         '<circle cx="12" cy="12" r="3.2"/></svg>')

INSTALL = """    <ol class="cs-steps">
      <li><b>نزّل الملف.</b> من زرار «تحميل» تحت، أو نزّل ملف الـZIP لو هترفع على كلود.</li>
      <li><b>اعمل فولدر باسم المهارة.</b> نفس الاسم اللي في خانة <code>name</code> جوه الملف، وحط جواه <code>SKILL.md</code>.</li>
      <li><b>اركّبها.</b> في كلود (الويب أو التطبيق): الإعدادات ← المهارات ← رفع مهارة، وارفع ملف الـZIP. ولو بتستخدم Claude Code: حط الفولدر في <code>~/.claude/skills/</code>.</li>
      <li><b>اسأل كلود حاجة من شغلها</b> وهو هيحمّلها لوحده. لو ما حمّلهاش، قوله «استخدم مهارة …».</li>
    </ol>"""


def build_index():
    cards_by_group = {g: [] for g, _, _ in GROUPS}
    for slug, title, desc, group in SKILLS:
        cards_by_group[group].append(f"""      <article class="cs-card">
        <h3 class="cs-card-title">{SPARK}<a href="{slug}/">{esc(title)}</a></h3>
        <p class="cs-card-desc">{esc(desc)}</p>
        <div class="cs-card-actions">
          <a class="cs-btn" href="{slug}/">افتح المهارة</a>
          <a class="cs-btn is-ghost" href="{slug}/SKILL.md" download="SKILL.md">تحميل SKILL.md</a>
          <button class="copy-btn cs-copy" type="button" data-file="{slug}/SKILL.md">نسخ</button>
        </div>
      </article>""")

    chips = "\n".join(
        f'      <a href="#{g}">{esc(name)} <span>{ar(len(cards_by_group[g]))}</span></a>' for g, name, _ in GROUPS)

    groups_html = []
    for g, name, lede in GROUPS:
        groups_html.append(f"""  <section class="cs-group" id="{g}">
    <h2 class="cs-group-title">{esc(name)}</h2>
    <p class="cs-group-lede">{esc(lede)}</p>
    <div class="cs-grid">
{chr(10).join(cards_by_group[g])}
    </div>
  </section>""")

    count = len(SKILLS)
    item_list = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "مهارات كلود جاهزة",
        "numberOfItems": count,
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": title,
             "url": f"{URL}{slug}/"}
            for i, (slug, title, _d, _g) in enumerate(SKILLS)
        ],
    }

    title = f"مهارات كلود جاهزة — {count} مهارة عربية تحمّلها وتركّبها | برومبتي"
    desc = (f"{count} مهارة كلود جاهزة بالعربي: سكريبت يوتيوب، سيرة ذاتية، تحليل إكسل، مراجعة عقد، "
            "خطة محتوى، تحضير درس، مراجعة كود وأكتر. نزّل ملف SKILL.md واركّبه في كلود في دقيقتين.")

    ld = '<script type="application/ld+json">' + json.dumps(item_list, ensure_ascii=False) + '</script>' + chr(10)
    body = f"""{head(title, desc, URL, "../", ld)}
{header("../", "claude-skills/")}
<main class="wrap page">
  <nav class="crumbs"><a href="../">الرئيسية</a><span>/</span><span>مهارات كلود</span></nav>
  <h1 class="page-title">مهارات كلود</h1>
  <p class="page-lede">المهارة فولدر فيه ملف <code>SKILL.md</code> جواه تعليمات مكتوبة مرة واحدة. كلود بيقرا اسم المهارة ووصفها من أول الملف، ولما تلاقي إن كلامك داخل في شغلها بتحمّل التعليمات كلها وتنفّذها. يعني بدل ما تشرح نفس الطريقة كل مرة، بتحطها مرة واحدة وهي بترجع لوحدها.</p>

  <div class="cs-facts">
    <div><span>عدد المهارات</span><b>{ar(count)} مهارة</b></div>
    <div><span>الملف</span><b>SKILL.md لكل مهارة</b></div>
    <div><span>التكلفة</span><b>مجاني — نسخ وتحميل بدون تسجيل</b></div>
  </div>

  <section class="cs-how">
    <h2 class="cs-how-title">إزاي تركّب مهارة في ٤ خطوات</h2>
{INSTALL}
    <p class="cs-how-note">المهارة ملف نصي عادي، تقدر تفتحه وتعدّل فيه أي حاجة تناسب شغلك قبل ما تركّبه. مش تطبيق ومش إضافة، ومفيش فيه أي كود بيتنفّذ.</p>
  </section>

  <nav class="cs-jump" aria-label="مجموعات المهارات">
{chips}
  </nav>

{chr(10).join(groups_html)}

  <section class="callout">
    <h2>قبل ما تستخدم أي مهارة</h2>
    <ul>
      <li>المهارات دي مكتوبة من عندنا بصياغتنا، ومبنية على نفس فكرة المهارات الرسمية بتاعة أنثروبيك. مش منسوخة من أي مكان.</li>
      <li>كل مهارة فيها قواعد بتمنع كلود يخترع أرقام أو خبرة. لو المعلومة مش موجودة، المفروض يسألك مش يخمّن.</li>
      <li>عدّل في الملف براحتك: زوّد قواعد شغلك، اسم شركتك، أو نبرة كتابتك.</li>
      <li>في كلود، المهارات المخصّصة بتحتاج باقة مدفوعة وتشغيل الكود. في Claude Code بتشتغل على طول.</li>
    </ul>
  </section>

  <p class="updated">آخر تحديث: ٢١ ديسمبر ٢٠٢٦ — {ar(count)} مهارة.</p>
</main>
{footer("../")}"""

    with open(os.path.join(BASE, "index.html"), "w", encoding="utf-8") as f:
        f.write(body)


def build_skill(slug, title, desc, group):
    path = os.path.join(BASE, slug, "SKILL.md")
    with open(path, encoding="utf-8") as f:
        raw = f.read()
    content = raw.strip("\n")

    group_name = dict((g, n) for g, n, _ in GROUPS)[group]
    siblings = [s for s in SKILLS if s[3] == group and s[0] != slug]
    related = "".join(f'<a href="../{s[0]}/">{esc(s[1])}</a>' for s in siblings[:5])
    others = [s for s in SKILLS if s[0] != slug][:4]
    more = "".join(f'<a href="../{s[0]}/">{esc(s[1])}</a>' for s in others)

    page_title = f"{title} — مهارة كلود جاهزة للتحميل | برومبتي"
    page_desc = f"{desc} نزّل ملف SKILL.md واركّب المهارة في كلود في دقيقتين."
    canonical = f"{URL}{slug}/"

    body = f"""{head(page_title, page_desc, canonical, "../../")}
{header("../../", "claude-skills/")}
<main class="wrap page">
  <nav class="crumbs"><a href="../../">الرئيسية</a><span>/</span><a href="../">مهارات كلود</a><span>/</span><span>{esc(title)}</span></nav>
  <h1 class="page-title">{esc(title)}</h1>
  <p class="page-lede">{esc(desc)}</p>

  <div class="cs-facts">
    <div><span>المجموعة</span><b>{esc(group_name)}</b></div>
    <div><span>اسم المهارة</span><b><code>{slug}</code></b></div>
    <div><span>الملف</span><b>SKILL.md</b></div>
  </div>

  <div class="cs-dl">
    <a class="cs-btn" href="SKILL.md" download="SKILL.md">تحميل SKILL.md</a>
    <a class="cs-btn is-ghost" href="{slug}.zip" download="{slug}.zip">تحميل ZIP جاهز للرفع</a>
    <span class="cs-dl-note">الـZIP فيه فولدر <code>{slug}</code> جواه <code>SKILL.md</code>، جاهز يترفع في كلود زي ما هو.</span>
  </div>

  <h2 class="cs-h2">إزاي تركّبها</h2>
{INSTALL}

  <h2 class="cs-h2">محتوى الملف</h2>
  <div class="pblock">
    <div class="pblock-head"><span>SKILL.md</span><button class="copy-btn" type="button" data-copy-target="#skill-md">نسخ</button></div>
    <pre class="pblock-text cs-md" id="skill-md">{esc(content)}</pre>
  </div>

  <section class="callout">
    <h2>مهارات تانية في نفس المجموعة</h2>
    <div class="related">{related}</div>
    <p class="cs-more">شوف كمان: <a href="../">كل المهارات</a> — {more}</p>
  </section>
</main>
{footer("../../")}"""

    with open(os.path.join(BASE, slug, "index.html"), "w", encoding="utf-8") as f:
        f.write(body)

    # ZIP للرفع المباشر
    zpath = os.path.join(BASE, slug, f"{slug}.zip")
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(f"{slug}/SKILL.md", raw)


def main():
    build_index()
    for slug, title, desc, group in SKILLS:
        build_skill(slug, title, desc, group)

    # سايت ماب فرعي للقسم
    urls = [f"  <url><loc>{URL}</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>"]
    for slug, _t, _d, _g in SKILLS:
        urls.append(f"  <url><loc>{URL}{slug}/</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>")
    sm = ('<?xml version="1.0" encoding="UTF-8"?>\n'
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + "\n".join(urls) + "\n</urlset>\n")
    with open(os.path.join(BASE, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sm)

    print("skills:", len(SKILLS))
    print("pages:", len(SKILLS) + 1)


if __name__ == "__main__":
    main()
