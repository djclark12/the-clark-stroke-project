/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_TURNSTILE_SITE_KEY?: string;
  readonly CLOUDFLARE_WEB_ANALYTICS_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace App {
  interface Locals {
    cspNonce?: string;
    runtime?: {
      env?: {
        DB?: D1Database;
        TURNSTILE_SECRET_KEY?: string;
        TOKEN_SIGNING_SECRET?: string;
        EMAIL_PROVIDER_API_KEY?: string;
        CONTACT_NOTIFICATION_EMAIL?: string;
      };
    };
  }
}
