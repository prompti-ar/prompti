# -*- coding: utf-8 -*-
"""مولّد قسم مالي ومحاسبة — ٢ يناير ٢٠٢٧
يقرا البرومبتات الموجودة، يضيف ٨ جديدة، ويطلع صفحات كاملة + الفهرس + السايت ماب + كلمات البحث.
"""
import json, re, html, os, io, sys

ROOT = "/workspace/prompti"
sys.path.insert(0, os.path.join(ROOT, "tools"))
from fin_a import FIN_A
from fin_b import FIN_B
from fin_pages_a import FAM, PAGES_A
from fin_pages_b import PAGES_B

SITE = "https://prompti.pages.dev"
SEC = "finance"
SEC_AR = "مالي ومحاسبة"
SEC_CRUMB = "برومبتات مالي ومحاسبة"
SEC_URL = "/prompts/finance/"
DATE_AR = "٢ يناير ٢٠٢٧"
DATE_ISO = "2027-01-02"
OLD_TOTAL, NEW_TOTAL = "654", "662"

PAGES = dict(PAGES_A)
PAGES.update(PAGES_B)

def esc(s):
    return html.escape(s, quote=True)

# ---------- ١) تحميل الموجود ----------
raw = open(os.path.join(ROOT, "data/s-finance.js"), encoding="utf-8").read()
body = raw[raw.index("window.PROMPTS.push(") + len("window.PROMPTS.push("):]
body = body[: body.rindex(")")]
old = json.loads("[" + body + "]")
assert len(old) == 3, len(old)
prompts = list(old)
ids = {p["id"] for p in prompts}
for np in FIN_A + FIN_B:
    assert np["id"] not in ids, np["id"]
    d = dict(np)
    d["section"] = SEC
    prompts.append(d)
assert len(prompts) == 11, len(prompts)
missing = [p["id"] for p in prompts if p["id"] not in PAGES]
assert not missing, missing

def js_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n") + '"'

def js_arr(a):
    return "[" + ", ".join(js_str(x) for x in a) + "]"

# ---------- ٢) ملف البيانات ----------
out = io.StringIO()
out.write("/* قسم: finance — ١١ برومبت (اتحدّث ٢ يناير ٢٠٢٧: ٨ برومبتات جديدة) */\n")
out.write("window.PROMPTS = window.PROMPTS || [];\n\nwindow.PROMPTS.push(\n")
blocks = []
for p in prompts:
    b = ["{\n",
         '  "id": %s,\n' % js_str(p["id"]),
         '  "section": "finance",\n',
         '  "title_ar": %s,\n' % js_str(p["title_ar"]),
         '  "title_en": %s,\n' % js_str(p["title_en"]),
         '  "desc_ar": %s,\n' % js_str(p["desc_ar"]),
         '  "desc_en": %s,\n' % js_str(p["desc_en"]),
         '  "tags_ar": %s,\n' % js_arr(p["tags_ar"]),
         '  "tags_en": %s,\n' % js_arr(p["tags_en"]),
         "  \"ar\": %s,\n" % js_str(p["ar"]),
         "  \"en\": %s\n" % js_str(p["en"]),
         "}"]
    blocks.append("".join(b))
out.write(",\n".join(blocks))
out.write("\n);\n")
open(os.path.join(ROOT, "data/s-finance.js"), "w", encoding="utf-8").write(out.getvalue())

# ---------- ٣) صفحات البرومبتات ----------
def get_vars(text):
    seen, res = set(), []
    for m in re.findall(r"\[([^\]]{1,40})\]", text):
        k = m.strip()
        if k and k not in seen:
            seen.add(k); res.append(k)
    return res

def page_main(p, idx):
    fam = FAM[PAGES[p["id"]]["family"]]
    pg = PAGES[p["id"]]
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
    rel.append('<li><a href="./">كل برومبتات مالي ومحاسبة</a></li>')
    for u, n in (("../../prompts/data/", "بيانات وإكسل"), ("../../prompts/work/", "شغل وإنتاجية"), ("../../prompts/sales/", "بيع وعروض"), ("../../prompts/legal/", "قانوني وعقود"), ("../../tools/", "أدوات")):
        rel.append('<li><a href="%s">%s</a></li>' % (u, n))
    h.append('<section class="callout">\n<h2>برومبتات قريبة</h2>\n<ul class="related">%s</ul>\n</section>\n' % "".join(rel))
    h.append('<p class="updated">آخر تحديث للصفحة: %s</p>\n</div>\n</main>\n' % DATE_AR)
    return "".join(h)

def patch_head(prefix, p, published):
    url = SITE + SEC_URL + p["id"]
    title = "%s — برومبت جاهز بالعربي والإنجليزي | برومبتي" % p["title_ar"]
    desc = "%s برومبت جاهز للنسخ في قسم مالي ومحاسبة، بالعربي والإنجليزي، مجاني وبدون تسجيل." % p["desc_ar"]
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
    path = os.path.join(ROOT, "prompts/finance/%s.html" % p["id"])
    if os.path.exists(path):
        oldtxt = open(path, encoding="utf-8").read()
        i2, j2 = oldtxt.index("<main"), oldtxt.index("</main>") + len("</main>")
        prefix, suffix = oldtxt[:i2], oldtxt[j2:]
        if "rating.css" not in prefix:
            prefix = prefix.replace("</head>", '<link rel="stylesheet" href="../../assets/rating.css">\n</head>')
        if "rating.js" not in suffix:
            suffix = suffix.replace('<script defer src="../../assets/pages.js"></script>', '<script defer src="../../assets/pages.js"></script>\n<script src="../../assets/rating.js" defer></script>')
        m = re.search(r'"datePublished":\s*"([\d-]+)"', prefix)
        published = m.group(1) if m else "2026-12-21"
    else:
        prefix, suffix, published = TPL_PREFIX, TPL_SUFFIX, DATE_ISO
    open(path, "w", encoding="utf-8").write(patch_head(prefix, p, published) + page_main(p, idx) + suffix)

# ---------- ٤) صفحة الفهرس ----------
path = os.path.join(ROOT, "prompts/finance/index.html")
oldtxt = open(path, encoding="utf-8").read()
i2, j2 = oldtxt.index("<main"), oldtxt.index("</main>") + len("</main>")
prefix, suffix = oldtxt[:i2], oldtxt[j2:]
title = "برومبتات مالي ومحاسبة جاهزة بالعربي — 11 برومبت | برومبتي"
desc = "11 برومبت مالي ومحاسبي جاهز للنسخ بالعربي والإنجليزي: نموذج مالي، تدفق نقدي، تسعير منتج، فاتورة ضريبية، تقفيل شهر، تحصيل الديون، تكلفة الإعلان، يومية الفريلانسر، الأقساط، قراءة القوائم، والرانواي."
url = SITE + SEC_URL
prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
prefix = re.sub(r'<meta property="og:title" content="[^"]*">', lambda m: '<meta property="og:title" content="%s">' % esc(title), prefix, count=1)
prefix = re.sub(r'<meta property="og:description" content="[^"]*">', lambda m: '<meta property="og:description" content="%s">' % esc(desc), prefix, count=1)
prefix = re.sub(r'<meta name="twitter:title" content="[^"]*">', lambda m: '<meta name="twitter:title" content="%s">' % esc(title), prefix, count=1)
prefix = re.sub(r'<meta name="twitter:description" content="[^"]*">', lambda m: '<meta name="twitter:description" content="%s">' % esc(desc), prefix, count=1)
coll = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "برومبتات مالي ومحاسبة جاهزة بالعربي",
        "inLanguage": "ar", "url": url, "isPartOf": {"@type": "WebSite", "name": "برومبتي", "url": SITE + "/"},
        "mainEntity": {"@type": "ItemList", "numberOfItems": len(prompts),
                       "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": p["title_ar"]} for i, p in enumerate(prompts)]}}
js = re.findall(r'<script type="application/ld\+json">.*?</script>', prefix, flags=re.S)
if js:
    prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(coll, ensure_ascii=False), 1)

h = ['<main class="page">\n  <div class="wrap">\n']
h.append('    <nav class="crumbs" aria-label="مسار التنقل"><a href="../../">الرئيسية</a><span>/</span><span>%s</span></nav>\n' % SEC_CRUMB)
h.append('    <h1 class="page-title">برومبتات مالي ومحاسبة جاهزة بالعربي</h1>\n')
h.append('    <p class="page-lede">11 برومبت مالي ومحاسبي جاهز للنسخ: نموذج مالي 12 شهر، تدفق نقدي والشهور الخطر، تكلفة المنتج وتسعيره، فاتورة ضريبية بالحساب، تقفيل الشهر، أعمار الديون ورسايل التحصيل، سقف تكلفة الإعلان، يومية الفريلانسر، أقساط ولا كاش، قراءة قائمة الدخل، والرانواي. كل واحد أمر كامل بالعربي ومعاه نسخته الإنجليزية، وصفحة فيها الخانات والخطوات والمثال والأسئلة الشائعة.</p>\n')
h.append('    <p class="page-lede" style="font-size:14px">عايز تدور جوه القسم كله؟ <a href="../../?q=مالي ومحاسبة" style="color:var(--text)">افتحه في المكتبة مع البحث</a>.</p>\n')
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
 ("القسم ده لمين؟", "لأي حد بيدير فلوس: صاحب مشروع صغير، متجر أونلاين، فريلانسر، أو محاسب بيجهز شغل عميل. البرومبتات بتطلع جداول وقوايم ورسايل، والتنفيذ المحاسبي النهائي بيفضل لمحاسب."),
 ("أبدأ بأنهي برومبت؟", "لو مش عارف أرقامك: الرانواي الأول عشان تعرف إنت واقف فين. لو بتسعّر: تكلفة المنتج وتسعيره. لو عندك ديون متأخرة: أعمار الديون ورسايل التحصيل."),
 ("البرومبتات دي بديل عن محاسب؟", "لأ، ومفيش برومبت بيقول كده. هي بتوريك الأرقام والأسئلة الصح، والمراجعة والضرائب والقوائم الرسمية بتتعمل مع محاسب يعرف بلدك."),
 ("بتشتغل على أي موديل؟", "شات جي بي تي وكلود وجيميني وجروك. الحساب نفسه واحد في كلهم لو المدخلات واحدة، والفرق في الشرح المكتوب."),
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

# ---------- ٥) السايت ماب ----------
sp = os.path.join(ROOT, "sitemap.xml")
sm = open(sp, encoding="utf-8").read()
sec_u = url.rstrip("/") + "/"
if sec_u in sm:
    sm = re.sub(r'<url><loc>%s</loc><lastmod>[\d-]+</lastmod>' % re.escape(sec_u),
                '<url><loc>%s</loc><lastmod>%s</lastmod>' % (sec_u, DATE_ISO), sm)
new_lines = []
for p in prompts:
    u = SITE + SEC_URL + p["id"]
    if u in sm:
        sm = re.sub(r'<url><loc>%s</loc><lastmod>[\d-]+</lastmod>' % re.escape(u),
                    '<url><loc>%s</loc><lastmod>%s</lastmod>' % (u, DATE_ISO), sm)
    else:
        new_lines.append('  <url><loc>%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>' % (u, DATE_ISO))
if new_lines:
    anchor = '<url><loc>%sfinance-simple-model</loc>' % (SITE + SEC_URL)
    k = sm.index(anchor); end = sm.index("</url>", k) + len("</url>")
    sm = sm[:end] + "\n" + "\n".join(new_lines) + sm[end:]
open(sp, "w", encoding="utf-8").write(sm)

# ---------- ٦) كلمات البحث ----------
st = os.path.join(ROOT, "data/search-terms.js")
s = open(st, encoding="utf-8").read()
groups = """    /* ---- مالي ومحاسبة: كلام الناس اللي بتدوّر بيه على فلوسها (٢ يناير ٢٠٢٧) ---- */
    { "محاسبة": 3, "accounting": 3, "حسابات": 3, "دفتر حسابات": 3, "برنامج محاسبة": 3 },
    { "فاتورة ضريبية": 3, "tax invoice": 3, "فاتورة": 3, "قيمة مضافة": 3, "ضريبة": 3, "vat": 3 },
    { "تقفيل الشهر": 3, "month end close": 3, "تسوية بنك": 3, "مطابقة الحسابات": 3 },
    { "تحصيل": 3, "مديونية": 3, "ديون": 3, "receivables": 3, "عميل متأخر": 3, "فاتورة متأخرة": 3 },
    { "تكلفة الطلب": 3, "cac": 3, "cost per order": 3, "تكلفة الاعلان": 3, "حملة اعلانية": 2 },
    { "يومية": 3, "سعر اليوم": 3, "day rate": 3, "تسعير الخدمة": 3, "فريلانسر": 3 },
    { "اقساط": 3, "تقسيط": 3, "installment": 3, "مقدم": 2, "فايدة": 2, "شراء بالتقسيط": 3 },
    { "قائمة الدخل": 3, "الميزانية العمومية": 3, "income statement": 3, "balance sheet": 3, "ارباح وخسائر": 3 },
    { "رانواي": 3, "runway": 3, "سيولة": 3, "كام شهر": 2, "نفقات": 2 },
    { "نموذج مالي": 3, "financial model": 3, "توقعات مالية": 3, "break even": 3, "نقطة التعادل": 3 },
    { "تدفق نقدي": 3, "cash flow": 3, "كاش فلو": 3, "رصيد": 2 },
    { "هامش ربح": 3, "margin": 3, "ربح": 2, "تكلفة": 2, "تسعير": 3 },
"""
a2 = "  ],\n\n  /* وسوم بكلام الناس"
assert a2 in s, "groups anchor missing"
s = s.replace(a2, groups + a2, 1)
tags_map = {
 "finance-simple-model": ["نموذج مالي", "financial model", "توقعات"],
 "finance-cash-flow-risk": ["تدفق نقدي", "cash flow", "تحصيل"],
 "finance-product-cost-pricing": ["تسعير", "تكلفة", "هامش"],
 "finance-vat-invoice": ["فاتورة ضريبية", "ضريبة", "قيمة مضافة"],
 "finance-monthly-close": ["تقفيل شهر", "محاسبة", "دفاتر"],
 "finance-receivables-aging": ["تحصيل", "مديونية", "ديون"],
 "finance-ad-cost-ceiling": ["تكلفة الطلب", "اعلانات", "هامش"],
 "finance-freelance-day-rate": ["يومية", "فريلانسر", "تسعير"],
 "finance-installment-vs-cash": ["اقساط", "تقسيط", "قرار شراء"],
 "finance-read-statements": ["قائمة الدخل", "نسب مالية", "تحليل"],
 "finance-runway": ["رانواي", "سيولة", "كام شهر"],
}
tb = "".join('    %s: [%s],\n' % (json.dumps(k, ensure_ascii=False), ", ".join(json.dumps(x, ensure_ascii=False) for x in v)) for k, v in tags_map.items())
a3 = "  tags: {\n"
assert a3 in s
s = s.replace(a3, a3 + "    /* ---- مالي ومحاسبة (٢ يناير ٢٠٢٧) ---- */\n" + tb, 1)
open(st, "w", encoding="utf-8").write(s)

# ---------- ٧) الأرقام ----------
changed = {}
for dp, _, files in os.walk(ROOT):
    if "/.git" in dp or "/tools/__pycache__" in dp:
        continue
    for f in files:
        if not f.endswith((".html", ".js", ".txt")):
            continue
        fp = os.path.join(dp, f)
        t = open(fp, encoding="utf-8").read()
        if OLD_TOTAL not in t:
            continue
        n = t.count(OLD_TOTAL)
        t2 = t.replace(OLD_TOTAL, NEW_TOTAL)
        open(fp, "w", encoding="utf-8").write(t2)
        changed[os.path.relpath(fp, ROOT)] = n
print("totals updated:", changed)

# عدّاد القسم في صفحة المكتبة
libp = os.path.join(ROOT, "prompts/index.html")
lt = open(libp, encoding="utf-8").read()
lt2 = re.sub(r'(<a href="/prompts/finance/">مالي ومحاسبة</a><span class="tool-price">)\d+( برومبت</span>)', r'\g<1>11\g<2>', lt)
assert lt2 != lt, "finance count in library not updated"
open(libp, "w", encoding="utf-8").write(lt2)

# وصف القسم في sections.js
sc = os.path.join(ROOT, "data/sections.js")
sct = open(sc, encoding="utf-8").read()
oldesc = "    desc: \"نموذج مالي 12 شهر، تدفق نقدي، وتسعير منتج بالتكلفة الحقيقية.\" },"
newesc = "    desc: \"نموذج مالي وتدفق نقدي وتسعير، مع فاتورة ضريبية وتقفيل شهر وتحصيل ديون وسقف تكلفة الإعلان ويومية الفريلانسر والرانواي.\" },"
assert oldesc in sct
open(sc, "w", encoding="utf-8").write(sct.replace(oldesc, newesc, 1))

print("done: 11 pages + index + sitemap + search terms + numbers", NEW_TOTAL)
