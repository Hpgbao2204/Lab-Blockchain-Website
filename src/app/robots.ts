import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/app", "/admin", "/account", "/login", "/api/", "/venues"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
