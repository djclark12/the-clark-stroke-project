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
      "Unable to confirm subscription",
      "The confirmation link is missing required information.",
    );
  }
  const tokenHash = await hashToken(token, secret);
  const result = await requireDb(locals.runtime?.env?.DB)
    .prepare(
      `UPDATE newsletter_subscribers
      SET status = 'active', verified_at = ?, verification_token_hash = NULL
      WHERE email = ?
        AND verification_token_hash = ?
        AND status = 'pending'
        AND datetime(created_at) >= datetime('now', '-7 days')`,
    )
    .bind(new Date().toISOString(), email, tokenHash)
    .run();

  if (result.meta.changes === 0) {
    return html(
      "Unable to confirm subscription",
      "The confirmation link is invalid or expired.",
    );
  }
  return html(
    "Subscription confirmed",
    "Your email subscription is now active.",
  );
};
