'use client'

import { RotateCcw, Save } from 'lucide-react'
import { Button } from '@workspace/ui/components/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@workspace/ui/components/tabs'
import { useLocale } from '@/contexts/locale-context'
import { formatCurrency, formatPercentage, COMPOUNDING_FREQUENCIES } from '@workspace/utils'
import { useCompoundInterest } from '@/hooks/use-compound-interest'
import { CalculatorCard } from '@/components/calculator/calculator-card'
import { ResultCard } from '@/components/calculator/result-card'
import { CurrencyInput } from '@/components/calculator/currency-input'
import { NumberInput } from '@/components/calculator/number-input'
import { SelectInput } from '@/components/calculator/select-input'
import { GrowthChart } from '@/components/calculator/growth-chart'
import { BreakdownTable } from '@/components/calculator/breakdown-table'

export function CompoundInterestCalculator() {
  const { region } = useLocale()
  const { formState, updateField, reset, result, chartData } = useCompoundInterest()

  const fmt = (value: number) => formatCurrency(value, region)

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <CalculatorCard title="Calculate" description="Enter your investment details">
        <div className="grid gap-6 sm:grid-cols-2">
          <CurrencyInput
            label="Initial Investment"
            value={formState.principal}
            onChange={(v) => updateField('principal', v)}
            min={0}
            max={100000000}
          />
          <CurrencyInput
            label="Monthly Contribution"
            value={formState.monthlyContribution}
            onChange={(v) => updateField('monthlyContribution', v)}
            min={0}
            max={1000000}
          />
          <NumberInput
            label="Annual Interest Rate"
            value={formState.annualRate}
            onChange={(v) => updateField('annualRate', v)}
            min={0}
            max={50}
            step={0.1}
            suffix="%"
          />
          <NumberInput
            label="Investment Period"
            value={formState.years}
            onChange={(v) => updateField('years', v)}
            min={1}
            max={50}
            suffix="years"
          />
          <SelectInput
            label="Compounding Frequency"
            value={formState.compoundingFrequency}
            onChange={(v) => updateField('compoundingFrequency', v)}
            options={COMPOUNDING_FREQUENCIES.map((f) => ({
              value: f.value,
              label: f.label,
            }))}
          />
          <div className="flex items-end gap-2">
            <Button variant="outline" onClick={reset} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button className="gap-2">
              <Save className="h-4 w-4" />
              Save
            </Button>
          </div>
        </div>
      </CalculatorCard>

      {/* Results */}
      <div className="grid gap-4 sm:grid-cols-3">
        <ResultCard label="Future Value" value={fmt(result.futureValue)} highlight />
        <ResultCard label="Total Contributions" value={fmt(result.totalContributions)} />
        <ResultCard label="Total Interest Earned" value={fmt(result.totalInterest)} />
      </div>

      {/* Chart and Table */}
      <CalculatorCard title="Growth Visualization">
        <Tabs defaultValue="chart">
          <TabsList className="mb-4">
            <TabsTrigger value="chart">Chart</TabsTrigger>
            <TabsTrigger value="table">Table</TabsTrigger>
          </TabsList>
          <TabsContent value="chart">
            <GrowthChart data={chartData} />
          </TabsContent>
          <TabsContent value="table">
            <BreakdownTable data={result.yearlyBreakdown} />
          </TabsContent>
        </Tabs>
      </CalculatorCard>
    </div>
  )
}
