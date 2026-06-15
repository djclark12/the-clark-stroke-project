import { requireDb } from "@/lib/cloudflare/db";
import { hashToken } from "@/lib/forms/tokens";
import type { APIRoute } from "astro";

export const prerender = false;

function html(title: string, message: string) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title></head><body><main><h1>${title}</h1><p>${message}</p><p><a href="/">Return home</a></p></main></body></html>`,
    {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
      },
    },
  );
}

export const GET: APIRoute = async ({ request, locals }) => {
  const url = new URL(request.url);
  const email = url.searchParams.get("email")?.toLowerCase();
  const token = url.searchParams.get("token");
  const secret =
    locals.runtime?.env?.TOKEN_SIGNING_SECRET ||
    (import.meta.env.DEV
      ? "local-development-token-signing-secret"
      : undefined);
  if (!email || !token || !secret) {
    return html(
      "Unable to unsubscribe",
      "The unsubscribe link is missing required information.",
    );
  }
  const tokenHash = await hashToken(token, secret);
  await requireDb(locals.runtime?.env?.DB)
    .prepare(
      `UPDATE newsletter_subscribers
      SET status = 'unsubscribed', unsubscribed_at = ?
      WHERE email = ? AND unsubscribe_token_hash = ?`,
    )
    .bind(new Date().toISOString(), email, tokenHash)
    .run();
  return html(
    "Unsubscribed",
    "The email address has been unsubscribed if it was present.",
  );
};
