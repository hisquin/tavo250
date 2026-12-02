# TAVO implementation plan

## Direction
Build a Rwanda-first opportunity intelligence service for SMEs, following the supplied brand bible and visual identity. The experience will be editorial and information-led: paper surfaces, forest green, deliberate signal accents, Manrope headings, Inter body text and IBM Plex Mono metadata. No invented listings, partners, ratings, prices or verification claims.

## 1. Design foundation and public experience
- Create the TAVO wordmark, Signal Frame symbol, favicon, semantic design tokens, accessible controls and shared navigation.
- Build the homepage at `/` with a contextual editorial image, clear offer, opportunity search, category introductions, an explicitly illustrative product demonstration and source-quality explanation.
- Build `/opportunities`, `/opportunities/$slug`, and the procurement, funding and commercial category pages. Include search, filters, sorting, pagination, loading, error and honest empty states.
- Add `/how-it-works`, `/for-businesses`, `/about`, `/pricing`, `/resources`, `/contact`, `/privacy`, `/terms`, `/disclaimer` and `/cookies`.
- Keep unvalidated pricing unpublished. Keep the resource hub empty until suitable editorial content exists. Clearly mark legal content as draft pending owner review; never invent entity or contact details.

## 2. Real accounts and opportunity workspace
- Enable Lovable Cloud for accounts and durable storage.
- Implement registration, sign-in, password recovery and sign-out; collect a minimal business profile during onboarding.
- Build dashboard, saved opportunities, private notes and the seven-stage opportunity pipeline.
- Show why recommendations match the profile rather than assigning arbitrary scores.
- Store alert preferences and deadline information. Do not claim emails are being sent until delivery is configured and tested.
- Protect all private account data; leave complex team permissions and subscription billing for later validation.

## 3. Administration and trusted publishing
- Build a protected admin area for opportunity drafts, edits, publishing, archiving, categories, organisations, sources, content, FAQs and configurable pricing.
- Require source attribution and structured dates, eligibility, requirements, status and checked information. Missing details remain explicitly unspecified.
- Distinguish source identified, source checked and information reviewed; never equate collection with independent verification.
- Automatically prevent expired opportunities from appearing open; preserve users’ internal pipeline stages separately.
- Add correction reporting and an audit trail. Start with manual editorial publishing, not scraping.

## 4. Discoverability and verification
- Add unique page titles, descriptions, social metadata, appropriate structured data, private-page noindex and a sitemap. Set production canonicals only when the real domain is known.
- Test business rules, access isolation, publishing, search, saves, notes, pipeline and authentication.
- Verify primary flows in the browser and layouts at the specified widths from 320px to 1920px, keyboard access and reduced-motion behaviour.
- Report exactly which checks ran; do not claim performance, accessibility or security audits passed without evidence.
- Deliver setup, deployment, admin usage, component guidance, test results and known limitations alongside the source.

## Technical approach
This project uses **TanStack Start, React, TypeScript and Tailwind v4**, rather than the brief’s suggested Next.js: this preserves the supported full-stack framework already installed. Use Lovable Cloud for PostgreSQL, authentication and storage, TanStack Query for data loading, and React Hook Form/Zod for validation.

Core records: business profiles, categories, issuing organisations, sources, opportunities, source/status history, saved opportunities with private notes and pipeline stage, alert preferences, notifications, editorial content, configurable plans and admin audit logs. Public reads expose only published content; account records are owner-only and administrative writes require an explicit admin role.

Omit 3D, smooth-scroll libraries, payments and external analytics unless they serve a validated need. Use purposeful, reduced-motion-safe transitions rather than adding animation dependencies by default.

## Owner inputs needed before launch
- Legal entity and real contact details, plus review of legal policies.
- First authoritative opportunity sources or records to publish.
- The account authorised to administer content.
- Validated paid plans and email delivery configuration if those services are to launch.

These inputs will not block the design or public empty-state experience, but affected features will remain clearly unpublished or unconfigured.