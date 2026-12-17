# South Bangla Polli Sangstha (SBPS)

### Empowering Communities · Promoting Financial Inclusion · Building Sustainable Futures

**South Bangla Polli Sangstha (SBPS)** is a non-governmental microfinance and rural development organization based in Ullapara, Sirajganj, Bangladesh.

Established in **2015**, SBPS works to improve the socioeconomic conditions of underserved communities through inclusive financial services, savings mobilization, income-generating opportunities, and community-focused development.

## Organization Profile

| Particulars | Details |
|---|---|
| Organization name | South Bangla Polli Sangstha |
| Abbreviation | SBPS |
| Established | 2015 (as stated in the FY 2025–2026 audited report) |
| Head office | Newargachha, Ullapara, Sirajganj, Bangladesh |
| Department of Social Services registration | Siraj-1021/2015 |
| Microcredit Regulatory Authority certificate | 32021-00057-00895 |

## Our Vision

A poverty-free, economically empowered, and socially inclusive society where everyone has the opportunity to achieve a better quality of life.

## Our Mission

To empower disadvantaged and underserved communities through accessible financial services, savings, income-generating opportunities, women's economic empowerment, and sustainable rural development.

## Our Objectives

- Contribute to poverty alleviation through responsible microfinance.
- Promote savings habits and financial inclusion.
- Support small businesses and micro-enterprises.
- Expand economic opportunities for rural women.
- Improve rural livelihoods and self-employment.
- Encourage social awareness and community participation.
- Support inclusive and sustainable socioeconomic development.

## Our Activities

- Microcredit and microenterprise financing.
- Member savings mobilization.
- Women's development and empowerment.
- Rural livelihood and enterprise support.
- Financial awareness and responsible borrowing.
- Community-oriented socioeconomic development initiatives.

## Our Impact at a Glance

*Organizational figures for FY 2025–2026, as presented in the published operational report.*

| Indicator | Total |
|---|---:|
| Members | 2,363 |
| Male members | 391 |
| Female members | 1,972 |
| Samities (groups) | 186 |
| Male samities | 9 |
| Female samities | 177 |
| Borrowers | 1,681 |
| Staff members | 18 |

## Our Values and Commitments

- **Transparency:** Working with openness and accountability.
- **Integrity:** Maintaining ethical and responsible practices.
- **Inclusion:** Expanding opportunities for underserved communities.
- **Empowerment:** Supporting women's participation and economic independence.
- **Sustainability:** Promoting lasting improvements in rural livelihoods.
- **Good governance:** Upholding institutional discipline and applicable regulatory requirements.

## Our Commitment to Bangladesh

We believe that empowered rural communities are essential to a stronger and more prosperous Bangladesh. Through inclusive financial services and community-focused initiatives, SBPS strives to contribute to meaningful and lasting socioeconomic progress.

---

**South Bangla Polli Sangstha (SBPS)**  
Newargachha, Ullapara, Sirajganj, Bangladesh

*Empowering People. Transforming Lives. Building a Better Future.*

© South Bangla Polli Sangstha.

## Website

The bilingual static website is maintained in the `site/` directory.

- `site/index.html` — website structure and English/Bangla content
- `site/styles.css` — responsive visual design
- `site/app.js` — language switcher, IPFS CID lookup and local SHA-256 utility
- `.github/workflows/pages.yml` — GitHub Actions workflow for free GitHub Pages publishing

### Publish the website with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open **Actions → Deploy SBPS website to GitHub Pages** and run the workflow, or push a later change to the `site/` directory.
4. When the deployment completes, the public website will be available at **https://sbpsbd.github.io/sbps/**.

GitHub Pages hosts the public static website without a separate hosting account or paid domain. The IPFS workflow is not used for this deployment. A future IPFS mirror can be added separately after choosing a currently supported provider. A public website or IPFS CID is not access control: only publish approved public information. Never publish member names, phone numbers, loan records, identity documents, or other confidential information.

### Publish photos, videos and files through IPFS

The public media library is available at [Media & Publications](https://sbpsbd.github.io/sbps/media.html). It has four sections: Photos, Videos, Reports and Downloads. The administrator upload page is [Media Administration](https://sbpsbd.github.io/sbps/admin/media.html).

The static website uses a Cloudflare Worker as a secure upload API. The Pinata JWT and administrator credentials are Worker secrets, never browser-side variables. Setup instructions, Worker deployment and security details are in [ipfs-worker/README.md](ipfs-worker/README.md).

The first-time setup is required before uploads work:

1. Create a Cloudflare KV namespace and put its ID in ipfs-worker/wrangler.toml.
2. Deploy the Worker from ipfs-worker using Wrangler.
3. Configure Worker secrets PINATA_JWT, ADMIN_PASSWORD and JWT_SECRET.
4. Replace the placeholder API URL in site/media-config.js with the deployed Worker URL.
5. Push the change; GitHub Pages will deploy the gallery and admin page.

Pinata's free tier has storage, file-count and bandwidth limits. Check the current limits in your account before uploading. The Worker enforces a 50 MB per-file limit and a server-side file-type allow-list. This is not unlimited free storage or bandwidth.

**Privacy warning:** IPFS content is public. Only upload files formally approved for public release. Never publish member or borrower records, identity documents, account numbers, confidential audit schedules, passwords or private staff information. A CID does not prove that a document is authentic or approved.
