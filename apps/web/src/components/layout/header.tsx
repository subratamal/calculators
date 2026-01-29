'use client'

import Link from 'next/link'
import { useTheme } from 'next-themes'
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs'
import { Calculator, Moon, Sun, Menu, ChevronDown } from 'lucide-react'
import { RegionSelector } from './region-selector'
import { useState, useEffect } from 'react'

export function Header() {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'glass border-b shadow-sm' : ''
      }`}
      style={{
        borderColor: scrolled ? 'hsl(var(--border))' : 'transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
              style={{ background: 'linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(280 80% 50%) 100%)' }}
            >
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:block">Calculators</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { href: '/financial', label: 'Financial' },
              { href: '/investment', label: 'Investment' },
              { href: '/tax', label: 'Tax' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-secondary"
                style={{ color: 'hsl(var(--muted-foreground))' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <RegionSelector />

            {/* Theme toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-secondary"
                style={{ color: 'hsl(var(--muted-foreground))' }}
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            )}

            {/* Auth */}
            <SignedOut>
              <Link
                href="/sign-in"
                className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-secondary"
                style={{ color: 'hsl(var(--muted-foreground))' }}
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="btn-primary px-4 py-2 rounded-lg text-sm font-medium text-white"
              >
                Sign up
              </Link>
            </SignedOut>
            <SignedIn>
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: 'w-9 h-9',
                  },
                }}
              />
            </SignedIn>

            {/* Mobile menu */}
            <button
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-secondary"
              style={{ color: 'hsl(var(--muted-foreground))' }}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
