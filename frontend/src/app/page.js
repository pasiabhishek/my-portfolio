import AboutSection from "@/components/portfolio/about-section";
import EducationSection from "@/components/portfolio/education-section";
import ExperienceSection from "@/components/portfolio/experience-section";
import IntroSection from "@/components/portfolio/intro-section";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";
import SkillsSection from "@/components/portfolio/skills-section";
import { skillTags } from "@/components/portfolio/skills-data";
import TestimonialsSection from "@/components/portfolio/testimonials-section";
import WorkSection from "@/components/portfolio/work-section";
import profileImage from "@/assets/images/profileImage.jpg";
import { siteName, siteUrl } from "@/lib/site-config";
import { ScrollProgress, ScrollReveal } from "@/components/depth";

const profileId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const profilePageId = `${siteUrl}/#profile`;
const profileImageUrl = new URL(profileImage.src, siteUrl).href;

export const metadata = {
  title: "Pasi Abhishek - Software Engineer, Author & Creative Artist",
  description:
    "Discover Pasi Abhishek (Master Aazam), a Mumbai-based software engineer and full-stack developer exploring coding, writing, poetry, and creative storytelling.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pasi Abhishek | Software Engineer, Author & Creative Artist",
    description:
      "Explore the work and portfolio of Pasi Abhishek, known as Master Aazam and Aazamira - software engineer, full-stack developer, author, poet, and creative artist.",
  },
  twitter: {
    title: "Pasi Abhishek | Software Engineer, Author & Creative Artist",
    description:
      "Explore the work and portfolio of Pasi Abhishek, known as Master Aazam - software engineer, developer, author, poet, and creative artist.",
  },
};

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
    <main id="main-content" tabIndex="-1" className="bg-[#050505] text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollProgress />
      <SiteNavbar />
      <IntroSection />
      <div className="w-full min-h-screen bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950 [color-scheme:light]">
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
        </div>
        <ScrollReveal delay={0.04}>
          <SiteFooter />
        </ScrollReveal>
      </div>
    </main>
  );
}
