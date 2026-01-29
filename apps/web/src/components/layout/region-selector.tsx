'use client'

import { useState, useRef, useEffect } from 'react'
import { Globe, Check, ChevronDown } from 'lucide-react'
import { useLocale } from '@/contexts/locale-context'
import type { Region } from '@workspace/utils'
import { REGIONS } from '@workspace/utils'

const regionOptions: { value: Region; label: string; flag: string }[] = [
  { value: 'US', label: 'United States', flag: '🇺🇸' },
  { value: 'IN', label: 'India', flag: '🇮🇳' },
  { value: 'UK', label: 'United Kingdom', flag: '🇬🇧' },
  { value: 'EU', label: 'European Union', flag: '🇪🇺' },
]

export function RegionSelector() {
  const { region, setRegion, regionConfig } = useLocale()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentOption = regionOptions.find((opt) => opt.value === region)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-secondary"
        style={{ color: 'hsl(var(--muted-foreground))' }}
      >
        <span className="text-base">{currentOption?.flag}</span>
        <span className="hidden sm:inline">{regionConfig.currency}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-56 rounded-xl border shadow-lg overflow-hidden z-50"
          style={{
            backgroundColor: 'hsl(var(--card))',
            borderColor: 'hsl(var(--border))',
          }}
        >
          <div className="p-1">
            {regionOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setRegion(option.value)
                  setIsOpen(false)
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors hover:bg-secondary"
              >
                <span className="text-lg">{option.flag}</span>
                <span className="flex-1 text-left font-medium">{option.label}</span>
                <span style={{ color: 'hsl(var(--muted-foreground))' }} className="text-xs">
                  {REGIONS[option.value].currencySymbol}
                </span>
                {option.value === region && (
                  <Check className="w-4 h-4" style={{ color: 'hsl(262 83% 58%)' }} />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
