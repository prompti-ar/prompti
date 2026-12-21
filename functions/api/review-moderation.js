/* ============================================================
   /api/review-moderation — اعتماد أو حذف تقييم (إدارة فقط)
   GET  : التقييمات المستنية الموافقة
   POST : { id, action: "approve" | "delete" }
   الهيدر: x-admin-key = ADMIN_KEY
   ============================================================ */

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function allowed(context) {
  const env = context.env;
  if (!env.REVIEWS || !env.ADMIN_KEY) return false;
  return context.request.headers.get("x-admin-key") === env.ADMIN_KEY;
}

async function allReviews(env) {
  const out = [];
  let cursor = null;
  do {
    const page = await env.REVIEWS.list({ prefix: "review:", cursor: cursor });
    for (const k of page.keys) {
      const v = await env.REVIEWS.get(k.name, "json");
      if (v) out.push({ key: k.name, value: v });
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return out;
}

function shape(r) {
  return {
    id: r.value.id,
    key: r.key,
    name: r.value.name,
    rating: r.value.rating,
    text: r.value.text,
    at: r.value.at,
    order: r.value.order,
    page: r.value.page || "",
    status: r.value.status
  };
}

export async function onRequestGet(context) {
  if (!allowed(context)) return json({ ok: false, error: "forbidden" }, 403);
  const all = await allReviews(context.env);
  const byNewest = function (a, b) { return (b.value.at || 0) - (a.value.at || 0); };
  const pending = all.filter(function (r) { return r.value.status === "pending"; }).sort(byNewest).map(shape);
  const approved = all.filter(function (r) { return r.value.status === "approved"; }).sort(byNewest).map(shape);
  return json({ ok: true, pending: pending, approved: approved, total: all.length });
}

export async function onRequestPost(context) {
  if (!allowed(context)) return json({ ok: false, error: "forbidden" }, 403);
  let body = {};
  try {
    body = await context.request.json();
  } catch (e) {}

  const id = String(body.id || "").trim();
  const action = String(body.action || "").trim();
  if (!id || (action !== "approve" && action !== "delete")) {
    return json({ ok: false, error: "bad_request" }, 400);
  }

  const all = await allReviews(context.env);
  const hit = all.find(function (r) { return r.value.id === id; });
  if (!hit) return json({ ok: false, error: "not_found" }, 404);

  if (action === "delete") {
    await context.env.REVIEWS.delete(hit.key);
    return json({ ok: true, deleted: true });
  }

  hit.value.status = "approved";
  hit.value.approved_at = Date.now();
  await context.env.REVIEWS.put(hit.key, JSON.stringify(hit.value));
  return json({ ok: true, approved: true });
}
