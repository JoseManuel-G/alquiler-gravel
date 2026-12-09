"use client"

import Link from "next/link"
import { ArrowRight, MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/config/site"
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

export function WhatsApp({ floating = false }: { floating?: boolean }) {
  if (!whatsappUrl) return null
  return <a href={whatsappUrl} className={floating ? "whatsapp-float" : undefined} aria-label="Contactar por WhatsApp" target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { location: floating ? "float" : "footer" })}>
    {floating ? <MessageCircle aria-hidden="true" size={23} /> : "WhatsApp"}
  </a>
}
