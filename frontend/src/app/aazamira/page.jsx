import Image from "next/image";
import Link from "next/link";
import { buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";

const pageUrl = `${siteUrl}/aazamira`;
const description = "Aazamira Production World is a creative platform for music, poetry, and storytelling founded by Pasi Abhishek. Its status is paused.";

export const metadata = {
  title: { absolute: "Aazamira Production World | Pasi Abhishek" },
  description,
  alternates: { canonical: pageUrl },
  openGraph: { type: "website", url: pageUrl, siteName, title: "Aazamira Production World", description, images: [`${siteUrl}/favicon/android-chrome-512x512.png`] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildPerson(),
    buildOrganization(),
    buildWebsite(),
    { "@type": "AboutPage", "@id": `${pageUrl}#about`, url: pageUrl, name: "Aazamira Production World", description, isPartOf: { "@id": websiteId }, mainEntity: { "@id": `${siteUrl}/#aazamira` }, founder: { "@id": personId }, inLanguage: "en-IN" },
  ],
};

export default function AazamiraPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 text-neutral-950">
      <SiteNavbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-5xl px-6 pt-24 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <p className="text-xs font-semibold tracking-[0.18em] text-neutral-500 uppercase">A creative platform</p>
        <h1 className="mt-5 font-serif text-5xl sm:text-7xl">Aazamira Production World</h1>
        <p className="mt-5 text-xl text-neutral-600">Aazamira</p>
        <div className="mt-10 flex items-center gap-5">
          <Image src="/favicon/android-chrome-512x512.png" alt="Portfolio brand mark associated with Pasi Abhishek" width={96} height={96} />
          <p className="max-w-2xl leading-8 text-neutral-700">Aazamira was created as a platform for music, poetry, and storytelling. The project is currently paused.</p>
        </div>
        <p className="mt-8 leading-7 text-neutral-700">Founded by <Link className="underline underline-offset-4" href="/about">Pasi Abhishek, known as Master Aazam</Link>.</p>
        <h2 className="mt-14 font-serif text-3xl">Related books and projects</h2>
        <ul className="mt-5 space-y-3">
          <li><Link className="underline underline-offset-4" href="/books/lekh-by-aazam">Lekh by Aazam</Link></li>
          <li><Link className="underline underline-offset-4" href="/books/raagwaanjyoti">Raagwaanjyoti: The Light of Melodies</Link></li>
          <li><Link className="underline underline-offset-4" href="/projects">Projects by Pasi Abhishek</Link></li>
        </ul>
      </article>
      <SiteFooter />
    </main>
  );
}
