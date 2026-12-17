/* ============================================================
   /api/reviews — التقييمات
   GET  : التقييمات المنشورة (عام)
   POST : إرسال تقييم بتوكن طلب حقيقي (مرة واحدة)
   يحتاج KV binding اسمه REVIEWS
   ============================================================ */

const MAX_TEXT = 400;
const MAX_NAME = 40;

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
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

  const token = String(body.token || "").trim();
  const rating = Number(body.rating);
  const text = String(body.text || "").trim().slice(0, MAX_TEXT);
  const name = String(body.name || "").trim().slice(0, MAX_NAME);

  if (!token) return json({ ok: false, error: "missing_token" }, 400);
  if (!(rating >= 1 && rating <= 5)) return json({ ok: false, error: "bad_rating" }, 400);
  if (text.length < 5) return json({ ok: false, error: "short_text" }, 400);

  const tkey = "token:" + token;
  const t = await env.REVIEWS.get(tkey, "json");
  if (!t) return json({ ok: false, error: "unknown_token" }, 403);
  if (t.used) return json({ ok: false, error: "used_token" }, 409);
  if (t.exp && Date.now() > Number(t.exp)) return json({ ok: false, error: "expired_token" }, 403);

  await env.REVIEWS.put(
    tkey,
    JSON.stringify({ order: t.order || "", email: t.email || "", exp: t.exp || 0, used: true, used_at: Date.now() })
  );

  const at = Date.now();
  const rec = {
    id: crypto.randomUUID(),
    rating: rating,
    text: text,
    name: name || "عميل",
    at: at,
    order: t.order || "",
    status: env.AUTO_APPROVE === "1" ? "approved" : "pending"
  };
  await env.REVIEWS.put("review:" + at + ":" + rec.id, JSON.stringify(rec));

  return json({ ok: true, status: rec.status });
}
