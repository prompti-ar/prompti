# -*- coding: utf-8 -*-
import json, re, html, os, sys

ROOT = "/workspace/prompti"
sys.path.insert(0, os.path.join(ROOT, "tools"))
from photo_new_a import PHOTO_NEW_A
from photo_new_b import PHOTO_NEW_B
from photo_fam import PHOTO_FAMILIES, PHOTO_FAM
from photo_pages_a import PHOTO_PAGES_A
from photo_pages_b import PHOTO_PAGES_B
from photo_pages_c import PHOTO_PAGES_C

SITE = "https://prompti.pages.dev"
SEC = "photo"
SEC_AR = "تصوير وصور"
SEC_CRUMB = "برومبتات تصوير وصور"
SEC_URL = "/prompts/photo/"
DATE_AR = "30 ديسمبر 2026"
DATE_ISO = "2026-12-30"
OLD_TOTAL, NEW_TOTAL = "646", "654"

PAGES = {}
PAGES.update(PHOTO_PAGES_A); PAGES.update(PHOTO_PAGES_B); PAGES.update(PHOTO_PAGES_C)

def esc(s): return html.escape(s, quote=True)

def norm(d):
    # من صيغة s-photo.js إلى صيغة موحدة
    return {"id": d["id"], "section": SEC,
            "title_ar": d.get("title_ar", d.get("t_ar")), "title_en": d.get("title_en", d.get("t_en")),
            "desc_ar": d.get("desc_ar", d.get("d_ar")), "desc_en": d.get("desc_en", d.get("d_en")),
            "tags_ar": d["tags_ar"], "tags_en": d["tags_en"], "ar": d["ar"], "en": d["en"]}

prompts = [norm(p) for p in json.load(open("/tmp/photo.json", encoding="utf-8"))]
old_ids = {p["id"] for p in prompts}
for np in PHOTO_NEW_A + PHOTO_NEW_B:
    assert np["id"] not in old_ids, np["id"]
    prompts.append(norm(np))
assert len(prompts) == 52, len(prompts)
missing = [p["id"] for p in prompts if p["id"] not in PAGES or p["id"] not in PHOTO_FAM]
assert not missing, missing

# ---------- ١) ملف البيانات: الإضافات (٨ قديمة + ٨ جديدة) ----------
extra = [p for p in prompts if p["id"] in {
 "photo-3d-background","photo-beach-scene","photo-desert-scene","photo-party-scene",
 "photo-plain-backdrop","photo-cartoon-style","photo-watermark","photo-car-listing"}]
extra += [norm(p) for p in PHOTO_NEW_A + PHOTO_NEW_B]
body = ",\n".join(json.dumps(p, ensure_ascii=False, indent=1) for p in extra)
open(os.path.join(ROOT, "data/s-photo-extra.js"), "w", encoding="utf-8").write(
  "/* قسم: photo — إضافات (خلفيات ومواقف + ٨ برومبتات جديدة ٣٠ ديسمبر ٢٠٢٦) */\n"
  "window.PROMPTS = window.PROMPTS || [];\nwindow.PROMPTS.push(\n" + body + "\n);\n")

# ---------- ٢) صفحات البرومبتات ----------
def get_vars(text):
    seen, res = set(), []
    for m in re.findall(r"\[([^\]]{1,90})\]", text):
        k = m.strip()
        if k and k not in seen:
            seen.add(k); res.append(k)
    return res

def page_main(p, idx):
    pg = PAGES[p["id"]]; fam = PHOTO_FAMILIES[PHOTO_FAM[p["id"]]]
    vars_ = get_vars(p["ar"])[:10]
    tags = "، ".join(p["tags_ar"][:3])
    h = ['<main class="wrap page">\n']
    h.append('<nav class="crumbs" aria-label="مسار التنقل"><a href="/">الرئيسية</a><span>/</span><a href="/prompts/photo/">%s</a><span>/</span><span>%s</span></nav>\n' % (SEC_CRUMB, esc(p["title_ar"])))
    h.append('<h1 class="page-title">%s</h1>\n' % esc(p["title_ar"]))
    h.append('<p class="page-lede">%s</p>\n' % esc(pg.get("lede") or p["desc_ar"]))
    h.append('<p class="page-lede" style="font-size:13.5px;opacity:.75" dir="ltr">%s — %s</p>\n' % (esc(p["title_en"]), esc(p["desc_en"])))
    h.append('<div class="facts"><div><span>القسم</span><b><a href="/prompts/photo/">%s</a></b></div><div><span>المناسب لـ</span><b>%s</b></div><div><span>الخانات</span><b>%d خانة تتغير على حالتك</b></div></div>\n' % (SEC_AR, esc(tags), len(vars_)))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num ok">1</span><h2>البرومبت العربي كامل</h2></div>\n')
    h.append('<p class="step-why">انسخه زي ما هو والصقه في المحادثة. اقرأ اللي بين الأقواس المربعة واستبدله بحالتك.</p>\n')
    h.append('<div class="pblock">\n<div class="pblock-head"><span>النسخة العربية</span><button class="copy-btn" type="button">نسخ</button></div>\n')
    h.append('<pre class="pblock-text">%s</pre>\n</div>\n' % esc(p["ar"]))
    h.append('<details class="pen"><summary>النسخة الإنجليزية</summary>\n<div class="pblock">\n')
    h.append('<div class="pblock-head"><span>English</span><button class="copy-btn" type="button">Copy</button></div>\n')
    h.append('<pre class="pblock-text" dir="ltr">%s</pre>\n</div>\n</details>\n</section>\n' % esc(p["en"]))
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">2</span><h2>الخانات اللي تتعبيها</h2></div>\n')
    h.append('<p class="step-why">دي الحاجات اللي البرومبت سايب مكانها لك. اكتبها في مكان الأقواس المربعة قبل ما تنسخ.</p>\n')
    if vars_:
        h.append('<ul class="varlist">%s</ul>\n</section>\n' % "".join("<li><b>%s</b></li>" % esc(v) for v in vars_))
    else:
        h.append('<p class="step-why">البرومبت ده مش سايب خانات — انسخه زي ما هو.</p>\n</section>\n')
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
    rel.append('<li><a href="/prompts/photo/">كل برومبتات تصوير وصور</a></li>')
    for u, n in (("/prompts/image-edit/", "تحرير الصور"), ("/prompts/video/", "فيديو"),
                 ("/prompts/social/", "سوشيال ميديا"), ("/product-images/", "صور المنتجات"),
                 ("/prompts/design/", "تصميم"), ("/tools/", "أدوات")):
        rel.append('<li><a href="%s">%s</a></li>' % (u, n))
    h.append('<section class="callout">\n<h2>برومبتات قريبة</h2>\n<ul class="related">%s</ul>\n</section>\n' % "".join(rel))
    h.append('<p class="updated">آخر تحديث للصفحة: %s</p>\n</main>\n' % DATE_AR)
    return "".join(h)

def patch_head(prefix, p, published):
    url = SITE + SEC_URL + p["id"]
    title = "%s — برومبت جاهز بالعربي والإنجليزي | برومبتي" % p["title_ar"]
    desc = "%s برومبت جاهز للنسخ في قسم تصوير وصور، بالعربي والإنجليزي، مجاني وبدون تسجيل." % p["desc_ar"]
    kw = ", ".join(p["tags_ar"] + p["tags_en"])
    prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
    prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
    prefix = re.sub(r'<link rel="canonical" href="[^"]*">', lambda m: '<link rel="canonical" href="%s">' % url, prefix, count=1)
    for prop in ("og:url",):
        prefix = re.sub(r'<meta property="%s" content="[^"]*">' % prop, lambda m: '<meta property="%s" content="%s">' % (prop, url), prefix, count=1)
    for pat, val in ((r'<meta property="og:title" content="[^"]*">', title), (r'<meta property="og:description" content="[^"]*">', desc),
                     (r'<meta name="twitter:title" content="[^"]*">', title), (r'<meta name="twitter:description" content="[^"]*">', desc)):
        prefix = re.sub(pat, lambda m, v=val: re.sub(r'content="[^"]*"', 'content="%s"' % esc(v), m.group(0)), prefix, count=1)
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

tmpl = open(os.path.join(ROOT, "prompts/photo/photo-product-studio.html"), encoding="utf-8").read()
mi, me = tmpl.index("<main"), tmpl.index("</main>") + len("</main>")
TPL_PREFIX, TPL_SUFFIX = tmpl[:mi], tmpl[me:]

for idx, p in enumerate(prompts):
    path = os.path.join(ROOT, "prompts/photo/%s.html" % p["id"])
    if os.path.exists(path):
        old = open(path, encoding="utf-8").read()
        i2, j2 = old.index("<main"), old.index("</main>") + len("</main>")
        prefix, suffix = old[:i2], old[j2:]
        m = re.search(r'"datePublished":"([\d-]+)"', prefix)
        published = m.group(1) if m else "2026-12-09"
    else:
        prefix, suffix, published = TPL_PREFIX, TPL_SUFFIX, DATE_ISO
    open(path, "w", encoding="utf-8").write(patch_head(prefix, p, published) + page_main(p, idx) + suffix)

# ---------- ٣) صفحة الفهرس ----------
path = os.path.join(ROOT, "prompts/photo/index.html")
old = open(path, encoding="utf-8").read()
i2, j2 = old.index("<main"), old.index("</main>") + len("</main>")
prefix, suffix = old[:i2], old[j2:]
title = "برومبتات تصوير وصور جاهزة بالعربي — 52 برومبت | برومبتي"
desc = "52 برومبت تصوير وصور جاهز للنسخ بالعربي والإنجليزي: صور المنتجات، البورتريه، الهوية، تفريش الشقق، ترميم وتلوين الصور القديمة، خلفيات 3D، والنص العربي على الصور."
url = SITE + SEC_URL
prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
for pat, val in ((r'<meta property="og:title" content="[^"]*">', title), (r'<meta property="og:description" content="[^"]*">', desc),
                 (r'<meta name="twitter:title" content="[^"]*">', title), (r'<meta name="twitter:description" content="[^"]*">', desc)):
    prefix = re.sub(pat, lambda m, v=val: re.sub(r'content="[^"]*"', 'content="%s"' % esc(v), m.group(0)), prefix, count=1)
coll = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "برومبتات تصوير وصور جاهزة بالعربي",
        "inLanguage": "ar", "url": url, "isPartOf": {"@type": "WebSite", "name": "برومبتي", "url": SITE + "/"},
        "mainEntity": {"@type": "ItemList", "numberOfItems": len(prompts),
                       "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": p["title_ar"]} for i, p in enumerate(prompts)]}}
js = re.findall(r'<script type="application/ld\+json">.*?</script>', prefix, flags=re.S)
if js:
    prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(coll, ensure_ascii=False), 1)

h = ['<main class="page">\n  <div class="wrap">\n']
h.append('    <nav class="crumbs" aria-label="مسار التنقل"><a href="../../">الرئيسية</a><span>/</span><span>%s</span></nav>\n' % SEC_CRUMB)
h.append('    <h1 class="page-title">برومبتات تصوير وصور جاهزة بالعربي</h1>\n')
h.append('    <p class="page-lede">52 برومبت تصوير وصور جاهز للنسخ: صور المنتجات بجودة استوديو، البورتريه وصور الهوية، تفريش الشقق الفاضية، زوايا المنتج، ترميم وتلوين الصور القديمة، خلفيات 3D، والنص العربي على الصور. كل برومبت أمر كامل بالعربي ومعاه نسخته الإنجليزية، وصفحة فيها الخانات والخطوات والمثال والأسئلة الشائعة.</p>\n')
h.append('    <p class="page-lede" style="font-size:14px">عايز تدور جوه القسم كله؟ <a href="../../?q=تصوير وصور" style="color:var(--text)">افتحه في المكتبة مع البحث</a>.</p>\n')
h.append('    <p class="page-lede" style="font-size:14px">بتجهّز صور منتجات لمتجرك؟ الصفحة المجمّعة <a href="/product-images/" style="color:var(--text)">برومبتات صور المنتجات</a> فيها 12 برومبت مختارين من القسم ده.</p>\n')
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
 ("القسم ده بيغطي إيه؟", "كل اللي بيتعمل بالصور بالذكاء الاصطناعي: صور المنتجات للمتاجر، البورتريه وصور الهوية، تفريش الشقق، ترميم وتلوين الصور القديمة، الخلفيات والمشاهد، وتجهيز الصور للطباعة والسوشيال."),
 ("أبدأ بأنهي برومبت؟", "لو بتجهّز متجر: photo-product-studio وبعده photo-background-clean. لو محتاج صورة شخصية: photo-cv-headshot. لو عندك صور قديمة: photo-restore-old وبعده photo-colorize-old."),
 ("البرومبتات دي بتشتغل على إيه؟", "شات جي بي تي، جيميني، ميدجورني، فلوكس، وفوتوشوب للتعديل. كل صفحة فيها نص الموديلات المناسبة للبرومبت ده بالظبط."),
 ("الصور المولّدة تنفع أبيعها؟", "راجع شروط الأداة اللي استخدمتها. معظمها بيسمح بالاستخدام التجاري في الخطط المدفوعة، وممنوع تدّعي إن صورة حقيقية لمكان أو شخص حقيقي."),
]
h.append('    <section class="step">\n      <div class="step-head"><span class="step-num">·</span><h2>أسئلة عن القسم</h2></div>\n      <dl class="faq">\n')
for q, a in faq:
    h.append('        <dt>%s</dt><dd>%s</dd>' % (esc(q), esc(a)))
h.append('\n      </dl>\n    </section>\n')
h.append('    <p class="updated">آخر تحديث للصفحة: %s</p>\n  </div>\n</main>\n' % DATE_AR)
open(path, "w", encoding="utf-8").write(prefix + "".join(h) + suffix)

# ---------- ٤) السايت ماب ----------
sm = open(os.path.join(ROOT, "sitemap.xml"), encoding="utf-8").read()
new_ids = [p["id"] for p in prompts if p["id"] not in old_ids]
add = "".join('  <url><loc>%s%s%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n'
              % (SITE, SEC_URL, i, DATE_ISO) for i in new_ids)
anchor = "  <url><loc>%s%sphoto-car-listing</loc>" % (SITE, SEC_URL)
k = sm.index(anchor)
sm = sm[:k] + add + sm[k:]
sm = re.sub(r"(<loc>%s%s[^<]*</loc><lastmod>)[\d-]+(</lastmod>)" % (re.escape(SITE), re.escape(SEC_URL)),
            lambda m: m.group(1) + DATE_ISO + m.group(2), sm)
open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8").write(sm)

# ---------- ٥) كلمات البحث ----------
st = open(os.path.join(ROOT, "data/search-terms.js"), encoding="utf-8").read()
GROUPS = [
 '{"صورة منتج":3,"صور منتجات":3,"product photo":3,"صور متجر":3}',
 '{"صورة بروفايل":3,"صورة شخصية":3,"headshot":3,"صورة سيرة":3}',
 '{"صورة هوية":3,"صورة جواز":3,"passport photo":3,"مقاس الصورة":3}',
 '{"تفريش شقة":3,"virtual staging":3,"غرفة فاضية":3,"فرش شقة للايجار":3}',
 '{"ترميم صور":3,"صور قديمة":3,"photo restoration":3,"تلوين صور":3}',
 '{"خلفية صورة":3,"تغيير الخلفية":3,"background":3,"خلفية بيضاء":3}',
 '{"تحسين جودة الصورة":3,"تكبير صورة":3,"upscale":3,"صورة مشوشة":3}',
 '{"برومبت صورة":3,"برومبتات صور":3,"image prompt":3,"وصف صورة":3}',
 '{"ملابس على موديل":3,"صور ملابس":3,"fashion product photo":3,"متجر ملابس":3}',
 '{"علامة مائية":3,"watermark":3,"حماية الصور":3}',
 '{"صورة طعام":3,"food photo":3,"صور اكل":3,"منيو":3}',
 '{"صور عقارات":3,"real estate photo":3,"صور شقق":3,"اعلان شقة":3}',
]
ins = "".join("    /* ---- تصوير وصور (مضافة ٣٠ ديسمبر ٢٠٢٦) ---- */\n" if i == 0 else "" for i in range(1))
blocks = "".join("    %s,\n" % g for g in GROUPS)
st = st.replace("  groups: [\n", "  groups: [\n    /* ---- تصوير وصور (مضافة ٣٠ ديسمبر ٢٠٢٦) ---- */\n" + blocks, 1)
tags = {}
for p in prompts:
    tags[p["id"]] = (p["tags_ar"][:5] + p["tags_en"][:3])
tagbody = "".join('    "%s": %s,\n' % (k2, json.dumps(v, ensure_ascii=False)) for k2, v in tags.items() if ('"%s"' % k2) not in st)
st = st.replace("  tags: {\n", "  tags: {\n    /* ---- تصوير وصور ---- */\n" + tagbody, 1)
open(os.path.join(ROOT, "data/search-terms.js"), "w", encoding="utf-8").write(st)

# ---------- ٦) الأرقام ----------
FILES = ["404.html", "about/index.html", "assets/app.js", "config.js", "customer-replies/index.html",
         "excel/index.html", "facebook-ads/index.html", "index.html", "llms.txt", "product-images/index.html",
         "professions/index.html", "prompts/index.html", "social-posts/index.html", "teachers/index.html", "README.md"]
for f in FILES:
    fp = os.path.join(ROOT, f)
    if not os.path.exists(fp): continue
    s = open(fp, encoding="utf-8").read(); o = s
    s = s.replace(OLD_TOTAL + " برومبت", NEW_TOTAL + " برومبت").replace(">" + OLD_TOTAL + "<", ">" + NEW_TOTAL + "<").replace('"' + OLD_TOTAL + '"', '"' + NEW_TOTAL + '"')
    s = s.replace("٦٤٦ برومبت", "٦٥٤ برومبت")
    if s != o: open(fp, "w", encoding="utf-8").write(s)

pi = os.path.join(ROOT, "prompts/index.html")
s = open(pi, encoding="utf-8").read()
s = s.replace('<a href="/prompts/photo/">تصوير وصور</a><span class="tool-price">44 برومبت</span>',
              '<a href="/prompts/photo/">تصوير وصور</a><span class="tool-price">52 برومبت</span>')
open(pi, "w", encoding="utf-8").write(s)
print("done:", len(prompts), "prompts;", len(new_ids), "new; sitemap urls:", sm.count("<loc>"))
