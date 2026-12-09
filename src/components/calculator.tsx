"use client"

import { Calculator as CalculatorIcon, Info } from "lucide-react"
import { useRef, useState } from "react"
import { calculateRoi, calculatorFields, euro, formatPercentage, parseCalculatorInput, type CalculatorField } from "@/lib/roi"
import { track } from "@/lib/analytics"
import { StudyLink } from "./links"

const initial = {
  value: String(calculatorFields[0].initial),
  investment: String(calculatorFields[1].initial),
  rate: String(calculatorFields[2].initial),
}

export function Calculator() {
  const [values, setValues] = useState(initial)
  const tracked = useRef(false)
  const value = parseCalculatorInput(values.value, calculatorFields[0])
  const investment = parseCalculatorInput(values.investment, calculatorFields[1])
  const rate = parseCalculatorInput(values.rate, calculatorFields[2])
  const result = value !== null && investment !== null && rate !== null ? calculateRoi(value, investment, rate) : null

  function update(id: CalculatorField["id"], next: string) {
    setValues(current => ({ ...current, [id]: next }))
    if (!tracked.current) {
      tracked.current = true
      track("calculator_interaction")
    }
  }

  const bars = result && [
    { label: "Valor inicial", value: value!, color: "initial" },
    { label: "Inversión", value: investment!, color: "investment" },
    { label: "Valor potencial", value: result.potential, color: "potential" },
    { label: "Beneficio adicional", value: result.benefit, color: result.benefit < 0 ? "negative" : "benefit" },
  ]
  const scale = bars ? Math.max(...bars.map(bar => Math.abs(bar.value)), 1) : 1

  return <>
    <div className="calculator-layout">
      <div className="calculator-inputs">
        <h3><CalculatorIcon size={20} aria-hidden="true" /> Configura tu escenario</h3>
        {calculatorFields.map(field => {
          const parsed = parseCalculatorInput(values[field.id], field)
          return <div key={field.id} className="calculator-field">
            <label htmlFor={`calc-${field.id}`}>{field.label}</label>
            <div className="number-entry">
              <input id={`calc-${field.id}`} type="number" inputMode="decimal" min={field.min} max={field.max} step="any" value={values[field.id]}
                aria-invalid={parsed === null} aria-describedby={parsed === null ? `calc-${field.id}-error` : field.id === "investment" ? "investment-help" : undefined}
                onChange={event => update(field.id, event.currentTarget.value)} />
              <span aria-hidden="true">{field.unit}</span>
            </div>
            {parsed === null && <small id={`calc-${field.id}-error`} className="input-error">Introduce un valor entre 0 y {field.max.toLocaleString("es-ES")} {field.unit}.</small>}
            <input type="range" min={field.min} max={Math.max(field.sliderMax, parsed ?? 0)} step={field.step}
              value={parsed ?? 0} aria-label={`Deslizador de ${field.label.toLowerCase()}`}
              aria-valuetext={field.unit === "€" ? euro.format(parsed ?? 0) : formatPercentage(parsed ?? 0)}
              onChange={event => update(field.id, event.currentTarget.value)} />
            {field.id === "investment" && <small id="investment-help">Incluye la gestión y los impuestos aplicables.</small>}
          </div>
        })}
      </div>
      <div className="calculator-results" aria-live="polite" aria-atomic="true">
        <h3>Tu escenario hipotético</h3>
        {result && bars ? <>
          <div className="result-feature">
            <span>Valor potencial de la vivienda</span>
            <strong>{euro.format(result.potential)}</strong>
          </div>
          <dl className="result-metrics">
            <div><dt>Incremento del valor</dt><dd>{euro.format(result.increase)}</dd></div>
            <div><dt>Inversión total</dt><dd>{euro.format(investment!)}</dd></div>
            <div><dt>Beneficio adicional</dt><dd className={result.benefit < 0 ? "result-negative" : ""}>{euro.format(result.benefit)}</dd></div>
            <div><dt>Retorno de la inversión</dt><dd className={result.roi !== null && result.roi < 0 ? "result-negative" : ""}>{result.roi === null ? "Sin inversión" : new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 1 }).format(result.roi / 100)}</dd></div>
          </dl>
          <div className="result-chart" aria-label="Comparación de importes">
            {bars.map(bar => <div className="chart-row" key={bar.label}>
              <span>{bar.label}</span>
              <span className="bar-track" aria-hidden="true"><span className={`bar bar-${bar.color}`} style={{ width: `${Math.abs(bar.value) / scale * 100}%` }} /></span>
              <span>{euro.format(bar.value)}</span>
            </div>)}
          </div>
          <p className="break-even"><strong>Punto de equilibrio.</strong> La vivienda tendría que aumentar {euro.format(investment!)}{result.breakEven !== null && ` (${formatPercentage(result.breakEven)} de su valor actual)`} para recuperar la inversión.</p>
        </> : <p className="calculator-empty">Introduce un importe y un porcentaje válidos para ver tu simulación.</p>}
      </div>
    </div>
    <div className="calculator-foot">
      <p className="notice"><Info size={19} aria-hidden="true" /> <span>Esta herramienta ofrece una simulación basada en hipótesis introducidas por el usuario. No constituye una tasación inmobiliaria ni garantiza un incremento del precio de venta. Los resultados no incluyen posibles costes adicionales de comercialización, financiación o fiscalidad de la venta.</span></p>
      <StudyLink location="calculator">Quiero analizar mi vivienda</StudyLink>
    </div>
  </>
}
