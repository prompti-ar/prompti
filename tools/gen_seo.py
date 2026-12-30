# -*- coding: utf-8 -*-
import json, re, html, os, io, sys

ROOT = "/workspace/prompti"
sys.path.insert(0, os.path.join(ROOT, "tools"))
from seo_new_a import SEO_NEW
from seo_new_b import SEO_NEW_B
from seo_pages import SEO_PAGES, SEO_FAMILIES

SITE = "https://prompti.pages.dev"
SEC = "seo"
SEC_AR = "سيو وبحث"
SEC_CRUMB = "برومبتات سيو وبحث"
SEC_URL = "/prompts/seo/"
DATE_AR = "30 ديسمبر 2026"
DATE_ISO = "2026-12-30"
OLD_TOTAL, NEW_TOTAL = "638", "646"

def esc(s):
    return html.escape(s, quote=True)

prompts = json.load(open("/tmp/seo.json", encoding="utf-8"))
ids = {p["id"] for p in prompts}
for np in SEO_NEW + SEO_NEW_B:
    assert np["id"] not in ids, np["id"]
    d = dict(np); d["section"] = SEC; prompts.append(d)
assert len(prompts) == 12, len(prompts)
assert all(p["id"] in SEO_PAGES for p in prompts), [p["id"] for p in prompts if p["id"] not in SEO_PAGES]

def js_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n") + '"'

def js_arr(a):
    return "[" + ", ".join(js_str(x) for x in a) + "]"

# ---------- ١) ملف البيانات ----------
out = io.StringIO()
out.write("/* قسم: seo — ١٢ برومبت (اتحدّث ٣٠ ديسمبر ٢٠٢٦: ٨ برومبتات جديدة) */\n")
out.write("window.PROMPTS = window.PROMPTS || [];\n\nwindow.PROMPTS.push(\n")
blocks = []
for p in prompts:
    b = ["{\n",
         '  id: %s,\n' % js_str(p["id"]),
         '  section: "seo",\n',
         '  title_ar: %s,\n' % js_str(p["title_ar"]),
         '  title_en: %s,\n' % js_str(p["title_en"]),
         '  desc_ar: %s,\n' % js_str(p["desc_ar"]),
         '  desc_en: %s,\n' % js_str(p["desc_en"]),
         '  tags_ar: %s,\n' % js_arr(p["tags_ar"]),
         '  tags_en: %s,\n' % js_arr(p["tags_en"]),
         "  ar: `%s`,\n" % p["ar"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${"),
         "  en: `%s`\n" % p["en"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${"),
         "}"]
    blocks.append("".join(b))
out.write(",\n".join(blocks))
out.write("\n);\n")
open(os.path.join(ROOT, "data/s-seo.js"), "w", encoding="utf-8").write(out.getvalue())

# ---------- ٢) صفحات البرومبتات ----------
def get_vars(text):
    seen, res = set(), []
    for m in re.findall(r"\[([^\]]{1,40})\]", text):
        k = m.strip()
        if k and k not in seen:
            seen.add(k); res.append(k)
    return res

def page_main(p, idx):
    fam = SEO_FAMILIES[SEO_PAGES[p["id"]]["family"]]
    pg = SEO_PAGES[p["id"]]
    vars_ = get_vars(p["ar"])[:10]
    tags = "، ".join(p["tags_ar"][:3])
    h = ['<main class="page">\n<div class="wrap">\n']
    h.append('<nav class="crumbs" aria-label="مسار التنقل"><a href="../../">الرئيسية</a><span>/</span><a href="./">%s</a><span>/</span><span>%s</span></nav>\n' % (SEC_CRUMB, esc(p["title_ar"])))
    h.append('<h1 class="page-title">%s</h1>\n' % esc(p["title_ar"]))
    h.append('<p class="page-lede">%s</p>\n' % esc(pg["lede"]))
    h.append('<p class="page-lede" style="font-size:13.5px;opacity:.75" dir="ltr">%s — %s</p>\n' % (esc(p["title_en"]), esc(p["desc_en"])))
    h.append('<div class="facts"><div><span>القسم</span><b><a href="./">%s</a></b></div><div><span>المناسب لـ</span><b>%s</b></div><div><span>الخانات</span><b>%d خانة تتغير على حالتك</b></div></div>\n' % (SEC_AR, esc(tags), len(vars_)))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num ok">1</span><h2>البرومبت العربي كامل</h2></div>\n')
    h.append('<p class="step-why">انسخه زي ما هو والصقه في المحادثة. اقرأ اللي بين الأقواس المربعة واستبدله بحالتك.</p>\n')
    h.append('<div class="pblock">\n<div class="pblock-head"><span>النسخة العربية</span><button class="copy-btn" type="button">نسخ</button></div>\n')
    h.append('<pre class="pblock-text">%s</pre>\n</div>\n' % esc(p["ar"]))
    h.append('<details class="pen"><summary>النسخة الإنجليزية</summary>\n<div class="pblock">\n')
    h.append('<div class="pblock-head"><span>English</span><button class="copy-btn" type="button">Copy</button></div>\n')
    h.append('<pre class="pblock-text" dir="ltr">%s</pre>\n</div>\n</details>\n</section>\n' % esc(p["en"]))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">2</span><h2>الخانات اللي تتعبيها</h2></div>\n')
    h.append('<p class="step-why">دي الحاجات اللي البرومبت سايب مكانها لك. اكتبها في مكان الأقواس المربعة قبل ما تنسخ.</p>\n')
    h.append('<ul class="varlist">%s</ul>\n</section>\n' % "".join("<li><b>%s</b></li>" % esc(v) for v in vars_))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">3</span><h2>الموديلات اللي يشتغل عليها</h2></div>\n')
    h.append('<p class="step-why">%s</p>\n</section>\n' % esc(fam["models"]))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">4</span><h2>إزاي تستخدمه</h2></div>\n')
    for i, (t, txt) in enumerate(fam["howto"], 1):
        h.append('<div class="hstep"><div class="step-head"><span class="step-num">%d</span><h3>%s</h3></div><p class="step-why">%s</p></div>\n' % (i, esc(t), esc(txt)))
    h.append('</section>\n')
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">5</span><h2>مثال على المخرجات</h2></div>\n')
    h.append('<div class="hstep"><div class="step-head"><span class="step-num">·</span><h3>%s</h3></div><p class="step-why">%s</p></div>\n</section>\n' % (esc(pg["ex_title"]), esc(pg["ex"])))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">6</span><h2>أسئلة شائعة</h2></div>\n<dl class="faq">\n')
    for q, a in pg["faq"]:
        h.append('<dt>%s</dt><dd>%s</dd>' % (esc(q), esc(a)))
    h.append('\n</dl>\n</section>\n')
    sib = [prompts[(idx + k) % len(prompts)] for k in (1, 2, 3, -1, -2, -3)]
    rel = ['<li><a href="%s">%s</a></li>' % (s["id"], esc(s["title_ar"])) for s in sib]
    rel.append('<li><a href="./">كل برومبتات سيو وبحث</a></li>')
    for u, n in (("../../prompts/writing/", "كتابة ومحتوى"), ("../../prompts/marketing/", "تسويق وإعلانات"), ("../../prompts/social/", "سوشيال ميديا"), ("../../prompts/ecommerce/", "كتابة المنتجات"), ("../../tools/", "أدوات")):
        rel.append('<li><a href="%s">%s</a></li>' % (u, n))
    h.append('<section class="callout">\n<h2>برومبتات قريبة</h2>\n<ul class="related">%s</ul>\n</section>\n' % "".join(rel))
    h.append('<p class="updated">آخر تحديث للصفحة: %s</p>\n</div>\n</main>\n' % DATE_AR)
    return "".join(h)

def patch_head(prefix, p, published):
    url = SITE + SEC_URL + p["id"]
    title = "%s — برومبت جاهز بالعربي والإنجليزي | برومبتي" % p["title_ar"]
    desc = "%s برومبت جاهز للنسخ في قسم سيو وبحث، بالعربي والإنجليزي، مجاني وبدون تسجيل." % p["desc_ar"]
    kw = ", ".join(p["tags_ar"] + p["tags_en"])
    prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
    prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
    prefix = re.sub(r'<link rel="canonical" href="[^"]*">', lambda m: '<link rel="canonical" href="%s">' % url, prefix, count=1)
    prefix = re.sub(r'<meta property="og:url" content="[^"]*">', lambda m: '<meta property="og:url" content="%s">' % url, prefix, count=1)
    prefix = re.sub(r'<meta property="og:title" content="[^"]*">', lambda m: '<meta property="og:title" content="%s">' % esc(title), prefix, count=1)
    prefix = re.sub(r'<meta property="og:description" content="[^"]*">', lambda m: '<meta property="og:description" content="%s">' % esc(desc), prefix, count=1)
    prefix = re.sub(r'<meta name="twitter:title" content="[^"]*">', lambda m: '<meta name="twitter:title" content="%s">' % esc(title), prefix, count=1)
    prefix = re.sub(r'<meta name="twitter:description" content="[^"]*">', lambda m: '<meta name="twitter:description" content="%s">' % esc(desc), prefix, count=1)
    article = {"@context": "https://schema.org", "@type": "Article", "headline": p["title_ar"],
        "alternativeHeadline": p["title_en"], "description": p["desc_ar"], "inLanguage": "ar", "url": url,
        "mainEntityOfPage": {"@type": "WebPage", "@id": url}, "dateModified": DATE_ISO, "datePublished": published,
        "author": {"@type": "Organization", "name": "برومبتي", "url": SITE + "/"},
        "publisher": {"@type": "Organization", "name": "برومبتي", "url": SITE + "/"},
        "about": {"@type": "Thing", "name": SEC_AR}, "keywords": kw}
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": SEC_AR, "item": SITE + SEC_URL},
        {"@type": "ListItem", "position": 3, "name": p["title_ar"], "item": url}]}
    js = re.findall(r'<script type="application/ld\+json">.*?</script>', prefix, flags=re.S)
    if len(js) >= 2:
        prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(article, ensure_ascii=False), 1)
        prefix = prefix.replace(js[1], '<script type="application/ld+json">%s</script>' % json.dumps(bc, ensure_ascii=False), 1)
    elif len(js) == 1:
        prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(article, ensure_ascii=False), 1)
    return prefix

tmpl = open(os.path.join(ROOT, "prompts/seo/seo-onpage-audit.html"), encoding="utf-8").read()
mi, me = tmpl.index("<main"), tmpl.index("</main>") + len("</main>")
TPL_PREFIX, TPL_SUFFIX = tmpl[:mi], tmpl[me:]

for idx, p in enumerate(prompts):
    path = os.path.join(ROOT, "prompts/seo/%s.html" % p["id"])
    if os.path.exists(path):
        old = open(path, encoding="utf-8").read()
        i2, j2 = old.index("<main"), old.index("</main>") + len("</main>")
        prefix, suffix = old[:i2], old[j2:]
        m = re.search(r'"datePublished":"([\d-]+)"', prefix)
        published = m.group(1) if m else "2026-12-21"
    else:
        prefix, suffix, published = TPL_PREFIX, TPL_SUFFIX, DATE_ISO
    open(path, "w", encoding="utf-8").write(patch_head(prefix, p, published) + page_main(p, idx) + suffix)

# ---------- ٣) صفحة الفهرس ----------
path = os.path.join(ROOT, "prompts/seo/index.html")
old = open(path, encoding="utf-8").read()
i2, j2 = old.index("<main"), old.index("</main>") + len("</main>")
prefix, suffix = old[:i2], old[j2:]
title = "برومبتات سيو وبحث جاهزة بالعربي — 12 برومبت | برومبتي"
desc = "12 برومبت سيو جاهز للنسخ بالعربي والإنجليزي: كلمات بنية شراء، بريف مقال، هيكل مقال، تفتيش صفحة، لينكات داخلية، سكيما، سيو محلي، صفحات مبرمجة، وتشخيص هبوط الترافيك."
url = SITE + SEC_URL
prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
prefix = re.sub(r'<meta property="og:title" content="[^"]*">', lambda m: '<meta property="og:title" content="%s">' % esc(title), prefix, count=1)
prefix = re.sub(r'<meta property="og:description" content="[^"]*">', lambda m: '<meta property="og:description" content="%s">' % esc(desc), prefix, count=1)
prefix = re.sub(r'<meta name="twitter:title" content="[^"]*">', lambda m: '<meta name="twitter:title" content="%s">' % esc(title), prefix, count=1)
prefix = re.sub(r'<meta name="twitter:description" content="[^"]*">', lambda m: '<meta name="twitter:description" content="%s">' % esc(desc), prefix, count=1)
coll = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "برومبتات سيو وبحث جاهزة بالعربي",
        "inLanguage": "ar", "url": url, "isPartOf": {"@type": "WebSite", "name": "برومبتي", "url": SITE + "/"},
        "mainEntity": {"@type": "ItemList", "numberOfItems": len(prompts),
                       "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": p["title_ar"]} for i, p in enumerate(prompts)]}}
js = re.findall(r'<script type="application/ld\+json">.*?</script>', prefix, flags=re.S)
if js:
    prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(coll, ensure_ascii=False), 1)

h = ['<main class="page">\n  <div class="wrap">\n']
h.append('    <nav class="crumbs" aria-label="مسار التنقل"><a href="../../">الرئيسية</a><span>/</span><span>%s</span></nav>\n' % SEC_CRUMB)
h.append('    <h1 class="page-title">برومبتات سيو وبحث جاهزة بالعربي</h1>\n')
h.append('    <p class="page-lede">12 برومبت سيو جاهز للنسخ: كلمات بنية شراء، فجوة الكلمات مقابل منافس، خطة عنقود مواضيع، بريف وهيكل مقال، عناوين ووصف ميتا، تفتيش صفحة، لينكات داخلية، سكيما، سيو محلي، صفحات مبرمجة، وتشخيص هبوط الترافيك. كل واحد أمر كامل بالعربي ومعاه نسخته الإنجليزية، وصفحة فيها الخانات والخطوات والأسئلة الشائعة.</p>\n')
h.append('    <p class="page-lede" style="font-size:14px">عايز تدور جوه القسم كله؟ <a href="../../?q=سيو وبحث" style="color:var(--text)">افتحه في المكتبة مع البحث</a>.</p>\n')
links = "".join('<li><a href="%s">%s</a></li>' % (p["id"], esc(p["title_ar"])) for p in prompts)
h.append('    <div class="callout"><h2>صفحة مستقلة لكل برومبت</h2><ul class="related">%s</ul></div>\n' % links)
for i, p in enumerate(prompts):
    h.append('    <article class="pitem" id="%s">\n' % p["id"])
    h.append('      <h2><span class="pitem-n">%d</span> <a href="%s">%s</a></h2>\n' % (i + 1, p["id"], esc(p["title_ar"])))
    h.append('      <p class="pitem-desc">%s</p>\n' % esc(p["desc_ar"]))
    h.append('      <div class="pblock">\n        <div class="pblock-head"><span>النسخة العربية</span><button class="copy-btn" type="button">نسخ</button></div>\n')
    h.append('        <pre class="pblock-text">%s</pre>\n      </div>\n' % esc(p["ar"]))
    h.append('      <details class="pen"><summary>النسخة الإنجليزية</summary>\n        <div class="pblock">\n          <div class="pblock-head"><span>English</span><button class="copy-btn" type="button">Copy</button></div>\n')
    h.append('          <pre class="pblock-text" dir="ltr">%s</pre>\n        </div>\n      </details>\n' % esc(p["en"]))
    h.append('      <p class="see-also"><a href="%s" style="color:var(--text)">صفحة كاملة للبرومبت ده: إزاي تستخدمه وأسئلة شائعة</a></p>\n' % p["id"])
    h.append('    </article>\n')
faq = [
 ("القسم ده بيغطي إيه؟", "السيو اللي بيتعمل بالبرومبتات: بحث الكلمات، التخطيط للمحتوى، تحسين صفحة موجودة، اللينكات الداخلية، السكيما، والسيو المحلي. التنفيذ النهائي في أدوات جوجل، والقسم بيديك الخطة والفحص."),
 ("أبدأ بأنهي برومبت؟", "لو موقعك جديد: بحث كلمات بنية شراء، وبعده خطة عنقود مواضيع. لو عندك صفحات منشورة: تفتيش صفحة موجودة وتصليحها هي أول مكسب."),
 ("البرومبتات بتضمن ترتيب؟", "لأ، ومفيش برومبت بيضمن. اللي بتعمله إنها تشتغل صح: نية بحث واضحة، هيكل بيجاوب، وسكيما مطابقة — والنتيجة بتتقاس في Search Console."),
 ("بيشتغل مع أدوات السيو؟", "أيوه. بتصدّر الكلمات أو الصفحات من Search Console أو أداة سيو، وتلصقها في البرومبت، وهو بيرتب ويصنف ويطلع الخطة."),
]
h.append('    <section class="step">\n      <div class="step-head"><span class="step-num">·</span><h2>أسئلة شائعة عن القسم</h2></div>\n      <dl class="faq">')
for q, a in faq:
    h.append('<dt>%s</dt><dd>%s</dd>' % (esc(q), esc(a)))
h.append('</dl>\n    </section>\n')
secs = re.findall(r'\{ id: "([^"]+)",\s*ar: "([^"]+)"', open(os.path.join(ROOT, "data/sections.js"), encoding="utf-8").read())
items = "".join('<li><a href="../%s/">%s</a></li>' % (i, a) for i, a in secs if i != SEC)
h.append('    <div class="callout"><h2>أقسام تانية</h2><ul class="related">%s</ul></div>\n' % items)
h.append('    <div class="pager"><a class="btn-share" href="../../">ارجع للمكتبة</a></div>\n')
h.append('    <p class="updated">آخر تحديث للصفحة: %s</p>\n  </div>\n</main>\n' % DATE_AR)
open(path, "w", encoding="utf-8").write(prefix + "".join(h) + suffix)

# ---------- ٤) السايت ماب ----------
sp = os.path.join(ROOT, "sitemap.xml")
sm = open(sp, encoding="utf-8").read()
sm = re.sub(r'<url><loc>%s</loc><lastmod>[\d-]+</lastmod>' % re.escape(url.rstrip("/") + "/"),
            '<url><loc>%s</loc><lastmod>%s</lastmod>' % (url.rstrip("/") + "/", DATE_ISO), sm)
for p in prompts:
    u = SITE + SEC_URL + p["id"]
    sm = re.sub(r'<url><loc>%s</loc><lastmod>[\d-]+</lastmod>' % re.escape(u),
                '<url><loc>%s</loc><lastmod>%s</lastmod>' % (u, DATE_ISO), sm)
new_lines = []
for p in prompts:
    u = SITE + SEC_URL + p["id"]
    if u not in sm:
        new_lines.append('  <url><loc>%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>' % (u, DATE_ISO))
if new_lines:
    anchor = '  <url><loc>%s%sseo-local-business</loc>' % (SITE, SEC_URL)
    k = sm.index(anchor); end = sm.index("</url>", k) + len("</url>\n")
    sm = sm[:end] + "\n".join(new_lines) + "\n" + sm[end:]
open(sp, "w", encoding="utf-8").write(sm)

# ---------- ٥) كلمات البحث ----------
st = os.path.join(ROOT, "data/search-terms.js")
s = open(st, encoding="utf-8").read()
groups = """    /* ---- سيو وبحث: كلام الناس اللي بتدوّر بيه على تحسين موقعها (٣٠ ديسمبر ٢٠٢٦) ---- */
    { "سيو": 3, "seo": 3, "تحسين محركات البحث": 3, "تهيئة الموقع": 3, "ارشفة": 2, "أرشفة": 2 },
    { "كلمة مفتاحية": 3, "كلمات مفتاحية": 3, "keyword": 3, "بحث كلمات": 3, "كلمة مستهدفة": 3 },
    { "ترتيب جوجل": 3, "الصفحة الاولى في جوجل": 3, "تتصدر جوجل": 3, "google ranking": 3, "rank": 2 },
    { "وصف ميتا": 3, "meta description": 3, "عنوان الصفحة": 3, "title tag": 3, "سنيبت": 2 },
    { "لينكات داخلية": 3, "internal links": 3, "ربط الصفحات": 3 },
    { "سكيما": 3, "schema": 3, "json-ld": 3, "نتائج منسقة": 3, "rich results": 3 },
    { "سيو محلي": 3, "local seo": 3, "جوجل ماب": 3, "google maps": 3, "نشاط تجاري": 2 },
    { "بريف مقال": 3, "content brief": 3, "خطة مقال": 3 },
    { "هيكل مقال": 3, "outline": 3, "عناوين فرعية": 2, "h2": 2 },
    { "صفحات مبرمجة": 3, "programmatic seo": 3, "صفحات مدن": 3 },
    { "هبوط الترافيك": 3, "الترافيك قل": 3, "traffic drop": 3, "نزول الزيارات": 3 },
    { "عنقود مواضيع": 3, "topic cluster": 3, "مقال محوري": 3, "pillar page": 3 },
    { "فجوة الكلمات": 3, "keyword gap": 3, "كلمات المنافس": 3, "تحليل منافسين": 3 },
"""
anchor = '    { "فيو": 3, "veo": 3, "كلينج": 3, "kling": 3, "رانواي": 3, "runway": 3, "سورا": 3, "sora": 3 },\n  ],'
if anchor in s:
    s = s.replace(anchor, anchor.split("\n")[0] + "\n" + groups + "  ],", 1)
else:
    a2 = "  ],\n\n  /* وسوم بكلام الناس"
    assert a2 in s, "groups anchor missing"
    s = s.replace(a2, groups + a2, 1)
tags_map = {
 "seo-buying-keywords": ["كلمات مفتاحية", "نية شراء", "keyword research"],
 "seo-content-brief": ["بريف مقال", "content brief", "خطة محتوى"],
 "seo-onpage-audit": ["تفتيش صفحة", "on-page", "تحسين صفحة"],
 "seo-local-business": ["سيو محلي", "local seo", "جوجل ماب"],
 "seo-cluster-plan": ["عنقود مواضيع", "topic cluster", "خطة محتوى"],
 "seo-meta-title": ["عنوان الصفحة", "وصف ميتا", "title tag"],
 "seo-internal-links": ["لينكات داخلية", "internal links", "ربط"],
 "seo-keyword-gap": ["فجوة كلمات", "keyword gap", "منافس"],
 "seo-article-outline": ["هيكل مقال", "outline", "h2"],
 "seo-programmatic-pages": ["صفحات مبرمجة", "programmatic", "صفحات مدن"],
 "seo-schema": ["سكيما", "json-ld", "rich results"],
 "seo-traffic-drop": ["هبوط الترافيك", "traffic drop", "تشخيص"],
}
tb = "".join('    %s: [%s],\n' % (json.dumps(k, ensure_ascii=False), ", ".join(json.dumps(x, ensure_ascii=False) for x in v)) for k, v in tags_map.items())
a3 = "  tags: {\n"
assert a3 in s
s = s.replace(a3, a3 + "    /* ---- سيو وبحث (٣٠ ديسمبر ٢٠٢٦) ---- */\n" + tb, 1)
open(st, "w", encoding="utf-8").write(s)
print("done: 12 pages + index + sitemap + search terms")
