import type { MetadataRoute } from "next";
import { PUBLIC_PORTFOLIO_ORIGIN } from "@/data/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PUBLIC_PORTFOLIO_ORIGIN,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
