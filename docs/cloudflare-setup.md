# Cloudflare Setup

1. Install dependencies with `pnpm install`.
2. Authenticate Wrangler with `pnpm exec wrangler login`.
3. Create separate preview and production D1 databases.
4. Apply local migrations with `pnpm db:migrate:local`.
5. Apply production migrations with `pnpm db:migrate:remote --env production`.
6. Replace placeholder D1 database names and IDs in `wrangler.jsonc`.
7. Create Turnstile keys and set `PUBLIC_TURNSTILE_SITE_KEY`.
8. Add Worker secrets: `TURNSTILE_SECRET_KEY`, `TOKEN_SIGNING_SECRET`, and `EMAIL_PROVIDER_API_KEY` if email is enabled.
9. Configure the transactional email provider and `CONTACT_NOTIFICATION_EMAIL`.
10. Enable Cloudflare Web Analytics and set `CLOUDFLARE_WEB_ANALYTICS_TOKEN`.
11. Connect the custom domain and set `PUBLIC_SITE_URL`.
12. Configure preview deployments with the preview D1 binding and noindex variable.
13. Confirm security headers in production, including CSP and HSTS.
14. Configure Cloudflare rate limiting for public POST routes: `/api/contact`, `/api/newsletter`, `/api/volunteer`, `/api/resource-suggestion`, and `/api/broken-link`.
15. Configure production logging without request bodies or personal information.
16. Roll back with Wrangler deployment history if a release fails.
17. Back up or export D1 records before destructive maintenance.
18. Rotate secrets on a schedule and whenever access changes.

Never commit real database IDs, API keys, secret keys, or `.dev.vars`.
