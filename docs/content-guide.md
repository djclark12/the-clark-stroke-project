# Content Guide

Project-specific values live in `src/config/site.ts`. Update names, domain, contact email, legal status, social links, feature flags, retention windows, and optional portrait data there.

## Adding a Resource

1. Create a `.mdx` file in `src/content/resources`.
2. Fill every required frontmatter field from `src/content.config.ts`.
3. Keep status as `draft` until the verification checklist is complete.
4. Use original summaries rather than copying external website text.
5. Run `pnpm content:audit`.

## Publishing and Archiving

- Set `status: "published"` only after review.
- Set `status: "archived"` when a resource should not appear in normal search.
- Update `lastReviewed` and `nextReviewDue` each time a resource is reviewed.

## Medical Copy

Medical content must include:

- `<!-- CLINICAL REVIEW REQUIRED BEFORE PUBLICATION -->`
- Medical disclaimer
- Reviewer placeholder
- Source list

## Founder Copy

Founder story placeholders must include:

- `<!-- FOUNDER REVIEW REQUIRED -->`
- No invented dates, diagnoses, outcomes, quotations, or family details
