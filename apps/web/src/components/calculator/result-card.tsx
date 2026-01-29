'use client'

import { Card, CardContent } from '@workspace/ui/components/card'
import { cn } from '@workspace/ui/lib/utils'

interface ResultCardProps {
  label: string
  value: string
  highlight?: boolean
  className?: string
}

export function ResultCard({ label, value, highlight, className }: ResultCardProps) {
  return (
    <Card className={cn(highlight && 'border-primary bg-primary/5', className)}>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground mb-1">{label}</p>
        <p className={cn('text-2xl font-bold', highlight && 'text-primary')}>{value}</p>
      </CardContent>
    </Card>
  )
}
