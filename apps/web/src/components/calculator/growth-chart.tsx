'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { useLocale } from '@/contexts/locale-context'
import { formatCurrencyCompact } from '@workspace/utils'

interface ChartDataPoint {
  year: number
  principal: number
  interest: number
  total: number
}

interface GrowthChartProps {
  data: ChartDataPoint[]
  showPrincipal?: boolean
}

export function GrowthChart({ data, showPrincipal = true }: GrowthChartProps) {
  const { region } = useLocale()

  const formatYAxis = (value: number) => formatCurrencyCompact(value, region)

  const formatTooltip = (value: number) =>
    new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: region === 'US' ? 'USD' : region === 'IN' ? 'INR' : region === 'UK' ? 'GBP' : 'EUR',
      maximumFractionDigits: 0,
    }).format(value)

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="year"
          tickFormatter={(value) => `Y${value}`}
          className="text-xs"
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
        />
        <YAxis
          tickFormatter={formatYAxis}
          className="text-xs"
          tick={{ fill: 'hsl(var(--muted-foreground))' }}
          width={60}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--popover))',
            border: '1px solid hsl(var(--border))',
            borderRadius: 'var(--radius)',
          }}
          labelStyle={{ color: 'hsl(var(--popover-foreground))' }}
          formatter={(value: number, name: string) => [formatTooltip(value), name]}
          labelFormatter={(label) => `Year ${label}`}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="total"
          name="Total Value"
          stroke="hsl(var(--primary))"
          fillOpacity={1}
          fill="url(#colorTotal)"
          strokeWidth={2}
        />
        {showPrincipal && (
          <Area
            type="monotone"
            dataKey="principal"
            name="Principal"
            stroke="hsl(var(--chart-2))"
            fillOpacity={1}
            fill="url(#colorPrincipal)"
            strokeWidth={2}
          />
        )}
      </AreaChart>
    </ResponsiveContainer>
  )
}
