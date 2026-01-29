'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@workspace/ui/components/card'
import { cn } from '@workspace/ui/lib/utils'

interface CalculatorCardProps {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
}

export function CalculatorCard({ title, description, children, className }: CalculatorCardProps) {
  return (
    <Card className={cn('', className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}
