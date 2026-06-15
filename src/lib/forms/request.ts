export class FormRequestError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

export async function readLimitedFormData(request: Request, maxBytes = 16_384) {
  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > maxBytes) {
    throw new FormRequestError("The submitted form is too large.", 413);
  }

  const contentType = request.headers.get("content-type") || "";
  const supported =
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data");
  if (!supported) {
    throw new FormRequestError("Unsupported form content type.", 415);
  }

  return request.formData();
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return;
  const expected = new URL(request.url).origin;
  if (origin !== expected) {
    throw new FormRequestError("Invalid request origin.", 403);
  }
}
