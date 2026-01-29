import type { Region, RegionConfig } from './types'

export const REGIONS: Record<Region, RegionConfig> = {
  US: {
    code: 'US',
    name: 'United States',
    currency: 'USD',
    currencySymbol: '$',
    locale: 'en-US',
    decimalSeparator: '.',
    thousandsSeparator: ',',
    dateFormat: 'MM/DD/YYYY',
  },
  IN: {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    currencySymbol: '₹',
    locale: 'en-IN',
    decimalSeparator: '.',
    thousandsSeparator: ',',
    dateFormat: 'DD/MM/YYYY',
  },
  UK: {
    code: 'UK',
    name: 'United Kingdom',
    currency: 'GBP',
    currencySymbol: '£',
    locale: 'en-GB',
    decimalSeparator: '.',
    thousandsSeparator: ',',
    dateFormat: 'DD/MM/YYYY',
  },
  EU: {
    code: 'EU',
    name: 'European Union',
    currency: 'EUR',
    currencySymbol: '€',
    locale: 'de-DE',
    decimalSeparator: ',',
    thousandsSeparator: '.',
    dateFormat: 'DD.MM.YYYY',
  },
}

export const DEFAULT_REGION: Region = 'US'

export const COMPOUNDING_FREQUENCIES = [
  { value: '1', label: 'Annually' },
  { value: '2', label: 'Semi-annually' },
  { value: '4', label: 'Quarterly' },
  { value: '12', label: 'Monthly' },
  { value: '365', label: 'Daily' },
] as const

export const ANONYMOUS_SESSION_EXPIRY_DAYS = 30
