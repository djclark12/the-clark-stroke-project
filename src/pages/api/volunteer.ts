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
  formDataToObject,
  isSpamHoneypot,
  volunteerSchema,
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
    const parsed = volunteerSchema.safeParse(formDataToObject(formData));
    if (!parsed.success) return validationError(parsed.error);
    if (isSpamHoneypot(parsed.data.company)) {
      return success("Thanks. Your interest has been received.");
    }
    await requireDb(env?.DB)
      .prepare(
        `INSERT INTO volunteer_interests
        (id, name, email, location, interest_areas, availability, message, consent, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)`,
      )
      .bind(
        crypto.randomUUID(),
        parsed.data.name,
        parsed.data.email,
        parsed.data.location || "",
        JSON.stringify(parsed.data.interestAreas),
        parsed.data.availability || "",
        parsed.data.message || "",
        parsed.data.consent,
        new Date().toISOString(),
      )
      .run();
    try {
      await createEmailProvider(env).sendVolunteerNotification(parsed.data);
    } catch {
      logOperationalWarning(
        "Volunteer notification email failed after D1 insert.",
      );
    }
    return success("Thanks. Your interest has been received.");
  } catch (error) {
    logServerError(error);
    return genericFormError(
      error instanceof Error && "status" in error ? Number(error.status) : 500,
    );
  }
};
