import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card'

export function EducationalContent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Understanding Compound Interest</CardTitle>
      </CardHeader>
      <CardContent className="prose prose-sm dark:prose-invert max-w-none">
        <h3>What is Compound Interest?</h3>
        <p>
          Compound interest is the interest calculated on the initial principal and also on the
          accumulated interest from previous periods. It's often described as "interest on
          interest" and is one of the most powerful concepts in finance.
        </p>

        <h3>The Compound Interest Formula</h3>
        <p>The formula for compound interest with regular contributions is:</p>
        <div className="bg-muted p-4 rounded-lg font-mono text-sm">
          <p>
            <strong>FV = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) - 1) / (r/n)]</strong>
          </p>
          <ul className="mt-2 space-y-1">
            <li>FV = Future Value</li>
            <li>P = Principal (initial investment)</li>
            <li>r = Annual interest rate (decimal)</li>
            <li>n = Compounding frequency per year</li>
            <li>t = Time in years</li>
            <li>PMT = Regular payment amount</li>
          </ul>
        </div>

        <h3>The Power of Compounding</h3>
        <p>
          Albert Einstein reportedly called compound interest the "eighth wonder of the world." The
          longer you stay invested, the more dramatic the effects of compounding become. This is why
          starting early is so important for building wealth.
        </p>

        <h3>Key Factors That Affect Your Returns</h3>
        <ul>
          <li>
            <strong>Time:</strong> The longer your money compounds, the more it grows
          </li>
          <li>
            <strong>Interest Rate:</strong> Higher rates lead to faster growth
          </li>
          <li>
            <strong>Compounding Frequency:</strong> More frequent compounding results in slightly
            higher returns
          </li>
          <li>
            <strong>Regular Contributions:</strong> Adding money consistently accelerates growth
          </li>
        </ul>

        <h3>Tips for Maximizing Compound Interest</h3>
        <ol>
          <li>Start investing as early as possible</li>
          <li>Reinvest your earnings instead of withdrawing them</li>
          <li>Make regular contributions, even if they're small</li>
          <li>Look for investments with higher interest rates (while managing risk)</li>
          <li>Choose investments that compound more frequently when rates are equal</li>
        </ol>
      </CardContent>
    </Card>
  )
}
