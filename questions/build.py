#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني قسم «أسئلة الناس»: صفحة القسم + صفحة لكل سؤال، من ملف questions.json."""
import html
import json
import os

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(BASE)
SITE = "https://prompti.pages.dev"
URL = SITE + "/questions/"
TODAY = "2026-12-22"

NAV = [
    ("", "المكتبة"),
    ("packs/", "باكات جاهزة"),
    ("articles/", "مقالات"),
    ("tasks/", "مهام جاهزة"),
    ("tools/", "أدوات"),
    ("ai-tools/", "أدوات الذكاء الاصطناعي"),
    ("image-tools/", "أدوات الصور"),
    ("instinct/", "برومبتات إنستكت"),
    ("claude-skills/", "مهارات كلود"),
    ("questions/", "أسئلة الناس"),
    ("youtube/", "قناة يوتيوب"),
    ("courses/", "كورسات مجانية"),
    ("content-guide/", "دليل المحتوى"),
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
<link rel="stylesheet" href="{prefix}questions/questions.css">
{extra}</head>"""


def header(prefix, active):
    links = []
    for href, label in NAV:
        cls = ' class="is-active"' if href == active else ""
        links.append(f'      <a href="{prefix}{href}"{cls}>{label}</a>')
    return f"""<body>
<div class="bg"><div class="bg-glow bg-glow-a"></div><div class="bg-glow bg-glow-b"></div><div class="bg-grid"></div></div>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="{prefix}" aria-label="برومبتي — الصفحة الرئيسية">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h4.2c.8 0 1.6.3 2.2.9l.6.6c.6.6 1.4.9 2.2.9h2.8A2.5 2.5 0 0 1 21 9.9v7.6A2.5 2.5 0 0 1 18.5 20h-12A2.5 2.5 0 0 1 4 17.5v-10Z"/><path d="M8.5 13.5h7M8.5 16h4"/></svg></span>
      <span class="brand-name">برومبتي</span>
    </a>
    <nav class="top-nav" aria-label="أقسام الموقع">
{chr(10).join(links)}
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
      <a class="footer-link" href="{prefix}questions/">أسئلة الناس</a>
      <a class="footer-link" href="{prefix}instinct/">برومبتات إنستكت</a>
      <a class="footer-link" href="{prefix}income/">إزاي تزود دخلك</a>
      <a class="footer-link" href="{prefix}privacy/">سياسة الخصوصية</a>
      <a class="footer-link" href="{prefix}terms/">شروط الاستخدام</a>
    </span>
  </div>
  <div class="wrap footer-legal"><p class="footer-copy">© 2026 برومبتي — جميع الحقوق محفوظة. المحتوى ممنوع نقله أو إعادة نشره بدون إذن.</p></div>
</footer>
<script src="{prefix}questions/questions.js" defer></script>
</body>
</html>"""


QICON = ('<svg class="qi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
         'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
         '<path d="M9.2 9a2.9 2.9 0 1 1 4.1 2.6c-.8.4-1.3 1.1-1.3 2v.4"/><path d="M12 17.2h.01"/>'
         '<circle cx="12" cy="12" r="9"/></svg>')


def load():
    with open(os.path.join(BASE, "questions.json"), encoding="utf-8") as f:
        return json.load(f)


def build_index(data):
    groups = data["groups"]
    qs = data["questions"]
    by_group = {}
    for q in qs:
        by_group.setdefault(q["group"], []).append(q)

    chips = "\n".join(
        f'      <a href="#{g["id"]}">{esc(g["name"])} <span>{ar(len(by_group.get(g["id"], [])))}</span></a>'
        for g in groups if by_group.get(g["id"]))

    blocks = []
    for g in groups:
        items = by_group.get(g["id"], [])
        if not items:
            continue
        cards = []
        for q in items:
            cards.append(f"""      <article class="qs-card">
        <h3 class="qs-card-title">{QICON}<a href="{q['slug']}/">{esc(q['question'])}</a></h3>
        <p class="qs-card-desc">{esc(q['short'])}</p>
        <div class="qs-card-actions">
          <a class="qs-btn" href="{q['slug']}/">افتح السؤال</a>
          <button class="copy-btn qs-copy" type="button" data-copy-target="#p-{q['slug']}">نسخ البرومبت</button>
        </div>
        <pre class="qs-hidden" id="p-{q['slug']}">{esc(q['prompt'])}</pre>
      </article>""")
        blocks.append(f"""  <section class="qs-group" id="{g['id']}">
    <h2 class="qs-group-title">{esc(g['name'])}</h2>
    <p class="qs-group-lede">{esc(g['lede'])}</p>
    <div class="qs-grid">
{chr(10).join(cards)}
    </div>
  </section>""")

    n = len(qs)
    item_list = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "أسئلة الناس",
        "numberOfItems": n,
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": q["question"], "url": f"{URL}{q['slug']}/"}
            for i, q in enumerate(qs)
        ],
    }
    ld = '<script type="application/ld+json">' + json.dumps(item_list, ensure_ascii=False) + '</script>' + chr(10)

    title = f"أسئلة الناس — {ar(n)} سؤال حقيقي وإجابة ببرومبت جاهز | برومبتي"
    desc = (f"{ar(n)} سؤال بيتكرر في كومنتات فيديوهات الذكاء الاصطناعي، وكل سؤال معاه إجابة بسيطة "
            "وبرومبت عربي جاهز للنسخ. من غير تسجيل، والنسخ بضغطة.")

    body = f"""{head(title, desc, URL, "../", ld)}
{header("../", "questions/")}
<main class="wrap page">
  <nav class="crumbs"><a href="../">الرئيسية</a><span>/</span><span>أسئلة الناس</span></nav>
  <h1 class="page-title">أسئلة الناس</h1>
  <p class="page-lede">جمعنا هنا أسئلة حقيقية بنص كلام أصحابها، من كومنتات فيديوهات الذكاء الاصطناعي: ناس بتسأل «ينفع؟» و«إزاي؟» و«فين؟». كل سؤال هنا معاه إجابة قصيرة بكلام واضح، وبرومبت عربي جاهز تنسخه وتحطه في أي أداة ذكاء اصطناعي تستخدمها.</p>

  <div class="qs-facts">
    <div><span>عدد الأسئلة</span><b>{ar(n)} سؤال</b></div>
    <div><span>لكل سؤال</span><b>إجابة قصيرة + برومبت جاهز</b></div>
    <div><span>التكلفة</span><b>مجاني — نسخ بدون تسجيل</b></div>
  </div>

  <section class="qs-how">
    <h2 class="qs-how-title">إزاي تستخدم أي سؤال هنا</h2>
    <ol class="qs-steps">
      <li><b>افتح السؤال اللي يشبه مشكلتك.</b> العنوان مكتوب بنفس كلام اللي سأل، عشان تلاقي اللي بتدور عليه.</li>
      <li><b>اقرا الإجابة الأول.</b> سطرين يوضحوا الفكرة قبل أي برومبت، عشان تعرف إنت محتاج إيه بالظبط.</li>
      <li><b>انسخ البرومبت.</b> زرار «نسخ» بياخد النص كامل، وحطه في الأداة اللي بتستخدمها.</li>
      <li><b>بدّل الأقواس المربعة.</b> كل حاجة بين <code>[ ]</code> بتتحول لتفاصيلك إنت: شغلك، ملفك، مشروعك.</li>
    </ol>
    <p class="qs-how-note">البرومبتات مكتوبة بصياغتنا إحنا ومش منسوخة من حد، وكل واحد فيها فيه قاعدة تمنع الأداة تخترع معلومات مش موجودة.</p>
  </section>

  <nav class="qs-jump" aria-label="مجموعات الأسئلة">
{chips}
  </nav>

{chr(10).join(blocks)}

  <section class="callout">
    <h2>قبل ما تعتمد على أي إجابة</h2>
    <ul>
      <li>الإجابات هنا مكتوبة بكلام بسيط ومش بديل عن تجربة الأداة نفسها: الخطوات ممكن تتغير من إصدار لإصدار.</li>
      <li>لو السؤال عن سعر أو باقة أو حد استخدام، اتأكد من الموقع الرسمي للأداة قبل ما تدفع.</li>
      <li>البرومبت نقطة بداية، عدّل فيه براحتك: زوّد تفاصيلك وشيل اللي مش مناسب لشغلك.</li>
    </ul>
  </section>

  <p class="updated">آخر تحديث: ٢٢ ديسمبر ٢٠٢٦ — {ar(n)} سؤال.</p>
</main>
{footer("../")}"""
    with open(os.path.join(BASE, "index.html"), "w", encoding="utf-8") as f:
        f.write(body)


def build_question(q, data):
    groups = {g["id"]: g["name"] for g in data["groups"]}
    qs = data["questions"]
    sibs = [x for x in qs if x["group"] == q["group"] and x["slug"] != q["slug"]][:5]
    others = [x for x in qs if x["slug"] != q["slug"]][:4]
    related = "".join(f'<a href="../{x["slug"]}/">{esc(x["question"])}</a>' for x in sibs)
    more = "".join(f'<a href="../{x["slug"]}/">{esc(x["question"])}</a>' for x in others)

    canonical = f"{URL}{q['slug']}/"
    page_title = f"{q['question']} | برومبتي"
    page_desc = q["short"]

    steps = "\n".join(f"      <li>{s}</li>" for s in q["steps"])

    body = f"""{head(page_title, page_desc, canonical, "../../")}
{header("../../", "questions/")}
<main class="wrap page">
  <nav class="crumbs"><a href="../../">الرئيسية</a><span>/</span><a href="../">أسئلة الناس</a><span>/</span><span>{esc(q['crumb'])}</span></nav>
  <h1 class="page-title qs-q">{esc(q['question'])}</h1>
  <p class="page-lede">{esc(q['short'])}</p>

  <div class="qs-facts">
    <div><span>المجال</span><b>{esc(groups[q['group']])}</b></div>
    <div><span>نوع السؤال</span><b>{esc(q['kind'])}</b></div>
    <div><span>المطلوب منك</span><b>نسخ البرومبت + تفاصيلك</b></div>
  </div>

  <h2 class="qs-h2">الإجابة باختصار</h2>
  <div class="qs-answer">
{chr(10).join('    <p>' + p + '</p>' for p in q['answer'])}
  </div>

  <h2 class="qs-h2">البرومبت الجاهز</h2>
  <div class="pblock">
    <div class="pblock-head"><span>برومبت عربي جاهز</span><button class="copy-btn" type="button" data-copy-target="#prompt">نسخ</button></div>
    <pre class="pblock-text" id="prompt">{esc(q['prompt'])}</pre>
  </div>

  <h2 class="qs-h2">إزاي تستخدمه</h2>
  <ol class="qs-steps">
{steps}
  </ol>

  <section class="callout">
    <h2>حاجات تخلي النتيجة أحسن</h2>
    <ul>
{chr(10).join('      <li>' + t + '</li>' for t in q['tips'])}
    </ul>
  </section>

  <section class="callout">
    <h2>أسئلة قريبة من دي</h2>
    <div class="related">{related}</div>
    <p class="qs-more">شوف كمان: <a href="../">كل الأسئلة</a> — {more}</p>
  </section>
</main>
{footer("../../")}"""
    d = os.path.join(BASE, q["slug"])
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "index.html"), "w", encoding="utf-8") as f:
        f.write(body)


def build_sitemap(data):
    qs = data["questions"]
    urls = [f"  <url><loc>{URL}</loc><lastmod>{TODAY}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>"]
    for q in qs:
        urls.append(f"  <url><loc>{URL}{q['slug']}/</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>")
    sm = ('<?xml version="1.0" encoding="UTF-8"?>\n'
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
          + "\n".join(urls) + "\n</urlset>\n")
    with open(os.path.join(BASE, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sm)


def main():
    data = load()
    build_index(data)
    for q in data["questions"]:
        build_question(q, data)
    build_sitemap(data)
    print("questions:", len(data["questions"]), "pages:", len(data["questions"]) + 1)


if __name__ == "__main__":
    main()
