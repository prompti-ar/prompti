/* ============================================================
   /api/order — طلبات باكات البرومبتات المدفوعة
   POST : { pack, price, name, contact, note, hp }
          بيتحفظ الطلب في KV، وبيوصل إشعار على تليجرام بتفاصيله.
          مفيش تسليم تلقائي: الملف بيتبعت يدوي بعد تأكيد استلام الفلوس.
   GET  : قايمة الطلبات (إدارة فقط) — هيدر x-admin-key
   التخزين: نفس مساحة الموقع (binding اسمه REVIEWS)، بمفتاح ord:
   ============================================================ */

const NOTIFY_URL = "https://prompti-requests.ahmedelshamy14.workers.dev/api/request";
const PREFIX = "ord:";
const DAILY_CAP = 80;

const PACKS = {
  jobs: "باك الوظائف والسيرة الذاتية",
  design: "باك التصميم والصور",
  office: "باك الشغل والمكتب",
  bundle: "التلاتة مع بعض"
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
    body: JSON.stringify({ text: lines.join("\n"), page: "/packs/ (طلب باك)", reply_email: "", hp: "" })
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

  const packKey = clean(body.pack, 20);
  const packLabel = PACKS[packKey];
  if (!packLabel) return json({ ok: false, error: "bad_pack" }, 400);

  const name = clean(body.name, 80);
  const contact = clean(body.contact, 90);
  const note = clean(body.note, 400);
  const price = Number(body.price);

  if (name.length < 2) return json({ ok: false, error: "bad_name" }, 400);
  if (contact.length < 4) return json({ ok: false, error: "bad_contact" }, 400);
  if (!isFinite(price) || price <= 0 || price > 100000) {
    return json({ ok: false, error: "bad_price" }, 400);
  }

  /* سقف يومي بسيط يحمي التخزين والإشعارات من أي إرسال آلي */
  const day = new Date().toISOString().slice(0, 10);
  const capKey = "ordcap:" + day;
  const cap = Number((await env.REVIEWS.get(capKey)) || 0);
  if (cap >= DAILY_CAP) return json({ ok: false, error: "limit" }, 429);

  const at = Date.now();
  const id = "ord-" + at.toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  const record = {
    id: id,
    at: at,
    pack: packKey,
    pack_label: packLabel,
    price: price,
    name: name,
    contact: contact,
    note: note
  };
  await env.REVIEWS.put(PREFIX + id, JSON.stringify(record));
  await env.REVIEWS.put(capKey, String(cap + 1), { expirationTtl: 172800 });

  const lines = [
    "طلب باك جديد من الموقع",
    "الباك: " + packLabel,
    "السعر المعروض: " + price + " جنيه",
    "الاسم: " + name,
    "التواصل: " + contact
  ];
  if (note) lines.push("ملاحظة: " + note);
  lines.push("الوقت: " + cairoTime());
  lines.push("رقم الطلب: " + id);
  lines.push("الخطوة الجاية: ابعت بيانات الدفع على نفس وسيلة التواصل، وبعد تأكيد التحويل ابعت الملف.");

  try {
    await notify(lines);
  } catch (e) {
    /* الطلب اتحفظ، بس الإشعار مابعتهوش: بنقول للعميل يكلمنا على تليجرام */
    return json({ ok: false, error: "notify_failed", id: id }, 502);
  }

  return json({ ok: true, id: id });
}

export async function onRequestGet(context) {
  if (!isAdmin(context)) return json({ ok: false, error: "forbidden" }, 403);
  const env = context.env;
  if (!env.REVIEWS) return json({ ok: false, error: "not_configured" }, 503);

  const out = [];
  let cursor = null;
  do {
    const page = await env.REVIEWS.list({ prefix: PREFIX, cursor: cursor });
    for (const k of page.keys) {
      const v = await env.REVIEWS.get(k.name, "json");
      if (v && v.id) out.push(v);
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  out.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
  return json({ ok: true, count: out.length, orders: out });
}
