import type { Metadata } from "next"
import "@fontsource-variable/manrope/wght.css"
import "@fontsource-variable/playfair-display/wght.css"
import "@fontsource-variable/playfair-display/wght-italic.css"
import "./globals.css"
import { Header, Footer } from "@/components/layout"
import { WhatsApp } from "@/components/links"
import { site } from "@/config/site"
import { siteOrigin } from "@/lib/env"

const origin = siteOrigin()
const title = "Prepara tu vivienda para vender en Madrid"
export const metadata: Metadata = {
  metadataBase: origin ? new URL(origin) : undefined,
  title: { default: `${title} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: site.logo },
  robots: { index: !!origin, follow: !!origin },
  openGraph: {
    title: `${title} | ${site.name}`,
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "es_ES",
    ...(origin ? { url: origin, images: [{ url: "/images/salon-despues.webp", width: 1440, height: 960, alt: "Simulación visual de un salón preparado para la venta" }] } : {}),
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es">
    <body>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      {children}
      <Footer />
      <WhatsApp floating />
    </body>
  </html>
}
