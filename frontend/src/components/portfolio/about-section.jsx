import Link from "next/link";
import SectionHeading from "@/components/portfolio/section-heading";
import { DepthSurface, ProfileCard } from "@/components/depth";

export default function AboutSection() {
  return (
    <section id="about" className="about-section scroll-mt-12 py-24 sm:py-32">
      <SectionHeading eyebrow="About">
        <div className="grid min-w-0 gap-10 xl:grid-cols-[1.2fr_0.8fr] xl:gap-20">
          <DepthSurface className="about-depth-surface">
            <div>
              <h2 className="max-w-2xl font-serif text-5xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-7xl">
                Technology, shaped by story.
              </h2>
              <p className="mt-7 max-w-2xl leading-8 text-neutral-600">
                I’m Pasi Abhishek, though most people know me as Master Aazam.
                I’m also the founder of Aazamira. I work across software
                development and creative storytelling, bringing together
                technology, digital experiences, music, poetry, and film. I enjoy
                building responsive, user-friendly websites and creating work
                that connects technology with media.
              </p>
              <p className="mt-5 max-w-2xl leading-8 text-neutral-600">
                I’m pursuing a B.Sc. in Information Technology at Ramniranjan
                Jhunjhunwala College and have worked on frontend interfaces during
                a web development internship with InAmigos Foundation.
              </p>
              <Link
                href="/about"
                className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 underline decoration-black/30 underline-offset-4 hover:decoration-black"
              >
                Read more about me
                <span aria-hidden="true" className="link-arrow">↗</span>
              </Link>
            </div>
          </DepthSurface>
          <ProfileCard
            name="Pasi Abhishek"
            role="Software Engineer · Full-Stack Developer · Author"
            handle="masteraazam"
            bio="Bringing software development and creative storytelling together."
            followHref="https://www.linkedin.com/in/pasi-abhishek/"
          />
        </div>
      </SectionHeading>
    </section>
  );
}
