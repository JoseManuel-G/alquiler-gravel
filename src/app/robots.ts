import type { MetadataRoute } from "next"
import { site } from "@/config/site"
import { indexingEnabled } from "@/lib/release"

export default function robots(): MetadataRoute.Robots {
  if (!indexingEnabled()) return { rules: { userAgent: "*", disallow: "/" } }
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` }
}
