import { legalReady } from "../config/legal"

export function indexingEnabled() {
  const deployment = process.env.VERCEL_ENV
  const setting = process.env.HABITA_INDEXING_ENABLED?.trim()
  const enabled = setting ? setting === "true" : deployment === "production"
  return legalReady() && enabled && (!deployment || deployment === "production")
}
