import Image from "next/image";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import Link from "next/link";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";

const booksUrl = `${siteUrl}/books`;
const books = [
  {
    title: "Lekh by Aazam",
    category: "Original poetry collection",
    description:
      "An original poetry collection by Master Aazam, bringing together his own literary expressions.",
    format: "Paperback",
    cover: "/books/lekh-by-aazam-book-cover.jpg",
    color: "#525252",
  },
  {
    title: "Raagwaanjyoti: The Light of Melodies",
    category: "Mahakavya · महाकाव्य",
    description:
      "An epic literary work in the Mahakavya form, distinct from Lekh’s original poetry collection.",
    format: "Literary work",
    cover: "/books/raagwaanjyoti-the-light-of-melodies-book-cover.jpg",
    color: "#171717",
  },
];

const booksStructuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Books by Pasi Abhishek",
  description:
    "Poetry and literary works by Pasi Abhishek, known as Master Aazam.",
  url: booksUrl,
  inLanguage: "en-IN",
  isPartOf: { "@id": websiteId },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: books.map((book, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Book",
        name: book.title,
        author: {
          "@id": personId,
          "@type": "Person",
          name: "Pasi Abhishek",
          alternateName: "Master Aazam",
        },
        image: new URL(book.cover, siteUrl).href,
        description: book.description,
      },
    })),
  },
};

export const metadata = {
  title: { absolute: "Books by Pasi Abhishek (Master Aazam)" },
  description:
    "Explore Lekh by Aazam and Raagwaanjyoti by Pasi Abhishek, a Mumbai-based writer and poet known creatively as Master Aazam.",
  alternates: { canonical: booksUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: booksUrl,
    siteName,
    title: "Books by Pasi Abhishek (Master Aazam)",
    description:
      "Explore poetry and literary works by Pasi Abhishek, known as Master Aazam.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "Books by Pasi Abhishek (Master Aazam)",
    description: "Explore the books and poetry of Pasi Abhishek, known as Master Aazam.",
    images: ["/twitter-image"],
  },
};

export default function BooksPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <ScrollProgress />
      <SiteNavbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(booksStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <section aria-labelledby="books-title" className="py-16 sm:py-24">
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Writing · Poetry · Storytelling
            </p>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h1
                id="books-title"
                className="font-serif text-6xl leading-[0.95] font-normal tracking-[-0.045em] sm:text-8xl"
              >
                The books.
              </h1>
              <p className="max-w-md leading-7 text-neutral-600">
                Words shaped into poems, stories, and worlds of their own.
                Explore the literary works of Pasi Abhishek, known as Master
                Aazam.
              </p>
            </div>
          </section>
        </ScrollReveal>

        <section
          aria-label="Books by Pasi Abhishek"
          className="grid gap-8 border-t border-black/15 py-10 sm:grid-cols-2 sm:gap-12 sm:py-14"
        >
          {books.map((book, index) => (
            <ScrollReveal key={book.title} delay={index * 0.04}>
              <article className="grid gap-6 sm:grid-cols-[minmax(120px,0.65fr)_1fr] sm:items-center">
                <div
                  className="group relative mx-auto aspect-[3/4] w-full max-w-56 overflow-hidden border border-black/10 shadow-[10px_16px_30px_rgb(0_0_0_/_14%)]"
                  style={{ backgroundColor: book.color }}
                >
                  <Image
                    src={book.cover}
                    alt={`Cover of ${book.title}`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 640px) 55vw, 180px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </div>
                <div>
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                    {book.category}
                  </p>
                  <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.035em] sm:text-4xl">
                    {book.title}
                  </h2>
                  <p className="mt-5 leading-7 text-neutral-600">
                    {book.description}
                  </p>
                  <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-neutral-500 uppercase">
                    {book.format}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </section>
        <nav aria-label="Related work" className="flex flex-wrap gap-x-6 gap-y-3 border-t border-black/15 py-8 text-sm">
          <Link className="underline underline-offset-4" href="/about#writing">Read about Pasi Abhishek’s writing</Link>
          <Link className="underline underline-offset-4" href="/projects">Explore projects by Pasi Abhishek</Link>
        </nav>
      </div>
      <SiteFooter />
    </main>
  );
}
