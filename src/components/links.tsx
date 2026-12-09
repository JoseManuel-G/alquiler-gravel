"use client"

import Link from "next/link"
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react"
import { emailUrl, phoneUrl, site, whatsappUrl } from "@/config/site"
import { track } from "@/lib/analytics"

export function StudyLink({ children, className = "button button-primary", location, arrow = true }: {
  children: React.ReactNode
  className?: string
  location: string
  arrow?: boolean
}) {
  return <Link className={className} href="/#contacto" onClick={() => track("study_click", { location })}>
    {children}{arrow && <ArrowRight size={17} aria-hidden="true" />}
  </Link>
}

export function ContactLink({ method, location, children }: {
  method: "phone" | "email"
  location: string
  children?: React.ReactNode
}) {
  const telephone = method === "phone"
  const Icon = telephone ? Phone : Mail
  return <a className="contact-link" href={telephone ? phoneUrl : emailUrl}
    onClick={() => track(telephone ? "phone_click" : "email_click", { location })}>
    <Icon size={16} aria-hidden="true" />{children || (telephone ? site.phone : site.email)}
  </a>
}

export function WhatsApp({ floating = false, location = "footer" }: { floating?: boolean; location?: string }) {
  return <a href={whatsappUrl} className={floating ? "whatsapp-float" : "contact-link"} aria-label="Contactar por WhatsApp" target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { location: floating ? "float" : location })}>
    <MessageCircle aria-hidden="true" size={floating ? 23 : 16} />{!floating && "WhatsApp"}
  </a>
}
