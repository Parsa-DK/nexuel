# Verification

The production build on Node 22 passed Prettier, ESLint, strict TypeScript, all 14 sitemap routes and internal asset/link checks. The built HTML contains no mailto links. The export was served through Wrangler with its rate-limit and asset bindings.

Edge checks ran at 390, 768 and 1440 px. All three opened the Drivezy case study from its card, opened the quote dialog after hydration, dismissed it with Escape, completed the dedicated two-step form and observed the backend error when mail secrets were absent. The tests detected no horizontal overflow, page exceptions or unexpected HTTP errors on those journeys. The desktop and mobile homepage captures were visually reviewed.

The Worker tests exercise accepted provider responses, missing provider confirmation, missing server configuration, invalid email, missing consent or service, empty description, honeypot, body size and rate limit. Provider acceptance is simulated in those tests. No actual email delivery has been verified.

Local mobile Lighthouse homepage run: performance 93, accessibility 100, best practices 81, SEO 69. The run used HTTP on the local Worker and the deliberate preview noindex header. Repeat on the approved HTTPS deployment before launch. The audit covers one page and cannot certify site-wide accessibility.

[Screenshot at 1440 px](preview/1440.png) · [Screenshot at 390 px](preview/390.png)
