export const calculatorFields = [
  { id: "value", label: "Valor actual de la vivienda", min: 0.01, max: 10_000_000, placeholder: "Ej. 300.000" },
  { id: "investment", label: "Inversión prevista en mejoras", min: 0, max: 1_000_000, placeholder: "Ej. 7.000" },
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

const scenarioRates = [0.02, 0.04, 0.06]

export function calculateGrowthScenarios(value: number) {
  const valueInCents = Math.round(value * 100)
  return scenarioRates.map(rate => {
    const increaseInCents = Math.round(valueInCents * rate)
    return {
      rate,
      increase: increaseInCents / 100,
      price: (valueInCents + increaseInCents) / 100,
    }
  })
}

export function calculateBreakEven(value: number, investment: number) {
  return {
    price: Math.round(value * 100 + investment * 100) / 100,
    increase: investment,
    increaseRate: investment / value,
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
