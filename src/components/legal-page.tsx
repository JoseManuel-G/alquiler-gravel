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
      {!legalReady() && <p className="legal-draft">Borrador pendiente de revisión antes de abrir el formulario público.</p>}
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
          <dt>Contacto para ejercer tus derechos</dt><dd><a href={`mailto:${legal.privacyContact}`}>{legal.privacyContact}</a></dd>
          <dt>Plazo de conservación</dt><dd>{legal.retention || pending}</dd>
        </dl>
        <h2>Finalidad del formulario</h2><p>Usamos el nombre, el correo, el teléfono y la información sobre la vivienda que introduces para gestionar tu solicitud, valorar las actuaciones que podrían encajar y responderte sobre el estudio. Guardamos la fecha de recepción y la constancia de lectura de la política. Si contactas por correo, teléfono o WhatsApp, usamos la información que nos comunicas para atender esa consulta.</p>
        <h2>Base jurídica</h2><p>{legal.processingBasis || pending}</p>
        <h2>Destinatarios y transferencias</h2><p>{legal.recipientsAndTransfers || "La información se guarda en Supabase. El equipo autorizado recibe el aviso en el correo corporativo. Está pendiente confirmar los encargados y las ubicaciones de tratamiento."}</p>
        <p className="legal-references">
          <a href="https://vercel.com/legal/dpa">Condiciones de tratamiento de Vercel</a>
          <a href="https://supabase.com/legal/customer-resources/data-processing-addendum">Condiciones de tratamiento de Supabase</a>
        </p>
        <h2>Derechos</h2><p>{legal.privacyRights}</p>
        <p className="legal-references"><a href="https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos">Información y trámites en la AEPD</a></p>
      </>}
      {slug === "cookies" && <>
        <h2>Preferencias en este sitio</h2><p>El navegador puede guardar tu elección de cookies para recordarla en futuras visitas. Los campos del formulario se mantienen en memoria mientras los completas. Puedes abrir el panel de preferencias desde el pie de página cuando haya medición disponible.</p>
        <h2>Medición y publicidad</h2><p>Si se activan Google Analytics 4 o Google Ads y das tu permiso, se usan para medir visitas, actividad de la web y conversiones publicitarias según la opción elegida. Puedes retirar tu permiso desde el mismo panel.</p>
        <h2>Inventario</h2><p>{legal.cookieInventory}</p>
        <p className="legal-references">
          <a href="https://support.google.com/analytics/answer/11397207?hl=es">Información sobre las cookies de Analytics</a>
          <a href="https://policies.google.com/technologies/cookies?hl=es">Información sobre las cookies de Google</a>
        </p>
        <CookiePreferences />
      </>}
    </div>
  </main>
}
