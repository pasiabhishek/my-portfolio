import { CardsSection, ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import Link from "next/link";
import { buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";

const projectsUrl = `${siteUrl}/projects`;
const projects = [
  {
    id: "adda",
    category: "Social platform",
    title: "Adda",
    excerpt:
      "A creator-focused social platform project. Development status and feature availability are not specified.",
    author: "Pasi Abhishek",
  },
  {
    id: "artisthood",
    category: "Creative discovery",
    title: "ArtistHood",
    excerpt:
      "A full-stack artist booking platform concept for discovery, portfolios, and client connections. Its public GitHub README describes a MERN stack with React, Node.js, Express, and MongoDB.",
    author: "Pasi Abhishek",
    href: "https://github.com/pasiabhishek/ArtistHood",
  },
];

const projectsStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildPerson(),
    buildOrganization(),
    buildWebsite(),
    {
      "@type": "CollectionPage",
      name: "Projects by Pasi Abhishek",
      description: "Selected software and creative projects by Pasi Abhishek, known as Master Aazam.",
      url: projectsUrl,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: project.title,
            description: project.excerpt,
            ...(project.href ? { codeRepository: project.href } : {}),
            creator: { "@id": personId },
          },
        })),
      },
    },
  ],
};

export const metadata = {
  title: { absolute: "Projects by Pasi Abhishek (Master Aazam)" },
  description:
    "Explore Adda, ArtistHood, and selected software projects by Pasi Abhishek, a full-stack developer and creative technologist known as Master Aazam.",
  alternates: { canonical: projectsUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: projectsUrl,
    siteName,
    title: "Projects by Pasi Abhishek (Master Aazam)",
    description:
      "Explore selected software and creative projects by Pasi Abhishek, known as Master Aazam.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "Projects by Pasi Abhishek (Master Aazam)",
    description: "Explore selected software projects by Pasi Abhishek, known as Master Aazam.",
    images: ["/twitter-image"],
  },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <ScrollProgress />
      <SiteNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <section aria-labelledby="projects-title" className="pt-24 pb-16 sm:pt-28 sm:pb-24">
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Software · Ideas · Making
            </p>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h1
                id="projects-title"
                className="font-serif text-6xl leading-[0.95] font-normal tracking-[-0.045em] sm:text-8xl"
              >
                Selected work.
              </h1>
              <p className="max-w-md leading-7 text-neutral-600">
                Software and creative projects by Pasi Abhishek, known as Master
                Aazam, exploring creative communities, discovery, and digital
                experiences.
              </p>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal>
          <section
            aria-label="Selected software projects"
            className="border-t border-black/15 py-8 sm:py-12"
          >
            <CardsSection items={projects} />
            <a
              href="https://github.com/pasiabhishek"
              target="_blank"
              rel="noreferrer"
              className="group link-underline mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-800"
            >
              Find more work on GitHub
              <span aria-hidden="true" className="link-arrow">↗</span>
            </a>
          </section>
        </ScrollReveal>
        <nav aria-label="Related work" className="flex flex-wrap gap-x-6 gap-y-3 border-t border-black/15 py-8 text-sm">
          <Link className="underline underline-offset-4" href="/about#code">Read about Pasi Abhishek’s development work</Link>
          <Link className="underline underline-offset-4" href="/books">Explore writing by Pasi Abhishek</Link>
        </nav>
      </div>
      <SiteFooter />
    </main>
  );
}
