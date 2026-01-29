import type { Metadata } from 'next'
import { Noto_Sans } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import { Providers } from '@/components/providers'
import './globals.css'

const notoSans = Noto_Sans({
  subsets: ['latin'],
  variable: '--font-noto-sans',
})

export const metadata: Metadata = {
  title: 'Calculators - Financial & Investment Tools',
  description:
    'Free online calculators for compound interest, loans, mortgages, investments, taxes, and more. Make informed financial decisions with our easy-to-use tools.',
  keywords: [
    'calculator',
    'financial calculator',
    'investment calculator',
    'compound interest',
    'loan calculator',
    'mortgage calculator',
    'tax calculator',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${notoSans.variable} font-sans antialiased`}>
          <Providers>{children}</Providers>
        </body>
      </html>
    </ClerkProvider>
  )
}
