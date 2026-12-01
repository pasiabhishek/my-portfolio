import {
  personId,
  siteName,
  siteUrl,
  websiteId,
} from "@/lib/site-config";

export const profileImageUrl = `${siteUrl}/images/profile/pasi-abhishek-master-aazam.jpg`;
export const organizationId = `${siteUrl}/#aazamira`;
export const licenseUrl = `${siteUrl}/license-and-usage`;
export const organizationLogoUrl = `${siteUrl}/favicon/android-chrome-512x512.png`;
const copyrightYear = 2026;

export function buildImageObject({
  src,
  name,
  caption,
  description,
  width,
  height,
  representativeOfPage = false,
}) {
  return {
    "@type": "ImageObject",
    "@id": src.startsWith("http") ? src : `${siteUrl}${src}`,
    contentUrl: src.startsWith("http") ? src : `${siteUrl}${src}`,
    url: src.startsWith("http") ? src : `${siteUrl}${src}`,
    name,
    caption,
    description,
    width,
    height,
    encodingFormat: "image/jpeg",
    creator: { "@id": personId },
    copyrightHolder: { "@id": personId },
    creditText: "Pasi Abhishek",
    copyrightNotice: `© ${copyrightYear} Pasi Abhishek`,
    license: licenseUrl,
    acquireLicensePage: licenseUrl,
    ...(representativeOfPage ? { representativeOfPage: true } : {}),
  };
}

export function buildPerson() {
  return {
    "@type": "Person",
    "@id": personId,
    name: "Master Aazam",
    alternateName: "Pasi Abhishek",
    url: siteUrl,
    image: buildImageObject({
      src: profileImageUrl,
      name: "Portrait of Master Aazam (Pasi Abhishek)",
      caption: "Portrait of Master Aazam (Pasi Abhishek).",
      description: "Portrait of Master Aazam (Pasi Abhishek).",
      width: 400,
      height: 400,
    }),
    description:
      "Master Aazam is the professional name of Pasi Abhishek, a Mumbai-based poet, author, storyteller, and software developer. This official website presents his biography, books, projects, and creative work.",
    knowsAbout: [
      "Hindi poetry",
      "Writing",
      "Storytelling",
      "Literature",
      "Web development",
      "Software development",
      "Music",
      "Filmmaking",
      "Visual storytelling",
    ],
    knowsLanguage: ["Hindi", "English"],
    email: "pasiabhishek.aazam@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };
}

export function buildOrganization() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: "Aazamira Production World",
    alternateName: "Aazamira",
    url: `${siteUrl}/aazamira`,
    founder: { "@id": personId },
    foundingLocation: { "@type": "Place", name: "Mumbai" },
    logo: {
      "@type": "ImageObject",
      contentUrl: organizationLogoUrl,
      url: organizationLogoUrl,
      width: 512,
      height: 512,
      caption: "Aazamira-related site mark currently used on the portfolio.",
    },
  };
}

export function buildBook(book) {
  const bookUrl = book.url.startsWith("http") ? book.url : `${siteUrl}${book.url}`;
  const schema = {
    "@type": "Book",
    "@id": bookUrl,
    name: book.name,
    author: { "@id": personId },
    image: `${siteUrl}${book.image}`,
    ...(book.bookFormat ? { bookFormat: book.bookFormat } : {}),
    ...(book.category ? { genre: book.category } : {}),
    ...(book.inLanguage ? { inLanguage: book.inLanguage } : {}),
    ...(book.pageCount ? { numberOfPages: book.pageCount } : {}),
    ...(book.publicationYear ? { datePublished: String(book.publicationYear) } : {}),
    publisher: { "@type": "Organization", name: "Master Aazam" },
    url: bookUrl,
    description: book.description,
    ...(book.sameAs?.length ? { sameAs: book.sameAs } : {}),
  };
  if (book.isbn) schema.isbn = book.isbn;
  return schema;
}

export function buildWebsite() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: siteName,
    inLanguage: "en-IN",
    publisher: { "@id": personId },
  };
}
