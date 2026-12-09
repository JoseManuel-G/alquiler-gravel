import type { MetadataRoute } from "next"
import { siteOrigin } from "@/lib/env"

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin()
  if (!origin) return { rules: { userAgent: "*", disallow: "/" } }
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${origin}/sitemap.xml` }
}
