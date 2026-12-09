import { createHmac } from "node:crypto"

export function leadSettings() {
  const url = process.env.HABITA_SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const key = process.env.HABITA_SUPABASE_SERVER_KEY?.trim()
  const configuredSecret = process.env.HABITA_RATE_LIMIT_SECRET?.trim()

  if (!url || !key || key.startsWith("sb_publishable_") || (configuredSecret && configuredSecret.length < 32)) return null
  try {
    const endpoint = new URL(url)
    if (endpoint.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(endpoint.hostname)) return null
    const secret = configuredSecret || createHmac("sha256", key).update("habita-valor/leads/rate-limiter/v1").digest("hex")
    return { url: endpoint.origin, key, secret }
  } catch {
    return null
  }
}

export function siteOrigin() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || "")
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : null
  } catch {
    return null
  }
}
