import type { MetadataRoute } from "next";
import { PUBLIC_PORTFOLIO_ORIGIN } from "@/data/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${PUBLIC_PORTFOLIO_ORIGIN}/sitemap.xml`,
  };
}
