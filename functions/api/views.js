export async function onRequestGet({ env }) {
  try {
    const saved = await env.VIEWS.get("total");
    let count = saved === null ? 50000 : Number(saved) + 1;

    await env.VIEWS.put("total", String(count));

    return Response.json(
      { count },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
