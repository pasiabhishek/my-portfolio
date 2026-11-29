import SectionHeading from "@/components/portfolio/section-heading";
import { TestimonialWall } from "@/components/depth";

const testimonials = [
  {
    quote: "A thoughtful mix of creative instinct and technical craft.",
    name: "Ajay Minnal",
  },
  {
    quote: "Brings care, curiosity, and fresh ideas to every collaboration.",
    name: "Shree Mira",
  },
  {
    quote: "A clear creative voice with a strong eye for detail.",
    name: "Nawab Raj",
  },
  {
    quote: "Turns big ideas into focused, memorable digital experiences.",
    name: "Oxiway",
  },
  {
    quote: "Brings imagination and persistence to the work.",
    name: "Jyoti Raikwar",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-12 border-t border-black/10 py-20 sm:py-24"
    >
      <SectionHeading eyebrow="Testimonials">
        <h2 className="mb-5 max-w-3xl font-serif text-4xl leading-[1.08] font-normal tracking-[-0.045em] text-neutral-950 sm:text-5xl">
          Good work is always a collaboration.
        </h2>
      </SectionHeading>
      <TestimonialWall items={testimonials} />
    </section>
  );
}
