import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { legalLinks, site } from "@/config/site"

type Props = { params: Promise<{ legal: string }> }

export function generateStaticParams() {
  return legalLinks.map(([, legal]) => ({ legal }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { legal } = await params
  const link = legalLinks.find(([, slug]) => legal === slug)
  return { title: link?.[0], robots: { index: false, follow: true } }
}

export default async function LegalPage({ params }: Props) {
  const { legal } = await params
  const page = legalLinks.find(([, slug]) => slug === legal)
  if (!page) notFound()
  const pending = "Pendiente de completar"

  return <main id="contenido" className="section legal-page">
    <div className="container">
      <Link className="text-link" href="/"><ArrowLeft size={17} aria-hidden="true" /> Volver a inicio</Link>
      <h1>{page[0]}</h1>
      <p className="legal-draft">Borrador pendiente de completar y revisar antes de la publicación de la web.</p>
      {legal === "aviso-legal" && <>
        <h2>Titular del sitio</h2>
        <dl>
          <dt>Titular o razón social</dt><dd>{site.legal.operator || pending}</dd>
          <dt>NIF o CIF</dt><dd>{site.legal.taxId || pending}</dd>
          <dt>Domicilio</dt><dd>{site.legal.address || pending}</dd>
          <dt>Contacto</dt><dd>{site.email || pending}</dd>
        </dl>
        <h2>Información comercial</h2><p>El sitio presenta servicios de preparación de viviendas para la venta en Madrid. Las imágenes identificadas como simulaciones son ilustrativas. El alcance, presupuesto y condiciones de cada actuación se detallarán en la propuesta correspondiente.</p>
      </>}
      {legal === "privacidad" && <>
        <h2>Responsable y contacto</h2>
        <dl>
          <dt>Responsable del tratamiento</dt><dd>{site.legal.operator || pending}</dd>
          <dt>Domicilio</dt><dd>{site.legal.address || pending}</dd>
          <dt>Contacto para ejercer tus derechos</dt><dd>{site.legal.privacyContact || pending}</dd>
          <dt>Plazo de conservación</dt><dd>{site.legal.retention || pending}</dd>
        </dl>
        <h2>Finalidad del formulario</h2><p>Los datos del formulario están destinados a gestionar tu solicitud, valorar los servicios que podrían adaptarse a tu vivienda y contactar contigo en relación con el estudio solicitado. La aceptación y la fecha se registran con la solicitud.</p>
        <h2>Datos y derechos</h2><p>La política definitiva debe identificar la base jurídica, los destinatarios y encargados, las posibles transferencias internacionales y el procedimiento para ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, cuando correspondan.</p>
      </>}
      {legal === "cookies" && <>
        <h2>Configuración actual</h2><p>Esta versión de la web carece de etiquetas publicitarias y de proveedores de medición activados. El formulario mantiene los datos en memoria mientras se completa.</p>
        <h2>Inventario y preferencias</h2><p>Antes de publicar se debe revisar el inventario de cookies y tecnologías de almacenamiento del alojamiento y de cualquier integración añadida. La política final deberá indicar su finalidad, duración y la forma de gestionar o retirar el consentimiento cuando corresponda.</p>
      </>}
    </div>
  </main>
}
