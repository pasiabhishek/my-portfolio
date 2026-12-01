import Image from "next/image";
import Link from "next/link";
import { buildBook, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { ScrollProgress } from "@/components/depth";

export function bookMetadata(book) {
  const url = `${siteUrl}${book.url}`;
  const title = book.slug === "lekh-by-aazam"
    ? "Lekh by Aazam (लेख) | Hindi Poetry Book by Master Aazam"
    : "Raagwaanjyoti: The Light of Melodies | Master Aazam";
  return {
    title: { absolute: title }, description: book.description,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "en_IN", url, siteName, title, description: book.description,
      images: [{ url: `${siteUrl}${book.image}`, width: book.width, height: book.height, alt: book.imageAlt }] },
    twitter: { card: "summary_large_image", title, description: book.description, images: [`${siteUrl}${book.image}`] },
  };
}

const Label = ({ children }) => <dt className="text-xs uppercase tracking-[0.13em] text-neutral-500">{children}</dt>;
const Value = ({ children }) => <dd className="mt-1 text-sm leading-6 text-neutral-800">{children}</dd>;

function FAQ({ book }) {
  const items = book.slug === "lekh-by-aazam" ? [
    ["What is Lekh by Aazam?", "Lekh by Aazam is a 2025 Hindi poetry collection by Master Aazam, also known as Pasi Abhishek."],
    ["What is its ISBN and page count?", "The paperback ISBN is 9789357868938 and the book has 108 pages."],
    ["What poems are featured?", "The named poems are Tumne Ravan Bana Diya, Dastaan-e-Muflis, and Tujhe Itihaas Likhna Hai."],
    ["Where can I find the book?", "Paperback and ebook listings are available through Pothi, and an ebook listing is available on Google Play Books."],
  ] : [
    ["What is Raagwaanjyoti?", "Raagwaanjyoti: The Light of Melodies is a 2025 literary story by Master Aazam about music, dreams, and artistic ambition."],
    ["Who is Ragwan?", "Ragwan is a young street singer with an extraordinary voice who hopes to be discovered."],
    ["Who is Aazam in the story?", "Aazam is a music producer who discovers Ragwan and helps him pursue a wider audience."],
    ["How long is the book and where is it listed?", "The Hindi paperback has 66 pages and is listed on Pothi."],
  ];
  return <section className="mt-14 border-t border-black/15 pt-8" aria-labelledby="faq-heading"><h2 id="faq-heading" className="font-serif text-3xl">Frequently asked questions</h2><div className="mt-5 divide-y divide-black/10">{items.map(([q, a]) => <details key={q} className="group py-4"><summary className="cursor-pointer list-none font-medium marker:hidden">{q}<span className="float-right" aria-hidden="true">+</span></summary><p className="mt-3 max-w-2xl leading-7 text-neutral-600">{a}</p></details>)}</div></section>;
}

export function BookDetail({ book }) {
  const url = `${siteUrl}${book.url}`;
  const graph = { "@context": "https://schema.org", "@graph": [
    buildPerson(), buildWebsite(),
    { ...buildBook({ ...book, url }), "@id": `${url}#book`, name: book.schemaName || book.name,
      alternateName: book.alternateNames, author: { "@id": personId }, publisher: { "@type": "Organization", name: "Master Aazam" },
      datePublished: "2025", inLanguage: "Hindi", numberOfPages: book.pageCount,
      ...(book.isbn ? { isbn: book.isbn } : {}) },
    { "@type": "WebPage", "@id": url, url, name: book.name, description: book.description, isPartOf: { "@id": websiteId }, mainEntity: { "@id": `${url}#book` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Books", item: `${siteUrl}/books` },
      { "@type": "ListItem", position: 3, name: book.name, item: url },
    ] },
  ] };
  const secondBook = book.slug === "lekh-by-aazam" ? { href: "/books/raagwaanjyoti", label: "Raagwaanjyoti — The Light of Melodies" } : { href: "/books/lekh-by-aazam", label: "Lekh by Aazam — Hindi Poetry Collection" };
  return <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 text-neutral-950">
    <ScrollProgress /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
    <SiteNavbar />
    <article className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-20">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-neutral-500"><Link href="/books" className="underline underline-offset-4">Books</Link><span aria-hidden="true"> / </span>{book.name}</nav>
      <header className="border-b border-black/15 pb-8"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">Literary archive · {book.category}</p><h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight tracking-[-0.04em] sm:text-7xl">{book.name}</h1><p className="mt-4 text-lg text-neutral-600">By <Link className="underline underline-offset-4" href="/about">Master Aazam (Pasi Abhishek)</Link></p><p className="mt-4 max-w-3xl leading-7 text-neutral-700">{book.lede}</p></header>
      <div className="grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <div className="min-w-0">
          <section aria-labelledby="overview"><h2 id="overview" className="font-serif text-3xl">Overview</h2><p className="mt-4 max-w-3xl leading-8 text-neutral-700">{book.description}</p>{book.storySummary && <p className="mt-4 max-w-3xl leading-8 text-neutral-700">{book.storySummary}</p>}</section>
          <section className="mt-10" aria-labelledby="themes"><h2 id="themes" className="font-serif text-3xl">{book.slug === "lekh-by-aazam" ? "Themes and literary character" : "Story and themes"}</h2><p className="mt-4 max-w-3xl leading-8 text-neutral-700">{book.themes}</p>{book.featuredPoems?.length > 0 && <><h3 className="mt-6 font-semibold">Featured poems</h3><ul className="mt-3 list-inside list-disc space-y-2 text-neutral-700">{book.featuredPoems.map((poem, i) => <li key={poem}>{poem} <span className="text-neutral-500">— {book.featuredPoemRomanized[i]}</span></li>)}</ul></>}{book.characters && <dl className="mt-5 grid gap-4 sm:grid-cols-2">{book.characters.map(([name, detail]) => <div key={name} className="border-l border-black/20 pl-4"><dt className="font-semibold">{name}</dt><dd className="mt-1 leading-7 text-neutral-600">{detail}</dd></div>)}</dl>}</section>
          <section className="mt-10 border-t border-black/15 pt-8" aria-labelledby="publication"><h2 id="publication" className="font-serif text-3xl">Publication and editions</h2><p className="mt-4 max-w-3xl leading-7 text-neutral-700">{book.publicationDetails}</p><ul className="mt-5 space-y-3">{book.editions.map((edition) => <li key={edition.label} className="flex flex-wrap items-baseline justify-between gap-3 border-b border-black/10 py-3"><span className="font-medium">{edition.label}</span><span className="text-sm text-neutral-600">{edition.info}</span><a href={edition.url} rel="noopener noreferrer" className="text-sm underline underline-offset-4">View listing</a></li>)}</ul></section>
          <section className="mt-10 border-t border-black/15 pt-8"><h2 className="font-serif text-3xl">About the author</h2><p className="mt-4 max-w-3xl leading-7 text-neutral-700">Master Aazam is the public literary identity of Pasi Abhishek, a poet, writer, storyteller, creative artist, and software developer. Aazamatic is an associated creative identity and writing style.</p><Link href="/about" className="mt-3 inline-block text-sm underline underline-offset-4">Master Aazam — Author Profile</Link></section>
          <FAQ book={book} />
          <section className="mt-14 border-t border-black/15 pt-8" aria-labelledby="references"><h2 id="references" className="font-serif text-3xl">References and profiles</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2">{book.references.map(([label, href]) => <li key={href}><a href={href} rel="noopener noreferrer" className="text-sm underline underline-offset-4">{label}</a></li>)}</ul></section>
          <nav aria-label="Related books" className="mt-10 border-t border-black/15 pt-6"><Link href={secondBook.href} className="underline underline-offset-4">Explore {secondBook.label}</Link></nav>
        </div>
        <aside aria-label="Book information" className="h-fit border border-black/15 bg-white/50 p-5 lg:sticky lg:top-8">
          <figure><Image src={book.image} alt={book.imageAlt} width={book.width} height={book.height} preload sizes="(max-width: 1024px) 65vw, 320px" className="mx-auto h-auto max-h-[28rem] w-auto max-w-full shadow-xl" /><figcaption className="mt-3 text-xs leading-5 text-neutral-500">{book.caption}</figcaption></figure>
          <h2 className="mt-5 font-serif text-2xl leading-tight">{book.name}</h2><p className="mt-2 text-sm text-neutral-600">{book.subtitle || book.category}</p>
          <dl className="mt-5 space-y-4 border-t border-black/15 pt-4"><div><Label>Author</Label><Value><Link href="/about" className="underline underline-offset-4">Master Aazam</Link> <span className="text-neutral-500">(Pasi Abhishek)</span></Value></div><div><Label>Genre</Label><Value>{book.category}</Value></div><div><Label>Language</Label><Value>Hindi</Value></div><div><Label>Publisher</Label><Value>Master Aazam</Value></div><div><Label>Published</Label><Value>{book.publicationYear}{book.publicationDate ? ` · ${book.publicationDate}` : ""}</Value></div>{book.isbn && <div><Label>ISBN</Label><Value>{book.isbn}</Value></div>}<div><Label>Pages</Label><Value>{book.pageCount}</Value></div><div><Label>Format</Label><Value>{book.formats.join(", ")}</Value></div><div><Label>Specifications</Label><Value>5 × 8 in. · Black &amp; white · Perfect binding</Value></div></dl>
          <div className="mt-5 border-t border-black/15 pt-4"><p className="text-xs uppercase tracking-[0.13em] text-neutral-500">Book listings</p><div className="mt-3 flex flex-col gap-3">{book.editions.map((edition) => <a key={edition.label} href={edition.url} rel="noopener noreferrer" className="text-sm underline underline-offset-4">{edition.label} · {edition.price}</a>)}</div></div>
        </aside>
      </div>
    </article><SiteFooter />
  </main>;
}
