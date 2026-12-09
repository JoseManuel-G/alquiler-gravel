import type { Metadata } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { Header, Footer } from "@/components/layout"
import { WhatsApp } from "@/components/links"
import { site } from "@/config/site"
import { indexingEnabled } from "@/lib/release"
import { trackingSettings } from "@/lib/tracking-settings"
import { Consent } from "@/components/consent"

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--habita-manrope",
  display: "swap",
})
const playfair = localFont({
  src: [
    { path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--habita-playfair",
  display: "swap",
})

const title = "Prepara tu vivienda para vender en Madrid"
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${title} | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: site.logo },
  robots: { index: indexingEnabled(), follow: indexingEnabled() },
  openGraph: {
    title: `${title} | ${site.name}`,
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "es_ES",
    url: site.url,
    images: [{ url: "/images/salon-despues.webp", width: 1440, height: 960, alt: "Simulación visual de un salón preparado para la venta" }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${manrope.variable} ${playfair.variable}`}>
    <body>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Consent settings={trackingSettings()}>
        <Header />
        {children}
        <Footer />
        <WhatsApp floating />
      </Consent>
    </body>
  </html>
}
