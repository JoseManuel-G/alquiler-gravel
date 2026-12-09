import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return <main id="contenido" className="section legal-page">
    <div className="container">
      <h1>Página no encontrada</h1>
      <Link className="text-link" href="/"><ArrowLeft size={17} aria-hidden="true" /> Volver a inicio</Link>
    </div>
  </main>
}
