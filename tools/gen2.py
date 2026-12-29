# -*- coding: utf-8 -*-
import json, re, html, os, io, sys

ROOT = "/workspace/prompti"
SITE = "https://prompti.pages.dev"
SEC_AR = "وكلاء وبرومبتات نظام"
SEC_URL = "/prompts/agents/"
DATE_AR = "29 ديسمبر 2026"
DATE_ISO = "2026-12-29"
N = 40

def esc(s):
    return html.escape(s, quote=True)

prompts = json.load(open("/tmp/agents.json", encoding="utf-8"))
# نقرأ الملف المكتوب حديثًا بدل النسخة القديمة
sys.path.insert(0, os.path.join(ROOT, "tools"))
from content_new import NEW_PROMPTS, ENRICH
for p in prompts:
    e = ENRICH.get(p["id"])
    if e:
        p["ar"] = p["ar"].rstrip() + e["ar_add"]
        p["en"] = p["en"].rstrip() + e["en_add"]
ids = {p["id"] for p in prompts}
for np in NEW_PROMPTS:
    if np["id"] not in ids:
        d = dict(np); d["section"] = "agents"; prompts.append(d)
assert len(prompts) == N, len(prompts)

# ---------- ١) صفحة فهرس القسم ----------
path = os.path.join(ROOT, "prompts/agents/index.html")
old = open(path, encoding="utf-8").read()
i2, j2 = old.index("<main"), old.index("</main>") + len("</main>")
prefix, suffix = old[:i2], old[j2:]

title = "برومبتات وكلاء وبرومبتات نظام جاهزة بالعربي — %d برومبت | برومبتي" % N
desc = "%d برومبت وكلاء وبرومبتات نظام جاهز للنسخ بالعربي والإنجليزي: تعليمات نظام، أدوات وMCP، ذاكرة، حدود، حقن البرومبت، تقييم، ووكلاء صوت وواتساب." % N
url = SITE + SEC_URL
prefix = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % esc(title), prefix, count=1, flags=re.S)
prefix = re.sub(r'<meta name="description" content="[^"]*">', lambda m: '<meta name="description" content="%s">' % esc(desc), prefix, count=1)
prefix = re.sub(r'<meta property="og:title" content="[^"]*">', lambda m: '<meta property="og:title" content="%s">' % esc(title), prefix, count=1)
prefix = re.sub(r'<meta property="og:description" content="[^"]*">', lambda m: '<meta property="og:description" content="%s">' % esc(desc), prefix, count=1)
prefix = re.sub(r'<meta name="twitter:title" content="[^"]*">', lambda m: '<meta name="twitter:title" content="%s">' % esc(title), prefix, count=1)
prefix = re.sub(r'<meta name="twitter:description" content="[^"]*">', lambda m: '<meta name="twitter:description" content="%s">' % esc(desc), prefix, count=1)
coll = {"@context": "https://schema.org", "@type": "CollectionPage",
        "name": "برومبتات وكلاء وبرومبتات نظام جاهزة بالعربي", "inLanguage": "ar", "url": url,
        "isPartOf": {"@type": "WebSite", "name": "برومبتي", "url": SITE + "/"},
        "mainEntity": {"@type": "ItemList", "numberOfItems": N,
                       "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": p["title_ar"]} for i, p in enumerate(prompts)]}}
js = re.findall(r'<script type="application/ld\+json">.*?</script>', prefix, flags=re.S)
prefix = prefix.replace(js[0], '<script type="application/ld+json">%s</script>' % json.dumps(coll, ensure_ascii=False), 1)

h = []
h.append('<main class="page">\n  <div class="wrap">\n')
h.append('    <nav class="crumbs" aria-label="مسار التنقل"><a href="../../">الرئيسية</a><span>/</span><span>برومبتات وكلاء وبرومبتات نظام</span></nav>\n')
h.append('    <h1 class="page-title">برومبتات وكلاء وبرومبتات نظام جاهزة بالعربي</h1>\n')
h.append('    <p class="page-lede">%d برومبت وكلاء وبرومبتات نظام جاهز للنسخ: تعليمات نظام، أدوات وMCP، ذاكرة، حدود، حقن البرومبت، تقييم، ووكلاء صوت وواتساب. كل واحد مكتوب كأمر كامل بالعربي ومعاه نسخته الإنجليزية، ومعه صفحة فيها الخانات والخطوات والأسئلة الشائعة. المكتبة اللي بتكبر على طلبك.</p>\n' % N)
h.append('    <p class="page-lede" style="font-size:14px">عايز تدور جوه القسم كله؟ <a href="../../?q=وكلاء وبرومبتات نظام" style="color:var(--text)">افتحه في المكتبة مع البحث</a>.</p>\n')
# صفحات مستقلة
links = "".join('<li><a href="%s">%s</a></li>' % (p["id"], esc(p["title_ar"])) for p in prompts)
h.append('    <div class="callout"><h2>صفحة مستقلة لكل برومبت</h2><ul class="related">%s</ul></div>\n' % links)
# العناصر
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
# أسئلة شائعة
faq = [
 ("إيه الفرق بين الوكيل والبرومبت العادي؟", "البرومبت العادي أمر واحد بيرجع رد. الوكيل تعليمات ثابتة وأدوات وذاكرة، وبيشتغل خطوات. القسم ده بيبني الاتنين: التعليمات اللي بتحكم الوكيل، والبرومبت اللي بيطلعها أو بيصلحها."),
 ("أبدأ بأنهي برومبت؟", "لو أول مرة، ابدأ ببناء تعليمات نظام لوكيل، وبعده تعريف أدوات الوكيل. دول الاتنين اللي بيفرقوا في سلوك أي وكيل قبل أي إضافة تانية."),
 ("بيشتغل على n8n وMake؟", "أيوه. التعليمات نص عادي بيتلصق في خانة تعليمات النظام، والبرومبتات اللي بتوصف الأدوات بتتحول لمواصفة أداة تتحط في نفس الأداة."),
 ("البرومبتات دي بتخلي الوكيل آمن؟", "بتقلل المخاطر مش بتمنعها. أقوى بندين في القسم: المحتوى الخارجي بيانات مش أوامر، وأي إجراء مالي أو إرسال محتاج تأكيد صريح من المستخدم."),
]
h.append('    <section class="step">\n      <div class="step-head"><span class="step-num">·</span><h2>أسئلة شائعة عن القسم</h2></div>\n      <dl class="faq">')
for q, a in faq:
    h.append('<dt>%s</dt><dd>%s</dd>' % (esc(q), esc(a)))
h.append('</dl>\n    </section>\n')
# أقسام تانية — نستخدم نفس القايمة الموجودة
m = re.search(r'<div class="callout"><h2>أقسام تانية</h2>.*?</div>\n', old, flags=re.S)
other = m.group(0) if m else ""
h.append("    " + other.replace("\n", "\n    ").rstrip() + "\n")
h.append('    <div class="pager"><a class="btn-share" href="../../">ارجع للمكتبة</a></div>\n')
h.append('    <p class="updated">آخر تحديث للصفحة: %s</p>\n  </div>\n</main>\n' % DATE_AR)
open(path, "w", encoding="utf-8").write(prefix + "".join(h) + suffix)
print("index ok")

# ---------- ٢) السايتماب ----------
sp = os.path.join(ROOT, "sitemap.xml")
sm = open(sp, encoding="utf-8").read()
sm = sm.replace('<loc>%s</loc><lastmod>2026-12-26</lastmod><changefreq>weekly' % (url.rstrip("/") + "/"),
                '<loc>%s</loc><lastmod>%s</lastmod><changefreq>weekly' % (url.rstrip("/") + "/", DATE_ISO))
# lastmod لكل صفحات القسم الموجودة
for p in prompts:
    u = "%s%s%s" % (SITE, SEC_URL, p["id"])
    sm = re.sub(r'<url><loc>%s</loc><lastmod>[\d-]+</lastmod>' % re.escape(u),
                '<url><loc>%s</loc><lastmod>%s</lastmod>' % (u, DATE_ISO), sm)
# إضافة الصفحات الجديدة اللي مش موجودة
new_lines = []
for p in prompts:
    u = "%s%s%s" % (SITE, SEC_URL, p["id"])
    if u not in sm:
        new_lines.append('  <url><loc>%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>' % (u, DATE_ISO))
if new_lines:
    anchor = '  <url><loc>%s%sagents-instructions-version</loc>' % (SITE, SEC_URL)
    k = sm.index(anchor)
    end = sm.index("</url>", k) + len("</url>\n")
    sm = sm[:end] + "\n".join(new_lines) + "\n" + sm[end:]
open(sp, "w", encoding="utf-8").write(sm)
print("sitemap ok, added", len(new_lines))

# ---------- ٣) كلمات البحث ----------
st = os.path.join(ROOT, "data/search-terms.js")
s = open(st, encoding="utf-8").read()
groups_block = """    /* ---- وكلاء وبرومبتات نظام: كلام الناس اللي بتدوّر بيه على تعليمات وكيل (٢٩ ديسمبر ٢٠٢٦) ---- */
    { "وكيل": 3, "وكيل ذكي": 3, "وكلاء": 3, "اجنت": 3, "أجنت": 3, "agent": 3, "ai agent": 3, "مساعد ذكي": 3 },
    { "تعليمات النظام": 3, "برومبت نظام": 3, "system prompt": 3, "تعليمات الوكيل": 3, "برومبت الوكيل": 3 },
    { "شات بوت": 3, "بوت": 3, "chatbot": 3, "روبوت محادثة": 2, "مساعد افتراضي": 2 },
    { "mcp": 3, "ام سي بي": 3, "خادم أدوات": 3, "function calling": 3, "tool calling": 3, "أدوات الوكيل": 3 },
    { "ذاكرة الوكيل": 3, "ذاكرة": 2, "memory": 2, "سياق المحادثة": 3, "context": 2 },
    { "حدود الوكيل": 3, "guardrails": 3, "أمان الوكيل": 3, "حماية": 2 },
    { "حقن البرومبت": 3, "prompt injection": 3, "حقن تعليمات": 3, "اختراق البرومبت": 2 },
    { "تقييم الوكيل": 3, "اختبار الوكيل": 3, "eval": 2, "معايير التقييم": 2 },
    { "تسليم بين وكلاء": 3, "handoff": 3, "multi agent": 3, "وكلاء متعددين": 3 },
    { "وكيل واتساب": 3, "بوت واتساب": 3, "رد تلقائي واتساب": 3, "whatsapp bot": 3 },
    { "وكيل صوتي": 3, "مساعد صوتي": 3, "voice agent": 3, "مكالمات آلية": 2 },
    { "تحكم في المتصفح": 3, "computer use": 3, "browser agent": 3, "أتمتة المتصفح": 3 },
    { "ملف تعليمات المشروع": 3, "agents.md": 3, "claude.md": 3, "قواعد المشروع": 2, "cursor rules": 3 },
    { "سير عمل": 3, "workflow": 3, "أتمتة": 2, "خطوات الوكيل": 2 },
    { "شخصية الوكيل": 3, "نبرة الوكيل": 2, "persona": 3, "صوت العلامة": 2 },
    { "استشهاد بالمصادر": 3, "citations": 3, "rag": 3, "مستندات": 2 },
    { "json": 3, "مخرجات منظمة": 3, "structured output": 3, "schema": 2 },
"""
anchor = '    { "فيو": 3, "veo": 3, "كلينج": 3, "kling": 3, "رانواي": 3, "runway": 3, "سورا": 3, "sora": 3 },\n  ],'
assert anchor in s
s = s.replace(anchor, anchor.split("\n")[0] + "\n" + groups_block + "  ],", 1)

tags_map = {
 "agents-system-prompt": ["تعليمات نظام", "برومبت وكيل", "system prompt"],
 "agents-rag": ["مستندات", "rag", "إجابة من ملفات"],
 "agents-tools": ["أدوات الوكيل", "function calling", "تعريف أداة"],
 "agents-memory": ["ذاكرة الوكيل", "memory", "تفضيلات المستخدم"],
 "agents-guardrails": ["حدود الوكيل", "guardrails", "أمان"],
 "agents-eval": ["تقييم الوكيل", "rubric", "معايير"],
 "agents-handoff": ["تسليم", "handoff", "وكلاء متعددين"],
 "agents-persona": ["شخصية الوكيل", "persona", "نبرة"],
 "agents-debug-prompt": ["تصحيح برومبت", "تحسين برومبت", "debug prompt"],
 "agents-workflow": ["سير عمل", "workflow", "أتمتة"],
 "agents-planner": ["تخطيط", "planner", "خطوات"],
 "agents-critic": ["ناقد", "مراجعة", "critic"],
 "agents-clarify": ["أسئلة", "افتراضات", "clarify"],
 "agents-refusal": ["رفض", "حدود", "refusal"],
 "agents-citations": ["مصادر", "citations", "استشهاد"],
 "agents-format": ["شكل الرد", "قالب", "output format"],
 "agents-json": ["json", "مخرجات منظمة", "schema"],
 "agents-summarize": ["تلخيص", "ملخص محادثة", "summarize"],
 "agents-escalation": ["تصعيد", "escalation", "بشري"],
 "agents-privacy": ["خصوصية", "بيانات", "privacy"],
 "agents-tool-errors": ["أخطاء الأدوات", "tool errors", "retry"],
 "agents-prompt-tests": ["اختبار برومبت", "حالات اختبار", "test cases"],
 "agents-cost": ["تكلفة", "cost", "توكنز"],
 "agents-latency": ["سرعة", "latency", "زمن الرد"],
 "agents-multilingual": ["عربي وإنجليزي", "multilingual", "لغة"],
 "agents-feedback": ["تصحيح المستخدم", "feedback", "تعلم"],
 "agents-monitoring": ["مراقبة", "monitoring", "جودة"],
 "agents-first-run": ["أول رسالة", "onboarding", "ترحيب"],
 "agents-fallback": ["خطة بديلة", "fallback", "فشل المزود"],
 "agents-long-context": ["سياق طويل", "context", "ذاكرة"],
 "agents-output-parse": ["تحليل مخرجات", "parsing", "أخطاء"],
 "agents-conversation-flow": ["تدفق محادثة", "conversation flow", "شات بوت"],
 "agents-eval-set": ["اختبار الوكيل", "eval set", "حالات"],
 "agents-instructions-version": ["نسخ التعليمات", "versioning", "تغيير"],
 "agents-mcp-tool": ["mcp", "أداة mcp", "خادم أدوات"],
 "agents-computer-use": ["متصفح", "computer use", "أتمتة"],
 "agents-instructions-file": ["agents.md", "claude.md", "ملف تعليمات"],
 "agents-support-whatsapp": ["وكيل واتساب", "بوت واتساب", "ردود عملاء"],
 "agents-injection": ["حقن البرومبت", "prompt injection", "أمان"],
 "agents-voice": ["وكيل صوتي", "voice agent", "مكالمات"],
}
tb = "".join('    %s: [%s],\n' % (json.dumps(k, ensure_ascii=False), ", ".join(json.dumps(x, ensure_ascii=False) for x in v)) for k, v in tags_map.items())
anchor2 = "  tags: {\n"
assert anchor2 in s
s = s.replace(anchor2, anchor2 + "    /* ---- وكلاء وبرومبتات نظام (٢٩ ديسمبر ٢٠٢٦) ---- */\n" + tb, 1)
open(st, "w", encoding="utf-8").write(s)
print("search-terms ok")
