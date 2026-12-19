# SBPS Visitor Analytics — Cloudflare Free

## Tracking
SBPS uses Cloudflare Web Analytics only. The public beacon token is configured in `site/analytics-config.js`; it is an ingestion identifier, not an API credential. The beacon script is loaded on the seven main public pages. No Google Analytics, Google Cloud project, service account, billing account, or paid analytics product is required.

## Private admin dashboard
Dashboard URL: `https://sbpsbd.github.io/sbps/visitor-admin.html` after the website branch is merged and published.

- Not linked from public navigation; page sends `noindex,nofollow,noarchive`.
- Login uses the existing Worker administrator password (`ADMIN_PASSWORD`).
- Short-lived signed token is stored in sessionStorage.
- `/api/admin/analytics` verifies the administrator bearer token before returning reports.

## Free Cloudflare API access for dashboard reports
The public beacon collects analytics without an API token. To display those reports inside the private SBPS dashboard, create a Cloudflare API token with minimum account-level **Analytics:Read** permission. This API token is free and is stored only as a Worker secret. Do not put it in website JavaScript, commit it, or paste it into chat. The Worker account ID is already configured in `ipfs-worker/wrangler.toml`.

From PowerShell, in the `ipfs-worker` folder:

```powershell
npx.cmd wrangler secret put CF_ANALYTICS_API_TOKEN
npx.cmd wrangler deploy
```

Paste the token only at Wrangler's secure prompt. No GA4 secrets are needed.

## Deployment
1. Set the Cloudflare API token secret and deploy the Worker.
2. Merge the visitor analytics pull request to publish the static admin page and Cloudflare beacon.
3. Sign in at the dashboard using the existing Worker admin password.
4. Verify traffic in Cloudflare Web Analytics and the private dashboard. New tracking data may take time to appear.

## Metric definitions
The dashboard reports Cloudflare RUM page-load event counts and visits, plus country, device, and popular-page breakdowns. These are Cloudflare metrics and must not be described as GA4 active users or GA4 sessions.

## Privacy
Publish an appropriate privacy notice. Do not send names, phone numbers, member/borrower IDs, financial details, or other personal data to analytics.
