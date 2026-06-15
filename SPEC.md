# Codex Goal: Buiing:

* Principal product designer
* Staff frontend engineer
* Astro architect
* Cloudflare platform engineer
* Accessibility specialist
* Technical SEO specialist
* Privacy-conscious form and data architect
* Content-platform engineer

Build the complete website, not merely a design concept, wireframe, plan, or starter scaffold.

Implement a polished, production-ready website for an independent stroke education and family resource project created in honor of the founder’s father.

Proceed without asking routine design or implementation questions. Where information is missing, use clearly labeled configuration placeholders and sensible defaults. Centralize all project-specific information so it can be changed later without editing components throughout the repository.

---

# 1. Project variables

Create `src/config/site.ts` and store all editable project information there.

Use these initial placeholders:

```ts
export const siteConfig = {
  projectName: "[PROJECT_NAME]",
  shortName: "[SHORT_PROJECT_NAME]",
  tagline: "Helping stroke survivors and families find clarity, support, and a path forward.",
  founderName: "[FOUNDER_NAME]",
  fatherName: "[FATHER_NAME]",
  location: "[CITY, STATE OR NATIONAL]",
  contactEmail: "[CONTACT_EMAIL]",
  domain: "[DOMAIN_NAME]",
  projectStatus:
    "An independent educational and resource project in development.",
  legalStatus:
    "This project is not currently a registered nonprofit or tax-exempt organization.",
  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};
```

Do not hardcode these values elsewhere.

The site must continue working when social links, a father’s portrait, partner logos, stories, or event listings have not yet been supplied.

---

# 2. Core mission

The website should help stroke survivors, caregivers, and family members:

1. Understand stroke in clear, accessible language.
2. Recognize emergency warning signs.
3. Find reputable recovery and rehabilitation resources.
4. Navigate caregiver responsibilities.
5. Locate disability, transportation, financial, emotional, and community support.
6. Feel less isolated during recovery.
7. Express interest in volunteering, partnering, or supporting the future organization.

The site is educational and navigational. It must not diagnose, recommend personalized treatments, promise outcomes, or replace professional medical, legal, financial, or mental-health advice.

---

# 3. Legal-status constraints

The project has not yet become a registered nonprofit.

Therefore:

* Do not call it a registered charity.
* Do not call it a 501(c)(3).
* Do not state or imply that contributions are tax deductible.
* Do not add a donation checkout.
* Do not add a “Donate” button.
* Do not use `NonprofitOrganization` or `NGO` structured data.
* Do not claim formal partnerships unless they are configured.
* Do not publish fictional testimonials, impact statistics, awards, or endorsements.
* Do not use language such as “your donation will be tax deductible.”
* Do not create a direct financial-assistance application.
* Do not collect medical records, diagnoses, medication lists, insurance identifiers, Social Security numbers, or detailed health histories.

Use “project,” “initiative,” or “resource community” until the legal status changes.

Create a feature flag:

```ts
features: {
  donationsEnabled: false,
  eventsEnabled: false,
  storiesEnabled: true,
  newsletterEnabled: true,
  resourceSuggestionsEnabled: true,
}
```

Do not render donation navigation or donation routes while `donationsEnabled` is false.

---

# 4. Required technology stack

Use the latest stable compatible versions at implementation time.

## Application framework

* Astro 6
* TypeScript with strict mode
* Official `@astrojs/cloudflare` adapter
* Cloudflare Workers deployment
* Astro static output for content pages where possible
* On-demand Worker routes only where dynamic server behavior is required
* Astro Content Collections
* MDX for long-form editorial content
* Zod for schemas and server-side form validation

## Styling and interface

* Tailwind CSS 4 using the official Vite integration
* CSS custom properties for design tokens
* Native Astro components for most interface elements
* React islands only for genuinely interactive components
* React 19 for interactive islands
* Radix UI primitives only where they materially improve accessibility
* Lucide icons
* Avoid installing a large component framework
* Avoid runtime CSS-in-JS
* Avoid Bootstrap, Material UI, Chakra, Ant Design, and similar full UI frameworks
* Do not use Next.js

## Cloudflare services

* Cloudflare Workers with static assets
* Cloudflare D1 for contact, newsletter, volunteer, and resource-suggestion records
* Cloudflare Turnstile on public forms
* Cloudflare Web Analytics
* Cloudflare R2 only as an optional future media-storage binding
* Wrangler for local development, configuration, migrations, and deployment

## Quality tooling

* pnpm
* ESLint
* Prettier
* Astro check
* Vitest
* Playwright
* axe-core accessibility testing
* TypeScript strict checks
* A link-validation script
* GitHub Actions for continuous integration

Use a lockfile and pin major versions. Do not use experimental dependencies unless they are clearly isolated and documented.

---

# 5. Architecture principles

## Rendering

Pre-render these pages:

* Home
* About
* Our Story
* Learn pages
* Recovery pages
* Caregiver pages
* Resource index and resource detail pages
* Updates
* Stories
* Legal and policy pages

Use Worker server routes only for:

* Contact submissions
* Newsletter signup and confirmation
* Newsletter unsubscribe
* Volunteer-interest submissions
* Resource suggestions
* Broken-link reports
* Health checks

## JavaScript policy

Astro should deliver HTML first.

Do not hydrate static sections.

Client-side JavaScript is appropriate only for:

* Mobile navigation
* Resource search and filtering
* Accessible disclosure components
* Form state and validation feedback
* Optional reduced-motion-safe visual details

Set an initial JavaScript performance budget of approximately 100 KB compressed or less for ordinary content pages.

## Progressive enhancement

Core content, navigation, resource listings, forms, and emergency information must remain understandable without JavaScript.

Search filters may enhance the resource directory, but the initial resource list must still be rendered in HTML.

---

# 6. Visual and emotional direction

Create a site that feels:

* Human
* Hopeful
* Calm
* Dignified
* Trustworthy
* Editorial
* Established
* Warm without being sentimental
* Health-related without looking like a hospital portal
* Modern without looking like a generic software startup

The site should convey support and forward movement, not tragedy.

## Avoid

* Generic medical stock photography
* Doctors pointing at tablets
* Hospital corridors
* Sad staged patient photography
* Excessive use of brain illustrations
* Aggressive red emergency branding throughout the whole site
* Glassmorphism
* Neon gradients
* Large animated blobs
* Excessive rounded cards
* Autoplay video
* Carousels
* Parallax scrolling
* Scroll hijacking
* Constant animation
* Fake statistics
* Generic SaaS layouts
* Decorative elements that resemble blood vessels too literally

## Visual motif

Develop an original abstract motif based on:

* Connection
* Paths
* Gentle flowing lines
* Recovery over time
* Community
* Reconnection after disruption

Create lightweight original SVG artwork rather than depending on stock illustrations.

The primary hero can use layered SVG paths, subtle topographic lines, or a gently connected network motif. Keep the imagery abstract, refined, and calm.

## Suggested color system

Use these as starting points, but validate every foreground and background combination for WCAG AA contrast:

```css
--color-ink-950: #132238;
--color-ink-800: #263a50;
--color-ink-600: #506477;

--color-ivory-50: #fcfaf5;
--color-sand-100: #f3eee4;
--color-mist-100: #e5f0ef;

--color-teal-700: #176b65;
--color-teal-600: #247d76;
--color-teal-100: #dcefeb;

--color-coral-700: #a94437;
--color-coral-600: #bd5546;
--color-coral-100: #f7e3df;

--color-gold-600: #a86f12;
--color-gold-100: #f5ead3;

--color-white: #ffffff;
--color-error: #9f2f2f;
--color-success: #226b46;
```

Use coral selectively for urgency and warmth. Use teal as the primary action and trust color. Use dark navy for text.

## Typography

Use:

* A highly readable humanist sans-serif for body copy
* A warm editorial serif for selected headings and quotations
* Self-hosted variable fonts through Astro’s font capabilities when practical
* Strong system-font fallbacks

Preferred direction:

* Body: Atkinson Hyperlegible Next, Source Sans 3, or an equivalent readable variable sans-serif
* Display: Newsreader or an equivalent restrained editorial serif

Typography requirements:

* Base body size of at least 18px on desktop
* Comfortable mobile sizing
* Body line height around 1.65
* Text measure generally between 60 and 75 characters
* Clear heading hierarchy
* No ultra-light font weights
* Avoid all-caps paragraphs
* Do not place important text over complex imagery

---

# 7. Global layout

Create a reusable layout system with:

## Utility strip

At the top of the site, display a concise emergency message:

> Signs of stroke require immediate action. Call 911 in the United States.

Include a link to the warning-signs page.

This strip must be visually noticeable but not overpower every page.

## Header

Desktop navigation:

* Learn
* Recovery
* Caregivers
* Resources
* Our Story
* Get Involved

Secondary action:

* “Find Resources”

Mobile navigation:

* Accessible dialog or disclosure menu
* Full keyboard support
* Escape key closes it
* Focus is correctly managed
* Background scrolling is prevented while open
* Current page is identified

## Footer

Include:

* Brief mission statement
* Main navigation
* Resource categories
* Contact link
* Newsletter form
* Project-status statement
* Medical disclaimer link
* Privacy link
* Accessibility link
* Terms link
* Copyright
* “Last updated” year generated automatically

Footer legal-status text:

> [PROJECT_NAME] is currently an independent educational and resource project. It is not yet a registered nonprofit or tax-exempt organization.

---

# 8. Information architecture and required pages

## 8.1 Home page: `/`

Build a complete, visually distinctive homepage.

### Section 1: Emergency utility message

Display the emergency strip above the main navigation.

### Section 2: Hero

Content direction:

**Eyebrow:**
“In honor of [FATHER_NAME]”

**Primary heading:**
“Stroke changes life in an instant. No family should have to navigate what comes next alone.”

**Supporting copy:**
“Clear information, trusted resources, and practical support for stroke survivors and the people who care for them.”

Primary CTA:

* Find Resources

Secondary CTA:

* Learn the Warning Signs

Add a subtle status line:

> An independent educational project being built with and for stroke-affected families.

Create an original abstract SVG illustration. Support an optional father portrait through configuration, but do not require one.

### Section 3: Three guided pathways

Create three large, differentiated pathway cards:

1. **A stroke just happened**

   * Emergency information
   * Questions for the hospital team
   * Discharge preparation
   * Immediate family resources

2. **We are navigating recovery**

   * Rehabilitation
   * Communication
   * Mobility
   * Emotional health
   * Returning home

3. **I am caring for someone**

   * Caregiver planning
   * Burnout and respite
   * Benefits and transportation
   * Support communities

Each card must have a clear destination and meaningful icon.

### Section 4: About the mission

Explain the purpose of the project in two concise columns:

* Why it exists
* What it helps families do

Include a small link to the full story.

### Section 5: Featured resources

Render six featured resources from the resource content collection.

Each resource card shows:

* Organization or service name
* Short summary
* Resource type
* Intended audience
* Geographic scope
* Cost indicator when known
* Date last reviewed
* External-link indicator

### Section 6: Recovery is not one path

Create a thoughtful editorial section explaining that stroke recovery varies and support needs may change over time.

Use a visual timeline or connected pathway covering:

* Hospital care
* Rehabilitation
* Returning home
* Adjusting routines
* Long-term support

Do not promise a fixed recovery sequence.

### Section 7: Caregiver callout

Create a warm, high-contrast section:

> Caring for someone after a stroke can be overwhelming. Your needs matter too.

Link to the caregiver hub.

### Section 8: Founder story preview

Include:

* A configurable portrait or tasteful placeholder
* A short first-person note from the founder
* Link to the full story

Do not invent personal details. Use clearly marked draft copy with placeholders.

### Section 9: Get involved

Offer these actions:

* Join project updates
* Suggest a resource
* Volunteer your skills
* Explore partnership opportunities

Do not include donations.

### Section 10: Newsletter

Collect email address only.

Explain the expected email frequency and what subscribers will receive.

Include consent language and links to privacy information.

---

## 8.2 About page: `/about`

Include:

* Mission
* Vision
* Guiding principles
* Who the project serves
* What the project does today
* What it hopes to become
* Current legal-status statement
* Transparency section
* Contact CTA

Guiding principles:

* Dignity
* Clarity
* Accessibility
* Trustworthy information
* Respect for individual recovery experiences
* Community collaboration
* Privacy
* Accountability

Do not display a board of directors unless actual board data is configured.

---

## 8.3 Our Story page: `/our-story`

Create an emotionally restrained, editorial story page.

Sections:

1. Introduction to [FATHER_NAME]
2. The family’s experience
3. What was difficult to understand or locate
4. Why this project was started
5. What the founder hopes other families will experience differently
6. Invitation to participate

Use placeholders such as:

```md
[FOUNDER: Add a short memory that captures who your father is beyond his stroke.]
```

Do not invent dates, diagnoses, outcomes, family details, or quotations.

Create an optional timeline component that remains hidden until timeline entries are added.

---

## 8.4 Learn hub: `/learn`

Create a card-based learning hub with:

* What is a stroke?
* Warning signs
* What happens at the hospital?
* Common effects of stroke
* Questions to ask care teams
* Preparing for discharge
* Glossary
* Reliable health-information sources

Every educational page must show:

* Medical-information disclaimer
* Date last medically reviewed
* Reviewer placeholder
* Sources section
* Emergency CTA when relevant

---

## 8.5 Warning signs page: `/learn/warning-signs`

This is a high-priority page.

Include:

* A prominent emergency callout
* B.E. F.A.S.T. warning-sign structure
* Clear instruction to call emergency services
* Explanation that symptoms may appear suddenly
* Guidance not to drive oneself
* “Note the time symptoms began” reminder
* Link to a recognized stroke authority
* Printer-friendly mode
* Share button using the native Web Share API with a copy-link fallback

Do not hide emergency instructions behind an accordion.

Do not use animation on emergency content.

Add `MedicalWebPage` structured data only if the implementation and content qualify. Otherwise use ordinary `WebPage` structured data.

---

## 8.6 What is a stroke page: `/learn/what-is-a-stroke`

Include concise, plain-language sections:

* Basic definition
* Ischemic stroke
* Hemorrhagic stroke
* Transient ischemic attack
* Why rapid treatment matters
* What this page cannot tell an individual visitor
* Links to authoritative sources

Use diagrams only when they can be accurate, simple, labeled, and accompanied by complete text descriptions.

Do not create pseudo-medical 3D graphics.

---

## 8.7 Hospital and discharge guide: `/learn/hospital-and-discharge`

Include:

* Information families may want to write down
* Questions to ask before discharge
* Medication-list reminder
* Follow-up appointment checklist
* Rehabilitation referral questions
* Equipment and home-safety questions
* Transportation questions
* Insurance and authorization questions
* Contact-information worksheet

Provide a print stylesheet.

Optionally create a downloadable checklist from HTML, but do not require PDF generation for the first version.

---

## 8.8 Recovery hub: `/recovery`

Create sections for:

* Physical rehabilitation
* Occupational therapy
* Speech and language
* Aphasia and communication
* Swallowing concerns
* Cognitive changes
* Emotional and behavioral changes
* Fatigue
* Returning home
* Adaptive equipment
* Long-term planning

Each card links to a guide or filtered resource view.

Use careful language such as “may,” “can,” and “varies.” Do not prescribe specific exercises or treatment schedules.

---

## 8.9 Caregiver hub: `/caregivers`

Include:

* First-week checklist
* Organizing medical and rehabilitation information
* Communicating with care teams
* Preparing the home
* Managing appointments
* Transportation
* Employment and leave questions
* Respite and backup care
* Caregiver stress
* Support groups
* Emergency planning
* Boundaries and asking for help

Add a printable caregiver checklist.

Include a prominent statement that caregiver exhaustion and emotional distress deserve attention.

Do not suggest that the caregiver is solely responsible for medical outcomes.

---

## 8.10 Resource directory: `/resources`

This is a major product feature.

### Required functions

* Text search
* Topic filters
* Audience filters
* Resource-type filters
* Geography filters
* Cost filters
* Language filters
* Remote versus in-person filters
* Sort by relevance, alphabetical order, and most recently reviewed
* Clear all filters
* Shareable URL query parameters
* Result count
* Empty-state guidance
* Featured resources
* “Suggest a resource” action
* “Report a broken or outdated link” action

### Accessibility

* All filters must be keyboard accessible
* Filter state must be announced appropriately
* Search results must not unexpectedly move keyboard focus
* Results must exist in server-rendered HTML
* Do not rely solely on color for category distinctions
* Use an accessible disclosure pattern for mobile filters

### Resource categories

Include initial categories such as:

* Emergency and warning signs
* Rehabilitation
* Aphasia and communication
* Mobility and equipment
* Caregiver support
* Mental and emotional health
* Transportation
* Disability and benefits
* Insurance and care navigation
* Home accessibility
* Support groups
* Employment and return to work
* Veterans
* Rural support
* Financial assistance
* Legal planning
* General stroke education

### Seed-resource organizations

Create draft seed entries for reputable national organizations and government programs, such as:

* American Stroke Association
* Centers for Disease Control and Prevention
* National Institute of Neurological Disorders and Stroke
* Medicare
* Social Security Administration
* 211
* Eldercare Locator
* National Aphasia Association
* Family Caregiver Alliance
* Administration for Community Living
* Brain Injury Association of America

Do not fabricate program details.

Mark seed entries as `draft` until their URLs, phone numbers, scope, and descriptions have been manually verified.

Only display `published` resources in production.

Create `docs/content-verification.md` with a verification checklist.

---

## 8.11 Resource detail pages: `/resources/[slug]`

Each resource page should contain:

* Resource name
* Organization
* Plain-language summary
* Who it may help
* Services offered
* Eligibility information when verified
* Geography
* Remote or in-person status
* Cost information when verified
* Languages when verified
* Phone number
* Official website action
* Date last reviewed
* Source and verification notes
* Related resources
* Report-an-issue action
* External-site disclaimer

Do not copy large portions of another organization’s website.

---

## 8.12 Stories hub: `/stories`

Create the structure for survivor and caregiver stories, but do not invent stories.

Display a graceful empty state when no approved stories exist.

Include:

* Why stories matter
* Privacy and consent explanation
* Story submission interest form
* Editorial review notice
* Ability to publish stories anonymously
* Content-warning field
* Configurable author identity

A story must never be published unless:

* Explicit consent is recorded
* Display name preference is set
* Image consent is independently recorded
* Publication status is `published`

---

## 8.13 Updates page: `/updates`

Create a simple editorial update system using an Astro content collection.

Possible update types:

* Project progress
* New resource guides
* Community events
* Founder notes
* Partnership announcements
* Volunteer opportunities

Add:

* Archive
* Tag filtering
* RSS feed
* Article structured data
* Social sharing metadata

Do not publish fake update posts. Provide two clearly labeled draft examples that are excluded from production.

---

## 8.14 Get involved page: `/get-involved`

Include:

* Join project updates
* Volunteer
* Suggest resources
* Share professional expertise
* Partner as a community organization
* Share the website
* Express interest in future fundraising

Volunteer-interest categories:

* Resource research
* Content review
* Caregiver perspective
* Survivor perspective
* Clinical review
* Accessibility review
* Translation
* Community outreach
* Legal or nonprofit guidance
* Design or technology
* Event support

Make clear that submitting interest does not create employment, a formal volunteer appointment, or a professional relationship.

---

## 8.15 Contact page: `/contact`

Include:

* General contact form
* Project-status statement
* Expected response-time placeholder
* Emergency warning
* Medical-advice boundary
* Privacy notice
* Alternative email link

Contact topics:

* General question
* Suggest a resource
* Partnership
* Volunteer
* Share feedback
* Media inquiry
* Website issue
* Other

Do not include a medical-help topic.

If a visitor begins typing obvious emergency language, do not attempt diagnosis. Keep the emergency instruction visible near the form.

---

## 8.16 Policy pages

Create:

* `/privacy`
* `/terms`
* `/medical-disclaimer`
* `/accessibility`
* `/community-guidelines`

These must be clearly labeled as starter drafts requiring legal review.

The privacy page must accurately describe:

* Information collected
* Why it is collected
* Cloudflare services used
* Email-service provider placeholder
* Retention policy
* Deletion-request method
* No sale of personal information
* No intentional collection of medical records
* Cookies or storage actually used
* Analytics actually used
* Third-party links

Do not claim HIPAA compliance.

Do not claim that the project is a covered entity or business associate.

---

## 8.17 Error pages

Create:

* Custom 404
* Friendly generic error page
* Form error state
* Offline-friendly message where practical

The 404 page should offer:

* Resource directory
* Warning signs
* Home
* Contact

---

# 9. Content collection models

Create `src/content.config.ts` with strict Zod schemas.

## Resources collection

Suggested fields:

```ts
{
  title: string;
  slug: string;
  organization: string;
  summary: string;
  description?: string;
  officialUrl: string;
  phone?: string;
  email?: string;
  topics: string[];
  audiences: string[];
  resourceTypes: string[];
  geography: {
    scope: "national" | "state" | "regional" | "local" | "international";
    states?: string[];
    regions?: string[];
  };
  delivery: ("online" | "phone" | "in-person" | "hybrid")[];
  cost: "free" | "paid" | "sliding-scale" | "varies" | "unknown";
  languages?: string[];
  accessibilityNotes?: string;
  eligibilityNotes?: string;
  featured: boolean;
  status: "draft" | "published" | "archived";
  lastReviewed: Date;
  nextReviewDue: Date;
  sourceNotes?: string;
}
```

Validation rules:

* Published resources require a valid official URL.
* Published resources require `lastReviewed`.
* Published resources require `nextReviewDue`.
* Archived resources must not appear in ordinary search results.
* Draft resources must not appear in production.
* Warn during build when `nextReviewDue` has passed.
* External URLs must use HTTPS unless there is a documented exception.

## Guides collection

Fields:

* Title
* Description
* Topic
* Audience
* Published date
* Updated date
* Medical review date
* Reviewer placeholder
* Status
* Reading time
* Sources
* Emergency relevance
* Print-friendly flag

## Stories collection

Fields:

* Title
* Slug
* Display name
* Anonymous flag
* Role
* Summary
* Publication date
* Content warnings
* Image
* Image alt text
* Consent-record identifier
* Publication status
* Featured flag

## Updates collection

Fields:

* Title
* Description
* Date
* Updated date
* Author
* Tags
* Draft
* Featured image
* Image alt text

---

# 10. Resource review workflow

Create documentation describing a repeatable review process.

Each resource should be reviewed for:

* Correct organization
* Correct URL
* Working phone number
* Geographic availability
* Intended audience
* Cost
* Eligibility
* Languages
* Accessibility
* Last review date
* Potential conflicts of interest

Add an internal resource-status badge in development mode.

Create a script:

```bash
pnpm content:audit
```

It should report:

* Missing review dates
* Overdue resources
* Duplicate URLs
* Duplicate titles
* Invalid URLs
* Missing summaries
* Draft resources
* Broken internal links

Do not fail production builds merely because an external website is temporarily unavailable. Report external failures separately.

---

# 11. Component system

Build reusable components, including:

* `SiteHeader`
* `MobileNavigation`
* `EmergencyStrip`
* `SiteFooter`
* `PageHero`
* `SectionHeading`
* `Breadcrumbs`
* `ResourceCard`
* `ResourceDirectory`
* `ResourceFilters`
* `ResourceSearch`
* `FeaturedResources`
* `GuideCard`
* `StoryCard`
* `Callout`
* `EmergencyCallout`
* `Checklist`
* `Timeline`
* `SourceList`
* `ReviewMetadata`
* `ExternalLink`
* `NewsletterForm`
* `ContactForm`
* `VolunteerForm`
* `ResourceSuggestionForm`
* `BrokenLinkReportForm`
* `FormStatus`
* `EmptyState`
* `ShareButton`
* `PrintButton`
* `ProjectStatusNotice`
* `MedicalDisclaimer`
* `SkipLink`

Every component should support:

* Keyboard interaction
* Visible focus
* Responsive layouts
* Reduced motion
* Meaningful loading and error states
* Dark text on readable backgrounds
* Screen-reader labels where visible labels are insufficient

Avoid creating wrappers with no semantic value.

---

# 12. Forms and D1 architecture

Use Cloudflare D1 for minimal form records.

Create migrations for:

## `contact_submissions`

* `id`
* `name`
* `email`
* `topic`
* `message`
* `consent`
* `status`
* `created_at`
* `updated_at`

## `newsletter_subscribers`

* `id`
* `email`
* `status`
* `verification_token_hash`
* `unsubscribe_token_hash`
* `consent_version`
* `created_at`
* `verified_at`
* `unsubscribed_at`

## `volunteer_interests`

* `id`
* `name`
* `email`
* `location`
* `interest_areas`
* `availability`
* `message`
* `consent`
* `status`
* `created_at`

## `resource_suggestions`

* `id`
* `submitter_name`
* `submitter_email`
* `organization_name`
* `resource_url`
* `resource_scope`
* `reason`
* `relationship_disclosure`
* `status`
* `created_at`

## `broken_link_reports`

* `id`
* `resource_slug`
* `report_type`
* `notes`
* `reporter_email`
* `created_at`

Requirements:

* Generate UUIDs.
* Use prepared statements.
* Validate all payloads with Zod.
* Set strict maximum lengths.
* Normalize email addresses.
* Escape output.
* Never render user-submitted HTML.
* Store no raw IP addresses.
* Do not place personal information in application logs.
* Do not expose database errors to visitors.
* Return structured, accessible form errors.
* Check request origin for form POSTs.
* Reject unsupported content types.
* Use POST for submissions.
* Add honeypot fields.
* Apply Turnstile to public forms.
* Validate Turnstile tokens on the server.
* Add documentation for Cloudflare rate-limiting rules.
* Provide Turnstile test-key support for automated tests.
* Use separate production and preview databases.

Implement optional email notification through a provider adapter.

Create:

```ts
interface EmailProvider {
  sendContactNotification(...): Promise<void>;
  sendSubscriberVerification(...): Promise<void>;
  sendVolunteerNotification(...): Promise<void>;
}
```

Provide an implementation designed for Resend or another transactional email provider, but keep provider-specific code isolated.

If email credentials are missing:

* Store valid form submissions in D1.
* Show the user a successful submission message.
* Log only a non-sensitive operational warning.
* Do not crash the request.

---

# 13. Newsletter workflow

Implement double opt-in.

Flow:

1. Visitor enters an email.
2. Validate email and Turnstile.
3. Create or update a pending subscriber.
4. Send a time-limited confirmation link.
5. Store only a hash of the verification token.
6. Verification route changes status to `active`.
7. Send or display a confirmation message.
8. Every future email workflow must support unsubscribe.
9. Unsubscribe uses a separate signed or random token.
10. Do not reveal whether arbitrary email addresses are already subscribed.

Provide a local-development mode that writes email-preview URLs to the console without exposing secrets.

---

# 14. Accessibility requirements

Meet WCAG 2.2 Level AA across the complete site.

Required implementation details:

* Semantic heading order
* One primary `h1` per page
* Skip-to-content link
* Visible keyboard focus
* Complete keyboard navigation
* No keyboard traps
* Minimum touch targets around 44 by 44 CSS pixels
* Correct label and input associations
* Descriptive validation messages
* Error summary for longer forms
* `aria-live` regions for asynchronous status
* Proper dialog behavior
* Meaningful link text
* Descriptive page titles
* Alternative text for meaningful images
* Empty alt attributes for decorative images
* Captions and transcripts for future media
* Reduced-motion support
* No flashing
* No autoplay
* Color contrast validation
* Information never communicated by color alone
* Zoom support to at least 200 percent
* Reflow without horizontal scrolling at narrow widths
* Readable print layouts
* Large, clear body copy
* Consistent navigation
* Accessible breadcrumbs
* Accessible search filters

Do not use an accessibility overlay or accessibility-widget service.

Create automated axe tests, but do not treat automated tests as a complete accessibility audit.

---

# 15. Motion and interaction

Use restrained motion.

Acceptable:

* Subtle fade or translate on initial section entry
* Short hover transitions
* Gentle SVG line movement
* Smooth disclosure animations
* View transitions when they do not interfere with focus

Requirements:

* Respect `prefers-reduced-motion`
* Disable nonessential motion when reduced motion is requested
* Keep ordinary transitions around 150 to 250 milliseconds
* Never delay access to content for animation
* Avoid scroll-triggered animation for important information
* Do not animate emergency instructions

---

# 16. Images and media

Use Astro image handling.

Requirements:

* Responsive image sources
* AVIF or WebP where supported
* Explicit dimensions
* Lazy loading below the fold
* High-priority loading only for the true hero image
* Prevent layout shifts
* Require alt text in content schemas
* Keep decorative SVGs accessible
* Do not hotlink third-party images
* Do not use copyrighted images without an explicit project asset
* Provide a clear folder and naming system for future family photographs

Support an optional father portrait:

```ts
fatherPortrait?: {
  src: string;
  alt: string;
  caption?: string;
}
```

If it is absent, display original abstract artwork rather than a generic person.

---

# 17. Privacy and data minimization

Design the system around minimal collection.

Do not collect:

* Medical records
* Diagnoses
* Medication details
* Insurance identifiers
* Government identifiers
* Payment details
* Exact birth dates
* Detailed patient histories
* Files or medical images

Forms should explicitly tell visitors not to submit private medical information.

Add configurable retention values:

```ts
dataRetention: {
  contactSubmissionDays: 365,
  volunteerInterestDays: 730,
  resourceSuggestionDays: 730,
}
```

Document a deletion workflow.

Create an administrative SQL script for deleting expired records. Do not build a public admin dashboard in the first version.

---

# 18. Security requirements

Implement:

* Astro Content Security Policy support
* Turnstile-compatible CSP directives
* `Strict-Transport-Security` in production
* `X-Content-Type-Options: nosniff`
* Restrictive `Referrer-Policy`
* Restrictive `Permissions-Policy`
* `frame-ancestors 'none'` unless embedding is explicitly needed
* Secure handling of environment secrets
* No secrets in client bundles
* No secrets in the repository
* No unsafe HTML rendering
* Safe external links
* Server-side validation
* Origin checks
* Request-size limits
* Form field length limits
* Generic server-error responses
* Dependency audit instructions

Use `nodejs_compat` only when a dependency requires it.

Do not weaken CSP simply to make a package work. Replace unnecessary packages that require unsafe policies.

---

# 19. SEO and discoverability

Implement:

* Unique title and description for every page
* Canonical URLs
* XML sitemap
* `robots.txt`
* Open Graph metadata
* Social card metadata
* RSS feed for updates
* Breadcrumb structured data
* `WebSite` structured data
* `Organization` structured data only with wording appropriate to an independent project
* `Article` structured data for updates
* `FAQPage` structured data only when visible FAQ content qualifies
* Accessible breadcrumb navigation
* Descriptive slugs
* Correct 404 behavior
* Noindex on preview deployments when configurable
* Noindex on draft content
* Social preview image templates
* Favicon and web-manifest support

Do not use `NonprofitOrganization` structured data until legal status changes.

Create a reusable SEO component with safe defaults and per-page overrides.

---

# 20. Performance targets

Target on production builds:

* Lighthouse Performance: 95 or higher
* Lighthouse Accessibility: 100 where practical
* Lighthouse Best Practices: 95 or higher
* Lighthouse SEO: 95 or higher
* Largest Contentful Paint under 2.5 seconds on representative mobile testing
* Cumulative Layout Shift under 0.1
* Interaction to Next Paint under 200 milliseconds where measurable
* Minimal render-blocking JavaScript
* Minimal third-party scripts

Implementation requirements:

* Pre-render content
* Inline only genuinely critical CSS when appropriate
* Optimize fonts
* Avoid loading unused font weights
* Preload only critical assets
* Use long-lived caching for fingerprinted assets
* Avoid oversized hero imagery
* Avoid hydration on ordinary cards and text
* Defer analytics appropriately
* Use Cloudflare caching effectively
* Do not sacrifice accessibility for performance scores

---

# 21. Cloudflare configuration

Create a production-ready `wrangler.jsonc`.

Include:

* Worker name placeholder
* Compatibility date
* Static-asset configuration generated or required by the Astro adapter
* D1 binding named `DB`
* Optional R2 binding named `MEDIA`
* Environment variables
* Production and preview environment examples
* Observability configuration where appropriate

Use:

```jsonc
"compatibility_date": "2026-06-15"
```

Create D1 migrations in:

```text
migrations/
```

Create:

```text
docs/cloudflare-setup.md
```

It must explain:

1. Install dependencies.
2. Authenticate Wrangler.
3. Create the D1 database.
4. Apply local migrations.
5. Apply production migrations.
6. Configure D1 bindings.
7. Create Turnstile keys.
8. Add Worker secrets.
9. Configure the transactional-email provider.
10. Enable Cloudflare Web Analytics.
11. Connect the custom domain.
12. Configure preview deployments.
13. Configure security headers.
14. Configure rate limiting.
15. Configure production logging.
16. Roll back a deployment.
17. Back up or export D1 records.
18. Rotate secrets.

Never commit real database IDs, API keys, or secret keys.

---

# 22. Analytics

Use Cloudflare Web Analytics.

Do not add Google Analytics, Meta Pixel, advertising pixels, session replay, heat maps, or cross-site tracking.

Create an analytics helper that can record limited first-party events only if analytics is configured:

* Resource search performed
* Resource filter used
* Resource external link selected
* Newsletter signup completed
* Contact form completed
* Volunteer form completed
* Resource suggested
* Guide printed

Do not include:

* Names
* Email addresses
* Form text
* Search text that may contain sensitive information
* Full external URLs with user-generated parameters
* Medical information

Respect Do Not Track when practical.

The site must work completely when analytics is disabled.

---

# 23. Testing requirements

## Unit tests

Test:

* Content schemas
* Resource filtering
* Resource sorting
* URL-parameter parsing
* Form validation
* Email normalization
* Token generation and hashing
* Safe error serialization
* Date and review-status helpers

## Integration tests

Test:

* D1 form insertion
* Duplicate newsletter signup behavior
* Newsletter confirmation
* Unsubscribe
* Turnstile success and failure
* Email-provider failure fallback
* Invalid origin rejection
* Oversized request rejection

## End-to-end tests

Use Playwright to test:

* Desktop navigation
* Mobile navigation
* Keyboard navigation
* Resource search
* Resource filters
* URL-persisted filter state
* Contact form
* Volunteer form
* Newsletter signup
* Resource suggestion
* Form error handling
* 404 page
* Print layouts where feasible
* Reduced-motion mode
* Key mobile viewport sizes

## Accessibility tests

Run axe-core against:

* Home
* Learn hub
* Warning signs
* Recovery
* Caregivers
* Resource directory
* Resource detail
* Contact
* Privacy
* 404

## Continuous integration

Create a GitHub Actions workflow that runs:

```bash
pnpm install --frozen-lockfile
pnpm format:check
pnpm lint
pnpm astro check
pnpm test
pnpm build
pnpm test:e2e
```

Use caching appropriately.

---

# 24. Repository structure

Use a clean structure similar to:

```text
/
├── .github/
│   └── workflows/
├── docs/
│   ├── cloudflare-setup.md
│   ├── content-guide.md
│   ├── content-verification.md
│   ├── privacy-and-retention.md
│   └── launch-checklist.md
├── migrations/
├── public/
│   ├── icons/
│   └── social/
├── scripts/
│   ├── audit-content.ts
│   ├── check-links.ts
│   └── cleanup-expired-data.sql
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── forms/
│   │   ├── layout/
│   │   ├── resources/
│   │   └── ui/
│   ├── config/
│   │   └── site.ts
│   ├── content/
│   │   ├── guides/
│   │   ├── resources/
│   │   ├── stories/
│   │   └── updates/
│   ├── layouts/
│   ├── lib/
│   │   ├── analytics/
│   │   ├── cloudflare/
│   │   ├── email/
│   │   ├── forms/
│   │   ├── resources/
│   │   ├── security/
│   │   └── seo/
│   ├── pages/
│   │   ├── api/
│   │   ├── caregivers/
│   │   ├── learn/
│   │   ├── recovery/
│   │   ├── resources/
│   │   ├── stories/
│   │   └── updates/
│   ├── styles/
│   └── content.config.ts
├── tests/
│   ├── e2e/
│   ├── integration/
│   └── unit/
├── .env.example
├── astro.config.ts
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── vitest.config.ts
└── wrangler.jsonc
```

---

# 25. Required scripts

Configure:

```json
{
  "scripts": {
    "dev": "astro dev",
    "dev:worker": "wrangler dev",
    "build": "astro build",
    "preview": "wrangler dev",
    "deploy": "wrangler deploy",
    "check": "astro check && tsc --noEmit",
    "lint": "eslint .",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "content:audit": "tsx scripts/audit-content.ts",
    "links:check": "tsx scripts/check-links.ts",
    "db:migrate:local": "wrangler d1 migrations apply DB --local",
    "db:migrate:remote": "wrangler d1 migrations apply DB --remote"
  }
}
```

Adjust commands only when required by the final selected package versions.

---

# 26. README requirements

The README must include:

* Project purpose
* Current legal status
* Technology stack
* Requirements
* Installation
* Environment setup
* Local development
* D1 setup
* Turnstile setup
* Email-provider setup
* Content editing
* Adding a resource
* Publishing and archiving content
* Running tests
* Deployment
* Preview deployments
* Updating project information
* Replacing the father-story placeholders
* Replacing artwork or adding photographs
* Privacy and data-retention notes
* Troubleshooting
* Launch checklist link

Add `.env.example` with descriptive placeholders:

```bash
PUBLIC_SITE_URL=
PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
EMAIL_PROVIDER_API_KEY=
CONTACT_NOTIFICATION_EMAIL=
TOKEN_SIGNING_SECRET=
CLOUDFLARE_WEB_ANALYTICS_TOKEN=
```

Do not put working secrets in examples.

---

# 27. Content style

Write polished starter copy, not lorem ipsum.

Tone:

* Clear
* Compassionate
* Calm
* Respectful
* Practical
* Plain-language
* Nonjudgmental
* Non-alarmist except where emergency urgency is necessary

Avoid:

* “Stroke victim” as the default label
* “Miracle recovery”
* “Fight harder”
* “Everything happens for a reason”
* Guaranteed outcomes
* Inspirational clichés
* Medical certainty
* Patronizing language
* Describing survivors as helpless
* Blaming caregivers
* Overusing the founder’s personal story

Use “stroke survivor,” “person who experienced a stroke,” “caregiver,” “family member,” and “support person” according to context.

Clearly mark all copy that requires founder review:

```md
<!-- FOUNDER REVIEW REQUIRED -->
```

Clearly mark medical copy:

```md
<!-- CLINICAL REVIEW REQUIRED BEFORE PUBLICATION -->
```

Medical draft content must default to unpublished until reviewed.

---

# 28. Design details that distinguish the site

Include refined visual touches without compromising speed:

* Original flowing-line SVG motif
* Editorial serif headings used selectively
* Layered section transitions using subtle shapes
* Carefully composed resource cards
* Small review-status details
* Strong typographic rhythm
* Thoughtful empty states
* Elegant focus states
* High-quality print styles
* Subtle paper or grain texture implemented without large image files
* Consistent icon treatment
* Deliberate whitespace
* Visually strong mobile layouts
* A calm but recognizable emergency color treatment

Do not make every section a card.

Alternate between:

* Open editorial layouts
* Split layouts
* Contained information panels
* Full-width color fields
* Resource grids
* Simple lists

The visual result should feel custom designed, not assembled from a template.

---

# 29. Launch readiness

Create `docs/launch-checklist.md`.

Include:

## Content

* Founder story reviewed
* Medical content clinically reviewed
* Resource links verified
* Phone numbers verified
* Project name confirmed
* Domain confirmed
* Contact email confirmed
* Legal-status wording confirmed
* Privacy draft reviewed
* Terms draft reviewed
* Image consent confirmed
* Alt text reviewed

## Technical

* Production D1 database created
* Migrations applied
* Turnstile production keys configured
* Email notifications tested
* Custom domain connected
* HTTPS confirmed
* Security headers confirmed
* Sitemap confirmed
* Robots file confirmed
* Analytics confirmed
* Error monitoring checked
* Preview site noindexed
* Forms tested
* Mobile navigation tested
* Keyboard testing completed
* Screen-reader spot check completed
* Lighthouse run completed
* Broken-link check completed
* Backup procedure documented

## Operational

* Form-response owner assigned
* Resource-review schedule assigned
* Subscriber deletion process assigned
* Story consent process assigned
* Emergency language reviewed
* Privacy requests process assigned
* Resource correction process assigned

---

# 30. Definition of done

The project is complete only when:

1. Every required page is implemented.
2. The home page is visually polished and responsive.
3. The resource directory search and filters work.
4. Content collections are typed and validated.
5. Public forms use server validation and Turnstile.
6. D1 migrations are included.
7. Newsletter double opt-in works.
8. The site does not claim nonprofit or tax-exempt status.
9. No donation functionality is exposed.
10. Accessibility tests pass without serious or critical violations.
11. Keyboard navigation works across the site.
12. Mobile navigation is accessible.
13. The site builds successfully.
14. TypeScript strict checks pass.
15. Unit and end-to-end tests pass.
16. Production and preview Cloudflare instructions are documented.
17. Secrets are not committed.
18. Draft medical content is not published.
19. Draft resources are not published.
20. No fake testimonials, statistics, partners, or stories appear.
21. The site has complete SEO metadata.
22. The site includes security headers.
23. The site performs well on representative mobile testing.
24. The README is sufficient for another developer to operate the project.
25. All remaining founder decisions are listed in one concise section.

---

# 31. Implementation sequence

Complete the work in this order:

1. Inspect the existing repository, if one exists.
2. Scaffold Astro, TypeScript, Tailwind, React, and Cloudflare support.
3. Establish design tokens, typography, base styles, and layouts.
4. Implement global header, navigation, emergency strip, and footer.
5. Define content collections and seed draft content.
6. Build the home page.
7. Build educational, recovery, caregiver, and story pages.
8. Build the resource directory and resource detail pages.
9. Add forms and D1 migrations.
10. Integrate Turnstile.
11. Add newsletter verification and unsubscribe flows.
12. Add SEO, structured data, sitemap, and RSS.
13. Add security headers and CSP.
14. Add tests.
15. Add documentation.
16. Run formatting, type checks, tests, and production build.
17. Resolve all failures before stopping.

Do not stop after scaffolding.

Do not provide only code snippets.

Create and modify the actual project files.

---

# 32. Final response expected from Codex

At completion, report:

1. What was built
2. The chosen architecture
3. Important design decisions
4. Main routes
5. Cloudflare resources required
6. Environment variables required
7. Commands to run locally
8. Commands to test
9. Commands to deploy
10. Content requiring founder review
11. Content requiring clinical review
12. Legal drafts requiring professional review
13. Any features intentionally deferred
14. Any credentials or dashboard steps that must be completed manually

Do not claim the site was deployed unless deployment actually succeeded with authenticated Cloudflare credentials.

Do not conceal incomplete functionality. Clearly identify anything that remains.
