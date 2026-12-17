# Nexuel V2

The review branch contains a static Next.js agency site and a Cloudflare Worker for quote inquiries. The portfolio pairs Katharos client work with the Drivezy Mix academic project.

Use Node 22.24+, run `npm ci`, then `npm run dev` for frontend development. Run `npm run format` and `npm run check`. To exercise Worker routing, build and run `npm run preview`. The Node development server alone does not process inquiries.

Read [architecture](ARCHITECTURE.md), [design](DESIGN_SYSTEM.md), [deployment and rollback](DEPLOYMENT.md), [asset provenance](docs/ASSETS.md), [research](docs/RESEARCH.md) and [testing](docs/TESTING.md).
