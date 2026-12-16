# Architecture

Next.js App Router renders React server components at build time. The homepage has no interactive state or backend. Navigation uses native anchors. The exported files can be served independently of Node.

| Directory        | Responsibility                                        |
| ---------------- | ----------------------------------------------------- |
| `src/app`        | Routes, global layout and metadata.                   |
| `src/components` | Site-wide components.                                 |
| `src/config`     | Production origin, metadata and contact destinations. |
| `src/content`    | Editable homepage text and project records.           |
| `src/sections`   | One component per homepage section.                   |
| `src/styles`     | Tailwind theme and responsive CSS.                    |
| `src/types`      | Shared content shapes.                                |
| `src/ui`         | Reusable presentation primitives.                     |
| `src/utils`      | Small shared functions.                               |
| `public/art`     | Supplied logo, original WebP hero and social JPEG.    |
| `scripts`        | Production export smoke test.                         |

The root layout reads site configuration for SEO. The homepage composes Header, Hero, Services, Work, Studio, Partnerships and Contact. Section components read typed content or site configuration and render shared UI primitives. The utilities derive contact URLs from one authoritative address and number.

TypeScript strict mode checks project content. Tailwind is integrated at build time through PostCSS. Pre-sized local assets keep builds independent of third-party image services. A feature requiring request-time code needs its own hosting decision.

[Next.js static export](https://nextjs.org/docs/app/guides/static-exports) · [TypeScript strict mode](https://www.typescriptlang.org/tsconfig/strict.html) · [Tailwind Next.js integration](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
