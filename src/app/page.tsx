import type { Metadata } from "next"
import { AgencySection, Audience, Benefits, CalculatorSection, Contact, Coordination, Faq, Hero, Process, ServiceSection, TransformationSection } from "@/components/sections"
import { site } from "@/config/site"
import { JsonLd, organization } from "@/lib/seo"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function Home() {
  return <main id="contenido">
    <JsonLd value={{
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "Service",
          name: "Preparación de viviendas para vender",
          description: site.description,
          serviceType: ["Preparación inmobiliaria", "Home staging", "Fotografía inmobiliaria"],
          areaServed: organization.areaServed,
          provider: { "@id": organization["@id"] },
          url: site.url,
        },
      ],
    }} />
    <Hero />
    <Benefits />
    <Process />
    <ServiceSection />
    <TransformationSection />
    {site.showCalculator && <CalculatorSection />}
    <Audience />
    <Coordination />
    <AgencySection />
    <Faq />
    <Contact />
  </main>
}
