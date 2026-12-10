export const options = {
  property_type: ["Piso", "Ático", "Dúplex", "Chalet o adosado", "Otro"],
  property_condition: ["Buen estado", "Estética anticuada", "Necesita pequeñas reparaciones", "Necesita una intervención mayor", "No estoy seguro"],
  furnished: ["Amueblada", "Parcialmente amueblada", "Vacía"],
  sale_timeline: ["Lo antes posible", "En 1 a 3 meses", "En 3 a 6 meses", "Más adelante", "Aún no lo sé"],
  already_listed: ["Sí", "No"],
} as const

export const initialLead = {
  full_name: "",
  phone: "",
  email: "",
  location: "",
  property_type: "",
  property_size: "",
  bedrooms: "",
  estimated_property_value: "",
  property_condition: "",
  furnished: "",
  sale_timeline: "",
  already_listed: "",
  comments: "",
  privacy_accepted: false,
  website: "",
}

export type LeadFormValues = typeof initialLead
export type LeadField = keyof LeadFormValues
export type LeadErrors = Partial<Record<LeadField, string>>

export const propertyFields = [
  "location", "property_type", "property_size", "bedrooms", "estimated_property_value", "property_condition", "furnished", "sale_timeline", "already_listed",
] as const
export const contactFields = ["full_name", "phone", "email", "comments", "privacy_accepted"] as const

const text = (value: unknown) => typeof value === "string" ? value.normalize("NFC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim() : ""
const oneLine = (value: unknown) => text(value).replace(/\s+/gu, " ")
const decimal = (value: unknown) => {
  const normalized = text(value).replace(",", ".")
  return /^\d{1,10}(?:\.\d{1,2})?$/.test(normalized) ? Number(normalized) : NaN
}

export function validateLead(input: unknown) {
  const data = input && typeof input === "object" ? input as Record<string, unknown> : {}
  const errors: LeadErrors = {}
  const fullName = oneLine(data.full_name)
  const email = oneLine(data.email).toLowerCase()
  const phone = oneLine(data.phone).replace(/[\s()-]/g, "").replace(/^00/, "+")
  const location = oneLine(data.location)
  const propertySize = decimal(data.property_size)
  const bedrooms = decimal(data.bedrooms)
  const rawEstimate = text(data.estimated_property_value)
  const estimate = rawEstimate ? decimal(rawEstimate) : null
  const comments = text(data.comments)

  if (fullName.length < 2 || fullName.length > 100) errors.full_name = "Introduce tu nombre (entre 2 y 100 caracteres)."
  if (!validLeadEmail(email)) errors.email = "Introduce un correo electrónico válido."
  if (!/^\+?\d{9,15}$/.test(phone)) errors.phone = "Introduce un teléfono de 9 a 15 dígitos, con prefijo si es internacional."
  const isPostal = /^\d{5}$/.test(location)
  if (location.length < 2 || location.length > 100 || (!isPostal && !/^\p{L}[\p{L}\p{M}\s.'’()-]*$/u.test(location))) errors.location = "Introduce una localidad o un código postal de cinco dígitos."
  if (!Number.isFinite(propertySize) || propertySize < 10 || propertySize > 5_000) errors.property_size = "Introduce una superficie entre 10 y 5.000 m²."
  if (!Number.isInteger(bedrooms) || bedrooms < 0 || bedrooms > 40) errors.bedrooms = "Introduce un número entero de habitaciones entre 0 y 40."
  if (estimate !== null && (!Number.isFinite(estimate) || estimate < 0 || estimate > 100_000_000)) errors.estimated_property_value = "Introduce un importe entre 0 y 100.000.000 €."
  if (comments.length > 1_500) errors.comments = "Reduce tus comentarios a 1.500 caracteres."
  if (data.privacy_accepted !== true) errors.privacy_accepted = "Confirma que has leído la política de privacidad."
  if (text(data.website)) errors.website = "No se pudo validar la solicitud."

  for (const [field, values] of Object.entries(options) as [keyof typeof options, readonly string[]][]) {
    if (!values.includes(text(data[field]))) errors[field] = "Selecciona una de las opciones."
  }

  return {
    errors,
    lead: {
      full_name: fullName,
      email,
      phone,
      postal_code: isPostal ? location : null,
      municipality: isPostal ? null : location,
      property_type: text(data.property_type),
      property_size: propertySize,
      bedrooms,
      estimated_property_value: estimate,
      property_condition: text(data.property_condition),
      furnished: text(data.furnished),
      sale_timeline: text(data.sale_timeline),
      already_listed: data.already_listed === "Sí",
      comments: comments || null,
    },
  }
}

export function validLeadEmail(email: string) {
  const [local, domain, extra] = email.split("@")
  return email.length <= 254 && extra === undefined
    && /^[a-z0-9!#$%&'*+/=?^_\x60{|}~.-]{1,64}$/i.test(local)
    && !local.startsWith(".") && !local.endsWith(".") && !local.includes("..")
    && typeof domain === "string" && domain.includes(".")
    && domain.split(".").every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
}
