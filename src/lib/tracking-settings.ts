import { legalReady } from "@/config/legal"

function id(value: string | undefined, pattern: RegExp) {
  const clean = value?.trim() || ""
  return pattern.test(clean) ? clean : ""
}

export function trackingSettings() {
  const enabled = legalReady() && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")
  const label = /^[A-Za-z0-9_-]+$/
  return {
    analytics: enabled ? id(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/) : "",
    ads: enabled ? id(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-\d+$/) : "",
    lead: id(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL, label),
    phone: id(process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL, label),
    whatsapp: id(process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL, label),
  }
}

export type TrackingSettings = ReturnType<typeof trackingSettings>
