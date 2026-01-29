export type Region = 'US' | 'IN' | 'UK' | 'EU'

export interface RegionConfig {
  code: Region
  name: string
  currency: string
  currencySymbol: string
  locale: string
  decimalSeparator: string
  thousandsSeparator: string
  dateFormat: string
}

export interface CalculatorInput {
  name: string
  label: string
  type: 'number' | 'percentage' | 'currency' | 'select' | 'slider'
  min?: number
  max?: number
  step?: number
  defaultValue: number | string
  options?: { value: string; label: string }[]
  tooltip?: string
}

export interface CalculatorResult {
  label: string
  value: number
  format: 'currency' | 'percentage' | 'number'
  highlight?: boolean
}

export interface ChartDataPoint {
  label: string
  value: number
  [key: string]: string | number
}

export interface SavedCalculation {
  id: string
  calculatorType: string
  name: string
  inputs: Record<string, number | string>
  results: CalculatorResult[]
  createdAt: number
  updatedAt: number
}
