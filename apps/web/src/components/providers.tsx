'use client'

import { ConvexProvider, ConvexReactClient } from 'convex/react'
import { ThemeProvider } from 'next-themes'
import { LocaleProvider } from '@/contexts/locale-context'
import { SessionProvider } from '@/contexts/session-context'
import { TooltipProvider } from '@workspace/ui/components/tooltip'

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConvexProvider client={convex}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <LocaleProvider>
          <SessionProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </SessionProvider>
        </LocaleProvider>
      </ThemeProvider>
    </ConvexProvider>
  )
}
