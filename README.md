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

*Organizational figures for FY 2024–2025.*

| Indicator | Total |
|---|---:|
| Members | 2,389 |
| Male members | 396 |
| Female members | 1,993 |
| Samities (groups) | 183 |
| Male samities | 8 |
| Female samities | 175 |
| Borrowers | 1,876 |
| Staff members | 19 |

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

### Publish the website to IPFS

The separate `.github/workflows/ipfs.yml` workflow publishes the contents of `site/` to Storacha/IPFS whenever website files change on `main`, or when manually started from **Actions → Deploy SBPS website to IPFS**.

One-time setup is required before the first run:

1. Create a Storacha account and space at [Storacha Console](https://console.storacha.network/).
2. Follow the [Storacha GitHub Action setup](https://github.com/storacha/add-to-web3#generating-a-secret_key-and-proof) to create a delegated principal secret key and proof for CI.
3. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret** and add:
   - `STORACHA_PRINCIPAL` — the generated secret key
   - `STORACHA_PROOF` — the generated delegation proof
4. Open **Actions → Deploy SBPS website to IPFS → Run workflow**.

After a successful run, open the workflow run summary to find the IPFS CID and gateway links. The public website will remain available on GitHub Pages; IPFS is an additional content-addressed mirror. Each published version has its own CID.

Do not put Storacha keys or proofs in website files, commits, or public documentation. Only approved public website content is uploaded to IPFS; uploaded content is public and immutable by CID.
