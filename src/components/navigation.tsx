"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { links, navigationHref } from "@/config/site"
import { StudyLink } from "./links"

export function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [open])

  return <>
    <button ref={toggle} type="button" className="nav-toggle" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
      {open ? <X size={25} aria-hidden="true" /> : <Menu size={25} aria-hidden="true" />}
    </button>
    <nav id="navigation" className={open ? "navigation is-open" : "navigation"} aria-label="Navegación principal" onClick={event => {
      if (event.target instanceof Element && event.target.closest("a")) setOpen(false)
    }}>
      {links.map(([label, slug]) => <Link key={slug} href={navigationHref(slug)}>{label}</Link>)}
      <div className="mobile-study"><StudyLink location="mobile_menu">Analiza tu vivienda</StudyLink></div>
    </nav>
    <div className="header-study"><StudyLink className="button button-outline" location="header">Analiza tu vivienda</StudyLink></div>
  </>
}
