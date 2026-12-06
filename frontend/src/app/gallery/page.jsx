import Image from "next/image";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { galleryPhotos } from "@/lib/gallery-data";
import { buildImageObject, buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl } from "@/lib/site-config";

const galleryUrl = `${siteUrl}/gallery`;
const galleryDescription = "Portraits, poetry performances, and community photographs featuring Pasi Abhishek (Master Aazam), the poet.";
const galleryStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildPerson(),
    buildOrganization(),
    buildWebsite(),
    {
      "@type": "ImageGallery",
      "@id": `${galleryUrl}#gallery`,
      name: "Pasi Abhishek Photo Gallery",
      description: galleryDescription,
      url: galleryUrl,
      inLanguage: "en-IN",
      author: { "@id": personId },
      image: galleryPhotos.map((photo, index) => buildImageObject({
        src: photo.src,
        name: photo.alt,
        caption: photo.caption,
        description: photo.description,
        width: photo.width,
        height: photo.height,
        representativeOfPage: index === 1,
      })),
    },
  ],
};

export const metadata = {
  title: { absolute: "Gallery | Pasi Abhishek (Master Aazam)" },
  description: galleryDescription,
  alternates: { canonical: galleryUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: galleryUrl,
    siteName,
    title: "Gallery | Pasi Abhishek (Master Aazam)",
    description: galleryDescription,
    images: galleryPhotos.slice(0, 3).map((photo) => ({
      url: `${siteUrl}${photo.src}`,
      width: photo.width,
      height: photo.height,
      alt: photo.alt,
    })),
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "Gallery | Pasi Abhishek (Master Aazam)",
    description: galleryDescription,
    images: galleryPhotos.slice(0, 3).map((photo) => `${siteUrl}${photo.src}`),
  },
};

function GalleryFigure({ photo, priority = false }) {
  return (
    <figure className="group relative mb-4 break-inside-avoid overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_8px_28px_-18px_rgba(0,0,0,0.35)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_42px_-18px_rgba(0,0,0,0.32)] sm:mb-5">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        preload={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 280px"
        className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none motion-reduce:transition-none"
      />
    </figure>
  );
}

function shufflePhotos(photos) {
  // A fixed seed gives the gallery a mixed, repeatable order across server renders.
  let seed = 193847261;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const shuffled = [...photos];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

const shuffledPhotos = shufflePhotos(galleryPhotos);
const referencePhotoIndex = shuffledPhotos.findIndex((photo) => photo.src.endsWith("pasi-abhishek-master-aazam-outdoor-portrait.jpeg"));
if (referencePhotoIndex > 1) {
  [shuffledPhotos[1], shuffledPhotos[referencePhotoIndex]] = [shuffledPhotos[referencePhotoIndex], shuffledPhotos[1]];
}

export default function GalleryPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryStructuredData).replace(/</g, "\\u003c") }} />
      <SiteNavbar />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <header className="relative overflow-hidden border-b border-neutral-300/80 pt-24 pb-12 sm:pt-28 sm:pb-16">
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 right-0 h-64 w-64 rounded-full bg-amber-900/[0.035] blur-3xl sm:h-80 sm:w-80" />
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">Pasi Abhishek · Master Aazam</p>
            <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <h1 className="max-w-3xl font-serif text-6xl leading-[0.93] font-normal tracking-[-0.05em] sm:text-8xl">A life in <span className="text-neutral-400 italic">frames.</span></h1>
              <div className="max-w-sm pb-1">
                <p className="leading-7 text-neutral-600">Portraits, performances, and the people and places that make every story worth telling.</p>
                <p className="mt-4 text-[0.68rem] font-semibold tracking-[0.17em] text-neutral-500 uppercase">{galleryPhotos.length} photographs <span aria-hidden="true">·</span> collected moments</p>
              </div>
            </div>
          </header>
        </ScrollReveal>
        <section aria-label="Photo gallery" className="columns-2 gap-3 pb-16 sm:columns-3 sm:gap-5 sm:pb-24 lg:columns-4">
          {shuffledPhotos.map((photo, index) => <ScrollReveal key={photo.src} delay={(index % 4) * 0.035} className="mb-3 break-inside-avoid sm:mb-5"><GalleryFigure photo={photo} priority={index === 0} /></ScrollReveal>)}
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
