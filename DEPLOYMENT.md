# Deploy to Cloudflare Pages

## Connect GitHub

1. In Cloudflare, open Workers & Pages, create a Pages application and choose Git integration.
2. Authorize the Cloudflare GitHub app for `Parsa-DK/nexuel` and select the repository.
3. Select production branch `main`, repository root, build command `npm run build` and output directory `out`. Set `NODE_VERSION` to `22.24.0` in production and preview builds.
4. Deploy. Open the assigned pages.dev URL and check the homepage, its images, section anchors, robots.txt and sitemap.xml. Subsequent production pushes rebuild the site.

## Attach nexuel.com

The domain is registered at Hostinger. Public DNS reported chase.ns.cloudflare.com and nancy.ns.cloudflare.com during setup. Confirm the zone is active in the account hosting Pages. Review the existing zone records and export a backup before changing DNS. Preserve mail, verification and unrelated host records.

In the Pages project open Custom domains, add `nexuel.com`, and review the proposed apex record. If it conflicts with an existing production service, resolve that with the owner before replacing it. Wait for the domain to show Active, then check https://nexuel.com in a fresh browser and verify the TLS certificate, hero, contact links and metadata. A successful local build or a pages.dev preview alone does not confirm apex deployment.

## Recovery

Inspect the deployment log for the Node version and output path. For a broken release, use the Pages deployment history to roll back to a verified production deployment and revert the faulty Git commit to keep future deployments consistent.

[Cloudflare static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/) · [Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
