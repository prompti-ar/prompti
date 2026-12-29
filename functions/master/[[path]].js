/* ============================================================
   /master — قسم اتشال من الموقع.
   بيرجع 404 صريح مهما كان الكاش اللي متخزن قبل كده على نفس المسار،
   لأن الـFunction بتتنفذ قبل الأصل الثابت. لحد ما القسم ينشر تاني بموافقة.
   ============================================================ */

const BODY = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>الصفحة مش موجودة | برومبتي</title>
<style>
  body{margin:0;background:#16130F;color:#EDE6DA;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;
       display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}
  h1{font-size:22px;margin:0 0 10px}
  p{margin:0 0 18px;opacity:.75;font-size:15px}
  a{color:#F5B54B;text-decoration:none;border-bottom:1px solid rgba(245,181,75,.4);padding-bottom:2px}
</style>
</head>
<body>
<div>
  <h1>الصفحة مش موجودة</h1>
  <p>اللينك ده مش متاح دلوقتي. تقدر ترجع للمكتبة من هنا.</p>
  <a href="/">الرجوع للرئيسية</a>
</div>
</body>
</html>`;

export async function onRequest() {
  return new Response(BODY, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store, no-cache, must-revalidate, max-age=0",
      "x-robots-tag": "noindex, nofollow"
    }
  });
}
