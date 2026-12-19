# SBPS Visitor Analytics

## Public tracking
The public website loads Google Analytics 4 using Measurement ID `G-V75GWYXJQ2` and Cloudflare Web Analytics using the site beacon token in `site/analytics-config.js`. These are public tracking identifiers only; never place API credentials, passwords, or private keys in browser files.

## Private SBPS admin dashboard
Dashboard URL after deployment: `https://sbpsbd.github.io/sbps/visitor-admin.html`.

- The page is not linked from the public navigation and sends `noindex,nofollow`.
- Login uses the existing Cloudflare Worker administrator password (`ADMIN_PASSWORD`).
- Login tokens are short-lived (2 hours) and stored in sessionStorage, not persistent localStorage.
- The Worker checks the bearer token on the protected `/api/admin/analytics` endpoint. Hiding the page or URL is not treated as access control.
- Do not share the administrator password. Rotate it if it has been disclosed.

## Reporting integration still required
The private dashboard login and protected API gate are in place, but live report values are not yet connected. The protected API currently returns a setup status rather than fabricated or public analytics data.

To complete live reporting, configure these Cloudflare Worker secrets/variables for the existing `sbps-media-api-2026` Worker:
- `GA4_SERVICE_ACCOUNT_EMAIL` — Google service-account email with Viewer access to the GA4 property.
- `GA4_PRIVATE_KEY` — service-account private key, stored only as a Worker secret.
- `GA4_PROPERTY_ID` — numeric GA4 property ID (not the Measurement ID).
- `CF_ACCOUNT_ID` — Cloudflare account ID.
- `CF_ANALYTICS_API_TOKEN` — Cloudflare API token with the minimum required Web Analytics read permission.

The GA4 Data API and Cloudflare Web Analytics reporting adapters must then be implemented server-side before daily/monthly metrics, countries, devices, and popular pages can be displayed. The Cloudflare beacon token supplied for tracking is not an API token and cannot retrieve reports.

## Verify tracking
After deployment:
1. Open Google Analytics > Reports > Realtime and visit the public website in a separate tab.
2. Open Cloudflare Dashboard > Web Analytics and verify incoming page views.
3. Test the admin dashboard in a private browser window. Confirm a wrong password is rejected and a valid administrator login reaches the protected status page.

## Privacy
Publish an appropriate privacy/cookie notice and configure GA4 retention and consent settings in accordance with applicable requirements. Do not send names, phone numbers, member/borrower IDs, financial details, or other personal data to analytics.
