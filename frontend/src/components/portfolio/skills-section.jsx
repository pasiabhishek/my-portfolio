import SectionHeading from "@/components/portfolio/section-heading";
import { DepthSurface, Marquee } from "@/components/depth";
import { skillRows } from "@/components/portfolio/skills-data";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-12 border-t border-black/10 py-20 sm:py-24"
    >
      <SectionHeading eyebrow="Skills & interests">
        <h2 className="max-w-2xl font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-5xl">
          The tools I use, and the ideas that move me.
        </h2>
      </SectionHeading>
      <div className="mt-9 space-y-3">
        {skillRows.map(({ direction, items }, index) => (
          <DepthSurface key={index}>
            <Marquee
              items={items}
              direction={direction}
              duration={28 + index * 3}
            />
          </DepthSurface>
        ))}
      </div>
    </section>
  );
}
