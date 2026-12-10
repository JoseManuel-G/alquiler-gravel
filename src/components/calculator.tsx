"use client"

import { Calculator as CalculatorIcon, Info } from "lucide-react"
import { useRef, useState } from "react"
import { calculateBreakEven, calculatorFields, euro, formatPercentage, parseCalculatorInput, type CalculatorField } from "@/lib/calculator"
import { track } from "@/lib/analytics"
import { StudyLink } from "./links"

export function Calculator() {
  const [values, setValues] = useState({ value: "", investment: "" })
  const tracked = useRef(false)
  const amounts = {
    value: parseCalculatorInput(values.value, calculatorFields[0]),
    investment: parseCalculatorInput(values.investment, calculatorFields[1]),
  }
  const { value, investment } = amounts
  const result = value !== null && investment !== null ? calculateBreakEven(value, investment) : null

  function update(id: CalculatorField["id"], next: string) {
    setValues(current => ({ ...current, [id]: next }))
    if (!tracked.current && next.trim()) {
      tracked.current = true
      track("calculator_interaction")
    }
  }

  return <>
    <div className="calculator-layout">
      <div className="calculator-inputs">
        <h3><CalculatorIcon size={20} aria-hidden="true" /> Tus importes</h3>
        {calculatorFields.map(field => {
          const id = `calc-${field.id}`
          const invalid = !!values[field.id].trim() && amounts[field.id] === null
          return <div key={field.id} className="calculator-field">
            <label htmlFor={id}>{field.label}</label>
            <div className="number-entry">
              <input id={id} type="text" inputMode="decimal" maxLength={14} placeholder={field.placeholder}
                value={values[field.id]} aria-invalid={invalid} aria-describedby={invalid ? `${id}-error` : undefined}
                onChange={event => update(field.id, event.currentTarget.value)} />
              <span aria-hidden="true">€</span>
            </div>
            {invalid && <small id={`${id}-error`} className="input-error">Introduce un importe entre {euro.format(field.min)} y {euro.format(field.max)}.</small>}
          </div>
        })}
      </div>
      <div className="calculator-results" aria-live="polite" aria-atomic="true">
        <h3>Precio de venta de equilibrio</h3>
        {result ? <>
          <p className="result-feature"><strong>{euro.format(result.price)}</strong></p>
          <dl className="result-metrics">
            <div><dt>Aumento necesario</dt><dd>{euro.format(result.increase)}</dd></div>
            <div><dt>Sobre el valor actual</dt><dd>{formatPercentage(result.increaseRate)}</dd></div>
          </dl>
        </> : <p className="calculator-empty">Introduce los dos importes para calcular el precio de equilibrio.</p>}
      </div>
    </div>
    <div className="calculator-foot">
      <p className="notice"><Info size={19} aria-hidden="true" /> <span>El cálculo suma el valor de referencia y la inversión prevista. Los gastos de venta, financiación e impuestos pueden cambiar el resultado.</span></p>
      <StudyLink location="calculator">Quiero analizar mi vivienda</StudyLink>
    </div>
  </>
}
