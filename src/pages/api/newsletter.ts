import { consentVersion } from "@/config/site";
import { requireDb } from "@/lib/cloudflare/db";
import { validateTurnstile } from "@/lib/cloudflare/turnstile";
import { createEmailProvider } from "@/lib/email/provider";
import { assertSameOrigin, readLimitedFormData } from "@/lib/forms/request";
import {
  formJson,
  genericFormError,
  success,
  validationError,
} from "@/lib/forms/responses";
import { generateToken, hashToken } from "@/lib/forms/tokens";
import {
  formDataToObject,
  isSpamHoneypot,
  newsletterSchema,
} from "@/lib/forms/validation";
import { logOperationalWarning, logServerError } from "@/lib/safe-error";
import type { APIRoute } from "astro";

export const prerender = false;

function signingSecret(env?: { TOKEN_SIGNING_SECRET?: string }) {
  return (
    env?.TOKEN_SIGNING_SECRET ||
    (import.meta.env.DEV ? "local-development-token-signing-secret" : undefined)
  );
}

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    assertSameOrigin(request);
    const formData = await readLimitedFormData(request);
    const env = locals.runtime?.env;
    const turnstileOk = await validateTurnstile(
      formData.get("cf-turnstile-response"),
      env?.TURNSTILE_SECRET_KEY,
    );
    if (!turnstileOk)
      return formJson({ ok: false, message: "Spam protection failed." }, 400);

    const parsed = newsletterSchema.safeParse(formDataToObject(formData));
    if (!parsed.success) return validationError(parsed.error);
    if (isSpamHoneypot(parsed.data.company)) {
      return success(
        "If the email can be subscribed, a confirmation link will be sent.",
      );
    }

    const secret = signingSecret(env);
    if (!secret) return genericFormError(500);
    const verificationToken = generateToken();
    const unsubscribeToken = generateToken();
    const verificationHash = await hashToken(verificationToken, secret);
    const unsubscribeHash = await hashToken(unsubscribeToken, secret);
    const db = requireDb(env?.DB);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    await db
      .prepare(
        `INSERT INTO newsletter_subscribers
        (id, email, status, verification_token_hash, unsubscribe_token_hash, consent_version, created_at)
        VALUES (?, ?, 'pending', ?, ?, ?, ?)
        ON CONFLICT(email) DO UPDATE SET
          status = CASE WHEN newsletter_subscribers.status = 'active' THEN 'active' ELSE 'pending' END,
          verification_token_hash = CASE WHEN newsletter_subscribers.status = 'active' THEN newsletter_subscribers.verification_token_hash ELSE excluded.verification_token_hash END,
          unsubscribe_token_hash = COALESCE(newsletter_subscribers.unsubscribe_token_hash, excluded.unsubscribe_token_hash),
          consent_version = excluded.consent_version`,
      )
      .bind(
        id,
        parsed.data.email,
        verificationHash,
        unsubscribeHash,
        consentVersion,
        now,
      )
      .run();

    const verificationUrl = new URL("/api/newsletter/confirm", request.url);
    verificationUrl.searchParams.set("email", parsed.data.email);
    verificationUrl.searchParams.set("token", verificationToken);

    try {
      await createEmailProvider(env).sendSubscriberVerification({
        email: parsed.data.email,
        verificationUrl: verificationUrl.toString(),
      });
    } catch {
      logOperationalWarning(
        "Newsletter verification email failed after D1 insert.",
      );
    }

    return success(
      "If the email can be subscribed, a confirmation link will be sent.",
    );
  } catch (error) {
    logServerError(error);
    return genericFormError(
      error instanceof Error && "status" in error ? Number(error.status) : 500,
    );
  }
};
