# -*- coding: utf-8 -*-
import json, re, html, os, sys, io

ROOT = "/workspace/prompti"
sys.path.insert(0, os.path.join(ROOT, "tools"))
from content_a import PAGES_A
from content_b import PAGES_B
from content_c import PAGES_C
from content_d import PAGES_D
from content_new import NEW_PROMPTS, ENRICH
from content_fam import FAMILIES

PAGES = {}
for d in (PAGES_A, PAGES_B, PAGES_C, PAGES_D):
    PAGES.update(d)

SITE = "https://prompti.pages.dev"
SEC_AR = "وكلاء وبرومبتات نظام"
SEC_URL = "/prompts/agents/"
DATE_AR = "29 ديسمبر 2026"
DATE_ISO = "2026-12-29"

prompts = json.load(open("/tmp/agents.json", encoding="utf-8"))

# 1) تعميق الأربعة الأقل عمقًا
for p in prompts:
    e = ENRICH.get(p["id"])
    if e:
        p["ar"] = p["ar"].rstrip() + e["ar_add"]
        p["en"] = p["en"].rstrip() + e["en_add"]

# 2) إضافة الستة الجديدة
existing_ids = {p["id"] for p in prompts}
for np in NEW_PROMPTS:
    assert np["id"] not in existing_ids, np["id"]
    d = dict(np)
    d["section"] = "agents"
    prompts.append(d)

assert len(prompts) == 40, len(prompts)
assert all(p["id"] in PAGES for p in prompts), [p["id"] for p in prompts if p["id"] not in PAGES]

# 3) كتابة ملف البيانات
def js_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n") + '"'

def js_arr(a):
    return "[" + ", ".join(js_str(x) for x in a) + "]"

out = io.StringIO()
out.write("/* قسم: agents — ٤٠ برومبت (اتحدّث ٢٩ ديسمبر ٢٠٢٦: ٦ برومبتات جديدة + تعميق ٤) */\n")
out.write("window.PROMPTS = window.PROMPTS || [];\n\nwindow.PROMPTS.push(\n")
blocks = []
for p in prompts:
    b = []
    b.append("{\n")
    b.append('  id: %s,\n' % js_str(p["id"]))
    b.append('  section: "agents",\n')
    b.append('  title_ar: %s,\n' % js_str(p["title_ar"]))
    b.append('  title_en: %s,\n' % js_str(p["title_en"]))
    b.append('  desc_ar: %s,\n' % js_str(p["desc_ar"]))
    b.append('  desc_en: %s,\n' % js_str(p["desc_en"]))
    b.append('  tags_ar: %s,\n' % js_arr(p["tags_ar"]))
    b.append('  tags_en: %s,\n' % js_arr(p["tags_en"]))
    b.append("  ar: `%s`,\n" % p["ar"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${"))
    b.append("  en: `%s`\n" % p["en"].replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${"))
    b.append("}")
    blocks.append("".join(b))
out.write(",\n".join(blocks))
out.write("\n);\n")
open(os.path.join(ROOT, "data/s-agents.js"), "w", encoding="utf-8").write(out.getvalue())

# 4) صفحات البرومبتات
def esc(s):
    return html.escape(s, quote=True)

def get_vars(text):
    seen, res = set(), []
    for m in re.findall(r"\[([^\]]{1,40})\]", text):
        k = m.strip()
        if k and k not in seen:
            seen.add(k)
            res.append(k)
    return res

def page_main(p, idx):
    fam = FAMILIES[PAGES[p["id"]]["family"]]
    pg = PAGES[p["id"]]
    vars_ = get_vars(p["ar"])[:10]
    tags = "، ".join(p["tags_ar"][:3])
    h = []
    h.append('<main class="wrap page">\n<div class="wrap">\n')
    h.append('<nav class="crumbs" aria-label="مسار التنقل"><a href="../../">الرئيسية</a><span>/</span><a href="./">%s</a><span>/</span><span>%s</span></nav>\n' % (SEC_AR, esc(p["title_ar"])))
    h.append('<h1 class="page-title">%s</h1>\n' % esc(p["title_ar"]))
    h.append('<p class="page-lede">%s</p>\n' % esc(pg["lede"]))
    h.append('<p class="page-lede" style="font-size:13.5px;opacity:.75" dir="ltr">%s — %s</p>\n' % (esc(p["title_en"]), esc(p["desc_en"])))
    h.append('<div class="facts"><div><span>القسم</span><b><a href="./">%s</a></b></div><div><span>المناسب لـ</span><b>%s</b></div><div><span>الخانات</span><b>%d خانة تتغير على حالتك</b></div></div>\n' % (SEC_AR, esc(tags), len(vars_)))
    # 1
    h.append('<section class="step">\n<div class="step-head"><span class="step-num ok">1</span><h2>البرومبت العربي كامل</h2></div>\n')
    h.append('<p class="step-why">انسخه زي ما هو والصقه في المحادثة. اقرأ اللي بين الأقواس المربعة واستبدله بحالتك، أو سيب الوكيل يسألك عليه.</p>\n')
    h.append('<div class="pblock">\n<div class="pblock-head"><span>النسخة العربية</span><button class="copy-btn" type="button">نسخ</button></div>\n')
    h.append('<pre class="pblock-text">%s</pre>\n</div>\n' % esc(p["ar"]))
    h.append('<details class="pen"><summary>النسخة الإنجليزية</summary>\n<div class="pblock">\n')
    h.append('<div class="pblock-head"><span>English</span><button class="copy-btn" type="button">Copy</button></div>\n')
    h.append('<pre class="pblock-text" dir="ltr">%s</pre>\n</div>\n</details>\n</section>\n' % esc(p["en"]))
    # 2 vars
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">2</span><h2>الخانات اللي تتعبيها</h2></div>\n')
    h.append('<p class="step-why">دي الحاجات اللي البرومبت سايب مكانها لك. اكتبها في مكان الأقواس المربعة قبل ما تنسخ، ولو مش موجودة سيب الوكيل يسألك.</p>\n')
    h.append('<ul class="varlist">%s</ul>\n</section>\n' % "".join("<li><b>%s</b></li>" % esc(v) for v in vars_))
    # 3 models
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">3</span><h2>الموديلات اللي يشتغل عليها</h2></div>\n')
    h.append('<p class="step-why">%s</p>\n</section>\n' % esc(fam["models"]))
    # 4 howto
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">4</span><h2>إزاي تستخدمه</h2></div>\n')
    for i, (t, txt) in enumerate(fam["howto"], 1):
        h.append('<div class="hstep"><div class="step-head"><span class="step-num">%d</span><h3>%s</h3></div><p class="step-why">%s</p></div>\n' % (i, esc(t), esc(txt)))
    h.append('</section>\n')
    # 5 example
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">5</span><h2>مثال على المخرجات</h2></div>\n')
    h.append('<div class="hstep"><div class="step-head"><span class="step-num">·</span><h3>%s</h3></div><p class="step-why">%s</p></div>\n</section>\n' % (esc(pg["ex_title"]), esc(pg["ex"])))
    # 6 faq
    h.append('<section class="step">\n<div class="step-head"><span class="step-num">6</span><h2>أسئلة شائعة</h2></div>\n<dl class="faq">\n')
    for q, a in pg["faq"]:
        h.append('<dt>%s</dt><dd>%s</dd>' % (esc(q), esc(a)))
    h.append('\n</dl>\n</section>\n')
    # related
    sib = [prompts[(idx + k) % len(prompts)] for k in (1, 2, 3, -1, -2, -3)]
    rel = ['<li><a href="%s">%s</a></li>' % (s["id"], esc(s["title_ar"])) for s in sib]
    rel.append('<li><a href="./">كل برومبتات وكلاء وبرومبتات نظام</a></li>')
    for u, n in (("../../prompts/code/", "برمجة وأدوات كود"), ("../../prompts/work/", "شغل وإنتاجية"), ("../../prompts/support/", "خدمة عملاء"), ("../../prompts/data/", "بيانات وإكسل"), ("../../professions/", "برومبتات حسب مهنتك")):
        rel.append('<li><a href="%s">%s</a></li>' % (u, n))
    h.append('<section class="callout">\n<h2>برومبتات قريبة</h2>\n<ul class="related">%s</ul>\n</section>\n' % "".join(rel))
    h.append('<p class="updated">آخر تحديث للصفحة: %s</p>\n</div>\n</main>\n' % DATE_AR)
    return "".join(h)

def patch_head(prefix, p, published):
    url = SITE + SEC_URL + p["id"]
    title = "%s — برومبت جاهز بالعربي والإنجليزي | برومبتي" % p["title_ar"]
    desc = "%s برومبت جاهز للنسخ في قسم وكلاء وبرومبتات نظام، بالعربي والإنجليزي، مجاني وبدون تسجيل." % p["desc_ar"]
    kw = ", ".join(p["tags_ar"] + p["tags_en"])
    prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
    prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
    prefix = re.sub(r'<link rel="canonical" href="[^"]*">', lambda m: '<link rel="canonical" href="%s">' % url, prefix, count=1)
    prefix = re.sub(r'<meta property="og:url" content="[^"]*">', lambda m: '<meta property="og:url" content="%s">' % url, prefix, count=1)
    prefix = re.sub(r'<meta property="og:title" content="[^"]*">', lambda m: '<meta property="og:title" content="%s">' % esc(title), prefix, count=1)
    prefix = re.sub(r'<meta property="og:description" content="[^"]*">', lambda m: '<meta property="og:description" content="%s">' % esc(desc), prefix, count=1)
    prefix = re.sub(r'<meta name="twitter:title" content="[^"]*">', lambda m: '<meta name="twitter:title" content="%s">' % esc(title), prefix, count=1)
    prefix = re.sub(r'<meta name="twitter:description" content="[^"]*">', lambda m: '<meta name="twitter:description" content="%s">' % esc(desc), prefix, count=1)
    article = {
        "@context": "https://schema.org", "@type": "Article",
        "headline": p["title_ar"], "alternativeHeadline": p["title_en"], "description": p["desc_ar"],
        "inLanguage": "ar", "url": url,
        "mainEntityOfPage": {"@type": "WebPage", "@id": url},
        "dateModified": DATE_ISO, "datePublished": published,
        "author": {"@type": "Organization", "name": "برومبتي", "url": SITE + "/"},
        "publisher": {"@type": "Organization", "name": "برومبتي", "url": SITE + "/"},
        "about": {"@type": "Thing", "name": SEC_AR},
        "keywords": kw,
    }
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": SEC_AR, "item": SITE + SEC_URL},
        {"@type": "ListItem", "position": 3, "name": p["title_ar"], "item": url}]}
    js = [m for m in re.findall(r'<script type="application/ld\+json">.*?</script>', prefix, flags=re.S)]
    if len(js) >= 2:
        prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(article, ensure_ascii=False), 1)
        prefix = prefix.replace(js[1], '<script type="application/ld+json">%s</script>' % json.dumps(bc, ensure_ascii=False), 1)
    return prefix

tmpl_path = os.path.join(ROOT, "prompts/agents/agents-system-prompt.html")
tmpl = open(tmpl_path, encoding="utf-8").read()
mi = tmpl.index("<main")
me = tmpl.index("</main>") + len("</main>")
TPL_PREFIX, TPL_SUFFIX = tmpl[:mi], tmpl[me:]

written = 0
for idx, p in enumerate(prompts):
    path = os.path.join(ROOT, "prompts/agents/%s.html" % p["id"])
    if os.path.exists(path):
        old = open(path, encoding="utf-8").read()
        i2, j2 = old.index("<main"), old.index("</main>") + len("</main>")
        prefix, suffix = old[:i2], old[j2:]
        published = "2026-12-26"
        m = re.search(r'"datePublished":"([\d-]+)"', prefix)
        if m:
            published = m.group(1)
    else:
        prefix, suffix = TPL_PREFIX, TPL_SUFFIX
        published = DATE_ISO
    prefix = patch_head(prefix, p, published)
    body = page_main(p, idx)
    open(path, "w", encoding="utf-8").write(prefix + body + suffix)
    written += 1

print("pages written:", written)
