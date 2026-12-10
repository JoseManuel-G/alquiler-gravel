import { legalReady } from "../config/legal"

export function indexingEnabled() {
  return legalReady() && process.env.HABITA_INDEXING_ENABLED === "true"
    && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")
}
