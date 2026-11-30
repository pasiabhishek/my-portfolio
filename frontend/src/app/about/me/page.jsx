import Image from "next/image";
import Link from "next/link";
import profileImage from "@/assets/images/profileImage.jpg";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import { skillTags } from "@/components/portfolio/skills-data";
import { siteName, siteUrl } from "@/lib/site-config";

const aboutUrl = `${siteUrl}/about/me`;
const aboutTitle = "About Master Aazam | Pasi Abhishek";
const aboutDescription =
  "Meet Pasi Abhishek, known as Master Aazam and sharing creative work as Aazamira — a Mumbai-born software developer, poet, writer, and storyteller.";
const personId = `${siteUrl}/#person`;
const imageUrl = new URL(profileImage.src, siteUrl).href;

const masterLetters = [
  ["M", "Man"],
  ["A", "All"],
  ["S", "Special"],
  ["T", "Techniques"],
  ["E", "Exploring"],
  ["R", "Reality"],
];

const aboutStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Pasi Abhishek",
      alternateName: ["Master Aazam", "Aazamira"],
      url: siteUrl,
      image: imageUrl,
      description:
        "Pasi Abhishek, known creatively as Master Aazam, is a Mumbai-born software developer, poet, writer, and storyteller.",
      jobTitle: [
        "Software Developer",
        "Poet",
        "Writer",
        "Storyteller",
        "Creative Artist",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      knowsAbout: ["React", "Next.js", "JavaScript", "Tailwind CSS", ...skillTags],
      sameAs: [
        "https://www.linkedin.com/in/pasi-abhishek/",
        "https://www.instagram.com/masteraazam/",
        "https://x.com/masteraazam",
        "https://github.com/pasiabhishek",
      ],
    },
    {
      "@type": "AboutPage",
      "@id": `${aboutUrl}#about`,
      url: aboutUrl,
      name: aboutTitle,
      description: aboutDescription,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": personId },
      inLanguage: "en-IN",
    },
  ],
};

export const metadata = {
  title: "About Master Aazam",
  description: aboutDescription,
  alternates: {
    canonical: aboutUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: aboutUrl,
    siteName,
    title: aboutTitle,
    description: aboutDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Pasi Abhishek, known as Master Aazam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: aboutTitle,
    description: aboutDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: "Pasi Abhishek, known as Master Aazam",
      },
    ],
  },
};

export default function AboutMePage() {
  return (
    <>
      <ScrollProgress />
      <header className="bg-[#050505] text-white">
        <nav
          aria-label="About page navigation"
          className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-10"
        >
          <Link href="/" className="font-serif text-xl">
            Pasi Abhishek
          </Link>
          <div className="flex items-center gap-5 text-sm text-white/75">
            <Link href="/#work" className="hover:text-white">
              Work
            </Link>
            <Link href="/#contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </nav>
      </header>

      <main className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(aboutStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <article className="mx-auto max-w-6xl px-6 sm:px-10">
          <ScrollReveal>
            <section
              aria-labelledby="about-title"
              className="grid gap-12 py-16 sm:py-24 md:grid-cols-[minmax(0,1.15fr)_minmax(250px,0.65fr)] md:items-center md:gap-16"
            >
              <div>
                <p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                  A little about the person behind the work
                </p>
                <h1
                  id="about-title"
                  className="max-w-3xl font-serif text-5xl leading-[0.98] font-normal tracking-[-0.045em] sm:text-7xl lg:text-8xl"
                >
                  Not just what I make.
                  <br />
                  But what makes me.
                </h1>
                <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
                  I’m Pasi Abhishek, known creatively as Master Aazam. I also
                  share creative work as Aazamira. Born in Mumbai, I move between
                  two worlds that continually shape one another: software
                  engineering and creative expression. One teaches me to build
                  with logic; the other reminds me to create with feeling.
                </p>
                <p className="mt-6 font-serif text-2xl italic text-neutral-800 sm:text-3xl">
                  Where Code Meets Creativity.
                </p>
                <p className="mt-4 text-sm tracking-wide text-neutral-500">
                  Software developer · Poet · Writer · Storyteller
                </p>
              </div>

              <figure className="w-full max-w-sm md:justify-self-end">
                <div className="relative aspect-[4/5] overflow-hidden border border-black/10 bg-neutral-200">
                  <Image
                    src={profileImage}
                    alt="Portrait of Pasi Abhishek, known creatively as Master Aazam"
                    fill
                    priority
                    sizes="(max-width: 768px) 85vw, 32vw"
                    className="object-cover grayscale"
                  />
                </div>
                <figcaption className="mt-3 flex justify-between gap-4 text-xs text-neutral-500">
                  <span>Pasi Abhishek</span>
                  <span>Mumbai, India</span>
                </figcaption>
              </figure>
            </section>
          </ScrollReveal>

          <nav
            aria-label="About page sections"
            className="flex gap-7 overflow-x-auto border-y border-black/15 py-4 text-[0.68rem] font-semibold tracking-[0.12em] text-neutral-500 uppercase"
          >
            {[
              ["The name", "#name"],
              ["The beginning", "#beginning"],
              ["Writing", "#writing"],
              ["Code", "#code"],
              ["Other mediums", "#mediums"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="shrink-0 transition-colors hover:text-neutral-950"
              >
                {label}
              </a>
            ))}
          </nav>

          <ScrollReveal delay={0.04}>
            <section
              id="name"
              aria-labelledby="name-title"
              className="border-t border-black/15 py-16 sm:py-24"
            >
              <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
                <div>
                  <p className="mb-5 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                    The name
                  </p>
                  <h2
                    id="name-title"
                    className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-6xl"
                  >
                    A name with a point of view.
                  </h2>
                </div>
                <div>
                  <p className="max-w-2xl leading-8 text-neutral-600">
                    MASTER is my personal expansion: Man with All Special
                    Techniques Exploring Reality. It reflects a desire to keep
                    learning, experimenting, and looking beyond the obvious.
                  </p>
                  <ol className="mt-8 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
                    {masterLetters.map(([letter, word]) => (
                      <li
                        key={letter}
                        className="flex items-baseline gap-3 border-t border-black/15 py-4"
                      >
                        <span
                          aria-hidden="true"
                          className="font-serif text-4xl text-neutral-500"
                        >
                          {letter}
                        </span>
                        <span className="text-sm font-semibold tracking-[0.1em] text-neutral-700 uppercase">
                          {word}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-8 border-l border-black/30 pl-5 sm:pl-7">
                    <p className="mb-2 text-[0.68rem] font-semibold tracking-[0.18em] text-neutral-500 uppercase">
                      Aazamtic
                    </p>
                    <p className="max-w-2xl leading-8 text-neutral-600">
                      For me, being Aazamtic means carrying the qualities that
                      push a person towards their greatest self: curiosity,
                      individuality, experimentation, discipline, and the courage
                      to explore reality from their own perspective.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section
              id="beginning"
              aria-labelledby="beginning-title"
              className="border-t border-black/15 py-16 sm:py-24"
            >
              <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
                <div>
                  <p className="mb-5 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                    The beginning
                  </p>
                  <h2
                    id="beginning-title"
                    className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-6xl"
                  >
                    Mumbai. The beginning, not the boundary.
                  </h2>
                  <div className="mt-6 max-w-lg space-y-5 leading-8 text-neutral-600">
                    <p>
                      I was born in Mumbai, India, and raised in a lower-middle-class
                      family. Those early years shaped my perspective and taught me
                      to stay curious, work steadily, and look for possibilities in
                      the world around me.
                    </p>
                    <p>
                      At school, I ranked first each year and received the Student
                      of the Year recognition twice. I also appeared on scholarship
                      merit lists in Classes 5 and 8. These experiences became part
                      of my story, but they were only the beginning of a broader
                      interest in technology, writing, and creative work.
                    </p>
                  </div>
                </div>
                <div className="border-t border-black/15 pt-5">
                  <p className="leading-8 text-neutral-700">
                    My background brings together a Mumbai upbringing, a strong
                    academic foundation, and a lasting drive to learn. Today, that
                    drive informs my work as a software developer and my creative
                    practice as a poet, writer, and storyteller.
                  </p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section
              id="writing"
              aria-labelledby="writing-title"
              className="border-t border-black/15 py-16 sm:py-24"
            >
              <p className="mb-5 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                The literary practice
              </p>
              <h2
                id="writing-title"
                className="max-w-3xl font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-6xl"
              >
                Some thoughts refuse to stay unspoken.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-neutral-600">
                Poetry, writing, and storytelling give me a way to follow a
                thought until it finds its own shape. Two works hold different
                places in that practice.
              </p>
              <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
                <article className="border-t-2 border-black pt-5">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                    Original poetry collection
                  </p>
                  <h3 className="mt-8 font-serif text-5xl leading-none font-normal tracking-[-0.04em] sm:text-6xl">
                    Lekh
                    <span className="mt-2 block text-2xl italic text-neutral-600 sm:text-3xl">
                      by Aazam
                    </span>
                  </h3>
                  <p className="mt-6 max-w-lg leading-7 text-neutral-600">
                    An original poetry collection by Master Aazam, bringing
                    together his own literary expressions.
                  </p>
                  <p className="mt-4 text-xs tracking-[0.12em] text-neutral-500 uppercase">
                    Paperback
                  </p>
                </article>
                <article className="border-t border-black/30 pt-5 md:border-l md:border-t-0 md:pl-10">
                  <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
                    Mahakavya · महाकाव्य
                  </p>
                  <h3 className="mt-8 max-w-lg font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-5xl">
                    Raagwaanjyoti
                    <span className="mt-2 block text-2xl italic text-neutral-600 sm:text-3xl">
                      The Light of Melodies
                    </span>
                  </h3>
                  <p className="mt-6 max-w-lg leading-7 text-neutral-600">
                    An epic literary work in the Mahakavya form, distinct from
                    Lekh’s original poetry collection.
                  </p>
                </article>
              </div>
              <Link
                href="/#work"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 underline decoration-black/30 underline-offset-4 hover:decoration-black"
              >
                See books and projects
                <span aria-hidden="true">↗</span>
              </Link>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section
              id="code"
              aria-labelledby="code-title"
              className="border-t border-black/15 py-16 sm:py-24"
            >
              <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
                <div>
                  <p className="mb-5 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                    The other language
                  </p>
                  <h2
                    id="code-title"
                    className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-6xl"
                  >
                    I write in words. I also write in code.
                  </h2>
                </div>
                <div>
                  <p className="leading-8 text-neutral-600">
                    Software development is a serious part of how I make
                    things. I work across frontend and full-stack web
                    development, using React, Next.js, and JavaScript to shape
                    responsive interfaces and useful web experiences. I care
                    about how a product works—and how it feels to use.
                  </p>
                  <p className="mt-5 leading-8 text-neutral-600">
                    I’m pursuing a B.Sc. in Information Technology at
                    Ramniranjan Jhunjhunwala College. During a web development
                    internship with InAmigos Foundation, I built responsive
                    websites and frontend interfaces with HTML, CSS, and
                    JavaScript.
                  </p>
                  <blockquote className="mt-8 border-l border-black/30 pl-5 font-serif text-2xl leading-snug text-neutral-800 sm:pl-7 sm:text-3xl">
                    Code gives structure to an idea. Writing gives language to a
                    feeling. Both begin with curiosity and the desire to make
                    something meaningful.
                  </blockquote>
                  <Link
                    href="/#work"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 underline decoration-black/30 underline-offset-4 hover:decoration-black"
                  >
                    Explore selected projects
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <section
              id="mediums"
              aria-labelledby="mediums-title"
              className="border-t border-black/15 py-16 sm:py-24"
            >
              <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
                <div>
                  <p className="mb-5 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">
                    Beyond the screen
                  </p>
                  <h2
                    id="mediums-title"
                    className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-6xl"
                  >
                    Different mediums. One instinct to create.
                  </h2>
                </div>
                <p className="max-w-2xl leading-8 text-neutral-600">
                  My creative practice has also touched songwriting and
                  music-related work, storytelling, filmmaking, creative
                  production, and poetry performances in open-mic spaces. The
                  medium changes; the instinct to notice, shape, and share an
                  idea stays with me.
                </p>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.04}>
            <footer className="border-t border-black/15 py-16 sm:py-24">
              <p className="max-w-4xl font-serif text-3xl leading-tight font-normal tracking-[-0.03em] text-neutral-900 sm:text-5xl">
                I’m still learning, still building, and still finding new ways to
                tell a story. Some of those stories take shape in code. Others
                find their way onto a page. All of them begin with the same
                question: what else is possible?
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                <p className="font-serif text-lg italic text-neutral-600">
                  — Master Aazam
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex min-h-11 items-center gap-2 border-b border-black pb-1 text-sm font-semibold text-neutral-900"
                >
                  Get in touch
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </footer>
          </ScrollReveal>
        </article>
      </main>
    </>
  );
}
