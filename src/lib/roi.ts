export const calculatorFields = [
  { id: "value", label: "Valor actual de la vivienda", min: 0, max: 10_000_000, sliderMax: 1_000_000, step: 5_000, unit: "€", initial: 300_000 },
  { id: "investment", label: "Inversión total en mejoras", min: 0, max: 1_000_000, sliderMax: 30_000, step: 250, unit: "€", initial: 7_000 },
  { id: "rate", label: "Revalorización hipotética", min: 0, max: 100, sliderMax: 25, step: 0.1, unit: "%", initial: 5 },
] as const

export type CalculatorField = (typeof calculatorFields)[number]

export function parseCalculatorInput(raw: string, field: CalculatorField) {
  if (raw.trim() === "") return null
  const value = Number(raw)
  return Number.isFinite(value) && value >= field.min && value <= field.max ? value : null
}

function cents(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100
}

export function calculateRoi(value: number, investment: number, rate: number) {
  const increase = cents(value * rate / 100)
  const potential = cents(value + increase)
  const benefit = cents(increase - investment)
  const roi = investment > 0 ? benefit / investment * 100 : null
  const breakEven = value > 0 ? investment / value * 100 : null
  return { increase, potential, benefit, roi, breakEven }
}

export const euro = new Intl.NumberFormat("es-ES", {
  style: "currency", currency: "EUR", maximumFractionDigits: 2, minimumFractionDigits: 0,
  useGrouping: "always",
})
export const percentage = new Intl.NumberFormat("es-ES", { style: "percent", maximumFractionDigits: 2 })

export function formatPercentage(value: number) {
  return percentage.format(value / 100)
}
