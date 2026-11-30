import Link from "next/link";
import SectionHeading from "@/components/portfolio/section-heading";

export default function WorkSection() {
  return (
    <section
      id="work"
      className="scroll-mt-12 border-t border-black/10 py-20 sm:py-24"
    >
      <SectionHeading eyebrow="Writing & projects">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-5xl">
            Books and projects.
          </h2>
          <p className="max-w-md leading-7 text-neutral-600">
            Explore the writing and ideas I bring to life through software.
          </p>
        </div>
      </SectionHeading>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <Link
          href="/books"
          className="group border-t border-black/20 py-5 transition-colors hover:border-black"
        >
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
            Writing
          </p>
          <span className="mt-3 block font-serif text-3xl tracking-tight text-neutral-950">
            Books
          </span>
          <span className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-600 group-hover:text-neutral-950">
            Discover the books <span aria-hidden="true" className="link-arrow">↗</span>
          </span>
        </Link>
        <Link
          href="/projects"
          className="group border-t border-black/20 py-5 transition-colors hover:border-black"
        >
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-neutral-500 uppercase">
            Building
          </p>
          <span className="mt-3 block font-serif text-3xl tracking-tight text-neutral-950">
            Projects
          </span>
          <span className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-600 group-hover:text-neutral-950">
            Explore selected work <span aria-hidden="true" className="link-arrow">↗</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
