import { NextResponse } from "next/server"
import { hasBearer, leadClient, leadSettings } from "@/lib/env"
import { sendLeadNotifications, smtpSettings } from "@/lib/lead-notifications"

export const runtime = "nodejs"
export const maxDuration = 60

export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store" }
  if (!hasBearer(request, process.env.HABITA_NOTIFICATION_TOKEN)) {
    return NextResponse.json({ message: "Acceso restringido." }, { status: 401, headers })
  }

  const database = leadSettings()
  const smtp = smtpSettings()
  if (!database || !smtp) {
    return NextResponse.json({ message: "La configuración de notificaciones está incompleta." }, { status: 503, headers })
  }

  const result = await sendLeadNotifications(leadClient(database), smtp, null)
  return NextResponse.json(result, { status: result.error ? 503 : 200, headers })
}
