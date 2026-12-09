import type { Metadata } from "next"
import { site } from "@/config/site"

type PageDetails = {
  title: string
  description: string
  path: string
  image?: { photo: string; alt: string }
  article?: boolean
}

export function pageMetadata({ title, description, path, image, article }: PageDetails): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`, description, url: path, locale: "es_ES", siteName: site.name,
      type: article ? "article" : "website",
      images: image ? [{ url: `/images/${image.photo}.webp`, alt: image.alt, width: 1440, height: 960 }] : undefined,
    },
  }
}

export const organization = {
  "@type": "Organization",
  "@id": `${site.url}/#organizacion`,
  name: site.name,
  url: site.url,
  logo: `${site.url}${site.logo}`,
  email: site.email,
  telephone: site.phone,
  areaServed: { "@type": "City", name: site.area },
}

export function JsonLd({ value }: { value: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />
}
