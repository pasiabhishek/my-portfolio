import Image from "next/image";
import Link from "next/link";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { books } from "@/lib/book-data";
import { buildBook, buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";

const booksUrl = `${siteUrl}/books`;
const booksStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildPerson(),
    buildOrganization(),
    buildWebsite(),
    {
      "@type": "CollectionPage",
      name: "Books by Pasi Abhishek",
      description: "Poetry and literary works by Pasi Abhishek, known as Master Aazam.",
      url: booksUrl,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: books.map((book, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: buildBook({ ...book, url: `${siteUrl}${book.url}` }),
        })),
      },
    },
  ],
};

export const metadata = {
  title: { absolute: "Books by Pasi Abhishek (Master Aazam)" },
  description: "Explore Hindi poetry and literary works by Pasi Abhishek, known as Master Aazam, including Lekh by Aazam and Raagwaanjyoti: The Light of Melodies.",
  alternates: { canonical: booksUrl },
  openGraph: {
    type: "website", locale: "en_IN", url: booksUrl, siteName,
    title: "Books by Pasi Abhishek (Master Aazam)",
    description: "Poetry and literary works by Pasi Abhishek, known as Master Aazam.",
    images: books.map((book) => ({
      url: `${siteUrl}${book.image}`,
      width: book.width,
      height: book.height,
      alt: book.imageAlt,
    })),
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "Books by Pasi Abhishek (Master Aazam)",
    description: "Explore Hindi poetry and literary works by Pasi Abhishek, known as Master Aazam.",
    images: books.map((book) => `${siteUrl}${book.image}`),
  },
};

export default function BooksPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 text-neutral-950">
      <ScrollProgress />
      <SiteNavbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(booksStructuredData).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <header className="pt-24 pb-16 sm:pt-28 sm:pb-24">
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">Writing · Poetry · Storytelling</p>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h1 className="font-serif text-6xl leading-[0.95] font-normal tracking-[-0.045em] sm:text-8xl">Books by Master Aazam.</h1>
              <p className="max-w-md leading-7 text-neutral-600">Explore the literary works of Pasi Abhishek, known as Master Aazam.</p>
            </div>
          </header>
        </ScrollReveal>
        <section aria-label="Books by Pasi Abhishek" className="grid gap-8 border-t border-black/15 py-10 lg:grid-cols-2 lg:gap-12 lg:py-14">
          {books.map((book, index) => (
            <ScrollReveal key={book.slug} delay={index * 0.04}>
              <article className="grid min-w-0 gap-6 md:grid-cols-[minmax(120px,0.65fr)_1fr] md:items-center">
                <figure className="mx-auto w-full max-w-56">
                  <Link href={book.url} aria-label={`Read about ${book.name}`}>
                    <Image src={book.image} alt={book.imageAlt} width={book.width} height={book.height} preload={index === 0} loading={index === 0 ? undefined : "lazy"} sizes="(max-width: 640px) 55vw, 180px" className="h-auto w-full border border-black/10 shadow-[10px_16px_30px_rgb(0_0_0_/_14%)]" />
                  </Link>
                  <figcaption className="mt-2 text-xs leading-5 text-neutral-600">{book.caption}</figcaption>
                </figure>
                <div className="min-w-0">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">{book.category}</p>
                  <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.035em] sm:text-4xl"><Link href={book.url} className="hover:underline">{book.name}</Link></h2>
                  <p className="mt-5 leading-7 text-neutral-600">{book.description}</p>
                  <Link href={book.url} className="mt-5 inline-block text-sm underline underline-offset-4">Book details</Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </section>
        <nav aria-label="Related work" className="flex flex-wrap gap-x-6 gap-y-3 border-t border-black/15 py-8 text-sm">
          <Link className="underline underline-offset-4" href="/about#writing">Read about Pasi Abhishek’s writing</Link>
          <Link className="underline underline-offset-4" href="/projects">Explore projects by Pasi Abhishek</Link>
          <Link className="underline underline-offset-4" href="/aazamira">Learn about Aazamira</Link>
        </nav>
      </div>
      <SiteFooter />
    </main>
  );
}
