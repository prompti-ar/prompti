/* ============================================================
   /api/reviews — التقييمات
   GET  : التقييمات المنشورة (عام)
   POST : تقييم جديد — من غير تسجيل، مرة واحدة لكل جهاز
          (وبيسيب برضه المسار القديم بتوكن الطلب لو موجود)
   التخزين: KV binding اسمه REVIEWS
   التقييم بيتسجل «pending» وبيظهرش غير بعد المراجعة
   ============================================================ */

const MAX_TEXT = 400;
const MAX_NAME = 40;
const MAX_PAGE = 120;
const DEVICE_COOKIE = "prv_d";
const DEVICE_TTL = 31536000; // سنة
const NOTIFY_URL = "https://prompti-requests.ahmedelshamy14.workers.dev/api/request";

function json(data, status, extraHeaders) {
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  };
  if (extraHeaders) {
    for (const k in extraHeaders) headers[k] = extraHeaders[k];
  }
  return new Response(JSON.stringify(data), { status: status || 200, headers: headers });
}

function getCookie(request, name) {
  const raw = request.headers.get("cookie") || "";
  const parts = raw.split(";");
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    const eq = p.indexOf("=");
    if (eq < 0) continue;
    if (p.slice(0, eq).trim() === name) return p.slice(eq + 1).trim();
  }
  return "";
}

async function listAll(env, prefix) {
  const out = [];
  let cursor = null;
  do {
    const page = await env.REVIEWS.list({ prefix: prefix, cursor: cursor });
    for (const k of page.keys) {
      const v = await env.REVIEWS.get(k.name, "json");
      if (v) out.push(v);
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return out;
}

/* ---------- تنبيه على تليجرام: بنفس مسار رسايل الموقع ---------- */
async function notify(env, rec, page) {
  const stars = "★".repeat(rec.rating) + "☆".repeat(5 - rec.rating);
  const lines = [
    "تقييم جديد على الموقع " + stars + " (" + rec.rating + "/5)",
    rec.text ? "«" + rec.text + "»" : "من غير كلام",
    "الصفحة: " + (page || "/"),
    "الحالة: مستني موافقة — " + rec.id
  ];
  try {
    await fetch(NOTIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: lines.join("\n"), page: page || "/", reply_email: "", hp: "" })
    });
  } catch (e) {
    /* التنبيه مش بيوقف التقييم */
  }
}

export async function onRequestGet(context) {
  const env = context.env;
  if (!env.REVIEWS) return json({ count: 0, average: 0, items: [], configured: false });
  const all = (await listAll(env, "review:")).filter(function (r) {
    return r && r.status === "approved";
  });
  all.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
  const avg = all.length
    ? all.reduce(function (s, r) { return s + (Number(r.rating) || 0); }, 0) / all.length
    : 0;
  return json({
    count: all.length,
    average: Math.round(avg * 10) / 10,
    items: all.slice(0, 30).map(function (r) {
      return { name: r.name, rating: r.rating, text: r.text, at: r.at };
    })
  });
}

export async function onRequestPost(context) {
  const env = context.env;
  const request = context.request;
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  const rating = Number(body.rating);
  if (!(rating >= 1 && rating <= 5) || Math.round(rating) !== rating) {
    return json({ ok: false, error: "bad_rating" }, 400);
  }

  const text = String(body.text || "").trim().slice(0, MAX_TEXT);
  const name = String(body.name || "").trim().slice(0, MAX_NAME);
  const page = String(body.page || "").trim().slice(0, MAX_PAGE);
  const token = String(body.token || "").trim();

  let order = "";
  let setCookie = null;

  if (token) {
    /* المسار القديم: توكن طلب مُسلَّم، مرة واحدة */
    const tkey = "token:" + token;
    const t = await env.REVIEWS.get(tkey, "json");
    if (!t) return json({ ok: false, error: "unknown_token" }, 403);
    if (t.used) return json({ ok: false, error: "used_token" }, 409);
    if (t.exp && Date.now() > Number(t.exp)) return json({ ok: false, error: "expired_token" }, 403);
    if (text.length < 5) return json({ ok: false, error: "short_text" }, 400);
    await env.REVIEWS.put(
      tkey,
      JSON.stringify({ order: t.order || "", email: t.email || "", exp: t.exp || 0, used: true, used_at: Date.now() })
    );
    order = t.order || "";
  } else {
    /* المسار الجديد: أي زائر، مرة واحدة لكل جهاز */
    let device = getCookie(request, DEVICE_COOKIE);
    if (!device) {
      device = crypto.randomUUID();
      setCookie = DEVICE_COOKIE + "=" + device + "; Path=/; Max-Age=" + DEVICE_TTL + "; SameSite=Lax; Secure; HttpOnly";
    }
    const vkey = "voter:" + device;
    const seen = await env.REVIEWS.get(vkey);
    if (seen) {
      return json({ ok: false, error: "already_voted" }, 409, setCookie ? { "set-cookie": setCookie } : null);
    }
    await env.REVIEWS.put(vkey, String(Date.now()), { expirationTtl: DEVICE_TTL });
  }

  const at = Date.now();
  const rec = {
    id: crypto.randomUUID(),
    rating: rating,
    text: text,
    name: name || "زائر",
    at: at,
    order: order,
    page: page,
    status: "pending"
  };
  if (token && env.AUTO_APPROVE === "1") rec.status = "approved";

  await env.REVIEWS.put("review:" + at + ":" + rec.id, JSON.stringify(rec));

  if (rec.status !== "approved") {
    await notify(env, rec, page);
  }

  return json({ ok: true, status: rec.status }, 200, setCookie ? { "set-cookie": setCookie } : null);
}
