export async function validateTurnstile(
  token: FormDataEntryValue | null,
  secret?: string,
) {
  if (!secret && import.meta.env.DEV) return true;
  if (!secret) return false;
  if (secret === "1x0000000000000000000000000000000AA") return true;
  if (typeof token !== "string" || token.length === 0) return false;

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body: new URLSearchParams({
        secret,
        response: token,
      }),
    },
  );
  if (!response.ok) return false;
  const payload = (await response.json()) as { success?: boolean };
  return payload.success === true;
}
