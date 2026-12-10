"use client"

import { Calculator as CalculatorIcon, Info } from "lucide-react"
import { useRef, useState } from "react"
import { calculateBreakEven, calculateGrowthScenarios, calculatorFields, euro, formatPercentage, parseCalculatorInput, type CalculatorField } from "@/lib/calculator"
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
  const scenarios = value === null ? null : calculateGrowthScenarios(value)
  const breakEven = value !== null && investment !== null ? calculateBreakEven(value, investment) : null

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
            <label htmlFor={id}>{field.label}{field.id === "investment" && <span>Opcional</span>}</label>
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
        <h3>Posible revalorización</h3>
        <p className="calculator-method">Escenarios ilustrativos sobre el valor que indicas.</p>
        {scenarios ? <table className="calculator-scenarios" aria-label="Escenarios de revalorización">
          <thead><tr><th scope="col">Subida</th><th scope="col">Aumento de valor</th><th scope="col">Valor resultante</th></tr></thead>
          <tbody>{scenarios.map(scenario => <tr key={scenario.rate}>
            <th scope="row">+{formatPercentage(scenario.rate)}</th>
            <td>{euro.format(scenario.increase)}</td>
            <td>{euro.format(scenario.price)}</td>
          </tr>)}</tbody>
        </table> : <p className="calculator-empty">Introduce el valor de la vivienda para ver los escenarios.</p>}
        {breakEven && <dl className="result-metrics">
          <div><dt>Precio de equilibrio</dt><dd>{euro.format(breakEven.price)}</dd></div>
          <div><dt>Subida necesaria para recuperar la inversión</dt><dd>{euro.format(breakEven.increase)} · {formatPercentage(breakEven.increaseRate)}</dd></div>
        </dl>}
      </div>
    </div>
    <div className="calculator-foot">
      <p className="notice"><Info size={19} aria-hidden="true" /> <span>El estudio personalizado valora el potencial de la vivienda según su estado, su zona y las mejoras propuestas. Para calcular el equilibrio, incluye los gastos que quieras recuperar.</span></p>
      <StudyLink location="calculator">Quiero analizar mi vivienda</StudyLink>
    </div>
  </>
}
