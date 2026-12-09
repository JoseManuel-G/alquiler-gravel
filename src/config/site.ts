export const site = {
  name: "Habita Valor",
  logo: "/marca.svg",
  area: "Madrid y alrededores",
  description: "Mejoras estratégicas, home staging y fotografía inmobiliaria para preparar tu vivienda antes de vender en Madrid.",
  email: "",
  phone: "",
  whatsapp: "",
  socials: [] as { label: string; url: string }[],
  legal: {
    operator: "",
    taxId: "",
    address: "",
    privacyContact: "",
    retention: "",
  },
}

export const links = [
  ["Inicio", "inicio"],
  ["Cómo funciona", "como-funciona"],
  ["Servicios", "servicios"],
  ["Antes y después", "antes-y-despues"],
  ["Rentabilidad", "rentabilidad"],
  ["Contacto", "contacto"],
] as const

export const legalLinks = [
  ["Aviso legal", "aviso-legal"],
  ["Política de privacidad", "privacidad"],
  ["Política de cookies", "cookies"],
] as const

const whatsappMessage = "Hola, estoy interesado en preparar mi vivienda para venderla y me gustaría recibir información sobre vuestro servicio"
const whatsappNumber = site.whatsapp.trim().replace(/[\s()+-]/g, "")
export const whatsappUrl = /^[1-9]\d{7,14}$/.test(whatsappNumber)
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
  : ""
