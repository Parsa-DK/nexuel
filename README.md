# Nexuel

Nexuel’s agency website presents its services, studio, selected work and partnership opportunities. Clients can open a project inquiry by email or WhatsApp.

## Develop

Use Node 22.13+ in the 22.x series. Run `npm ci` and `npm run dev`, then open [localhost](http://localhost:3000). Run `npm run format` after edits and `npm run check` before pushing. The check runs formatting, ESLint, route generation, strict TypeScript, the production build and a static-export smoke test.

## Publish

Import [Parsa-DK/nexuel](https://github.com/Parsa-DK/nexuel) into Cloudflare Pages. Build with `npm run build` and publish `out`. Follow [deployment](DEPLOYMENT.md) for account setup, domain binding and verification.

## Maintain

See [architecture](ARCHITECTURE.md), [design](DESIGN_SYSTEM.md), [agent instructions](AGENTS.md) and [changes](CHANGELOG.md). The portfolio initially contains the Nexuel website itself. Add client case studies when the owner supplies publishable work. Contact actions open the visitor’s email or WhatsApp application.
