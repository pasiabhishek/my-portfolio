# SEO, AEO and GEO strategy

## Current foundation

The site already uses Next.js metadata exports, canonical URLs, Open Graph and Twitter cards, `robots.js`, `sitemap.js`, semantic headings, image alt text, internal links, and JSON-LD for Person, Organization, ProfilePage, AboutPage, CollectionPage, Book and WebPage. Keep these aligned with visible page content.

## Changes in this pass

- Book detail content now answers concrete reader questions: language, length, format, publisher-listed physical specifications, named poems, and a concise story description.
- Each book points to its relevant public retailer page; the Raagwaanjyoti Book entity now carries its publisher listing as `sameAs`.
- `numberOfPages` and Hindi (`hi`) are represented in the Book JSON-LD from retailer listings.
- Retail links use each book's actual title in their accessible link text.

## Recommended maintenance

- Keep the canonical origin at `https://pasiabhishek.vercel.app` consistent with deployment and domain ownership.
- Add an ISBN only after a publisher or catalog source confirms it. Do not treat the Play Books item ID as an ISBN.
- Update profile `sameAs` only for accounts confirmed to belong to the subject; use official Aazamira profiles if they become available.
- Add dated awards or project milestones only when the organizer/repository offers a direct corroborating record.
- For future editorial additions, write direct answers in ordinary readable prose, preserve exact title spelling, and attribute descriptive copy to the retailer where appropriate.
- Run a structured-data validator after release; JSON-LD helps describe content but does not guarantee search features or ranking.

No new route was justified: current book detail pages provide a useful home for verified publication details. Sitemap and robots already include the applicable routes and crawl access.
