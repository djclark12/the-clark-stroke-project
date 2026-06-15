import type { APIRoute } from "astro";

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  const hasDb = Boolean(locals.runtime?.env?.DB);
  return new Response(
    JSON.stringify({
      ok: true,
      dbConfigured: hasDb,
      time: new Date().toISOString(),
    }),
    {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
      },
    },
  );
};
