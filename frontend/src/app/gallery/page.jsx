import Image from "next/image";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { galleryGroups, galleryPhotos } from "@/lib/gallery-data";
import { buildImageObject, buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl } from "@/lib/site-config";

const galleryUrl = `${siteUrl}/gallery`;
const galleryDescription = "Portraits, stage photographs, and community pictures featuring Pasi Abhishek, known as Master Aazam.";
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
  },
};

function GalleryFigure({ photo, priority = false }) {
  return (
    <figure className="mb-5 break-inside-avoid overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        preload={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 360px"
        className="block h-auto w-full"
      />
      <figcaption className="p-3 text-sm leading-6 text-neutral-700">{photo.caption}</figcaption>
    </figure>
  );
}

export default function GalleryPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryStructuredData).replace(/</g, "\\u003c") }} />
      <SiteNavbar />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <header className="py-16 sm:py-24">
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">Pasi Abhishek · Master Aazam</p>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h1 className="font-serif text-6xl leading-[0.95] font-normal tracking-[-0.045em] sm:text-8xl">The gallery.</h1>
              <p className="max-w-md leading-7 text-neutral-600">A visual collection of Pasi Abhishek, known as Master Aazam, in portraits, speaking photographs, and shared moments with other people.</p>
            </div>
          </header>
        </ScrollReveal>
        {galleryGroups.map((group) => (
          <section key={group.id} aria-labelledby={`${group.id}-title`} className="border-t border-black/15 py-10 sm:py-14">
            <h2 id={`${group.id}-title`} className="font-serif text-3xl sm:text-4xl">{group.title}</h2>
            <p className="mt-3 mb-7 max-w-2xl leading-7 text-neutral-600">{group.intro}</p>
            <div className="columns-2 gap-4 sm:gap-5 md:columns-3 lg:columns-4">
              {group.photos.map((photo) => {
                const index = galleryPhotos.indexOf(photo);
                return <ScrollReveal key={photo.src} delay={(index % 4) * 0.035}><GalleryFigure photo={photo} priority={index === 0} /></ScrollReveal>;
              })}
            </div>
          </section>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
