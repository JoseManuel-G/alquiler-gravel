export type ConversionEvent =
  | "study_click"
  | "lead_form_start"
  | "lead_form_success"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "calculator_interaction"
  | "comparison_interaction"

export function track(event: ConversionEvent, detail: Record<string, string> = {}) {
  window.dispatchEvent(new CustomEvent("habita:conversion", { detail: { event, ...detail } }))
}
