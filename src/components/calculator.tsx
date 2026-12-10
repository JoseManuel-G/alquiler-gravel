"use client"

import { Calculator as CalculatorIcon, Info } from "lucide-react"
import { useRef, useState } from "react"
import {
  calculateRevaluation, calculatorFields, euro, formatPercentage, parseCalculatorInput, revaluationModel, type CalculatorField,
} from "@/lib/calculator"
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
  const result = value !== null && investment !== null
    ? calculateRevaluation(value, investment)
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
      <div className="calculator-results">
        <h3>Posible revalorización</h3>
        <div aria-live="polite" aria-atomic="true">
          {result && value !== null && investment !== null ? <>
            <p className="calculator-method">
              Inversión de {euro.format(investment)} sobre un valor actual de {euro.format(value)}.
            </p>
            <dl className="result-metrics">
              <div className="calculator-final-value">
                <dt>Valor simulado tras las mejoras</dt>
                <dd>{euro.format(result.finalValue)}</dd>
              </div>
              <div>
                <dt>Aumento simulado del valor</dt>
                <dd>{result.increase > 0 && "+"}{euro.format(result.increase)}<small>{formatPercentage(result.increaseRate)} sobre {euro.format(value)}</small></dd>
              </div>
              <div>
                <dt>Saldo tras descontar la reforma</dt>
                <dd>{result.balance > 0 && "+"}{euro.format(result.balance)}<small>Subida menos inversión</small></dd>
              </div>
              <div className="calculator-break-even">
                <dt>Precio para recuperar la inversión</dt>
                <dd>{euro.format(result.breakEven)}<small>{formatPercentage(result.investmentRate)} de subida para cubrir la reforma</small></dd>
              </div>
            </dl>
          </> : <p className="calculator-method">Introduce el valor de la vivienda y la inversión prevista para ver la simulación.</p>}
        </div>
        <details className="calculator-assumptions">
          <summary>Cómo se calcula</summary>
          <p>La simulación aplica una curva exponencial a la proporción entre la inversión y el valor actual. A mayor inversión, más sube el valor simulado, aunque cada euro adicional aporta menos que el anterior.</p>
          <p>El modelo usa un techo teórico del {formatPercentage(revaluationModel.maximumIncreaseRate)} sobre el valor actual. Con una inversión equivalente al {formatPercentage(revaluationModel.investmentScale)} del valor actual se alcanza aproximadamente el 63 % de ese techo.</p>
        </details>
      </div>
    </div>
    <div className="calculator-foot">
      <p className="notice"><Info size={19} aria-hidden="true" /> <span>La simulación es orientativa. El estudio personalizado valora el potencial según el estado de la vivienda, la zona y las mejoras propuestas.</span></p>
      <StudyLink location="calculator">Quiero analizar mi vivienda</StudyLink>
    </div>
  </>
}
