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
import {
  contactSchema,
  formDataToObject,
  isSpamHoneypot,
} from "@/lib/forms/validation";
import { logOperationalWarning, logServerError } from "@/lib/safe-error";
import type { APIRoute } from "astro";

export const prerender = false;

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

    const parsed = contactSchema.safeParse(formDataToObject(formData));
    if (!parsed.success) return validationError(parsed.error);
    if (isSpamHoneypot(parsed.data.company)) {
      return success("Thanks. Your message has been received.");
    }

    const db = requireDb(env?.DB);
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    await db
      .prepare(
        `INSERT INTO contact_submissions
        (id, name, email, topic, message, consent, status, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
      )
      .bind(
        id,
        parsed.data.name,
        parsed.data.email,
        parsed.data.topic,
        parsed.data.message,
        parsed.data.consent,
        now,
        now,
      )
      .run();

    try {
      await createEmailProvider(env).sendContactNotification(parsed.data);
    } catch {
      logOperationalWarning(
        "Contact notification email failed after D1 insert.",
      );
    }

    return success("Thanks. Your message has been received.");
  } catch (error) {
    logServerError(error);
    return genericFormError(
      error instanceof Error && "status" in error ? Number(error.status) : 500,
    );
  }
};
