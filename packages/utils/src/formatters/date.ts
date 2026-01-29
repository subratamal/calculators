import { REGIONS, DEFAULT_REGION } from '../constants'
import type { Region } from '../types'

export function formatDate(
  date: Date | number,
  region: Region = DEFAULT_REGION,
  options: Intl.DateTimeFormatOptions = {}
): string {
  const config = REGIONS[region]
  const dateObj = typeof date === 'number' ? new Date(date) : date

  return new Intl.DateTimeFormat(config.locale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(dateObj)
}

export function formatDateShort(
  date: Date | number,
  region: Region = DEFAULT_REGION
): string {
  const config = REGIONS[region]
  const dateObj = typeof date === 'number' ? new Date(date) : date

  return new Intl.DateTimeFormat(config.locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(dateObj)
}

export function formatRelativeTime(date: Date | number): string {
  const dateObj = typeof date === 'number' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - dateObj.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffDays > 30) {
    return formatDate(dateObj)
  }
  if (diffDays > 0) {
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  }
  if (diffHours > 0) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
  }
  if (diffMins > 0) {
    return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
  }
  return 'Just now'
}

export function getYearsFromNow(years: number): Date {
  const date = new Date()
  date.setFullYear(date.getFullYear() + years)
  return date
}
