import { siteUrl } from "@/lib/site-config";
import { galleryPhotos } from "@/lib/gallery-data";
import { books } from "@/lib/book-data";

const profileImage = `${siteUrl}/images/profile/pasi-abhishek-master-aazam.jpg`;
const absoluteImages = (images) => images.map((image) => new URL(image, siteUrl).href);

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
      images: [profileImage],
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [profileImage],
    },
    {
      url: `${siteUrl}/books`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: absoluteImages(books.map(({ image }) => image)),
    },
    {
      url: `${siteUrl}/projects`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/gallery`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: absoluteImages(galleryPhotos.map(({ src }) => src)),
    },
    { url: `${siteUrl}/aazamira`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/license-and-usage`, changeFrequency: "yearly", priority: 0.4 },
    ...books.map((book) => ({
      url: `${siteUrl}${book.url}`,
      changeFrequency: "monthly",
      priority: 0.7,
      images: absoluteImages([book.image]),
    })),
  ];
}
