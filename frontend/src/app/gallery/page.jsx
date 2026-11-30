import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import CurrentYear from "@/components/current-year";
import { siteName, siteUrl } from "@/lib/site-config";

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
  title: "Gallery | Pasi Abhishek",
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

const galleryStructuredData = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  name: "Pasi Abhishek Photo Gallery",
  description: galleryDescription,
  url: galleryUrl,
  inLanguage: "en-IN",
  author: {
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
    <main className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(galleryStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <header className="bg-[#050505] text-white">
        <nav
          aria-label="Gallery page navigation"
          className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-10"
        >
          <Link href="/" className="font-serif text-xl">
            Pasi Abhishek
          </Link>
          <div className="flex items-center gap-5 text-sm text-white/75">
            <Link href="/about/me" className="hover:text-white">
              About
            </Link>
            <Link href="/#contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </nav>
      </header>

      <div className="mx-auto max-w-6xl px-6 sm:px-10">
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

        <section
          aria-label="Photo gallery"
          className="columns-2 gap-4 pb-16 sm:gap-5 sm:pb-24 md:columns-3 lg:columns-4"
        >
          {photos.map((photo, index) => (
            <figure
              key={photo.src}
              className="group mb-4 break-inside-avoid overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md sm:mb-5"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                priority={index < 3}
                sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 360px"
                className="block h-auto w-full transition duration-500 ease-out group-hover:scale-[1.015]"
              />
            </figure>
          ))}
        </section>
      </div>

      <footer className="bg-[#050505] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:px-10 md:grid-cols-[1.3fr_1fr_1fr] md:py-16">
          <div>
            <Link href="/" className="font-serif text-2xl">
              Pasi Abhishek
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">
              Software, stories, and creative work by Pasi Abhishek, also known
              as Master Aazam.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white">Home</Link>
              </li>
              <li>
                <Link href="/about/me" className="hover:text-white">About</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white">Gallery</Link>
              </li>
              <li>
                <Link href="/#work" className="hover:text-white">Work</Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-white/45 uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a href="mailto:pasiabhishek.aazam@gmail.com" className="hover:text-white">
                  Email
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/pasi-abhishek/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/masteraazam/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/pasiabhishek"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <p className="border-t border-white/15 pt-5 text-xs text-white/45 md:col-span-3">
            © <Suspense fallback=""><CurrentYear /></Suspense> Pasi Abhishek · Mumbai, India
          </p>
        </div>
      </footer>
    </main>
  );
}
