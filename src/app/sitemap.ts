import type { MetadataRoute } from "next"
import { articles } from "@/config/articles"
import { servicePages } from "@/config/service-pages"
import { legalReady } from "@/config/legal"
import { legalLinks, site } from "@/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/blog",
    ...servicePages.map(service => `/${service.slug}`),
    ...articles.map(article => `/blog/${article.slug}`),
    ...(legalReady() ? legalLinks.map(([, slug]) => `/${slug}`) : []),
  ]
  return paths.map(path => ({ url: `${site.url}${path}` }))
}
