import Link from "next/link";
import AboutSection from "@/components/portfolio/about-section";
import ContactSection from "@/components/portfolio/contact-section";
import EducationSection from "@/components/portfolio/education-section";
import ExperienceSection from "@/components/portfolio/experience-section";
import IntroSection from "@/components/portfolio/intro-section";
import SkillsSection from "@/components/portfolio/skills-section";
import { skillTags } from "@/components/portfolio/skills-data";
import TestimonialsSection from "@/components/portfolio/testimonials-section";
import WorkSection from "@/components/portfolio/work-section";
import profileImage from "@/assets/images/profileImage.jpg";
import { siteName, siteUrl } from "@/lib/site-config";
import {
  AnimatedNavbar,
  ScrollProgress,
  ScrollReveal,
} from "@/components/depth";

const profileId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const profilePageId = `${siteUrl}/#profile`;
const profileImageUrl = new URL(profileImage.src, siteUrl).href;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": profileId,
      name: "Pasi Abhishek",
      alternateName: ["Master Aazam", "Aazamira"],
      url: siteUrl,
      image: profileImageUrl,
      description:
        "Pasi Abhishek, known as Master Aazam and Aazamira, is a Mumbai-based software engineer, full-stack developer, author, and creative artist.",
      jobTitle: [
        "Software Engineer",
        "Full-Stack Developer",
        "Author",
        "Creative Artist",
      ],
      email: "pasiabhishek.aazam@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      knowsAbout: ["React", "Tailwind CSS", ...skillTags],
      sameAs: [
        "https://www.linkedin.com/in/pasi-abhishek/",
        "https://www.instagram.com/masteraazam/",
        "https://x.com/masteraazam",
        "https://github.com/pasiabhishek",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: siteName,
      alternateName: "Aazamira",
      inLanguage: "en-IN",
      publisher: { "@id": profileId },
    },
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: siteUrl,
      name: "Pasi Abhishek | Master Aazam",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": profileId },
      inLanguage: "en-IN",
    },
  ],
};

export default function Home() {
  return (
    <main className="bg-[#050505] text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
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
          { label: "Gallery", href: "/gallery" },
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
      <div className="w-screen min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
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
