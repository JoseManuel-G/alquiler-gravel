import type { Metadata } from "next"
import { Audience, Benefits, CalculatorSection, Contact, Coordination, Faq, Hero, Process, ServiceSection, TransformationSection } from "@/components/sections"
import { site } from "@/config/site"
import { siteOrigin } from "@/lib/env"

const origin = siteOrigin()

export const metadata: Metadata = {
  ...(origin ? { alternates: { canonical: "/" } } : {}),
}

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Preparación y optimización del valor de viviendas",
    description: site.description,
    serviceType: ["Preparación inmobiliaria", "Home staging", "Fotografía inmobiliaria"],
    areaServed: { "@type": "City", name: "Madrid" },
    provider: { "@type": "Organization", name: site.name, ...(origin ? { url: origin } : {}) },
    ...(origin ? { url: origin } : {}),
  }

  return <main id="contenido">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <Hero />
    <Benefits />
    <Process />
    <ServiceSection />
    <TransformationSection />
    <CalculatorSection />
    <Audience />
    <Coordination />
    <Faq />
    <Contact />
  </main>
}
