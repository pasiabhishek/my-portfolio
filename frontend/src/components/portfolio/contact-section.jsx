import { DepthSurface, TagCloud3D } from "@/components/depth";
import { skillTags } from "@/components/portfolio/skills-data";

const socialLinks = [
  ["LinkedIn", "https://www.linkedin.com/in/pasi-abhishek"],
  ["Instagram", "https://www.instagram.com/masteraazam/"],
  ["Twitter / X", "https://x.com/masteraazam"],
  ["GitHub", "https://github.com/pasiabhishek"],
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-12 border-t border-black/10 py-16 sm:py-20"
    >
      <p className="mb-5 font-serif text-base text-neutral-500 italic">A note</p>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-12">
        <div>
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-6xl">
            For conversations about software, stories, and creative work.
          </h2>
          <p className="mt-3 text-neutral-600">Mumbai, Maharashtra, India</p>
          <DepthSurface className="mt-6 inline-block">
            <a
              className="text-lg text-neutral-800 underline-offset-4 hover:underline"
              href="mailto:pasiabhishek.aazam@gmail.com"
            >
              pasiabhishek.aazam@gmail.com
            </a>
          </DepthSurface>
        </div>
        <TagCloud3D
          size={340}
          tags={[
            "React",
            "Tailwind",
            ...skillTags,
            { label: "Projects", href: "/projects" },
          ]}
        />
      </div>
      <nav
        aria-label="Social links"
        className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-neutral-600"
      >
        {socialLinks.map(([label, href]) => (
          <DepthSurface key={label}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group hover:text-black"
            >
              {label} <span aria-hidden="true" className="link-arrow">↗</span>
            </a>
          </DepthSurface>
        ))}
      </nav>
      <p className="mt-16 text-xs text-neutral-500">Pasi Abhishek · Mumbai</p>
    </section>
  );
}
