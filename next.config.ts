import type { NextConfig } from "next"
import { legalLinks, site } from "./src/config/site"
import { indexingEnabled } from "./src/lib/release"

const production = process.env.VERCEL_ENV === "production"

const nextConfig: NextConfig = {
  async redirects() {
    // The production alias and Vercel's deployment URLs share the canonical host.
    // Preview deployments keep their own URL for controlled testing.
    const aliases = production ? site.aliases : site.aliases.slice(0, 1)
    const hosts = aliases.map(host => host.replaceAll(".", "\\."))
    if (production) hosts.push("[^.]+\\.vercel\\.app")
    return hosts.map(host => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${site.url}/:path*`,
      permanent: true,
    }))
  },

  async headers() {
    if (!indexingEnabled()) {
      return [{
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      }]
    }

    return legalLinks.map(([, slug]) => ({
      source: `/${slug}`,
      headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
    }))
  },
}

export default nextConfig
