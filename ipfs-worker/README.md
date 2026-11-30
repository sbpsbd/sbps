# SBPS IPFS Media API

This Cloudflare Worker is the private upload backend for the static GitHub Pages site. It sends administrator-approved files to Pinata's public IPFS network and stores a small public metadata record in Cloudflare KV.

## Architecture

- Public site: https://sbpsbd.github.io/sbps/
- Public gallery: /media.html (Photos, Videos, Reports, Downloads)
- Admin page: /admin/media.html (password required)
- API: Cloudflare Worker endpoints /api/media, /api/login and /api/upload
- Storage: Pinata public IPFS pinning; metadata index in Cloudflare KV

GitHub Pages cannot run server-side code. The Worker is required so the Pinata JWT never appears in HTML, JavaScript, Git history or browser requests.

## One-time deployment

1. Create a free Cloudflare account and open Workers & Pages, then KV. Create a namespace named SBPS_MEDIA_INDEX.
2. Copy its namespace ID into wrangler.toml, replacing REPLACE_WITH_CLOUDFLARE_KV_NAMESPACE_ID.
3. Install Wrangler locally with npm install -g wrangler, then authenticate with wrangler login.
4. From this directory, run wrangler deploy.
5. Set three Worker secrets (never commit them):
   - PINATA_JWT: create a dedicated Pinata API key with file-upload permission only.
   - ADMIN_PASSWORD: a long, unique password of at least 16 characters.
   - JWT_SECRET: a separate random secret of at least 32 characters.
   
   Run wrangler secret put PINATA_JWT, wrangler secret put ADMIN_PASSWORD and wrangler secret put JWT_SECRET. Wrangler prompts for each value.
6. In site/media-config.js, replace the placeholder with the exact deployed Worker origin, such as https://sbps-ipfs-media.YOUR-SUBDOMAIN.workers.dev. Commit the change to main.
7. Open https://sbpsbd.github.io/sbps/admin/media.html, sign in, select the section and upload. Published items appear at https://sbpsbd.github.io/sbps/media.html.

## Security and publishing rules

- Never add PINATA_JWT, ADMIN_PASSWORD or JWT_SECRET to repository files, GitHub Pages, screenshots or chat.
- The upload API checks the exact GitHub Pages origin, administrator password and a short-lived HMAC-signed bearer token.
- Login failures are limited to five per client IP per 15-minute window using KV.
- Server-side file type allow-lists and a 50 MB per-file limit are enforced.
- Only aggregate, approved, public information may be uploaded. Do not publish member/borrower data, account numbers, identity documents, private audit schedules, passwords or confidential staff information.
- IPFS content is public and content-addressed. Removing a website link does not erase copies already fetched or pinned elsewhere.
- The public gallery exposes CIDs and public gateway links, not the Pinata API key or administrator password.

The Worker does not implement deletion. Treat every upload as a permanent public release and check the file before submitting. Pinata free-plan limits apply; this is not unlimited storage or bandwidth.
