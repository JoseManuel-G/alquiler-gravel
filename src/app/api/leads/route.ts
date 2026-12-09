import { createHmac } from "node:crypto"
import { isIP } from "node:net"
import { after, NextResponse } from "next/server"
import { site } from "@/config/site"
import { captureMode, hasBearer, leadClient, leadSettings } from "@/lib/env"
import { contactInbox, sendLeadNotifications, smtpSettings } from "@/lib/lead-notifications"
import { initialLead, validateLead } from "@/lib/leads"

export const runtime = "nodejs"
export const maxDuration = 60

const bodyLimit = 12_000
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function respond(message: string, status: number, extra: Record<string, unknown> = {}) {
  return NextResponse.json({ message, ...extra }, { status, headers: { "Cache-Control": "no-store" } })
}

async function parseBody(request: Request) {
  if (!request.body || Number(request.headers.get("content-length")) > bodyLimit) return null
  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let bytes = 0
  let body = ""
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) return JSON.parse(body + decoder.decode()) as unknown
      bytes += value.byteLength
      if (bytes > bodyLimit) {
        await reader.cancel()
        return null
      }
      body += decoder.decode(value, { stream: true })
    }
  } catch {
    return null
  } finally {
    reader.releaseLock()
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  const host = request.headers.get("host")
  const directOrigin = new URL(request.url).origin
  const proxiedOrigin = host ? `${new URL(request.url).protocol}//${host}` : null
  const trustedVercelOrigin = process.env.VERCEL === "1" && host ? `https://${host}` : null
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && ![directOrigin, proxiedOrigin, site.url, trustedVercelOrigin].includes(origin))) {
    return respond("La solicitud debe enviarse desde el formulario de la web.", 403)
  }
  const mode = captureMode()
  if (mode === "closed" || (mode === "test" && !hasBearer(request, process.env.HABITA_TEST_TOKEN))) {
    return respond("El formulario todavía no está operativo. La solicitud no se ha enviado.", 503)
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return respond("Formato de solicitud inválido.", 415)
  }

  const attempt = request.headers.get("idempotency-key") || ""
  const body = await parseBody(request)
  if (!body || typeof body !== "object" || Array.isArray(body) || !uuid.test(attempt)) {
    return respond("La solicitud no tiene un formato válido.", 400)
  }
  let input: unknown = body
  if (mode === "test") {
    const email = contactInbox()
    if (!email || Object.keys(body).length) return respond("Envía un objeto vacío para ejecutar la prueba ficticia.", 400)
    input = {
      ...initialLead,
      full_name: "PRUEBA CONTROLADA Habita Valor",
      phone: "+12025550144",
      email,
      location: "28014",
      property_type: "Piso",
      property_size: "85",
      bedrooms: "3",
      property_condition: "Buen estado",
      furnished: "Amueblada",
      sale_timeline: "Aún no lo sé",
      already_listed: "No",
      comments: `PRUEBA CONTROLADA ${attempt}. Datos ficticios.`,
      privacy_accepted: true,
    }
  }

  const { errors, lead } = validateLead(input)
  if (Object.keys(errors).length) return respond("Revisa los campos indicados.", 422, { errors })

  const settings = leadSettings()
  if (!settings) return respond("El formulario todavía no está operativo. La solicitud no se ha enviado.", 503)

  const forwarding = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null
  const ip = forwarding?.split(",")[0].trim() || ""
  const identity = mode === "test" ? "controlled-test" : isIP(ip) ? ip : "unavailable"
  const bucket = createHmac("sha256", settings.secret).update(identity).digest("hex")
  const supabase = leadClient(settings)
  const { data: outcome, error } = await supabase.rpc("submit_habita_lead", {
    p_submission_id: attempt,
    p_rate_key: bucket,
    p_lead: lead,
  }).single()

  if (error || !outcome) {
    console.error("Habita Valor: no se pudo guardar la solicitud", error?.code)
    return respond("No se pudo confirmar la solicitud. Puedes volver a intentarlo.", 503)
  }
  const result = outcome as { stored: boolean; limited: boolean; conflict: boolean }
  if (result.limited) return respond("Se han recibido varias solicitudes. Inténtalo de nuevo en unos minutos.", 429)
  if (result.conflict) return respond("La solicitud cambió durante el envío. Revisa los datos e inténtalo de nuevo.", 409)
  if (!result.stored) return respond("No se pudo confirmar la solicitud. Puedes volver a intentarlo.", 503)
  const mail = smtpSettings()
  if (mail) after(async () => { await sendLeadNotifications(supabase, mail, attempt) })
  return respond("Tu solicitud se ha recibido correctamente.", 201, { submissionId: attempt })
}
