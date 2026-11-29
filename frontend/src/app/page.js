import Link from "next/link";
import AboutSection from "@/components/portfolio/about-section";
import ContactSection from "@/components/portfolio/contact-section";
import EducationSection from "@/components/portfolio/education-section";
import ExperienceSection from "@/components/portfolio/experience-section";
import IntroSection from "@/components/portfolio/intro-section";
import SkillsSection from "@/components/portfolio/skills-section";
import TestimonialsSection from "@/components/portfolio/testimonials-section";
import WorkSection from "@/components/portfolio/work-section";
import {
  AnimatedNavbar,
  ScrollProgress,
  ScrollReveal,
} from "@/components/depth";

export default function Home() {
  return (
    <main className="bg-[#050505] text-[#111111]">
      <ScrollProgress />
      <AnimatedNavbar
        className="sticky top-0"
        logo={
          <Link href="/" className="text-white">
            Pasi Abhishek
          </Link>
        }
        items={[
          { label: "About", href: "#about" },
          { label: "Skills", href: "#skills" },
          { label: "Experience", href: "#experience" },
          { label: "Work", href: "#work" },
          { label: "Education", href: "#education" },
          { label: "Testimonials", href: "#testimonials" },
          { label: "Contact", href: "#contact" },
        ]}
        actions={
          <a
            href="mailto:pasiabhishek.aazam@gmail.com"
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
          >
            Get in touch
          </a>
        }
      />
      <IntroSection />
      <div className="min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <ScrollReveal>
            <AboutSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <SkillsSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <ExperienceSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <WorkSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <EducationSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <TestimonialsSection />
          </ScrollReveal>
          <ScrollReveal delay={0.04}>
            <ContactSection />
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
