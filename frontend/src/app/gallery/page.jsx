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
    <figure className="group mb-4 break-inside-avoid overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:mb-5">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        preload={priority}
        loading={priority ? undefined : "lazy"}
        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 280px"
        className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none"
      />
    </figure>
  );
}

const displayOrder = [
  "devfest-mumbai-selfie", "devfest-mumbai-event-portrait", "event-group-selfie",
  "live-speaking-microphone-closeup", "live-speaking-microphone-portrait", "live-speaking-open-hand-gesture",
  "live-speaking-arm-gesture", "live-speaking-stage-portrait",
  "master-aazam-birthday-celebration-portrait", "stage-speaker-portrait", "master-aazam-poetry-stage-portrait",
  "outdoor-portrait", "master-aazam-village-community-workshop", "creative-event-speaker",
  "master-aazam-birthday-cake-portrait", "live-speaking-event", "event-group-photo",
  "master-aazam-poetry-open-hand", "professional-headshot", "master-aazam-with-rahul-ailani-actor",
  "microphone-presentation", "event-attendee-photo", "master-aazam-rural-school-presentation",
  "live-event-host", "master-aazam-poetry-microphone", "outdoor-professional-portrait",
  "public-speaking-stage", "interview-photo", "stage-performance-01",
  "master-aazam-poetry-stage-closeup", "stage-performance-02", "stage-performance-03",
  "stage-performance-04", "studio-speaking-photo", "with-creative-mentor",
  "black-and-white-portrait", "microphone-event-photo", "live-speaking-portrait",
  "event-presentation-photo", "with-event-guest", "community-event-group-photo",
  "friends-group-photo", "monochrome-headshot",
];
const orderedPhotos = [...galleryPhotos].sort((a, b) =>
  displayOrder.findIndex((name) => a.src.includes(name)) - displayOrder.findIndex((name) => b.src.includes(name)),
);

export default function GalleryPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <ScrollProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryStructuredData).replace(/</g, "\\u003c") }} />
      <SiteNavbar />
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <header className="pt-24 pb-16 sm:pt-28 sm:pb-24">
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">Pasi Abhishek · Master Aazam</p>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h1 className="font-serif text-6xl leading-[0.95] font-normal tracking-[-0.045em] sm:text-8xl">Pasi Abhishek in pictures.</h1>
              <p className="max-w-md leading-7 text-neutral-600">A collection of portraits, performances, conversations, and moments with the people who make creative spaces feel alive.</p>
            </div>
          </header>
        </ScrollReveal>
        <section aria-label="Photo gallery" className="columns-2 gap-4 pb-16 sm:gap-5 sm:pb-24 md:columns-3 lg:columns-4">
          {orderedPhotos.map((photo, index) => <ScrollReveal key={photo.src} delay={(index % 4) * 0.035} className="mb-4 break-inside-avoid sm:mb-5"><GalleryFigure photo={photo} priority={index === 0} /></ScrollReveal>)}
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
