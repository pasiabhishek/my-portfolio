import ContactSection from "@/components/portfolio/contact-section";

export default function SiteFooter() {
  return (
    <footer className="bg-neutral-100 bg-[image:radial-gradient(rgb(0_0_0_/_3%)_0.55px,transparent_0.75px),linear-gradient(135deg,rgb(255_255_255_/_70%),transparent_46%,rgb(0_0_0_/_2%))] bg-[length:8px_8px,100%_100%] text-neutral-950">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <ContactSection />
      </div>
    </footer>
  );
}
