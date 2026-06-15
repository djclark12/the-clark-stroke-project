import { requireDb } from "@/lib/cloudflare/db";
import { validateTurnstile } from "@/lib/cloudflare/turnstile";
import { assertSameOrigin, readLimitedFormData } from "@/lib/forms/request";
import {
  formJson,
  genericFormError,
  success,
  validationError,
} from "@/lib/forms/responses";
import {
  brokenLinkSchema,
  formDataToObject,
  isSpamHoneypot,
} from "@/lib/forms/validation";
import { logServerError } from "@/lib/safe-error";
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
    const parsed = brokenLinkSchema.safeParse(formDataToObject(formData));
    if (!parsed.success) return validationError(parsed.error);
    if (isSpamHoneypot(parsed.data.company)) {
      return success("Thanks. The report has been received.");
    }
    await requireDb(env?.DB)
      .prepare(
        `INSERT INTO broken_link_reports
        (id, resource_slug, report_type, notes, reporter_email, created_at)
        VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        crypto.randomUUID(),
        parsed.data.resourceSlug,
        parsed.data.reportType,
        parsed.data.notes || "",
        parsed.data.reporterEmail || "",
        new Date().toISOString(),
      )
      .run();
    return success("Thanks. The report has been received.");
  } catch (error) {
    logServerError(error);
    return genericFormError(
      error instanceof Error && "status" in error ? Number(error.status) : 500,
    );
  }
};
