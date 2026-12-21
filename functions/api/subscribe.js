/* ============================================================
   /api/subscribe — خانة الإيميل + ملف «أفضل ٥٠ برومبت عربي»
   POST : { email } — بيتحفظ الإيميل وتاريخه، وبعدها الملف بينزل
          من المتصفح على طول (مفيش إيميل بيتبعت).
   GET  : قايمة المشتركين (إدارة فقط) — هيدر x-admin-key
   DELETE: { email } — مسح مشترك (إدارة فقط)
   التخزين: KV binding اسمه REVIEWS (نفس مساحة الموقع)، بمفتاح sub:
   ============================================================ */

const NOTIFY_URL = "https://prompti-requests.ahmedelshamy14.workers.dev/api/request";
const MAX_EMAIL = 160;
const DAILY_CAP = 300;
const PREFIX = "sub:";

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function validEmail(value) {
  if (!value || value.length > MAX_EMAIL) return false;
  if (value.indexOf("..") >= 0) return false;
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
}

/* تنبيه على تليجرام بنفس مسار رسايل الموقع */
async function notify(email, total) {
  const lines = [
    "مشترك جديد في الملف المجاني (أفضل ٥٠ برومبت)",
    "الإيميل: " + email,
    "إجمالي المشتركين: " + total
  ];
  try {
    await fetch(NOTIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: lines.join("\n"), page: "/ (ملف ٥٠ برومبت)", reply_email: "", hp: "" })
    });
  } catch (e) {
    /* التنبيه مش بيوقف التسجيل */
  }
}

function isAdmin(context) {
  const env = context.env;
  if (!env.ADMIN_KEY) return false;
  return context.request.headers.get("x-admin-key") === env.ADMIN_KEY;
}

async function listSubs(env) {
  const out = [];
  let cursor = null;
  do {
    const page = await env.REVIEWS.list({ prefix: PREFIX, cursor: cursor });
    for (const k of page.keys) {
      const v = await env.REVIEWS.get(k.name, "json");
      if (v && v.email) out.push({ email: v.email, at: v.at || 0 });
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  out.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
  return out;
}

export async function onRequestPost(context) {
  const env = context.env;
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);

  let body;
  try {
    body = await context.request.json();
  } catch (e) {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  /* فخ البوتات: لو اتملى، بنرد نجاح من غير ما نحفظ حاجة */
  if (String(body.hp || "").trim()) return json({ ok: true });

  const email = String(body.email || "").trim().toLowerCase();
  if (!validEmail(email)) return json({ ok: false, error: "bad_email" }, 400);

  const key = PREFIX + email;
  const existing = await env.REVIEWS.get(key);
  if (existing) return json({ ok: true, already: true });

  /* سقف يومي بسيط يحمي التخزين من أي إرسال آلي */
  const day = new Date().toISOString().slice(0, 10);
  const capKey = "subcap:" + day;
  const cap = Number((await env.REVIEWS.get(capKey)) || 0);
  if (cap >= DAILY_CAP) return json({ ok: false, error: "limit" }, 429);

  const at = Date.now();
  await env.REVIEWS.put(key, JSON.stringify({ email: email, at: at }));
  await env.REVIEWS.put(capKey, String(cap + 1), { expirationTtl: 172800 });

  await notify(email, cap + 1);

  return json({ ok: true });
}

export async function onRequestGet(context) {
  if (!isAdmin(context)) return json({ ok: false, error: "forbidden" }, 403);
  const env = context.env;
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);
  const subs = await listSubs(env);
  return json({ ok: true, count: subs.length, subscribers: subs });
}

export async function onRequestDelete(context) {
  if (!isAdmin(context)) return json({ ok: false, error: "forbidden" }, 403);
  const env = context.env;
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);
  let body = {};
  try {
    body = await context.request.json();
  } catch (e) {}
  const email = String(body.email || "").trim().toLowerCase();
  if (!validEmail(email)) return json({ ok: false, error: "bad_email" }, 400);
  await env.REVIEWS.delete(PREFIX + email);
  return json({ ok: true, deleted: true });
}
