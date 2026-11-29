export async function onRequestGet({ env }) {
  const key = "total";
  const saved = await env.VIEWS.get(key);
  let current;

  if (saved === null) {
    current = 50000;
  } else {
    current = Number(saved);
    if (!Number.isFinite(current)) current = 50000;
    else current += 1;
  }

  await env.VIEWS.put(key, String(current));

  return new Response(JSON.stringify({ count: current }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
