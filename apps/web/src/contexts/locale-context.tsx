'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Region } from '@workspace/utils'
import { REGIONS, DEFAULT_REGION } from '@workspace/utils'

interface LocaleContextValue {
  region: Region
  setRegion: (region: Region) => void
  regionConfig: (typeof REGIONS)[Region]
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

const LOCALE_STORAGE_KEY = 'calculator-region'

function detectBrowserRegion(): Region {
  if (typeof window === 'undefined') return DEFAULT_REGION

  const browserLocale = navigator.language || navigator.languages?.[0]
  if (!browserLocale) return DEFAULT_REGION

  const localeMap: Record<string, Region> = {
    'en-US': 'US',
    'en-IN': 'IN',
    'en-GB': 'UK',
    'de-DE': 'EU',
    'fr-FR': 'EU',
    'es-ES': 'EU',
    'it-IT': 'EU',
  }

  // Try exact match first
  if (localeMap[browserLocale]) {
    return localeMap[browserLocale]
  }

  // Try language code only
  const langCode = browserLocale.split('-')[0]
  if (langCode === 'en') return 'US'
  if (['de', 'fr', 'es', 'it', 'nl', 'pt'].includes(langCode)) return 'EU'

  return DEFAULT_REGION
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [region, setRegionState] = useState<Region>(DEFAULT_REGION)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Check localStorage first
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Region | null
    if (stored && REGIONS[stored]) {
      setRegionState(stored)
    } else {
      // Detect from browser
      const detected = detectBrowserRegion()
      setRegionState(detected)
    }
    setIsInitialized(true)
  }, [])

  const setRegion = useCallback((newRegion: Region) => {
    setRegionState(newRegion)
    localStorage.setItem(LOCALE_STORAGE_KEY, newRegion)
  }, [])

  const value: LocaleContextValue = {
    region,
    setRegion,
    regionConfig: REGIONS[region],
  }

  // Prevent flash of wrong locale
  if (!isInitialized) {
    return null
  }

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context
}
