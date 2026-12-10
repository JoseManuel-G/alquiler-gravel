import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { legalDetails, legalReady } from "@/config/legal"
import { site } from "@/config/site"
import { CookiePreferences } from "./consent"

export function LegalPage({ slug, title }: { slug: string; title: string }) {
  const legal = legalDetails()
  const pending = "Pendiente de completar"

  return <main id="contenido" className="section legal-page">
    <div className="container">
      <Link className="text-link" href="/"><ArrowLeft size={17} aria-hidden="true" /> Volver a inicio</Link>
      <h1>{title}</h1>
      {!legalReady() && <p className="legal-draft">Borrador pendiente de completar y revisar antes de la activación del formulario público.</p>}
      {slug === "aviso-legal" && <>
        <h2>Titular del sitio</h2>
        <dl>
          <dt>Titular o razón social</dt><dd>{legal.operator || pending}</dd>
          <dt>NIF o CIF</dt><dd>{legal.taxId || pending}</dd>
          <dt>Domicilio</dt><dd>{legal.address || pending}</dd>
          <dt>Contacto</dt><dd>{site.email || pending}</dd>
        </dl>
        <h2>Información comercial</h2><p>El sitio presenta servicios de preparación de viviendas para la venta en Madrid. Las imágenes identificadas como simulaciones son ilustrativas. El alcance, presupuesto y condiciones de cada actuación se detallarán en la propuesta correspondiente.</p>
      </>}
      {slug === "privacidad" && <>
        <h2>Responsable y contacto</h2>
        <dl>
          <dt>Responsable del tratamiento</dt><dd>{legal.operator || pending}</dd>
          <dt>Domicilio</dt><dd>{legal.address || pending}</dd>
          <dt>Contacto para ejercer tus derechos</dt><dd>{legal.privacyContact || pending}</dd>
          <dt>Plazo de conservación</dt><dd>{legal.retention || pending}</dd>
        </dl>
        <h2>Finalidad del formulario</h2><p>Los datos del formulario están destinados a gestionar tu solicitud, valorar los servicios que podrían adaptarse a tu vivienda y contactar contigo en relación con el estudio solicitado. La aceptación y la fecha se registran con la solicitud.</p>
        <h2>Base jurídica</h2><p>{legal.processingBasis || pending}</p>
        <h2>Destinatarios y transferencias</h2><p>{legal.recipientsAndTransfers || "La información se guarda en Supabase. El equipo autorizado recibe el aviso en el correo corporativo. Está pendiente confirmar los encargados y las ubicaciones de tratamiento."}</p>
        <h2>Derechos</h2><p>{legal.privacyRights || "Pendiente de completar el procedimiento para ejercer tus derechos y presentar una reclamación."}</p>
      </>}
      {slug === "cookies" && <>
        <h2>Preferencias en este sitio</h2><p>El navegador puede guardar tu elección de cookies para recordarla en futuras visitas. Los campos del formulario se mantienen en memoria mientras los completas. Puedes abrir el panel de preferencias desde el pie de página cuando haya medición disponible.</p>
        <h2>Medición y publicidad</h2><p>Si se activan Google Analytics 4 o Google Ads y das tu permiso, se usan para medir visitas, actividad de la web y conversiones publicitarias según la opción elegida. Puedes retirar tu permiso desde el mismo panel.</p>
        <h2>Inventario</h2><p>{legal.cookieInventory || "Pendiente de revisar finalidades, duración y proveedores."}</p>
        <CookiePreferences />
      </>}
    </div>
  </main>
}
