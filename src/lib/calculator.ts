export const calculatorFields = [
  { id: "value", label: "Valor actual de la vivienda", min: 0.01, max: 10_000_000, placeholder: "Ej. 300.000" },
  { id: "investment", label: "Inversión prevista en mejoras", min: 0, max: 1_000_000, placeholder: "Ej. 5.000" },
] as const

export type CalculatorField = (typeof calculatorFields)[number]

export function parseCalculatorInput(raw: string, field: CalculatorField) {
  const cleaned = raw.trim()
  const groupedInSpanish = /^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(cleaned)
  const ungrouped = groupedInSpanish ? cleaned.replaceAll(".", "") : cleaned
  const decimal = ungrouped.replace(",", ".")
  if (!/^\d+(?:\.\d{1,2})?$/.test(decimal)) return null

  const value = Number(decimal)
  return value >= field.min && value <= field.max ? value : null
}

export const revaluationModel = { maximumIncreaseRate: 0.15, investmentScale: 0.10 }

export function calculateRevaluation(value: number, investment: number) {
  const valueInCents = Math.round(value * 100)
  const investmentInCents = Math.round(investment * 100)
  const investmentRate = investmentInCents / valueInCents
  const { maximumIncreaseRate, investmentScale } = revaluationModel
  const increaseRate = maximumIncreaseRate * -Math.expm1(-investmentRate / investmentScale)
  const increaseInCents = Math.round(valueInCents * increaseRate)

  return {
    increase: increaseInCents / 100,
    increaseRate: increaseInCents / valueInCents,
    finalValue: (valueInCents + increaseInCents) / 100,
    balance: (increaseInCents - investmentInCents) / 100,
    breakEven: (valueInCents + investmentInCents) / 100,
    investmentRate,
  }
}

export const euro = new Intl.NumberFormat("es-ES", {
  style: "currency", currency: "EUR", maximumFractionDigits: 2, minimumFractionDigits: 0,
  useGrouping: "always",
})

const percentage = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 2 })

export function formatPercentage(rate: number) {
  return rate > 0 && rate < 0.0001 ? "Menos del 0,01 %" : percentage.format(rate)
}
