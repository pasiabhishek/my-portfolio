import { siteUrl } from "@/lib/site-config";

export default function sitemap() {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/about/me`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
