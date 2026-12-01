import {
  personId,
  siteName,
  siteUrl,
  socialProfiles,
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
    name: "Pasi Abhishek",
    alternateName: ["Master Aazam", "Abhishek Pasi", "Pasi Abhishek Master Aazam"],
    url: siteUrl,
    image: buildImageObject({
      src: profileImageUrl,
      name: "Portrait of Pasi Abhishek, known as Master Aazam",
      caption: "Portrait of Pasi Abhishek, known as Master Aazam.",
      description: "Portrait of Pasi Abhishek, known as Master Aazam.",
      width: 400,
      height: 400,
    }),
    description:
      "Pasi Abhishek, known as Master Aazam, is a software engineer, author, poet, and creative artist.",
    founder: { "@id": organizationId },
    worksFor: { "@id": organizationId },
    jobTitle: ["Software Engineer", "Full-Stack Developer", "Author", "Creative Artist"],
    email: "pasiabhishek.aazam@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [
      ...socialProfiles,
      "https://store.pothi.com/book/master-aazam-lekh-aazam/",
      "https://play.google.com/store/books/details/Master_aazam_Lekh_By_Aazam?id=hfuTEQAAQBAJ",
    ],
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
    sameAs: [],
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
    ...(book.inLanguage ? { inLanguage: book.inLanguage } : {}),
    ...(book.pageCount ? { numberOfPages: book.pageCount } : {}),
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
