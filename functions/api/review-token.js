/* ============================================================
   /api/review-token — إصدار توكن تقييم لطلب مُسلَّم (إدارة فقط)
   POST { order, email, hours }
   الهيدر: x-admin-key = ADMIN_KEY
   بيرجّع لينك التقييم اللي يتبعت للعميل بعد التسليم.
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

function randomToken() {
  const bytes = new Uint8Array(18);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map(function (b) { return b.toString(16).padStart(2, "0"); })
    .join("");
}

export async function onRequestPost(context) {
  const env = context.env;
  const request = context.request;
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);
  if (!env.ADMIN_KEY) return json({ ok: false, error: "admin_key_missing" }, 503);
  if (request.headers.get("x-admin-key") !== env.ADMIN_KEY) {
    return json({ ok: false, error: "forbidden" }, 403);
  }

  let body = {};
  try {
    body = await request.json();
  } catch (e) {}

  const order = String(body.order || "").trim().slice(0, 60);
  const email = String(body.email || "").trim().slice(0, 120);
  const hours = Math.min(Math.max(Number(body.hours) || 168, 1), 720);
  const token = randomToken();

  await env.REVIEWS.put(
    "token:" + token,
    JSON.stringify({ order: order, email: email, exp: Date.now() + hours * 3600 * 1000, used: false }),
    { expirationTtl: hours * 3600 }
  );

  const origin = new URL(request.url).origin;
  return json({ ok: true, token: token, url: origin + "/review/?t=" + token, expires_in_hours: hours });
}
