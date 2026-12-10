import { site } from "./site"

const policies = {
  approved: false,
  privacyContact: site.email,
  retention: "Las solicitudes que no terminen en contratación se conservarán hasta seis meses desde su recepción. Si contratas un servicio, se conservará la información necesaria para gestionar el encargo y durante los plazos exigibles por obligaciones legales o reclamaciones.",
  processingBasis: "Atendemos las solicitudes de estudio y presupuesto sobre la base de las medidas precontractuales que pide la persona interesada (artículo 6.1.b del RGPD). El control técnico del volumen de envíos se basa en el interés legítimo de proteger el formulario frente a usos abusivos (artículo 6.1.f). La medición opcional se basa en el consentimiento que eliges en el panel de preferencias.",
  recipientsAndTransfers: "Vercel aloja la web, Supabase almacena las solicitudes y DonDominio presta el servicio de correo. Las personas autorizadas de Habita Valor reciben el aviso para atender el estudio. Las condiciones de tratamiento de Vercel y Supabase incluyen cláusulas contractuales tipo para las transferencias fuera del Espacio Económico Europeo cuando corresponda.",
  privacyRights: "Puedes escribir al correo de privacidad para solicitar acceso, rectificación, supresión, limitación del tratamiento, oposición o portabilidad, según corresponda. Si has dado permiso para la medición, puedes retirarlo desde las preferencias de cookies. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos.",
  cookieInventory: "Cuando se ofrecen preferencias de medición, la clave habita-cookie-choices-v1 guarda tu elección en el almacenamiento local del navegador hasta que la cambias o borras los datos del sitio. El formulario mantiene los campos en memoria mientras lo rellenas. Si se activan Google Analytics 4 o Google Ads y das el permiso correspondiente, Google puede usar cookies de medición de visitas como _ga y _ga_* (hasta dos años por defecto) o de atribución publicitaria como _gcl_au (hasta 90 días por defecto).",
}

// The legal pages and release checks read these values on the server.
export function legalDetails() {
  return {
    ...policies,
    operator: process.env.HABITA_LEGAL_OPERATOR?.trim() || "",
    taxId: process.env.HABITA_LEGAL_TAX_ID?.trim() || "",
    address: process.env.HABITA_LEGAL_ADDRESS?.trim() || "",
  }
}

export function legalReady() {
  const { approved, ...details } = legalDetails()
  return approved && Object.values(details).every(value => value.trim())
}
