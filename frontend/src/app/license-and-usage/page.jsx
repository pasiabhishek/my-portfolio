import Link from "next/link";
import { siteName, siteUrl } from "@/lib/site-config";
import SiteFooter from "@/components/portfolio/site-footer";
import SiteNavbar from "@/components/portfolio/site-navbar";

const pageUrl = `${siteUrl}/license-and-usage`;
const description = "Usage and permission information for images and other material on the Pasi Abhishek website.";

export const metadata = {
  title: { absolute: "License and Usage | Pasi Abhishek" },
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    url: pageUrl,
    siteName,
    title: "License and Usage | Pasi Abhishek",
    description,
    images: [{
      url: `${siteUrl}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: "Pasi Abhishek, known as Master Aazam",
    }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: "License and Usage | Pasi Abhishek",
    description,
    images: [`${siteUrl}/twitter-image`],
  },
};

export default function LicenseAndUsagePage() {
  return (
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-neutral-100 text-neutral-950">
      <SiteNavbar />
      <article className="mx-auto max-w-3xl px-6 pt-24 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <h1 className="font-serif text-5xl sm:text-7xl">License and usage</h1>
        <p className="mt-8 leading-8 text-neutral-700">Images on this site are presented with credit to Pasi Abhishek. This page does not grant a blanket license to copy, publish, modify, or redistribute them. Please request written permission before reusing an image or other site material. Rights to material that belongs to someone else remain with its respective rights holder.</p>
        <p className="mt-5 leading-8 text-neutral-700">For permission requests, use the contact details available on the <Link className="underline underline-offset-4" href="/about">About page</Link>.</p>
      </article>
      <SiteFooter />
    </main>
  );
}
