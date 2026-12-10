import "server-only"
import nodemailer from "nodemailer"
import { site } from "@/config/site"
import { leadClient } from "@/lib/env"
import { validLeadEmail, type validateLead } from "@/lib/leads"

type Lead = ReturnType<typeof validateLead>["lead"] & {
  submission_id: string
  created_at: string
  privacy_accepted: boolean
  privacy_accepted_at: string
}

type Notification = {
  notification_id: string
  kind: "internal" | "confirmation"
  attempt: number
  lead: Lead
}

const madridDate = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "long", timeStyle: "short", timeZone: "Europe/Madrid",
})
const euro = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 2 })

export function contactInbox() {
  const address = (process.env.CONTACT_EMAIL?.trim() || site.email).toLowerCase()
  return validLeadEmail(address) ? address : null
}

export function smtpSettings() {
  const host = process.env.SMTP_HOST?.trim()
  const port = Number(process.env.SMTP_PORT)
  const secure = process.env.SMTP_SECURE?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASSWORD
  const to = contactInbox()
  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || port === 25
    || (secure !== "true" && secure !== "false") || !user || !validLeadEmail(user) || !pass || !to) return null

  return {
    to,
    user,
    transport: {
      host, port, secure: secure === "true", requireTLS: secure === "false",
      auth: { user, pass },
      connectionTimeout: 5_000, dnsTimeout: 5_000, greetingTimeout: 5_000, socketTimeout: 8_000,
      disableFileAccess: true, disableUrlAccess: true,
    },
  }
}

function internalText(lead: Lead) {
  return [
    `Solicitud ${lead.submission_id}`,
    `Recibida el ${madridDate.format(new Date(lead.created_at))} (Madrid)`,
    "",
    `Nombre · ${lead.full_name}`,
    `Correo electrónico · ${lead.email}`,
    `Teléfono · ${lead.phone}`,
    `Localidad o código postal · ${lead.municipality ?? lead.postal_code}`,
    `Tipo de vivienda · ${lead.property_type}`,
    `Superficie aproximada · ${lead.property_size} m²`,
    `Habitaciones · ${lead.bedrooms}`,
    `Valor estimado · ${lead.estimated_property_value === null ? "Sin indicar" : euro.format(lead.estimated_property_value)}`,
    `Estado actual · ${lead.property_condition}`,
    `Mobiliario · ${lead.furnished}`,
    `Plazo de venta · ${lead.sale_timeline}`,
    `Anunciada · ${lead.already_listed ? "Sí" : "No"}`,
    `Lectura de la política de privacidad · ${lead.privacy_accepted ? "Confirmada" : "Pendiente"} el ${madridDate.format(new Date(lead.privacy_accepted_at))} (Madrid)`,
    "",
    "Comentarios",
    lead.comments || "Sin comentarios",
  ].join("\n")
}

function smtpFailure(error: unknown) {
  const fault = (error && typeof error === "object" ? error : {}) as {
    code?: string; command?: string; responseCode?: number
  }
  const code = typeof fault.code === "string" && /^[A-Z0-9_]{2,28}$/.test(fault.code) ? fault.code : "SMTP_ERROR"
  const response = Number(fault.responseCode)
  const rejected = Number.isInteger(response) && response >= 400 && response < 600
  const beforeData = /^(CONN|EHLO|HELO|STARTTLS|AUTH(?:\s|$)|MAIL FROM|RCPT TO)/.test(fault.command ?? "")
  return {
    status: rejected || beforeData ? "failed" : "review",
    code: rejected ? `${code}_${response}` : code,
  }
}

export async function sendLeadNotifications(
  database: ReturnType<typeof leadClient>,
  mail: NonNullable<ReturnType<typeof smtpSettings>>,
  submissionId: string | null,
) {
  const result = { sent: 0, failed: 0, review: 0, error: false }
  const smtp = nodemailer.createTransport(mail.transport)

  // Keep the worker within its invocation budget and let concurrent callers
  // claim different rows. Further due messages can be processed on demand.
  for (let i = 0; i < 2; i++) {
    const { data, error } = await database.rpc("claim_habita_lead_notification", {
      p_submission_id: submissionId,
    }).maybeSingle<Notification>()
    if (error) {
      console.error("Habita Valor: no se pudo reclamar una notificación", error.code)
      result.error = true
      break
    }
    if (!data) break

    const { lead, kind } = data
    const internal = kind === "internal"
    let failure: ReturnType<typeof smtpFailure> | undefined
    try {
      const delivery = await smtp.sendMail({
        from: { name: site.name, address: mail.user },
        to: { name: "", address: internal ? mail.to : lead.email },
        replyTo: { name: "", address: internal ? lead.email : mail.to },
        subject: internal ? "Nueva solicitud de estudio | Habita Valor" : "Hemos recibido tu solicitud | Habita Valor",
        messageId: `<${data.notification_id}@${new URL(site.url).hostname.replace(/^www\./, "")}>`,
        text: internal ? internalText(lead) : [
          "Hola,",
          "",
          "Hemos recibido tu solicitud de estudio para preparar tu vivienda. Revisaremos los datos y podremos ponernos en contacto contigo para valorar los siguientes pasos.",
          "",
          `Referencia de tu solicitud · ${lead.submission_id}`,
          "",
          site.name,
          site.email,
          site.phone,
        ].join("\n"),
      })
      if (!delivery.accepted.length) failure = { status: "failed", code: "RECIPIENT_REJECTED" }
    } catch (issue) {
      failure = smtpFailure(issue)
    }

    const status = failure ? failure.status === "failed" ? "failed" : "review" : "sent"
    const retryMinutes = 2 ** data.attempt
    const { data: updated, error: updateError } = await database.from("lead_notifications").update({
      status,
      sent_at: status === "sent" ? new Date().toISOString() : null,
      sending_at: null,
      last_error: failure?.code ?? null,
      next_attempt_at: new Date(Date.now() + retryMinutes * 60_000).toISOString(),
    }).eq("id", data.notification_id).eq("status", "sending").eq("attempts", data.attempt).select("id").maybeSingle()

    if (updateError || !updated) {
      console.error("Habita Valor: no se pudo registrar el resultado de una notificación", updateError?.code)
      result.error = true
      break
    }
    result[status]++
  }
  return result
}
