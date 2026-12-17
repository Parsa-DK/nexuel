# V2 review

The review branch is feat/website-v2. The original main revision is backed up as website-v1 and backup/website-v1. V2 has no production domain route.

The homepage introduces the studio, its services, two completed projects, process and founder. Each project has a separate card and detail page. Katharos uses actual desktop and mobile captures and four supplied print pieces. Drivezy is explicitly academic and shows two screens containing no personal records. The service catalog supplies dedicated pages and the footer. Contact paths include telephone, WhatsApp and a two-step inquiry. The confirmed personal mailbox is excluded from the public client configuration.

Most changes are in src/app, src/sections, src/components, src/content, src/styles and public/work. The Worker and Wrangler config add delivery, server validation and rate limiting without introducing a Next.js server. The professional artwork is documented in ASSETS.md. Original client PDFs remain outside the repository.

## Review and outstanding configuration

Open the local Worker preview at http://127.0.0.1:8792/ on the review computer. To restart it after a reboot, build then use npm run preview -- --port 8792. Cloudflare authentication timed out during this session. An isolated hosted URL and the live production deployment SHA require access to the owner's account. Verify the sender and configure the three server secrets for the confirmed recipient, then verify a labeled email in the actual mailbox. Confirm legal controller details and approve a production release separately. See DEPLOYMENT.md for rollback and TESTING.md for measured results.
