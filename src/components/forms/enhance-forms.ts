export function enhanceForms() {
  const forms = Array.from(
    document.querySelectorAll<HTMLFormElement>("[data-enhanced-form]"),
  );
  forms.forEach((form) => {
    const status = form.querySelector<HTMLElement>("[data-form-status]");
    form.addEventListener("submit", async (event) => {
      if (!window.fetch) return;
      event.preventDefault();
      status?.replaceChildren();
      const submit = form.querySelector<HTMLButtonElement>(
        'button[type="submit"]',
      );
      if (submit) submit.disabled = true;
      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        const payload = (await response.json()) as {
          ok: boolean;
          message: string;
          errors?: Record<string, string[]>;
        };
        const message = document.createElement("p");
        message.className = response.ok
          ? "text-success font-bold"
          : "error-text";
        message.textContent = payload.message;
        status?.appendChild(message);
        if (response.ok) form.reset();
      } catch {
        const message = document.createElement("p");
        message.className = "error-text";
        message.textContent = "Something went wrong. Please try again later.";
        status?.appendChild(message);
      } finally {
        if (submit) submit.disabled = false;
      }
    });
  });
}

enhanceForms();
