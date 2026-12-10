"use client"

import { Calculator as CalculatorIcon, Info } from "lucide-react"
import { useRef, useState } from "react"
import {
  calculateRenovation, calculatorFields, euro, formatPercentage, parseCalculatorInput, type CalculatorField,
} from "@/lib/calculator"
import { track } from "@/lib/analytics"
import { StudyLink } from "./links"

export function Calculator() {
  const [values, setValues] = useState({ value: "", investment: "", reference: "" })
  const tracked = useRef(false)
  const amounts = {
    value: parseCalculatorInput(values.value, calculatorFields[0]),
    investment: parseCalculatorInput(values.investment, calculatorFields[1]),
    reference: parseCalculatorInput(values.reference, calculatorFields[2]),
  }
  const { value, investment, reference } = amounts
  const result = value !== null && investment !== null
    ? calculateRenovation(value, investment, reference)
    : null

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
          const optional = field.id === "reference"
          const invalid = !!values[field.id].trim() && amounts[field.id] === null
          const description = invalid ? `${id}-error` : optional ? `${id}-hint` : undefined
          return <div key={field.id} className="calculator-field">
            <label htmlFor={id}>{field.label}{optional && <span className="calculator-optional">Opcional</span>}</label>
            <div className="number-entry">
              <input id={id} type="text" inputMode="decimal" maxLength={14} placeholder={field.placeholder}
                value={values[field.id]} aria-invalid={invalid} aria-describedby={description}
                onChange={event => update(field.id, event.currentTarget.value)} />
              <span aria-hidden="true">€</span>
            </div>
            {invalid && <small id={`${id}-error`} className="input-error">Introduce un importe entre {euro.format(field.min)} y {euro.format(field.max)}.</small>}
            {optional && <small id={`${id}-hint`}>Usa precios de cierre recientes de viviendas de tu zona con características y reformas similares.</small>}
          </div>
        })}
      </div>
      <div className="calculator-results">
        <h3>¿A qué precio tendrías que vender?</h3>
        <div aria-live="polite" aria-atomic="true">
          {result && value !== null && investment !== null ? <>
            <dl className="result-metrics">
              <div className="calculator-break-even">
                <dt>Precio de venta para recuperar la inversión</dt>
                <dd className="calculator-break-even-price">{euro.format(result.breakEven)}</dd>
                <dd className="calculator-required-increase">Subida necesaria de {euro.format(investment)} ({formatPercentage(result.requiredIncreaseRate)}) sobre {euro.format(value)}.</dd>
              </div>
              {result.comparison && reference !== null && <>
                <div>
                  <dt>Diferencia respecto al valor actual</dt>
                  <dd>{result.comparison.priceDifference > 0 && "+"}{euro.format(result.comparison.priceDifference)}</dd>
                </div>
                <div>
                  <dt>Saldo tras pagar la reforma si vendes por {euro.format(reference)}</dt>
                  <dd>{result.comparison.balance > 0 && "+"}{euro.format(result.comparison.balance)}</dd>
                </div>
              </>}
            </dl>
            {reference === null && <p className="calculator-method">Añade un precio de venta comparable para ver si cubrirías la reforma a ese precio.</p>}
          </> : <p className="calculator-method">Introduce el valor actual y la inversión prevista para calcular el precio de equilibrio.</p>}
        </div>
      </div>
    </div>
    <div className="calculator-foot">
      <p className="notice"><Info size={19} aria-hidden="true" /> <span>El cálculo recoge el coste de la reforma. Los impuestos, los gastos de venta y la financiación pueden afectar al saldo.</span></p>
      <StudyLink location="calculator">Quiero analizar mi vivienda</StudyLink>
    </div>
  </>
}
