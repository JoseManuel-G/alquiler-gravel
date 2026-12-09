import type { MetadataRoute } from "next"
import { siteOrigin } from "@/lib/env"

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin()
  return origin ? [{ url: `${origin}/` }] : []
}
