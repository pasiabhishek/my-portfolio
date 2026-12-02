import LenisProvider from "@/components/lenis-provider";
import CursorDrawEffect from "@/components/cursor-draw-effect";
import { siteName, siteUrl } from "@/lib/site-config";
import "./globals.css";
import "lenis/dist/lenis.css";

const siteTitle = "Pasi Abhishek (Master Aazam) | Official Website & Portfolio";
const siteDescription =
  "Official portfolio of Pasi Abhishek, known as Master Aazam and founder of Aazamira — a Mumbai-based software engineer, full-stack developer, author, and creative artist.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  manifest: "/favicon/site.webmanifest",
  keywords: [
    "Pasi Abhishek",
    "Pasi Abhishek Master Aazam",
    "Master Aazam",
    "Lekh by Aazam",
    "Aazamira",
    "software engineer",
    "full-stack developer",
    "author",
    "Mumbai",
  ],
  category: "portfolio",
  title: {
    default: siteTitle,
    template: "%s | Pasi Abhishek",
  },
  description: siteDescription,
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon/favicon.ico",
    apple: [
      { url: "/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    title: "Pasi Abhishek",
    statusBarStyle: "black-translucent",
  },
  verification: {
    google: "CmpST-q_jNyDR05T6-eRMQOrKWBkbC4PnZYEgWT7NFU",
  },
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Pasi Abhishek", url: siteUrl }],
  creator: "Pasi Abhishek",
  publisher: "Pasi Abhishek",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Pasi Abhishek, known as Master Aazam and founder of Aazamira",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@masteraazam",
    creator: "@masteraazam",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: "Pasi Abhishek, known as Master Aazam and founder of Aazamira",
      },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#050505" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full font-sans antialiased"
    >
      <body className="w-screen max-w-full min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <CursorDrawEffect />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
