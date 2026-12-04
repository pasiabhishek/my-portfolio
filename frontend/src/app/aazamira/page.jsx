import Link from "next/link";
import {
  buildOrganization,
  buildPerson,
  buildWebsite,
} from "@/lib/schema";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";

const pageUrl = `${siteUrl}/aazamira`;
const description =
  "Aazamira Production World is a Mumbai-founded creative initiative by Pasi Abhishek, spanning music, poetry, storytelling, and digital media.";
const youtubeChannel =
  "https://www.youtube.com/channel/UC0nd4V78IsbDtJXnl5a3s2A";
const linkedinPage =
  "https://www.linkedin.com/company/aazamira-production-world/";

export const metadata = {
  title: { absolute: "Aazamira Production World | Pasi Abhishek" },
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    siteName,
    title: "Aazamira Production World",
    description,
    images: [{
      url: `${siteUrl}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: "Pasi Abhishek, founder of Aazamira Production World",
    }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "Aazamira Production World | Pasi Abhishek",
    description,
    images: [`${siteUrl}/opengraph-image`],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildPerson(),
    {
      ...buildOrganization(),
      sameAs: [linkedinPage, youtubeChannel],
    },
    buildWebsite(),
    {
      "@type": "AboutPage",
      "@id": `${pageUrl}#about`,
      url: pageUrl,
      name: "Aazamira Production World",
      description,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": `${siteUrl}/#aazamira` },
      founder: { "@id": personId },
      inLanguage: "en-IN",
    },
  ],
};

const releases = [
  {
    title: "Mere Yaara",
    detail:
      "A music video published on the Aazamira channel. Its description credits Susheel Rajput for vocals, composition, and lyrics, and M. Aazam as director.",
    date: "14 April 2024",
    href: "https://www.youtube.com/watch?v=TeGW3oz2ofI",
  },
  {
    title: "Sukoon",
    detail:
      "A Hindi song whose channel description credits Susheel Rajput for vocals, composition, and lyrics; Ajay Minnal and Master Aazam for editing; and Master Aazam as creative producer.",
    date: "7 October 2024",
    href: "https://www.youtube.com/watch?v=bebTFuAzPxk",
  },
  {
    title: "Aawargi (Aawaragi)",
    detail:
      "An official audio release. The channel description credits Susheel Rajput for vocals, composition, and lyrics, Ajay Minnal for editing, and Master Aazam as creative producer.",
    date: "23 January 2025",
    href: "https://www.youtube.com/watch?v=x_eDkYpgXfA",
  },
  {
    title: "Desi Monkey",
    detail:
      "A music video released under the Aazamira Production World name and presented on the channel as a Pasi Abhishek (Master Aazam) project.",
    date: "19 March 2025",
    href: "https://www.youtube.com/watch?v=TaOKN1_5XDk",
  },
  {
    title: "Aagaz",
    detail:
      "A motivational audio release. The channel identifies Master Aazam as the artist and Aazamira Production World as the production banner.",
    date: "24 March 2026",
    href: "https://www.youtube.com/watch?v=8b59ol6ObB4",
  },
];

const creativeWork = [
  {
    title: "Aazamira Writes",
    detail:
      "A writing initiative introduced on the channel as a space for original poetry, short stories, and reflective writing.",
    date: "Channel introduction: 19 February 2026",
    href: "https://www.youtube.com/shorts/aMYB61csALE",
  },
];

function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      className={`underline underline-offset-4 ${className}`}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  );
}

export default function AazamiraPage() {
  return (
    <main
      id="main-content"
      tabIndex="-1"
      className="min-h-screen bg-neutral-100 text-neutral-950"
    >
      <SiteNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <article className="mx-auto max-w-5xl px-6 pt-24 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <header>
          <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Independent creative production · Mumbai, India · Founded 2024
          </p>
          <h1 className="mt-5 font-serif text-5xl sm:text-7xl">
            Aazamira Production World
          </h1>
          <p className="mt-5 text-xl text-neutral-600">
            Music, writing, visual storytelling, and digital media
          </p>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-neutral-700">
            Founded by{" "}
            <Link
              className="underline underline-offset-4"
              href="/about"
            >
              Pasi Abhishek, known as Master Aazam
            </Link>
            , Aazamira is a creative initiative based in Mumbai. Its public
            company profile describes work across storytelling, poetry and
            literature, music, filmmaking, video production, and visual
            narratives.
          </p>
          <blockquote className="mt-6 border-l-2 border-neutral-300 pl-4 font-serif text-xl text-neutral-600">
            “Where Creativity Knows No Limits”
            <cite className="mt-2 block font-sans text-sm not-italic">
              Aazamira company profile tagline
            </cite>
          </blockquote>
        </header>

        <section
          aria-labelledby="releases-heading"
          className="mt-16 border-t border-black/15 pt-10 sm:mt-20"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Selected channel releases
          </p>
          <h2 id="releases-heading" className="mt-3 font-serif text-3xl sm:text-4xl">
            Music and video
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-neutral-600">
            These examples and credits are taken from the public Aazamira
            YouTube channel and its video descriptions. They are presented as
            channel-listed information, not independent verification of
            production or distribution.
          </p>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {releases.map((release) => (
              <li
                key={release.title}
                className="border-t border-black/15 py-5"
              >
                <h3 className="font-serif text-2xl">
                  <ExternalLink href={release.href}>
                    {release.title} ↗
                  </ExternalLink>
                </h3>
                <p className="mt-2 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
                  Published {release.date}
                </p>
                <p className="mt-3 leading-7 text-neutral-700">
                  {release.detail}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="writing-heading"
          className="border-t border-black/15 py-10"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Writing and storytelling
          </p>
          <h2 id="writing-heading" className="mt-3 font-serif text-3xl sm:text-4xl">
            From poetry to stories
          </h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {creativeWork.map((work) => (
              <li key={work.title} className="border-t border-black/15 py-5">
                <h3 className="font-serif text-2xl">
                  <ExternalLink href={work.href}>
                    {work.title} ↗
                  </ExternalLink>
                </h3>
                <p className="mt-2 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
                  {work.date}
                </p>
                <p className="mt-3 leading-7 text-neutral-700">
                  {work.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-3xl leading-7 text-neutral-700">
            The initiative is also associated with two books by Master Aazam:
            {" "}
            <Link
              className="underline underline-offset-4"
              href="/books/lekh-by-aazam"
            >
              <span lang="hi">Lekh by Aazam (लेख)</span>
            </Link>
            , a Hindi poetry collection, and{" "}
            <Link
              className="underline underline-offset-4"
              href="/books/raagwaanjyoti"
            >
              <span lang="hi">Raagwaanjyoti: The Light of Melodies</span>
            </Link>
            , a story about a street singer pursuing a future in music.
          </p>
          <p className="mt-3 text-sm text-neutral-600">
            <ExternalLink href="https://store.pothi.com/book/master-aazam-lekh-aazam/">
              Lekh listing ↗
            </ExternalLink>
            {" · "}
            <ExternalLink href="https://store.pothi.com/book/pasi-abhishek-master-aazam-raagwaanjyoti/">
              Raagwaanjyoti listing ↗
            </ExternalLink>
          </p>
        </section>

        <section
          aria-labelledby="status-heading"
          className="border-t border-black/15 py-10"
        >
          <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">
            Project status
          </p>
          <h2 id="status-heading" className="mt-3 font-serif text-3xl">
            An archived creative chapter
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-neutral-700">
            The portfolio biography describes Aazamira as no longer actively
            operating. The associated public YouTube channel remains online
            and lists releases through 24 March 2026. A dated upload documents
            published work; it does not by itself confirm current production
            activity.
          </p>
          <p className="mt-4">
            <Link
              className="underline underline-offset-4"
              href="/about#aazamira"
            >
              Read the Aazamira biography ↗
            </Link>
          </p>
        </section>

        <nav
          aria-label="Aazamira public profiles"
          className="border-t border-black/15 pt-8"
        >
          <h2 className="font-serif text-2xl">Public profiles and sources</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            <li>
              <ExternalLink href={linkedinPage}>
                Aazamira on LinkedIn ↗
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={youtubeChannel}>
                Aazamira on YouTube ↗
              </ExternalLink>
            </li>
          </ul>
          <p className="mt-5 text-sm leading-6 text-neutral-500">
            Organization details, descriptions, dates, and credits on this page
            reflect the public company profile, channel, and linked book
            listings. Public profile statements are attributed to those
            sources.
          </p>
        </nav>
      </article>
      <SiteFooter />
    </main>
  );
}
