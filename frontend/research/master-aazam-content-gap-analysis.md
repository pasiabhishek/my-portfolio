# Content gap analysis

Reviewed the local Next.js App Router site at `src/app`, `src/components/portfolio`, `src/lib`, `public`, `SEO-REPORT.md` and `src/lib/seo-todo.md`, against the sources documented in [deep research](./master-aazam-deep-research.md). Snapshot date: 1 December 2026.

| Area | Already present | Gap / action |
|---|---|---|
| Identity and biography | Name, Master Aazam alias, Mumbai, software development, poetry, writing, college and career narrative. | No dependable new independent biographical source found; keep existing authored material without embellishment. |
| Books | Separate books index and detail routes; title, author, cover, canonical metadata, Book JSON-LD, links for Lekh. | Add source-listed page count, physical specifications, Hindi language, Pothi link for Raagwaanjyoti, Lekh poem-title examples, and a short attributed Raagwaanjyoti synopsis. Implemented. |
| Genre wording | Raagwaanjyoti is described locally as a Mahakavya. | Pothi's listing category says Poetry and its synopsis is a story. Classification sources differ; preserved the local term while attributing the new synopsis to Pothi. |
| Publication details | Lekh marked paperback; no ISBN. | Pothi confirms details for both titles. No ISBN found; do not fabricate. Google Play is an additional Lekh ebook listing. |
| Poetry/performance | About page mentions open mics and general poetry. | Search found posts about first open mic/live performance but not a direct event record; general copy already covers this. |
| Achievements | Homepage includes first prize claims. | Profile lists dates/organizers, but no organizer-side corroboration found; no expansion in this pass. |
| Projects | Projects page lists Adda and ArtistHood; GitHub profile is linked. | ArtistHood repository describes a full-stack booking platform and stack; its card was too generic. Expanded. Adda's status/working product could not be verified; do not imply launch. Aazamatic/ASKY claims remain profile-only; avoid adding. |
| Aazamira | Dedicated page identifies project as paused and describes its purpose. | YouTube channel located, but no verified status/activity details; no status change. |
| SEO and crawlability | Next metadata API, canonicals, OG/Twitter, Person, ProfilePage, Book/WebPage JSON-LD, sitemap and robots are already implemented. | Add confirmed page counts/language and retailer listing to Book schema. No new routes or sitemap entries needed. Existing. |
| Social identity | LinkedIn, GitHub, Instagram, X in site config. | LinkedIn handle resolves to the researched profile. No independent organization profile URLs established. |

## Changes made

- Extended shared book data with the retailer-backed Hindi language, page counts and book formats.
- Added named poem examples and the Pothi synopsis for *Raagwaanjyoti* to detail pages.
- Added the Pothi retailer link for *Raagwaanjyoti* and generalized retailer link labels to the current book title.
- Included page count in Book JSON-LD.
- Expanded ArtistHood's existing project description from its public repository README, without implying its planned features are deployed.

## Deliberately left out

ISBNs, sales/review claims, rankings, awards details, additional books, biographies, event dates, and claims about active project status lacked sufficient independent support or were already present. Existing design and layout were preserved.
