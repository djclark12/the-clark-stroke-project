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
  formDataToObject,
  isSpamHoneypot,
  resourceSuggestionSchema,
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
    const parsed = resourceSuggestionSchema.safeParse(
      formDataToObject(formData),
    );
    if (!parsed.success) return validationError(parsed.error);
    if (isSpamHoneypot(parsed.data.company)) {
      return success("Thanks. The resource suggestion has been received.");
    }
    await requireDb(env?.DB)
      .prepare(
        `INSERT INTO resource_suggestions
        (id, submitter_name, submitter_email, organization_name, resource_url, resource_scope, reason, relationship_disclosure, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)`,
      )
      .bind(
        crypto.randomUUID(),
        parsed.data.submitterName || "",
        parsed.data.submitterEmail || "",
        parsed.data.organizationName,
        parsed.data.resourceUrl,
        parsed.data.resourceScope,
        parsed.data.reason,
        parsed.data.relationshipDisclosure || "",
        new Date().toISOString(),
      )
      .run();
    return success("Thanks. The resource suggestion has been received.");
  } catch (error) {
    logServerError(error);
    return genericFormError(
      error instanceof Error && "status" in error ? Number(error.status) : 500,
    );
  }
};
