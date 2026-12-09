"use client"

import { ArrowLeft, ArrowRight, Check, Info, LoaderCircle } from "lucide-react"
import { useRef, useState, type FormEvent, type InputHTMLAttributes } from "react"
import { contactFields, initialLead, options, propertyFields, validateLead, type LeadErrors, type LeadField, type LeadFormValues } from "@/lib/leads"
import { track } from "@/lib/analytics"

type TextField = Exclude<LeadField, "privacy_accepted" | "website" | "comments">

const fields: Record<TextField, { label: string; placeholder?: string; props?: InputHTMLAttributes<HTMLInputElement> }> = {
  location: { label: "Localidad o código postal", placeholder: "Ej. Madrid o 28014", props: { maxLength: 100 } },
  property_type: { label: "Tipo de vivienda" },
  property_size: { label: "Superficie aproximada (m²)", placeholder: "Ej. 85", props: { inputMode: "decimal" } },
  bedrooms: { label: "Número de habitaciones", placeholder: "Ej. 3", props: { inputMode: "numeric" } },
  estimated_property_value: { label: "Valor estimado (€)", placeholder: "Ej. 300000", props: { inputMode: "decimal" } },
  property_condition: { label: "Estado actual" },
  furnished: { label: "Mobiliario" },
  sale_timeline: { label: "¿Cuándo piensas vender?" },
  already_listed: { label: "¿La vivienda está anunciada?" },
  full_name: { label: "Nombre", placeholder: "Tu nombre y apellidos", props: { autoComplete: "name", maxLength: 100 } },
  phone: { label: "Teléfono", placeholder: "Tu número de teléfono", props: { type: "tel", autoComplete: "tel" } },
  email: { label: "Correo electrónico", placeholder: "Tu correo electrónico", props: { type: "email", autoComplete: "email", maxLength: 254 } },
}

export function LeadForm({ enabled }: { enabled: boolean }) {
  const [values, setValues] = useState(initialLead)
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState<LeadErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle")
  const [message, setMessage] = useState("")
  const started = useRef(false)
  const pending = useRef(false)
  const submission = useRef<{ payload: string; id: string } | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const confirmation = useRef<HTMLHeadingElement>(null)

  function update<K extends LeadField>(field: K, value: LeadFormValues[K]) {
    setValues(current => ({ ...current, [field]: value }))
    setErrors(current => ({ ...current, [field]: undefined }))
    if (field !== "website" && !started.current) {
      started.current = true
      track("lead_form_start")
    }
  }

  function goTo(next: number, field?: LeadField) {
    setStep(next)
    requestAnimationFrame(() => field ? document.getElementById(`lead-${field}`)?.focus() : heading.current?.focus())
  }

  function showErrors(nextErrors: LeadErrors) {
    setErrors(nextErrors)
    const propertyError = propertyFields.find(field => nextErrors[field])
    const contactError = contactFields.find(field => nextErrors[field])
    if (propertyError) goTo(1, propertyError)
    else if (contactError) goTo(2, contactError)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    setMessage("")
    const { errors: nextErrors } = validateLead(values)
    if (step === 1) {
      if (propertyFields.some(field => nextErrors[field])) showErrors(nextErrors)
      else {
        setErrors({})
        goTo(2)
      }
      return
    }
    if (Object.keys(nextErrors).length) {
      showErrors(nextErrors)
      if (nextErrors.website) setMessage(nextErrors.website)
      return
    }
    if (!enabled) {
      setMessage("El formulario todavía no está operativo. La solicitud no se ha enviado.")
      return
    }

    pending.current = true
    setStatus("submitting")
    try {
      const payload = JSON.stringify(values)
      if (submission.current?.payload !== payload) submission.current = { payload, id: crypto.randomUUID() }
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": submission.current.id },
        body: payload,
        signal: AbortSignal.timeout(12_000),
      })
      const data = await response.json() as { message?: string; errors?: LeadErrors }
      if (response.status === 201) {
        setValues(initialLead)
        setStatus("success")
        track("lead_form_success")
        requestAnimationFrame(() => confirmation.current?.focus())
        return
      }
      if (data.errors) showErrors(data.errors)
      setMessage(data.message || "No se pudo enviar la solicitud. Inténtalo de nuevo.")
    } catch {
      setMessage("No se pudo confirmar la solicitud. Revisa tu conexión y vuelve a intentarlo.")
    } finally {
      pending.current = false
      setStatus(current => current === "success" ? current : "idle")
    }
  }

  function renderField(field: TextField) {
    const { label, placeholder, props } = fields[field]
    const id = `lead-${field}`
    const required = field !== "estimated_property_value"
    const error = errors[field]
    const selectOptions = field in options ? options[field as keyof typeof options] : null
    const attributes = { id, name: field, required, value: values[field], "aria-invalid": !!error, "aria-describedby": error ? `${id}-error` : undefined }

    return <div key={field} className="form-field">
      <label htmlFor={id}>{label}{!required && <span> · Opcional</span>}</label>
      {selectOptions ? <select {...attributes} onChange={event => update(field, event.currentTarget.value)}>
        <option value="">Selecciona</option>
        {selectOptions.map(option => <option key={option} value={option}>{option}</option>)}
      </select> : <input {...props} {...attributes} placeholder={placeholder} onChange={event => update(field, event.currentTarget.value)} />}
      {error && <small id={`${id}-error`} className="input-error">{error}</small>}
    </div>
  }

  if (status === "success") return <div className="lead-form form-success">
    <Check size={30} aria-hidden="true" />
    <h3 ref={confirmation} tabIndex={-1}>Solicitud recibida</h3>
    <p>Hemos guardado los datos de tu vivienda. Podremos ponernos en contacto contigo para valorar los siguientes pasos.</p>
  </div>

  return <form className="lead-form" noValidate onSubmit={submit} aria-labelledby="lead-form-heading" aria-busy={status === "submitting"}>
    <ol className="form-progress" aria-label="Pasos del formulario">
      <li aria-current={step === 1 ? "step" : undefined}><span>{step === 2 ? <Check size={15} aria-hidden="true" /> : "1"}</span> Tu vivienda</li>
      <li aria-current={step === 2 ? "step" : undefined}><span>2</span> Tus datos</li>
    </ol>
    <h3 id="lead-form-heading" tabIndex={-1} ref={heading}>{step === 1 ? "Cuéntanos sobre la vivienda" : "¿Cómo podemos contactar contigo?"}</h3>
    {!enabled && <p className="form-preview"><Info size={16} aria-hidden="true" /> El formulario todavía no está operativo.</p>}
    <div className="form-trap" aria-hidden="true"><label htmlFor="lead-website">Sitio web</label><input id="lead-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={event => update("website", event.currentTarget.value)} /></div>
    <fieldset disabled={status === "submitting"} className="form-grid" aria-label={step === 1 ? "Datos de la vivienda" : "Datos de contacto"}>
      {step === 1 ? propertyFields.map(renderField) : <>
        {renderField("full_name")}{renderField("phone")}{renderField("email")}
        <div className="form-field form-full">
          <label htmlFor="lead-comments">Comentarios <span>· Opcional</span></label>
          <textarea id="lead-comments" name="comments" value={values.comments} maxLength={1500} rows={3} onChange={event => update("comments", event.currentTarget.value)} aria-invalid={!!errors.comments} aria-describedby={errors.comments ? "comments-error" : undefined} />
          {errors.comments && <small id="comments-error" className="input-error">{errors.comments}</small>}
        </div>
        <div className="form-full">
          <div className="privacy-input">
            <input id="lead-privacy_accepted" name="privacy_accepted" type="checkbox" required checked={values.privacy_accepted} onChange={event => update("privacy_accepted", event.currentTarget.checked)} aria-invalid={!!errors.privacy_accepted} aria-describedby={errors.privacy_accepted ? "privacy-error" : undefined} />
            <label htmlFor="lead-privacy_accepted">He leído y acepto la <a href="/privacidad" target="_blank" rel="noopener noreferrer">política de privacidad<span className="sr-only"> (se abre en otra pestaña)</span></a>.</label>
          </div>
          {errors.privacy_accepted && <small id="privacy-error" className="input-error">{errors.privacy_accepted}</small>}
        </div>
      </>}
    </fieldset>
    {message && <p className="form-message" role="alert">{message}</p>}
    <div className="form-actions">
      {step === 2 && <button className="back-button" type="button" disabled={status === "submitting"} onClick={() => { setMessage(""); goTo(1) }}><ArrowLeft size={17} aria-hidden="true" /> Volver</button>}
      <button className="button button-primary" disabled={status === "submitting" || (step === 2 && !enabled)} type="submit">
        {step === 1 ? "Continuar" : status === "submitting" ? "Enviando…" : "Solicitar estudio personalizado"}
        {status === "submitting" ? <LoaderCircle className="spinner" size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
      </button>
    </div>
  </form>
}
