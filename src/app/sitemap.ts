import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";

// Génère /sitemap.xml : la liste des pages à donner à Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${profile.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${profile.siteUrl}${profile.cvUrl}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
