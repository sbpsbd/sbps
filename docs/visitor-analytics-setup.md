# SBPS Visitor Analytics

## Enabled: Google Analytics 4
The public website loads GA4 using Measurement ID `G-V75GWYXJQ2` through `analytics-config.js` and `analytics.js`.

After deployment, verify traffic in Google Analytics:
1. Open Admin > Data streams > the SBPS web stream.
2. Open Reports > Realtime.
3. Visit the public site in a new browser tab and check that a visit appears. Allow a short delay and disable ad blockers for the test.

## Cloudflare Web Analytics
Cloudflare tracking is intentionally inactive until the SBPS owner supplies the site-specific beacon token.
1. In Cloudflare Dashboard, open Web Analytics and add the public hostname.
2. Copy the token from the generated beacon snippet.
3. Set `cloudflareToken` in `site/analytics-config.js` to that token and deploy.
The token is a public site identifier, not an API secret. Never put Cloudflare API tokens, GA service-account credentials, passwords, or private keys in browser files.

## Dashboard and privacy
GA4 and Cloudflare provide their own hosted dashboards. A custom SBPS dashboard that combines both providers requires a protected server-side integration (GA4 Data API credentials and an authenticated backend). Do not expose service-account credentials or private reports in GitHub Pages. The public static site cannot securely hold those credentials.

Before enabling analytics, publish an appropriate privacy/cookie notice and configure GA4 data retention and consent settings in accordance with the organization's applicable privacy requirements. Avoid sending names, phone numbers, member/borrower IDs, financial details, or other personal data to analytics.
