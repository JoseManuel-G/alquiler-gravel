"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react"
import { site } from "@/config/site"
import type { ConversionEvent } from "@/lib/analytics"
import type { TrackingSettings } from "@/lib/tracking-settings"

const storageKey = "habita-cookie-choices-v1"
const consentEvent = "habita:cookie-choices"
type Choice = "essential" | "analytics" | "marketing" | "all"
type GoogleTag = (...args: unknown[]) => void
type GoogleWindow = Window & { dataLayer?: unknown[]; gtag?: GoogleTag }

let fallback: Choice | null = null

function subscribe(update: () => void) {
  window.addEventListener("storage", update)
  window.addEventListener(consentEvent, update)
  return () => {
    window.removeEventListener("storage", update)
    window.removeEventListener(consentEvent, update)
  }
}

function readChoice(): Choice | null {
  if (fallback) return fallback
  try {
    const value = localStorage.getItem(storageKey)
    if (value === "essential" || value === "analytics" || value === "marketing" || value === "all") return value
  } catch {
    // The preference remains available for the current page if storage is blocked.
  }
  return null
}

const serverChoice = () => undefined
const analyticsAllowed = (choice?: Choice | null) => choice === "analytics" || choice === "all"
const adsAllowed = (choice?: Choice | null) => choice === "marketing" || choice === "all"

const consentCommands = (analytics: boolean, ads: boolean) => ({
  analytics_storage: analytics ? "granted" : "denied",
  ad_storage: ads ? "granted" : "denied",
  ad_user_data: ads ? "granted" : "denied",
  ad_personalization: "denied",
})

const eventNames: Partial<Record<ConversionEvent, string>> = {
  lead_form_start: "lead_form_start",
  lead_form_success: "generate_lead",
  whatsapp_click: "whatsapp_click",
  phone_click: "phone_click",
  email_click: "email_click",
  calculator_interaction: "calculator_interaction",
}

function pageLocation(pathname: string) {
  const url = new URL(pathname, site.url)
  const search = new URLSearchParams(location.search)
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term", "gclid", "gbraid", "wbraid"]) {
    const value = search.get(key)
    if (value && /^[\p{L}\d _.-]{1,120}$/u.test(value)) url.searchParams.set(key, value)
  }
  return url.href
}

function TrackingTags({ settings, choice }: { settings: TrackingSettings; choice?: Choice | null }) {
  const pathname = usePathname()
  const analytics = analyticsAllowed(choice) ? settings.analytics : ""
  const ads = adsAllowed(choice) ? settings.ads : ""
  const { lead, phone, whatsapp } = settings
  const configured = useRef(new Set<string>())
  const lastView = useRef("")
  const previous = useRef({ analytics: "", ads: "" })

  useEffect(() => {
    const browser = window as GoogleWindow
    const before = previous.current
    previous.current = { analytics, ads }
    if ((!analytics && before.analytics) || (!ads && before.ads)) {
      browser.gtag?.("consent", "update", consentCommands(!!analytics, !!ads))
      clearTrackingCookies(!analytics && !!before.analytics, !ads && !!before.ads)
      if (!analytics) lastView.current = ""
      try {
        if (localStorage.getItem(storageKey) && !fallback) {
          location.reload()
          return
        }
      } catch {
        // Consent has already been updated, including when storage is disabled.
      }
    }
    if (!analytics && !ads) return
    if (!browser.gtag) {
      browser.dataLayer = browser.dataLayer || []
      // Keep Google's documented command format, which uses an Arguments object.
      // eslint-disable-next-line prefer-rest-params
      browser.gtag = function () { browser.dataLayer?.push(arguments) }
      browser.gtag("consent", "default", consentCommands(false, false))
      browser.gtag("js", new Date())
      const script = document.createElement("script")
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${analytics || ads}`
      document.head.appendChild(script)
    }
    const gtag = browser.gtag
    gtag("consent", "update", consentCommands(!!analytics, !!ads))

    if (analytics && !configured.current.has(analytics)) {
      gtag("config", analytics, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
      configured.current.add(analytics)
    }
    if (ads && !configured.current.has(ads)) {
      gtag("config", ads, { allow_ad_personalization_signals: false })
      configured.current.add(ads)
    }
    if (analytics && lastView.current !== pathname) {
      lastView.current = pathname
      gtag("event", "page_view", {
        send_to: analytics,
        page_title: document.title,
        page_location: pageLocation(pathname),
        page_referrer: document.referrer ? new URL(document.referrer).origin : "",
      })
    }

    function record(event: Event) {
      const key = (event as CustomEvent<{ event: ConversionEvent }>).detail?.event
      const name = key && Object.hasOwn(eventNames, key) ? eventNames[key] : undefined
      if (analytics && name) gtag("event", name, { send_to: analytics })
      const label = key === "lead_form_success" ? lead : key === "phone_click" ? phone : key === "whatsapp_click" ? whatsapp : ""
      if (ads && label) gtag("event", "conversion", { send_to: `${ads}/${label}` })
    }

    window.addEventListener("habita:conversion", record)
    return () => window.removeEventListener("habita:conversion", record)
  }, [analytics, ads, pathname, lead, phone, whatsapp])

  return null
}

function clearTrackingCookies(analytics: boolean, ads: boolean) {
  const root = new URL(site.url).hostname.replace(/^www\./, "")
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=", 1)[0].trim()
    if ((analytics && /^_ga(?:_|$)/.test(name)) || (ads && /^_(gcl_|gac_)/.test(name))) {
      const expiry = `${name}=; Max-Age=0; Path=/; SameSite=Lax`
      document.cookie = expiry
      document.cookie = `${expiry}; Domain=${root}`
    }
  }
}

const Preferences = createContext<(() => void) | null>(null)

export function CookiePreferences() {
  const open = useContext(Preferences)
  return open && <button type="button" className="cookie-preferences" onClick={open}>Preferencias de cookies</button>
}

function Choices({ settings, choice, editing, dismiss }: {
  settings: TrackingSettings
  choice: Choice | null
  editing: boolean
  dismiss: () => void
}) {
  const [customize, setCustomize] = useState(editing)
  const [analytics, setAnalytics] = useState(analyticsAllowed(choice))
  const [ads, setAds] = useState(adsAllowed(choice))
  const panel = useRef<HTMLElement>(null)

  useEffect(() => {
    if (editing) panel.current?.focus()
  }, [editing])

  function save(next: Choice) {
    try {
      localStorage.setItem(storageKey, next)
      fallback = null
    } catch {
      fallback = next
    }
    window.dispatchEvent(new Event(consentEvent))
    dismiss()
  }

  return <aside ref={panel} tabIndex={-1} className="cookie-panel" aria-label="Preferencias de cookies">
    <strong>Cookies y medición</strong>
    <p>Con tu permiso, usamos herramientas de Google para medir el uso de la web y el rendimiento de la publicidad. Puedes cambiar tu elección en cualquier momento. <Link href="/cookies">Política de cookies</Link></p>
    {customize && <fieldset className="cookie-options">
      <legend>Elige qué permites</legend>
      {settings.analytics && <label><input type="checkbox" checked={analytics} onChange={event => setAnalytics(event.currentTarget.checked)} /> Medición de visitas y actividad</label>}
      {settings.ads && <label><input type="checkbox" checked={ads} onChange={event => setAds(event.currentTarget.checked)} /> Medición de publicidad</label>}
    </fieldset>}
    <div className="cookie-actions">
      <button type="button" className="button button-outline" onClick={() => save("essential")}>Solo necesarias</button>
      <button type="button" className="button button-outline" onClick={() => save("all")}>Aceptar todas</button>
      {customize
        ? <button type="button" className="button button-outline" onClick={() => save(analytics && ads ? "all" : analytics ? "analytics" : ads ? "marketing" : "essential")}>Guardar selección</button>
        : <button type="button" className="button button-outline" onClick={() => setCustomize(true)}>Personalizar</button>}
      {editing && <button type="button" className="cookie-preferences" onClick={dismiss}>Cerrar</button>}
    </div>
  </aside>
}

export function Consent({ children, settings }: { children: React.ReactNode; settings: TrackingSettings }) {
  const choice = useSyncExternalStore(subscribe, readChoice, serverChoice)
  const [editing, setEditing] = useState(false)
  const active = !!(settings.analytics || settings.ads)
  return <Preferences.Provider value={active ? () => setEditing(true) : null}>
    {children}
    {active && <TrackingTags settings={settings} choice={choice} />}
    {active && (editing || choice === null) && <Choices key={String(editing)} settings={settings}
      choice={choice ?? null} editing={editing} dismiss={() => setEditing(false)} />}
  </Preferences.Provider>
}
