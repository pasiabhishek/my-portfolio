import Image from "next/image";
import Link from "next/link";
import { buildBook, buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl } from "@/lib/site-config";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { ScrollProgress } from "@/components/depth";

export function bookMetadata(book) {
  const url = `${siteUrl}${book.url}`;
  return {
    title: { absolute: `${book.name} | Pasi Abhishek` },
    description: book.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url,
      siteName,
      title: book.name,
      description: book.description,
      images: [{ url: `${siteUrl}${book.image}`, width: book.width, height: book.height, alt: book.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: book.name, description: book.description, images: [`${siteUrl}${book.image}`] },
  };
}

export function BookDetail({ book }) {
  const data = {
    ...book,
    url: `${siteUrl}${book.url}`,
  };
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildPerson(),
      buildOrganization(),
      buildWebsite(),
      buildBook(data),
      { "@type": "WebPage", "@id": data.url, url: data.url, name: data.name, mainEntity: { "@id": data.url }, author: { "@id": personId } },
    ],
  };
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 text-neutral-950">
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <SiteNavbar />
      <article className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">{book.category} · by <Link className="underline underline-offset-4" href="/about">Pasi Abhishek (Master Aazam)</Link></p>
        <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-tight tracking-[-0.04em] sm:text-7xl">{book.name}</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-[minmax(220px,0.7fr)_1.3fr] md:items-start">
          <figure className="mx-auto w-full max-w-sm">
            <Image src={book.image} alt={book.imageAlt} width={book.width} height={book.height} preload sizes="(max-width: 768px) 80vw, 350px" className="h-auto w-full shadow-xl" />
            <figcaption className="mt-3 text-sm leading-6 text-neutral-600">{book.caption}</figcaption>
          </figure>
          <div>
            <h2 className="font-serif text-3xl">About this book</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-700">{book.description}</p>
            {book.storySummary && <p className="mt-5 max-w-2xl leading-7 text-neutral-600">{book.storySummary}</p>}
            {book.themes && <p className="mt-5 max-w-2xl leading-7 text-neutral-600">{book.themes}</p>}
            {book.featuredPoems?.length > 0 && <div className="mt-6"><h3 className="font-semibold">Poems named in the publisher description</h3><ul className="mt-3 list-inside list-disc space-y-2 text-neutral-600">{book.featuredPoems.map((poem) => <li key={poem}>{poem}</li>)}</ul></div>}
            {book.publicationDetails && <p className="mt-6 text-sm leading-6 text-neutral-500">{book.publicationDetails}</p>}
            <p className="mt-6 leading-7 text-neutral-600">Written by <Link className="underline underline-offset-4" href="/about">Pasi Abhishek, known as Master Aazam</Link>.</p>
            {book.sameAs.length > 0 && <nav className="mt-8 flex flex-col items-start gap-3" aria-label="Book retailers">{book.sameAs.map((url) => <a key={url} className="underline underline-offset-4" href={url} rel="noopener noreferrer">View {book.name} on {url.includes("pothi.com") ? "Pothi" : "Google Play Books"}</a>)}</nav>}
            <Link className="mt-10 inline-block text-sm underline underline-offset-4" href="/books">Back to all books</Link>
          </div>
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
