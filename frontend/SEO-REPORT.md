# SEO implementation and baseline report

**Site:** https://pasiabhishek.vercel.app/  
**Audit date:** 1 December 2026  
**Goal:** Establish one authoritative website and one Person entity for Pasi Abhishek, publicly known as Master Aazam.

## Scope and result

On-site implementation is complete for the current Next.js pages. This is an implementation report, not a claim of ranking improvement. Search ranking depends on crawling, indexing, competing sources, and independent reputation signals; no position-one outcome can be guaranteed.

The existing Next.js App Router pages are statically prerendered in the production build. The homepage HTML contains both names, the updated title, and the JSON-LD graph, so the identity signal does not require client-side navigation to appear. The biography, book, project, and gallery pages also render as HTML.

## Changes made

- Set the homepage title to **Pasi Abhishek (Master Aazam) | Official Website & Portfolio**, with both names in the description and visible homepage introduction.
- Set the About page H1 and introductory biography to clearly identify Pasi Abhishek as Master Aazam. The biography describes his software work, writing, books, and creative practice.
- Standardized the canonical homepage Person identifier (`/#person`) and WebSite identifier (`/#website`). The homepage and About page describe the Person; book authors, project creators, and gallery attribution refer to that same Person ID.
- Kept the existing LinkedIn, GitHub, Instagram, and X profiles in the Person `sameAs` list. No new credentials or external claims were introduced.
- Added absolute page titles, existing page descriptions/canonicals, and social card metadata to Books, Projects, and Gallery. The legacy `/about/me` route redirects to `/about` and is not listed in the sitemap.
- Added crawlable related links between About writing/code sections, Books, and Projects.
- Reduced the Gallery's eagerly loaded images to its first image; the remaining Next Image elements use lazy loading by default. Existing descriptive image alt text and responsive sizing remain.
- Kept `robots.txt` open to crawlers and retained its sitemap reference. The sitemap contains `/`, `/about`, `/books`, `/projects`, and `/gallery`.

## Current technical checks

| Area | Result |
|---|---|
| Production build | `npm.cmd run build` succeeded on Next.js 16.4.6. Pages were prerendered, including `/`, `/about`, `/books`, `/projects`, `/gallery`, `/robots.txt`, and `/sitemap.xml`. |
| Rendered homepage | Static HTML contains the updated title, Pasi Abhishek, Master Aazam, and JSON-LD. |
| Canonicals | Homepage uses `/`; each indexable content page declares its own canonical URL. `/about/me` redirects to `/about`. |
| Sitemap | Generated sitemap points to the five canonical pages above. |
| Robots | `User-Agent: *`, `Allow: /`, host and sitemap are present. No page-level `noindex` directive was found in the inspected metadata. |
| Structured data | Homepage graph contains Person, WebSite, and ProfilePage. About uses the same Person ID; Books, Projects, and Gallery link to the same Person/WebSite IDs. |
| Images | Next Image is used on biography, books, and gallery pages; image alt descriptions are present. Only the first gallery image is prioritized. |

## Public identity signal review

Search results sampled during this audit show a LinkedIn profile named “Abhishek Pasi (Master Aazam)” with a Personal Website link and publications, and third-party book listings that identify the author as Pasi Abhishek / Master Aazam. These are useful existing identity signals: [LinkedIn profile](https://in.linkedin.com/in/pasi-abhishek), [Lekh on Pothi](https://store.pothi.com/book/master-aazam-lekh-aazam/), and [Lekh on Google Play Books](https://play.google.com/store/books/details/Master_aazam_Lekh_By_Aazam?id=hfuTEQAAQBAJ).

One About.me profile also connects the two names but points to `https://master-aazam.vercel.app/` as its website. That separate domain can compete with this portfolio for the “official website” association. Confirm which site is intended to be official; if this portfolio is canonical, update that profile and any other profiles to link here, and redirect or retire the older domain if you control it. The profile also contains broad professional claims; keep platform biographies limited to claims you can substantiate. [About.me profile](https://about.me/masteraazam).

The exact `site:pasiabhishek.vercel.app` query did not return the portfolio in the web search sample. This is not a definitive indexing check: Search Console URL Inspection and live Google/Bing results are authoritative for your property and can differ by location, time, and query. No Search Console or Bing Webmaster account connection was available in this workspace, so indexing state, impressions, clicks, and average positions remain unverified.

## Remaining ranking barriers

1. **Indexing is unconfirmed.** The existing Google site-verification token is present in metadata, but its ownership status and URL indexing state cannot be confirmed here. Verify ownership and inspect `/`, `/about`, `/books`, and `/projects` in Google Search Console. Submit `/sitemap.xml` and request indexing where appropriate.
2. **The site uses a Vercel subdomain.** A custom domain under your control, consistently linked from your genuine profiles and book/project pages, would provide a more durable official identity and reduce competition with other Vercel URLs. If moving, use permanent redirects and update canonical URLs, structured data, verification records, and the sitemap together.
3. **External profiles may point to another site.** Update the LinkedIn Personal Website field and the About.me website field to the chosen official URL. Check GitHub, Instagram, X, author/book listings, and any genuine public profiles for the same name form and website link. Do not create profiles or mentions solely to manufacture backlinks.
4. **Public naming varies.** Search results include “Abhishek Pasi” as well as “Pasi Abhishek.” Keep the real-name form and creative identity together in profile names/bios and link each profile back to the official site where the platform permits it.
5. **There is no query performance baseline.** Rankings and branded-query performance must be measured over time after indexing, rather than inferred from an implementation or one web search.

## Measurement plan

In Google Search Console, select the verified property and save a 28-day baseline, then review monthly. Filter the Performance report to Web search and compare these query groups separately:

- `Pasi Abhishek`, `Pasi Abhishek official website`, `Pasi Abhishek portfolio`
- `Master Aazam`, `Master Aazam official website`, `Master Aazam portfolio`
- `Pasi Abhishek Master Aazam`

Record **impressions, clicks, average position, and CTR** by query and page. Also review Indexing → Pages, inspect canonical selection for each main page, and monitor sitemap processing. Use URL Inspection to confirm Google-selected canonical and last crawl. Repeat a similar query review in Bing Webmaster Tools.

| Check-in date | Query group | Impressions | Clicks | CTR | Average position | Indexed pages / notes |
|---|---|---:|---:|---:|---:|---|
| Baseline after verification | Pasi Abhishek | — | — | — | — | Pending Search Console access |
| Baseline after verification | Master Aazam | — | — | — | — | Pending Search Console access |
| Monthly | Combined name | — | — | — | — | Pending Search Console access |

## Authority content to build

Publish useful, original pages or articles on real work: detailed project write-ups with the problem, contribution, tools, screenshots, and repository/demo links; accurate book pages with publication details and retailer/author links; and dated writing samples with clear authorship. Cross-link those resources to the biography and the relevant Books or Projects page. Keep facts, dates, titles, and external profile links consistent. Seek legitimate citations from existing publishers, institutions, event organizers, or collaborators only when they independently choose to reference the work.
