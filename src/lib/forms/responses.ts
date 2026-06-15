import { ZodError } from "zod";

export interface FormResponsePayload {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export function formJson(
  payload: FormResponsePayload,
  status = payload.ok ? 200 : 400,
) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export function validationError(error: ZodError) {
  const formatted: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    formatted[key] ||= [];
    formatted[key].push(issue.message);
  }
  return formJson(
    {
      ok: false,
      message: "Please review the highlighted fields.",
      errors: formatted,
    },
    400,
  );
}

export function genericFormError(status = 500) {
  return formJson(
    {
      ok: false,
      message:
        "The form could not be submitted right now. Please try again later.",
    },
    status,
  );
}

export function success(message: string) {
  return formJson({ ok: true, message });
}
