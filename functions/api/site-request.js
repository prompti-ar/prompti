/* ============================================================
   /api/site-request — طلبات نماذج المواقع
   POST : { model, name, phone, note, hp }
          بيتحفظ الطلب في KV، وبيوصل إشعار على تليجرام بتفاصيله.
          مفيش تسليم تلقائي: بيتكلم مع العميل ويتفق معاه الأول.
   GET  : قايمة الطلبات (إدارة فقط) — هيدر x-admin-key
   التخزين: نفس مساحة الموقع (binding اسمه REVIEWS)، بمفتاح sreq:
   ============================================================ */

const NOTIFY_URL = "https://prompti-requests.ahmedelshamy14.workers.dev/api/request";
const PREFIX = "sreq:";
const DAILY_CAP = 80;

const MODELS = {
  restaurant: "حوش النار · مطاعم",
  clinic: "سما · عيادات",
  furniture: "بيت الدار · محلات",
  gym: "حديد · صالات جيم",
  supermarket: "سوق البلد · سوبر ماركت",
  corporate: "مدار · شركات",
  ngo: "أهل الخير · جمعيات",
  other: "مش متأكد · عايز أستشير"
};

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

function clean(value, max) {
  return String(value == null ? "" : value).replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

function cairoTime() {
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      timeZone: "Africa/Cairo",
      dateStyle: "short",
      timeStyle: "short"
    }).format(new Date());
  } catch (e) {
    return new Date().toISOString();
  }
}

/* إشعار تليجرام بنفس مسار رسايل الموقع */
async function notify(lines) {
  const res = await fetch(NOTIFY_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: lines.join("\n"), page: "/sites/ (طلب نموذج موقع)", reply_email: "", hp: "" })
  });
  if (!res.ok) throw new Error("notify_failed_" + res.status);
}

function isAdmin(context) {
  const env = context.env;
  if (!env.ADMIN_KEY) return false;
  return context.request.headers.get("x-admin-key") === env.ADMIN_KEY;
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
  if (clean(body.hp, 40)) return json({ ok: true });

  const modelKey = clean(body.model, 20);
  const modelLabel = MODELS[modelKey];
  if (!modelLabel) return json({ ok: false, error: "bad_model" }, 400);

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 25);
  const note = clean(body.note, 400);

  if (name.length < 2) return json({ ok: false, error: "bad_name" }, 400);
  if (phone.replace(/[^0-9]/g, "").length < 8) return json({ ok: false, error: "bad_phone" }, 400);

  const now = new Date();
  const day = now.toISOString().slice(0, 10);

  /* سقف يومي بسيط ضد السبام */
  try {
    const dayKey = PREFIX + "count:" + day;
    const used = Number((await env.REVIEWS.get(dayKey)) || 0);
    if (used >= DAILY_CAP) return json({ ok: false, error: "daily_cap" }, 429);
    await env.REVIEWS.put(dayKey, String(used + 1), { expirationTtl: 172800 });
  } catch (e) {
    /* لو العدّاد وقع، مش هنوقف الطلب */
  }

  const id = PREFIX + now.toISOString().replace(/[:.]/g, "-") + "-" + Math.random().toString(36).slice(2, 7);
  const record = {
    id: id,
    at: now.toISOString(),
    atCairo: cairoTime(),
    model: modelKey,
    modelLabel: modelLabel,
    name: name,
    phone: phone,
    note: note,
    page: clean(body.page, 60) || "/sites/"
  };

  try {
    await env.REVIEWS.put(id, JSON.stringify(record), { metadata: { name: name, model: modelKey } });
  } catch (e) {
    return json({ ok: false, error: "kv_failed" }, 500);
  }

  const lines = [
    "طلب نموذج موقع جديد",
    "النموذج: " + modelLabel,
    "الاسم: " + name,
    "واتساب: " + phone
  ];
  if (note) lines.push("ملاحظة: " + note);
  lines.push("الوقت: " + record.atCairo);

  try {
    await notify(lines);
  } catch (e) {
    /* الطلب اتحفظ، فبنقول للمستخدم إنه وصل، والتنبيه بيتكرر في السجل */
    return json({ ok: true, saved: true, notified: false });
  }

  return json({ ok: true, saved: true, notified: true, id: id });
}

export async function onRequestGet(context) {
  const env = context.env;
  if (!isAdmin(context)) return json({ ok: false, error: "forbidden" }, 403);
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);

  const out = [];
  let cursor;
  do {
    const page = await env.REVIEWS.list({ prefix: PREFIX, cursor: cursor, limit: 200 });
    for (const key of page.keys) {
      if (key.name.indexOf(PREFIX + "count:") === 0) continue;
      out.push(key.name);
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);

  return json({ ok: true, count: out.length, keys: out });
}
