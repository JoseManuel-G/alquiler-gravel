export const site = {
  name: "Habita Valor",
  logo: "/marca.svg",
  url: "https://www.habitavalor.es",
  aliases: ["habitavalor.es", "consultorajj.vercel.app"],
  area: "Madrid",
  providers: { domainAndMail: "DonDominio", hosting: "Vercel" },
  description: "Mejoras estratégicas, home staging y fotografía inmobiliaria para preparar tu vivienda antes de vender en Madrid.",
  email: "hola@habitavalor.es",
  phone: "+34 689 458 241",
  whatsapp: "+34689458241",
  whatsappMessage: "Hola, me gustaría recibir información sobre cómo preparar mi vivienda para venderla y mejorar su potencial de venta",
  socials: [] as { label: string; url: string }[],
  showCalculator: false,
}

export const links = ([
  ["Inicio", "inicio"],
  ["Cómo funciona", "como-funciona"],
  ["Servicios", "servicios"],
  ["Antes y después", "antes-y-despues"],
  ["Calculadora", "rentabilidad"],
  ["Blog", "/blog"],
  ["Contacto", "contacto"],
] as const).filter(([, destination]) => site.showCalculator || destination !== "rentabilidad")

export const legalLinks = [
  ["Aviso legal", "aviso-legal"],
  ["Política de privacidad", "privacidad"],
  ["Política de cookies", "cookies"],
] as const

export function navigationHref(destination: string) {
  return destination.startsWith("/") ? destination : `/#${destination}`
}

export const phoneUrl = `tel:${site.phone.replace(/\s/g, "")}`
export const emailUrl = `mailto:${site.email}`
export const whatsappUrl = `https://wa.me/${site.whatsapp.slice(1)}?text=${encodeURIComponent(site.whatsappMessage)}`
