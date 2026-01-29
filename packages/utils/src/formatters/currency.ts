import { REGIONS, DEFAULT_REGION } from '../constants'
import type { Region } from '../types'

export function formatCurrency(
  value: number,
  region: Region = DEFAULT_REGION,
  options: Intl.NumberFormatOptions = {}
): string {
  const config = REGIONS[region]

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: config.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  }).format(value)
}

export function formatCurrencyCompact(
  value: number,
  region: Region = DEFAULT_REGION
): string {
  const config = REGIONS[region]

  if (value >= 10_000_000) {
    // 10M+
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.currency,
      notation: 'compact',
      compactDisplay: 'short',
      maximumFractionDigits: 1,
    }).format(value)
  }

  if (value >= 100_000) {
    // 100K+
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.currency,
      notation: 'compact',
      compactDisplay: 'short',
      maximumFractionDigits: 0,
    }).format(value)
  }

  return formatCurrency(value, region)
}

export function parseCurrencyInput(value: string, region: Region = DEFAULT_REGION): number {
  const config = REGIONS[region]

  // Remove currency symbol and whitespace
  let cleaned = value.replace(config.currencySymbol, '').trim()

  // Handle different separators
  if (config.decimalSeparator === ',') {
    // EU format: 1.234,56 -> 1234.56
    cleaned = cleaned.replace(/\./g, '').replace(',', '.')
  } else {
    // US/UK/IN format: 1,234.56 -> 1234.56
    cleaned = cleaned.replace(/,/g, '')
  }

  const parsed = parseFloat(cleaned)
  return isNaN(parsed) ? 0 : parsed
}

export function getCurrencySymbol(region: Region = DEFAULT_REGION): string {
  return REGIONS[region].currencySymbol
}
