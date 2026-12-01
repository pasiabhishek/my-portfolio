import Image from "next/image";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";

const galleryUrl = `${siteUrl}/gallery`;
const galleryDescription =
  "Photos of Pasi Abhishek, known as Master Aazam, including portraits, creative performances, public speaking, and community events in Mumbai.";

const photos = [
  {
    src: "/gallary/pasi-abhishek-stage-speaker-portrait.jpeg",
    alt: "Pasi Abhishek speaking on stage",
    width: 1280,
    height: 720,
  },
  {
    src: "/gallary/pasi-abhishek-live-speaking-event.jpeg",
    alt: "Pasi Abhishek presenting at a live event",
    width: 1280,
    height: 720,
  },
  {
    src: "/gallary/pasi-abhishek-event-group-photo.jpeg",
    alt: "Pasi Abhishek with fellow event participants",
    width: 1280,
    height: 720,
  },
  {
    src: "/gallary/pasi-abhishek-microphone-presentation.jpeg",
    alt: "Pasi Abhishek presenting with a microphone",
    width: 720,
    height: 1280,
  },
  {
    src: "/gallary/pasi-abhishek-event-attendee-photo.jpeg",
    alt: "Pasi Abhishek at a creative event",
    width: 720,
    height: 1280,
  },
  {
    src: "/gallary/pasi-abhishek-outdoor-portrait.jpeg",
    alt: "Outdoor portrait of Pasi Abhishek",
    width: 1600,
    height: 1600,
  },
  {
    src: "/gallary/pasi-abhishek-professional-headshot.jpeg",
    alt: "Portrait of Pasi Abhishek",
    width: 800,
    height: 801,
  },
  {
    src: "/gallary/pasi-abhishek-creative-event-speaker.jpeg",
    alt: "Pasi Abhishek sharing his work at an event",
    width: 1031,
    height: 1280,
  },
  {
    src: "/gallary/pasi-abhishek-live-event-host.jpeg",
    alt: "Pasi Abhishek speaking at a creative gathering",
    width: 660,
    height: 710,
  },
  {
    src: "/gallary/pasi-abhishek-outdoor-professional-portrait.jpeg",
    alt: "Pasi Abhishek outdoors in Mumbai",
    width: 708,
    height: 877,
  },
  {
    src: "/gallary/pasi-abhishek-public-speaking-stage.jpeg",
    alt: "Pasi Abhishek speaking in front of an audience",
    width: 587,
    height: 301,
  },
  {
    src: "/gallary/pasi-abhishek-interview-photo.jpeg",
    alt: "Pasi Abhishek during an interview",
    width: 1599,
    height: 714,
  },
  {
    src: "/gallary/pasi-abhishek-stage-performance-01.jpeg",
    alt: "Pasi Abhishek performing on stage",
    width: 1594,
    height: 698,
  },
  {
    src: "/gallary/pasi-abhishek-stage-performance-02.jpeg",
    alt: "Pasi Abhishek at a live performance",
    width: 708,
    height: 430,
  },
  {
    src: "/gallary/pasi-abhishek-stage-performance-03.jpeg",
    alt: "Pasi Abhishek speaking at a cultural event",
    width: 709,
    height: 446,
  },
  {
    src: "/gallary/pasi-abhishek-stage-performance-04.jpeg",
    alt: "Pasi Abhishek performing with a microphone",
    width: 330,
    height: 355,
  },
  {
    src: "/gallary/pasi-abhishek-studio-speaking-photo.jpeg",
    alt: "Pasi Abhishek speaking at a studio event",
    width: 714,
    height: 1599,
  },
  {
    src: "/gallary/pasi-abhishek-with-creative-mentor.jpeg",
    alt: "Pasi Abhishek with a fellow creative",
    width: 702,
    height: 426,
  },
  {
    src: "/gallary/pasi-abhishek-black-and-white-portrait.jpeg",
    alt: "Black and white portrait of Pasi Abhishek",
    width: 720,
    height: 1612,
  },
  {
    src: "/gallary/pasi-abhishek-microphone-event-photo.jpeg",
    alt: "Pasi Abhishek speaking into a microphone",
    width: 714,
    height: 1599,
  },
  {
    src: "/gallary/pasi-abhishek-live-speaking-portrait.jpeg",
    alt: "Pasi Abhishek at a live speaking event",
    width: 699,
    height: 865,
  },
  {
    src: "/gallary/pasi-abhishek-event-presentation-photo.jpeg",
    alt: "Pasi Abhishek presenting to an audience",
    width: 709,
    height: 479,
  },
  {
    src: "/gallary/pasi-abhishek-with-event-guest.jpeg",
    alt: "Pasi Abhishek with a guest at an event",
    width: 677,
    height: 509,
  },
  {
    src: "/gallary/pasi-abhishek-community-event-group-photo.jpeg",
    alt: "Pasi Abhishek with a community group at an event",
    width: 1080,
    height: 532,
  },
  {
    src: "/gallary/pasi-abhishek-friends-group-photo.jpeg",
    alt: "Pasi Abhishek with friends",
    width: 704,
    height: 307,
  },
  {
    src: "/gallary/pasi-abhishek-monochrome-headshot.jpeg",
    alt: "Monochrome headshot of Pasi Abhishek",
    width: 708,
    height: 814,
  },
];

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
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "Gallery | Pasi Abhishek (Master Aazam)",
    description: galleryDescription,
    images: ["/twitter-image"],
  },
};

const galleryStructuredData = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Pasi Abhishek Photo Gallery",
  description: galleryDescription,
  url: galleryUrl,
  inLanguage: "en-IN",
  isPartOf: { "@id": websiteId },
  author: {
    "@id": personId,
    "@type": "Person",
    name: "Pasi Abhishek",
    alternateName: "Master Aazam",
    url: siteUrl,
  },
  image: photos.map(({ src, alt }) => ({
    "@type": "ImageObject",
    contentUrl: new URL(src, siteUrl).href,
    name: alt,
    creator: { "@type": "Person", name: "Pasi Abhishek" },
  })),
};

export default function GalleryPage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <ScrollProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(galleryStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteNavbar />

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ScrollReveal>
          <section aria-labelledby="gallery-title" className="py-16 sm:py-24">
            <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Pasi Abhishek · Master Aazam
            </p>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h1
                id="gallery-title"
                className="font-serif text-6xl leading-[0.95] font-normal tracking-[-0.045em] sm:text-8xl"
              >
                The gallery.
              </h1>
              <p className="max-w-md leading-7 text-neutral-600">
                A collection of portraits, performances, conversations, and
                moments with the people who make creative spaces feel alive.
              </p>
            </div>
          </section>
        </ScrollReveal>

        <section
          aria-label="Photo gallery"
          className="columns-2 gap-4 pb-16 sm:gap-5 sm:pb-24 md:columns-3 lg:columns-4"
        >
          {photos.map((photo, index) => (
            <ScrollReveal
              key={photo.src}
              delay={index % 4 * 0.035}
              className="mb-4 break-inside-avoid sm:mb-5"
            >
              <figure className="group overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  priority={index === 0}
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 360px"
                  className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transform-none motion-reduce:transition-none"
                />
              </figure>
            </ScrollReveal>
          ))}
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
