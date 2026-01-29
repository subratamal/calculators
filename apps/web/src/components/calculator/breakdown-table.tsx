'use client'

import { useLocale } from '@/contexts/locale-context'
import { formatCurrency } from '@workspace/utils'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface BreakdownRow {
  year: number
  startBalance: number
  interest: number
  endBalance: number
  totalInterest: number
}

interface BreakdownTableProps {
  data: BreakdownRow[]
  showContributions?: boolean
  contributions?: number
}

export function BreakdownTable({ data }: BreakdownTableProps) {
  const { region } = useLocale()

  const fmt = (value: number) => formatCurrency(value, region)

  return (
    <div className="rounded-md border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Year</TableHead>
              <TableHead className="text-right">Start Balance</TableHead>
              <TableHead className="text-right">Interest</TableHead>
              <TableHead className="text-right">End Balance</TableHead>
              <TableHead className="text-right">Total Interest</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((row) => (
              <TableRow key={row.year}>
                <TableCell className="font-medium">{row.year}</TableCell>
                <TableCell className="text-right">{fmt(row.startBalance)}</TableCell>
                <TableCell className="text-right text-green-600 dark:text-green-400">
                  +{fmt(row.interest)}
                </TableCell>
                <TableCell className="text-right font-medium">{fmt(row.endBalance)}</TableCell>
                <TableCell className="text-right">{fmt(row.totalInterest)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
