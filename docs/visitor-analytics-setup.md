# SBPS Visitor Analytics

## Public tracking
The public website loads Google Analytics 4 using Measurement ID `G-V75GWYXJQ2` and Cloudflare Web Analytics using the supplied beacon token in `site/analytics-config.js`. These are public tracking identifiers only; never place API credentials, passwords, or private keys in browser files.

## Private SBPS admin dashboard
Dashboard URL after GitHub Pages deployment: `https://sbpsbd.github.io/sbps/visitor-admin.html`.

- The page is not linked from public navigation and sends `noindex,nofollow,noarchive`.
- Login uses the existing Cloudflare Worker administrator password (`ADMIN_PASSWORD`).
- Login tokens are short-lived (2 hours) and stored in sessionStorage.
- The Worker checks the signed bearer token on `/api/admin/analytics`; the endpoint rejects unauthenticated requests.
- The page and API must be deployed together. Do not share the administrator password.

## Live reporting integration
The protected dashboard now calls the server-side reporting adapters:
- Google Analytics 4 Data API: active users, sessions, page views, new users, daily/monthly activity, countries, devices, and popular pages.
- Cloudflare Web Analytics GraphQL API: daily page-load counts, countries, devices, and popular pages for `sbpsbd.github.io`, when its read-only API token is configured.

The dashboard uses GA4 as its primary source. Cloudflare's RUM figures are shown separately because their measurement definitions differ. Google Analytics and Cloudflare can report different totals.

### Google setup
1. In Google Cloud Console, create or select a project and enable **Google Analytics Data API**.
2. Create a service account and generate a JSON key. Keep the downloaded key private.
3. In Google Analytics Admin, open Property access management and add the service-account email as a **Viewer**.
4. Find the numeric GA4 Property ID under Admin > Property details. It is not the Measurement ID `G-V75GWYXJQ2`.

### Cloudflare setup
Create a dedicated Cloudflare API token with the minimum account-level **Analytics:Read** permission. The browser beacon token is not an API token. The account ID is set in `ipfs-worker/wrangler.toml`.

### Store secrets on the Cloudflare Worker
From the `ipfs-worker` directory, use Wrangler in PowerShell. Each command prompts for a value; paste it into the prompt. Do not put the values in source files, chat messages, or command-line arguments.

```powershell
npx.cmd wrangler secret put GA4_SERVICE_ACCOUNT_EMAIL
npx.cmd wrangler secret put GA4_PRIVATE_KEY
npx.cmd wrangler secret put GA4_PROPERTY_ID
npx.cmd wrangler secret put CF_ANALYTICS_API_TOKEN
npx.cmd wrangler deploy
```

For `GA4_PRIVATE_KEY`, paste the full PEM private key including the BEGIN/END lines. Wrangler stores it as a Worker secret. `CF_ANALYTICS_API_TOKEN` is optional for GA4-only reporting, but required for Cloudflare report cards.

## Deployment and verification
1. Merge the analytics pull request to `main` so GitHub Pages publishes the admin page and analytics scripts.
2. Deploy the updated Worker from `ipfs-worker` after setting the secrets.
3. Open the admin dashboard and sign in with the existing Worker administrator password.
4. Verify an incorrect password is rejected; then check GA4 daily/monthly, country, device, and page reports. Cloudflare report cards will show their own connection status.
5. Verify tracking separately in GA4 Realtime and Cloudflare Web Analytics after visiting the public website.

## Privacy
Publish an appropriate privacy/cookie notice and configure GA4 retention and consent settings in accordance with applicable requirements. Do not send names, phone numbers, member/borrower IDs, financial details, or other personal data to analytics.
