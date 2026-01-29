'use client'

import { createContext, useContext, useState, useEffect } from 'react'

interface SessionContextValue {
  sessionId: string | null
  isAnonymous: boolean
}

const SessionContext = createContext<SessionContextValue | null>(null)

const SESSION_STORAGE_KEY = 'calculator-session-id'
const SESSION_EXPIRY_KEY = 'calculator-session-expiry'
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

function generateSessionId(): string {
  return crypto.randomUUID()
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(SESSION_STORAGE_KEY)
    const expiry = localStorage.getItem(SESSION_EXPIRY_KEY)

    const now = Date.now()

    if (stored && expiry && parseInt(expiry) > now) {
      // Valid session exists
      setSessionId(stored)
      // Extend expiry on activity
      localStorage.setItem(SESSION_EXPIRY_KEY, String(now + THIRTY_DAYS_MS))
    } else {
      // Create new session
      const newSessionId = generateSessionId()
      localStorage.setItem(SESSION_STORAGE_KEY, newSessionId)
      localStorage.setItem(SESSION_EXPIRY_KEY, String(now + THIRTY_DAYS_MS))
      setSessionId(newSessionId)
    }

    setIsInitialized(true)
  }, [])

  const value: SessionContextValue = {
    sessionId,
    isAnonymous: true, // This will be updated based on Clerk auth state
  }

  if (!isInitialized) {
    return null
  }

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}
