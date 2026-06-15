# The Clark Stroke Project

An independent stroke education and family resource website created in honor of the founder's father.

Current legal status: this is an independent educational and resource project in development. It is not currently a registered nonprofit or tax-exempt organization. The site does not expose donation functionality.

## Technology Stack

- Astro 6 with TypeScript strict mode
- `@astrojs/cloudflare` for Cloudflare Workers
- Tailwind CSS 4 through the official Vite integration
- Astro Content Collections with MDX
- Zod validation
- React 19 only for future interactive islands
- Cloudflare D1, Turnstile, Web Analytics, and Wrangler
- Vitest, Playwright, axe-core, ESLint, Prettier, and Astro check

## Requirements

- Node 22 or newer
- pnpm 10
- Cloudflare account for Worker, D1, Turnstile, and Web Analytics setup

## Installation

```bash
pnpm install
```

## Environment Setup

Copy `.env.example` into your local secret store or `.dev.vars` for Wrangler local development. Do not commit working secrets.

Required variables:

- `PUBLIC_SITE_URL`
- `PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `EMAIL_PROVIDER_API_KEY`
- `CONTACT_NOTIFICATION_EMAIL`
- `TOKEN_SIGNING_SECRET`
- `CLOUDFLARE_WEB_ANALYTICS_TOKEN`

## Local Development

```bash
pnpm dev
```

For Worker/D1 behavior:

```bash
pnpm dev:worker
```

## D1 Setup

See `docs/cloudflare-setup.md`.

```bash
pnpm db:migrate:local
pnpm db:migrate:remote --env production
```

## Turnstile Setup

Create Turnstile site and secret keys in Cloudflare. Automated tests can use Cloudflare's documented test-key flow. Public forms still validate server-side.

## Email Provider Setup

The email adapter is isolated in `src/lib/email/provider.ts`. It is designed for a Resend-style transactional API. If credentials are missing, valid submissions are stored in D1 and a non-sensitive operational warning is logged.

## Content Editing

Project-wide editable values live in `src/config/site.ts`.

Content collections live in:

- `src/content/resources`
- `src/content/guides`
- `src/content/stories`
- `src/content/updates`

## Adding a Resource

Create an MDX file in `src/content/resources`, complete the schema fields, keep `status: "draft"`, and run:

```bash
pnpm content:audit
```

Move a resource to `published` only after `docs/content-verification.md` is complete.

## Publishing and Archiving Content

- `published` resources appear in public listings.
- `draft` resources are excluded from production.
- `archived` resources are excluded from ordinary search.
- Draft updates are excluded from `/updates` and RSS.
- Stories require explicit consent, display-name preference, image consent when relevant, and `publicationStatus: "published"`.

## Tests and Checks

```bash
pnpm format:check
pnpm lint
pnpm check
pnpm test
pnpm build
pnpm test:e2e
pnpm links:check
```

## Deployment

Configure `wrangler.jsonc`, D1 bindings, Turnstile, secrets, analytics, and domain routing first.

```bash
pnpm build
pnpm deploy
```

Do not claim the site is deployed until Wrangler deploy succeeds with authenticated Cloudflare credentials.

## Preview Deployments

Use the preview environment in `wrangler.jsonc` with a separate D1 database and noindex configuration.

## Updating Project Information

Edit `src/config/site.ts`. Do not hardcode project name, founder name, father name, contact email, domain, social links, legal status, or feature flags inside components.

## Replacing Father Story Placeholders

Search for `FOUNDER REVIEW REQUIRED`. Replace placeholders only with founder-approved copy. Do not invent dates, diagnoses, outcomes, quotations, or family details.

## Replacing Artwork or Adding Photographs

Add future family photos under `src/assets` or a documented media folder. Set `fatherPortrait` in `src/config/site.ts` with `src`, `alt`, and optional `caption`. Confirm image consent before publishing.

## Privacy and Retention

See `docs/privacy-and-retention.md`. Forms must not collect medical records, diagnoses, medication lists, insurance identifiers, government identifiers, payment details, exact birth dates, detailed patient histories, files, or medical images.

## Troubleshooting

- If forms fail locally, confirm Wrangler is running and `DB` is bound.
- If Turnstile fails, verify site and secret keys match the environment.
- If build fails on content, run `pnpm content:audit` and check frontmatter dates and URLs.
- If email fails, submissions should still be stored in D1 and a non-sensitive warning should appear.

## Launch Checklist

Use `docs/launch-checklist.md`.

## Remaining Founder Decisions

- Final project name and short name
- Founder name and father name
- Domain and contact email
- Service area or national scope
- Father portrait and image consent
- Founder story copy
- Response-time expectation
- Resource-review owner and cadence
- Clinical reviewer names and review dates
- Legal review of policy drafts
- Transactional email provider
- Cloudflare account resources and production secrets
