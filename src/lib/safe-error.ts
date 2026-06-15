export function logOperationalWarning(message: string) {
  console.warn(message);
}

export function logServerError(error: unknown) {
  console.error(
    error instanceof Error ? error.message : "Unknown server error",
  );
}
