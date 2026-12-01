import Image from "next/image";
import Link from "next/link";
import { ScrollProgress, ScrollReveal } from "@/components/depth";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import { books } from "@/lib/book-data";
import { buildBook, buildOrganization, buildPerson, buildWebsite } from "@/lib/schema";
import { personId, siteName, siteUrl, websiteId } from "@/lib/site-config";

const aboutUrl = `${siteUrl}/about`;
const aboutTitle = "Master Aazam (Pasi Abhishek) — Biography, Books, Poetry & Software Development";
const aboutDescription = "Discover Master Aazam, also known as Pasi Abhishek — a Mumbai-based poet, author, storyteller and software developer. Explore his biography, Hindi poetry books, projects, achievements and creative work.";
const imageUrl = `${siteUrl}/images/profile/pasi-abhishek-master-aazam.jpg`;

const profileLinks = [
  ["LinkedIn", "https://www.linkedin.com/in/pasi-abhishek"],
  ["GitHub", "https://github.com/pasiabhishek"],
  ["About.me", "https://about.me/masteraazam"],
  ["Aazam Ki Vaani", "https://aazamkivaani.blogspot.com/"],
];
const publisherLinks = [
  ["Lekh paperback on Pothi", "https://store.pothi.com/book/master-aazam-lekh-aazam/"],
  ["Lekh ebook on Pothi", "https://store.pothi.com/book/ebook-master-aazam-lekh-aazam/"],
  ["Lekh on Google Play Books", "https://play.google.com/store/books/details/Master_aazam_Lekh_By_Aazam?id=hfuTEQAAQBAJ"],
  ["Raagwaanjyoti on Pothi", "https://store.pothi.com/book/pasi-abhishek-master-aazam-raagwaanjyoti/"],
];
const milestones = [
  ["2024", "Began studying at Ramniranjan Jhunjhunwala College (Autonomous)."],
  ["2024", "Started Aazamira Production World, a creative initiative that is now inactive."],
  ["Nov 2024", "Completed a 30-hour Foundation Course for Yoga and Common Yoga Protocol (2 academic credits)."],
  ["Mar 2025", "Earned certifications in Effective Leadership (HP LIFE) and Sound Design for Filmmaking (Cursa)."],
  ["Apr 2025", "Published the paperback edition of Lekh by Aazam."],
  ["12 May 2025", "Published Raagwaanjyoti: The Light of Melodies."],
  ["Jul 2025", "Received first prize in a poetry writing competition organized by the Cultural Association."],
  ["Dec 2025", "Received first prize for self-composed poetry and creative expression at Ramniranjan Jhunjhunwala College."],
  ["2026", "Developed the ASKY voice-controlled desktop assistant and personal portfolio."],
];
const faqs = [
  ["Who is Master Aazam?", "Master Aazam is the professional name of Pasi Abhishek, a Mumbai-based poet, author, storyteller and software developer."],
  ["What is the real name of Master Aazam?", "His real name is Pasi Abhishek."],
  ["Is Pasi Abhishek the same person as Master Aazam?", "Yes. Pasi Abhishek is the person behind the name Master Aazam."],
  ["Where is Master Aazam based?", "Master Aazam is based in Mumbai, Maharashtra, India."],
  ["What is Master Aazam known for?", "His work includes Hindi poetry, published books, storytelling and software development."],
  ["Is Master Aazam a poet?", "Yes. His literary work is primarily associated with Hindi poetry and storytelling."],
  ["Which books has Master Aazam published?", "His books include Lekh by Aazam and Raagwaanjyoti: The Light of Melodies."],
  ["What is Lekh by Aazam?", "Lekh by Aazam is a 2025 Hindi poetry collection exploring relationships, emotional struggle, social realities, identity and philosophical themes."],
  ["What is Raagwaanjyoti about?", "Raagwaanjyoti follows Ragwan, a street singer whose life changes after music producer Aazam discovers his voice. It is a story about music, ambition, perseverance and self-belief."],
  ["Is Master Aazam a software developer?", "Yes. Master Aazam works in full-stack web development, with a professional direction in web development and software engineering."],
  ["What technologies does he work with?", "His work and technical interests include HTML, CSS, JavaScript, React.js, Next.js, Node.js, Express.js, MongoDB, REST APIs, Git, GitHub, Tailwind CSS and Vite."],
  ["What projects has he developed?", "His projects include his React and Vite portfolio, the ASKY voice-controlled desktop assistant, and a personal music player."],
  ["What is Aazamira Production World?", "Aazamira Production World was Master Aazam’s creative initiative focused on storytelling, literature and digital media. It is no longer actively operating."],
  ["What awards has Master Aazam received?", "He received first prize in a poetry writing competition in July 2025 and first prize for self-composed poetry at Ramniranjan Jhunjhunwala College in December 2025."],
  ["Where can readers find his books?", "Lekh by Aazam and Raagwaanjyoti: The Light of Melodies each have a dedicated page on this official website."],
  ["Where can people follow his work?", "Explore the links to Master Aazam’s professional profiles and writing at the end of this page."],
];

const aboutStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    buildPerson(), buildOrganization(), buildWebsite(),
    {
      "@type": "ProfilePage", "@id": `${aboutUrl}#profile`, url: aboutUrl,
      name: aboutTitle, description: aboutDescription, isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId }, primaryImageOfPage: { "@id": imageUrl }, inLanguage: "en-IN",
    },
    { "@type": "BreadcrumbList", "@id": `${aboutUrl}#breadcrumbs`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "About Master Aazam", item: aboutUrl },
    ] },
    ...books.map(buildBook),
  ],
};

export const metadata = {
  title: { absolute: aboutTitle }, description: aboutDescription,
  alternates: { canonical: aboutUrl },
  openGraph: { type: "profile", locale: "en_IN", url: aboutUrl, siteName, title: aboutTitle, description: aboutDescription,
    images: [{ url: imageUrl, width: 400, height: 400, alt: "Portrait of Master Aazam (Pasi Abhishek)" }] },
  twitter: { card: "summary_large_image", site: "@masteraazam", creator: "@masteraazam", title: aboutTitle, description: aboutDescription,
    images: [{ url: imageUrl, width: 400, height: 400, alt: "Portrait of Master Aazam (Pasi Abhishek)" }] },
};

function SectionHeading({ eyebrow, title, id }) {
  return <header className="mb-9 max-w-3xl"><p className="mb-4 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">{eyebrow}</p><h2 id={id} className="font-serif text-4xl leading-[1.05] font-normal tracking-[-0.04em] sm:text-6xl">{title}</h2></header>;
}

function ExternalLinks({ links }) {
  return <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">{links.map(([label, url]) => <li key={url}><a className="underline decoration-black/30 underline-offset-4 hover:decoration-black" href={url} target="_blank" rel="noreferrer">{label}<span aria-hidden="true"> ↗</span></a></li>)}</ul>;
}

export default function AboutPage() {
  return <>
    <ScrollProgress /><SiteNavbar />
    <main id="main-content" tabIndex="-1" className="min-h-screen w-full min-w-0 bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutStructuredData).replace(/</g, "\\u003c") }} />
      <article className="mx-auto w-full min-w-0 max-w-6xl px-6 sm:px-10">
        {/* Existing introduction/hero composition retained; copy is clarified against the supplied facts. */}
        <ScrollReveal><section aria-labelledby="about-title" className="grid min-w-0 gap-12 pt-24 pb-16 sm:pt-28 sm:pb-24 md:grid-cols-[minmax(0,1.15fr)_minmax(250px,0.65fr)] md:items-center md:gap-16">
          <div className="min-w-0"><p className="mb-6 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">A little about the person behind the work</p>
            <h1 id="about-title" className="max-w-3xl font-serif text-5xl leading-[0.98] font-normal tracking-[-0.045em] sm:text-7xl lg:text-8xl">Master Aazam<span className="block text-3xl sm:text-4xl">(Pasi Abhishek)</span></h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">I’m Pasi Abhishek, known professionally as Master Aazam. Based in Mumbai, I write Hindi poetry and stories, publish books, and build software. This is my official website and the central home for my biography, writing, projects and creative work.</p>
            <p className="mt-6 font-serif text-2xl italic text-neutral-800 sm:text-3xl">Where Code Meets Creativity.</p>
            <p className="mt-4 text-sm tracking-wide text-neutral-500">Software development · Hindi poetry · Writing · Storytelling</p>
          </div>
          <figure className="w-full min-w-0 max-w-full sm:max-w-sm md:justify-self-end"><div className="relative aspect-[4/5] overflow-hidden border border-black/10 bg-neutral-200"><Image src="/images/profile/pasi-abhishek-master-aazam.jpg" alt="Portrait of Pasi Abhishek, known as Master Aazam" fill preload sizes="(max-width: 768px) 85vw, 32vw" className="object-cover grayscale" /></div><figcaption className="mt-3 text-xs text-neutral-500">Portrait of Pasi Abhishek, known as Master Aazam.</figcaption></figure>
        </section></ScrollReveal>

        <nav aria-label="About page sections" className="flex gap-7 overflow-x-auto border-y border-black/15 py-4 text-[0.68rem] font-semibold tracking-[0.12em] text-neutral-500 uppercase">
          {[["Profile", "#profile"], ["Education", "#education"], ["Books", "#books"], ["Technology", "#technology"], ["Projects", "#projects"], ["Milestones", "#timeline"], ["FAQ", "#faq"]].map(([label, href]) => <a key={href} href={href} className="link-underline shrink-0 transition-colors hover:text-neutral-950">{label}</a>)}
        </nav>

        <ScrollReveal><section id="profile" aria-labelledby="profile-title" className="border-t border-black/15 py-14 sm:py-20"><div className="grid gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16"><div><p className="mb-4 text-[0.68rem] font-semibold tracking-[0.2em] text-neutral-500 uppercase">At a glance</p><h2 id="profile-title" className="font-serif text-4xl tracking-[-0.04em] sm:text-5xl">About Master Aazam</h2></div>
          <dl className="grid gap-x-8 sm:grid-cols-2">{[["Name", "Master Aazam"], ["Also known as", "Pasi Abhishek"], ["Based in", "Mumbai, Maharashtra, India"], ["Fields", "Literature, Hindi poetry, storytelling, creative expression, software development"], ["Work", "Hindi poetry, published books, storytelling and web development"], ["Languages", "Hindi and English"], ["Professional direction", "Web development and software engineering"]].map(([key, value]) => <div key={key} className="border-t border-black/15 py-4"><dt className="text-xs font-semibold tracking-[0.12em] text-neutral-500 uppercase">{key}</dt><dd className="mt-2 leading-7 text-neutral-800">{value}</dd></div>)}</dl></div></section></ScrollReveal>

        <ScrollReveal><section id="education" aria-labelledby="education-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Education and background" title="Learning in Mumbai" id="education-title" /><div className="grid gap-8 md:grid-cols-2"><div><p className="leading-8 text-neutral-700">I study at Ramniranjan Jhunjhunwala College (Autonomous), with an education period of 2024–2028. Alongside my studies, I take part in the National Service Scheme (NSS), drama and poetry writing.</p></div><div className="border-l border-black/20 pl-6"><p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">Languages</p><p className="mt-3 font-serif text-3xl">Hindi <span className="text-neutral-400">/</span> English</p></div></div></section></ScrollReveal>

        <ScrollReveal><section id="name" aria-labelledby="name-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="The name" title="Master Aazam and Pasi Abhishek" id="name-title" /><div className="grid gap-10 md:grid-cols-[1fr_1fr]"><p className="max-w-2xl leading-8 text-neutral-700">I publish and share my creative work as Master Aazam. Pasi Abhishek is my name. The two names refer to me and the work presented on this official website.</p><blockquote className="border-l border-black/30 pl-6 font-serif text-2xl italic leading-snug text-neutral-800">“Visionary Mind. Creative Soul. Relentless Ambition.”<footer className="mt-4 font-sans text-xs not-italic tracking-wide text-neutral-500">Personal motto</footer></blockquote></div></section></ScrollReveal>

        <ScrollReveal><section id="writing" aria-labelledby="writing-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Literary practice" title="Hindi poetry, stories and reflection" id="writing-title" /><div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]"><p className="leading-8 text-neutral-700">My literary work is primarily Hindi poetry and storytelling. I write about love and relationships, heartbreak and betrayal, emotional struggle, social realities and injustice, identity and self-reflection, spiritual and philosophical thought, and the pursuit of dreams.</p><aside className="border-t border-black/20 pt-5"><p className="text-xs font-semibold tracking-[0.12em] text-neutral-500 uppercase">Recurring subjects</p><p className="mt-4 leading-8 text-neutral-700">Relationships · emotional life · society · identity · philosophy · ambition</p></aside></div></section></ScrollReveal>

        <ScrollReveal><section id="books" aria-labelledby="books-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Published books" title="Two works in different forms" id="books-title" /><div className="grid gap-12 lg:grid-cols-2">
          <article className="border-t-2 border-black pt-5"><p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">Hindi poetry · 2025</p><h3 className="mt-5 font-serif text-4xl sm:text-5xl">Lekh by Aazam <span lang="hi">(लेख)</span></h3><p className="mt-5 leading-7 text-neutral-700">A Hindi poetry collection about love, betrayal, pain, injustice, identity, rebellion, spirituality and philosophical reflection. Poems include “तुमने रावण बना दिया,” “दास्तां ए मुफ़लिस” and “तुझे इतिहास लिखना है.”</p><dl className="mt-5 grid grid-cols-2 gap-3 border-y border-black/15 py-4 text-sm"><div><dt className="text-neutral-500">Author</dt><dd>Master Aazam (Pasi Abhishek)</dd></div><div><dt className="text-neutral-500">Publisher</dt><dd>Master Aazam</dd></div><div><dt className="text-neutral-500">Format</dt><dd>Paperback, perfect binding</dd></div><div><dt className="text-neutral-500">Edition details</dt><dd>108 pages · 5 × 8 in · black and white</dd></div><div><dt className="text-neutral-500">ISBN</dt><dd>9789357868938</dd></div><div><dt className="text-neutral-500">Language</dt><dd>Hindi</dd></div></dl><Link className="mt-5 inline-block text-sm font-semibold underline underline-offset-4" href="/books/lekh-by-aazam">Read the Lekh by Aazam book page ↗</Link><ExternalLinks links={publisherLinks.slice(0, 3)} /></article>
          <article className="border-t border-black/30 pt-5"><p className="text-[0.68rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">Poetry · 2025</p><h3 className="mt-5 font-serif text-4xl sm:text-5xl">Raagwaanjyoti <span className="block text-2xl italic text-neutral-600">The Light of Melodies</span></h3><p className="mt-5 leading-7 text-neutral-700">My story follows Ragwan, a young street singer hoping to be heard. Music producer Aazam discovers his voice and helps him seek opportunities in music. The story touches on ambition, emotional challenges, love, friendship, perseverance and self-belief. It combines a poetic classification with a narrative about a singer and music producer.</p><dl className="mt-5 grid grid-cols-2 gap-3 border-y border-black/15 py-4 text-sm"><div><dt className="text-neutral-500">Author / publisher</dt><dd>Master Aazam (Pasi Abhishek)</dd></div><div><dt className="text-neutral-500">Publication</dt><dd>2025 · 12 May</dd></div><div><dt className="text-neutral-500">Format</dt><dd>Paperback, perfect binding</dd></div><div><dt className="text-neutral-500">Edition details</dt><dd>66 pages · 5 × 8 in · black and white</dd></div><div><dt className="text-neutral-500">Language</dt><dd>Hindi</dd></div><div><dt className="text-neutral-500">ISBN</dt><dd>Not assigned in the available book details</dd></div></dl><Link className="mt-5 inline-block text-sm font-semibold underline underline-offset-4" href="/books/raagwaanjyoti">Read the Raagwaanjyoti book page ↗</Link><ExternalLinks links={publisherLinks.slice(3)} /></article>
        </div></section></ScrollReveal>

        <ScrollReveal><section id="technology" aria-labelledby="technology-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Technology and software" title="Building with the web" id="technology-title" /><div className="grid gap-8 md:grid-cols-[1fr_0.8fr]"><div><p className="leading-8 text-neutral-700">I work as a Full Stack Web Developer, with a professional direction in web development and software engineering. My technology work connects interface design with application logic, APIs and the tools used to build and maintain web projects.</p><p className="mt-5 leading-8 text-neutral-600">My portfolio is built with React.js, Vite, JavaScript, GSAP, Lenis, CSS and EmailJS, and brings together books, poetry, music, reels, podcasts and creative work.</p></div><ul className="flex flex-wrap content-start gap-2">{["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git", "GitHub", "Tailwind CSS", "Vite"].map((item) => <li key={item} className="border border-black/15 px-3 py-2 text-sm text-neutral-700">{item}</li>)}</ul></div></section></ScrollReveal>

        <ScrollReveal><section id="projects" aria-labelledby="projects-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Selected projects" title="Ideas made into working projects" id="projects-title" /><div className="grid gap-x-10 lg:grid-cols-3">{[
          ["Master Aazam portfolio", "A personal creative portfolio built with React.js, Vite, JavaScript, GSAP, Lenis, CSS and EmailJS. It brings books, poetry, music, reels, podcasts and other creative work together.", "https://github.com/pasiabhishek/masteraazam"],
          ["ASKY", "A Python voice-controlled desktop assistant developed in September 2026. It converts speech to text, executes commands and responds with synthesized speech using SpeechRecognition, pyttsx3 and Wikipedia API.", "https://www.linkedin.com/in/pasi-abhishek"],
          ["Personal Music Player", "A web-based music player made with HTML, CSS and JavaScript, with play, pause, next, previous and playlist functions. This is a personal project.", "https://aazamkivaani.blogspot.com/"],
        ].map(([name, description, href]) => <article key={name} className="border-t border-black/20 py-5"><h3 className="font-serif text-2xl">{name}</h3><p className="mt-4 leading-7 text-neutral-600">{description}</p><a className="mt-4 inline-block text-sm underline underline-offset-4" href={href} target="_blank" rel="noreferrer">Visit project details ↗</a></article>)}</div><p className="mt-4"><Link className="text-sm font-semibold underline underline-offset-4" href="/projects">Explore the projects page ↗</Link></p></section></ScrollReveal>

        <ScrollReveal><section id="mediums" aria-labelledby="mediums-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Music, filmmaking and media" title="Stories across different mediums" id="mediums-title" /><div className="grid gap-8 md:grid-cols-2"><p className="leading-8 text-neutral-700">Alongside poetry and writing, I explore music, filmmaking, lyric writing, creative production, visual storytelling and digital media. Desi Monkey is one of my music video projects, alongside other music-related creative work.</p><p className="leading-8 text-neutral-600">These mediums share an interest in how stories carry emotion: through a line of poetry, a sound, a moving image or a digital experience.</p></div></section></ScrollReveal>

        <ScrollReveal><section id="aazamira" aria-labelledby="aazamira-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="A previous creative chapter" title="Aazamira Production World" id="aazamira-title" /><div className="grid gap-8 md:grid-cols-2"><p className="leading-8 text-neutral-700">I started Aazamira Production World in Mumbai in 2024 as a creative initiative around storytelling, literature, filmmaking, video production and visual narratives.</p><div><p className="leading-8 text-neutral-600">The initiative is no longer actively operating. It remains an earlier chapter in my creative development.</p><Link className="mt-5 inline-block text-sm underline underline-offset-4" href="/aazamira">Read about Aazamira on this website ↗</Link></div></div></section></ScrollReveal>

        <ScrollReveal><section id="recognition" aria-labelledby="recognition-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Recognition and learning" title="Awards and certifications" id="recognition-title" /><div className="grid gap-10 md:grid-cols-2"><div><h3 className="font-serif text-2xl">Awards</h3><ul className="mt-4 space-y-4">{[["December 2025", "First Prize — Self-Composed Poetry, Ramniranjan Jhunjhunwala College (Autonomous)."], ["July 2025", "First Prize — Poetry Writing Competition organized by the Cultural Association."]].map(([date, text]) => <li key={date} className="border-t border-black/15 pt-4"><p className="text-xs font-semibold tracking-wide text-neutral-500 uppercase">{date}</p><p className="mt-2 leading-7">{text}</p></li>)}</ul></div><div><h3 className="font-serif text-2xl">Certifications and course</h3><ul className="mt-4 space-y-4">{[["Effective Leadership", "HP LIFE · March 2025 · Credential ID: 338db455-2090-429c-9fa8-df105b807f74"], ["Sound Design for Filmmaking", "Cursa · March 2025 · Credential ID: u5243905"], ["Foundation Course for Yoga and Common Yoga Protocol", "30 hours · November 2024 · 2 academic credits · academic period 2024–25"]].map(([name, detail]) => <li key={name} className="border-t border-black/15 pt-4"><p className="font-medium">{name}</p><p className="mt-2 text-sm leading-6 text-neutral-600">{detail}</p></li>)}</ul><p className="mt-4 text-xs text-neutral-500">These courses and certifications are not professional degrees.</p></div></div></section></ScrollReveal>

        <ScrollReveal><section id="timeline" aria-labelledby="timeline-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Selected milestones" title="A timeline of work and learning" id="timeline-title" /><ol className="grid gap-x-8 sm:grid-cols-2">{milestones.map(([date, detail]) => <li key={`${date}-${detail}`} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-black/15 py-4"><time className="text-sm font-semibold text-neutral-500">{date}</time><p className="leading-7 text-neutral-700">{detail}</p></li>)}</ol><p className="mt-4 text-xs text-neutral-500">A few dated moments from my education, writing and projects.</p></section></ScrollReveal>

        <ScrollReveal><section id="profiles" aria-labelledby="profiles-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="More from my work" title="Find me online" id="profiles-title" /><p className="max-w-2xl leading-8 text-neutral-600">This website is the main home for my biography and work. You can also find my professional activity, code and writing through these profiles.</p><ExternalLinks links={profileLinks} /></section></ScrollReveal>

        <ScrollReveal><section id="faq" aria-labelledby="faq-title" className="border-t border-black/15 py-16 sm:py-24"><SectionHeading eyebrow="Frequently asked questions" title="Quick answers about Master Aazam" id="faq-title" /><dl className="grid gap-x-12 sm:grid-cols-2">{faqs.map(([question, answer]) => <div key={question} className="border-t border-black/15 py-5"><dt className="font-serif text-xl">{question}</dt><dd className="mt-3 leading-7 text-neutral-600">{answer}</dd></div>)}</dl></section></ScrollReveal>

        <ScrollReveal><section className="border-t border-black/15 py-16 sm:py-24" aria-label="Creative philosophy"><p className="max-w-4xl font-serif text-3xl leading-tight tracking-[-0.03em] text-neutral-900 sm:text-5xl">Technology can give an idea structure. Literature can give a feeling language. Storytelling brings both into contact with human experience.</p><p className="mt-8 font-serif text-lg italic text-neutral-600">— Master Aazam</p><Link href="mailto:pasiabhishek.aazam@gmail.com" className="mt-6 inline-flex min-h-11 items-center border-b border-black pb-1 text-sm font-semibold">Get in touch ↗</Link></section></ScrollReveal>
      </article>
    </main><SiteFooter />
  </>;
}
