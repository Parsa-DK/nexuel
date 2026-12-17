# V2 preview and rollback

Verified GitHub production-branch baseline: `e3e2f1eb1e4b28b1c13f0c210e7d887881104f1b`. The remote backup branch is `backup/website-v1`; annotated tag `website-v1` identifies the same tree. Cloudflare deployment metadata is required to independently identify the commit serving traffic.

## Isolated Worker

Use Node 22.24+, `npm ci`, `npm run check`, then `npm run preview` locally. The checked-in Wrangler configuration targets `nexuel-v2-preview` with no custom routes. Assets come from `out`; only `/api/*` is Worker-first. Authenticate Wrangler in the intended account before running `npx wrangler deploy` for a persistent preview. Preview assets carry a noindex header. Remove that header only in an approved production release.

## Quote delivery

Enable Cloudflare Email Sending for quotes.nexuel.com and verify the destination address in the same account. The preview uses its QUOTE_MAIL binding and the configured QUOTE_FROM sender. Set the private recipient with `npx wrangler secret put QUOTE_TO --name nexuel-v2-preview`. Local tests use a stub mail binding. Use the hosted quote page for an authorized delivery check.

The endpoint validates sizes and fields, rejects cross-origin submissions, checks a honeypot and enforces five requests per minute per IP using the Workers rate-limit binding. The limit is enforced per Cloudflare location. The service sends plain text with a fixed recipient and sender. The user email is the reply-to. No project records are persisted by the application.

## Rollback

Until review is approved, keep production on its existing release. If a later production deployment needs reverting, choose the previously verified Worker deployment in Cloudflare version history and restore it. Use the V1 Git tag to rebuild that version if needed. Reconcile the production branch using a reviewed revert commit. Preserve the current domain, nameservers and mail records.

[Workers static assets](https://developers.cloudflare.com/workers/static-assets/routing/worker-script/) · [Rate limiting](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) · [Cloudflare Email Sending](https://developers.cloudflare.com/email-service/get-started/send-emails/)

## V2.1 production

Run npm run check, then npx wrangler deploy --env production for the nexuel Worker at nexuel.com. Configure QUOTE_TO separately on this environment. The default deployment target is the isolated preview. Tag website-v2 preserves the earlier implementation.
