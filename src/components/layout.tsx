import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import { legalLinks, links, site } from "@/config/site"
import { services } from "@/config/content"
import { Navigation } from "./navigation"
import { WhatsApp } from "./links"

function Brand() {
  return <Link className="brand" href="/#inicio" aria-label={`${site.name} · Inicio`}>
    <Image src={site.logo} width={34} height={34} alt="" unoptimized />
    <span>{site.name}</span>
  </Link>
}

export function Header() {
  return <header className="site-header">
    <div className="container header-inner">
      <Brand />
      <Navigation />
    </div>
  </header>
}

export function Footer() {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Preparamos viviendas para vender. Desde la primera visita hasta las fotografías del anuncio.</p>
        </div>
        <div>
          <h2>Explora</h2>
          {links.slice(1).map(([label, slug]) => <Link key={slug} href={`/#${slug}`}>{label}</Link>)}
        </div>
        <div>
          <h2>Servicios</h2>
          {services.map(service => <Link key={service.name} href="/#servicios">{service.name}</Link>)}
        </div>
        <div>
          <h2>Contacto</h2>
          <p className="footer-location"><MapPin size={16} aria-hidden="true" />{site.area}</p>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
          <WhatsApp />
          {site.socials.map(social => <a key={social.url} href={social.url}>{social.label}</a>)}
        </div>
      </div>
      <div className="footer-legal">
        <span>© {site.name}</span>
        <nav aria-label="Información legal">{legalLinks.map(([label, slug]) => <Link key={slug} href={`/${slug}`}>{label}</Link>)}</nav>
      </div>
    </div>
  </footer>
}
