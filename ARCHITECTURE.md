# V2 architecture

App Router renders every public route at build time. Services and project detail pages enumerate catalog slugs through generateStaticParams. The shared layout provides the header, footer, skip link and quote dialog. Anchors resolve to dedicated pages when modal JavaScript is unavailable. Submitting a form requires JavaScript.

| Location                 | Responsibility                                                                                                          |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| src/app                  | Homepage, service index and details, work index and case studies, about, contact, quote, policies, sitemap and metadata |
| src/content              | Service offerings, case studies, navigation, process and founder copy                                                   |
| src/config and src/utils | Public phone number, site origin and SEO helpers                                                                        |
| src/components           | Site chrome, native dialog and shared two-step form                                                                     |
| src/sections and src/ui  | Homepage sections, images, actions, page introductions and branding                                                     |
| src/styles               | Shared tokens and responsive V2 layouts                                                                                 |
| public/work              | Reviewed project assets and generated studio artwork                                                                    |
| worker                   | Worker-first quote endpoint, validation, abuse controls and email delivery                                              |
| scripts                  | Static-link verification and isolated API tests                                                                         |

Browser → same-origin /api/quote → rate limiter → server validation → Cloudflare Email Service → studio inbox. Missing secrets or provider failure produce a recoverable error. The client retains values while the form remains open. Catalog service slugs also form the server allowlist; update both when changing them.
