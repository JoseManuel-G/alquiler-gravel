import "server-only"
import { createHmac, timingSafeEqual } from "node:crypto"
import { createClient } from "@supabase/supabase-js"
import { legalReady } from "@/config/legal"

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

export function leadClient(settings: NonNullable<ReturnType<typeof leadSettings>>) {
  return createClient(settings.url, settings.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(8_000) }) },
  })
}

export function captureMode() {
  const production = process.env.VERCEL_ENV === "production"
  const mode = process.env.HABITA_CAPTURE_MODE?.trim() || (production ? "public" : "closed")
  if (mode === "test") return "test"
  return mode === "public" && legalReady()
    && (!process.env.VERCEL_ENV || production) ? "public" : "closed"
}

export function hasBearer(request: Request, token: string | undefined) {
  const authorization = request.headers.get("authorization")
  if (!token || token.length < 32 || !authorization) return false
  const received = Buffer.from(authorization)
  const expected = Buffer.from(`Bearer ${token}`)
  return received.length === expected.length && timingSafeEqual(received, expected)
}
