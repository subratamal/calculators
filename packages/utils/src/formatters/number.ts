import { REGIONS, DEFAULT_REGION } from '../constants'
import type { Region } from '../types'

export function formatNumber(
  value: number,
  region: Region = DEFAULT_REGION,
  options: Intl.NumberFormatOptions = {}
): string {
  const config = REGIONS[region]

  return new Intl.NumberFormat(config.locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
    ...options,
  }).format(value)
}

export function formatPercentage(
  value: number,
  region: Region = DEFAULT_REGION,
  decimals: number = 2
): string {
  const config = REGIONS[region]

  return new Intl.NumberFormat(config.locale, {
    style: 'percent',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value / 100)
}

export function formatCompact(
  value: number,
  region: Region = DEFAULT_REGION
): string {
  const config = REGIONS[region]

  return new Intl.NumberFormat(config.locale, {
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(value)
}

export function parseNumberInput(value: string, region: Region = DEFAULT_REGION): number {
  const config = REGIONS[region]

  let cleaned = value.trim()

  if (config.decimalSeparator === ',') {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.')
  } else {
    cleaned = cleaned.replace(/,/g, '')
  }

  const parsed = parseFloat(cleaned)
  return isNaN(parsed) ? 0 : parsed
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function roundToDecimals(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals)
  return Math.round(value * factor) / factor
}
