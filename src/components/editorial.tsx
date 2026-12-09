import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { StudyLink, WhatsApp } from "./links"

export function EditorialImage({ photo, alt }: { photo: string; alt: string }) {
  return <figure className="editorial-image">
    <Image src={`/images/${photo}.webp`} alt={alt} fill sizes="(max-width: 760px) 92vw, 780px" />
    <figcaption className="image-credit">Simulación visual ilustrativa</figcaption>
  </figure>
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="text-link" href={href}><ArrowLeft size={17} aria-hidden="true" />{children}</Link>
}

export function EditorialLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowUpRight size={16} aria-hidden="true" /></Link>
}

export function EditorialContact({ location }: { location: string }) {
  return <div className="editorial-contact">
    <StudyLink location={location}>Solicitar un estudio</StudyLink>
    <WhatsApp location={location} />
  </div>
}
