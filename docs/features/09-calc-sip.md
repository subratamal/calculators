# Feature: SIP Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Investment
> **URL:** `/investment/sip`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the future value of Systematic Investment Plan (SIP) contributions, showing how regular periodic investments grow over time through the power of compounding. Help users understand the wealth-building potential of consistent investing.

---

## Success Criteria

- Accurate SIP future value calculations
- Optional step-up (annual increase) feature
- Shows investment vs returns breakdown
- Wealth multiplier visualization
- Year-by-year growth table
- Regional currency formatting
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Monthly Investment | Currency | > 0 | 10,000 |
| Expected Return Rate | Percentage | 1 - 50 | 12% |
| Investment Period | Number (years) | 1 - 40 | 10 |
| Annual Step-Up (optional) | Percentage | 0 - 50 | 0% |

### Step-Up Feature
Annual increase in monthly SIP amount (e.g., 10% step-up means SIP increases by 10% each year to match income growth).

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Maturity Value | Total value at end of period | Currency |
| Total Investment | Sum of all contributions | Currency |
| Total Returns | Wealth gained | Currency |
| Wealth Multiplier | Maturity / Investment (e.g., 2.5x) | Ratio |
| Absolute Return | Returns / Investment × 100 | Percentage |
| XIRR | Extended internal rate of return | Percentage |

---

## Formula

```
Without Step-Up:
FV = P × [(1+r)^n - 1] / r × (1+r)

Where:
- FV = Future Value
- P = Monthly SIP amount
- r = Monthly rate (annual rate / 12)
- n = Total months

With Step-Up:
Calculate year by year:
Year 1: SIP = P
Year 2: SIP = P × (1 + step-up)
Year 3: SIP = P × (1 + step-up)^2
...

For each year, calculate FV of that year's contributions
Sum all year-wise FVs

XIRR:
Solve for rate where NPV of all cash flows = 0
(Each SIP is negative, final value is positive)
```

---

## Visualizations

### 1. Investment Growth Area Chart
- X-axis: Years
- Y-axis: Amount
- Stacked areas:
  - Investment (bottom, blue)
  - Returns (top, green)
- Shows how returns grow exponentially

### 2. Wealth Multiplier Display
```
Your investment grew
    ┌─────────────────┐
    │      2.5x       │
    └─────────────────┘
₹12L invested → ₹30L maturity
```

### 3. Year-by-Year Table
| Year | SIP Amount | Yearly Investment | Cumulative Investment | Returns | Total Value |
|------|------------|-------------------|----------------------|---------|-------------|
| 1 | 10,000 | 120,000 | 120,000 | 7,800 | 127,800 |
| 2 | 10,000 | 120,000 | 240,000 | 31,200 | 271,200 |
| ... | ... | ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/investment/sip.ts`
- [ ] Implement `calculateSIP()` function
- [ ] Implement `calculateSIPWithStepUp()` function
- [ ] Implement `calculateXIRR()` function
- [ ] Implement `generateYearlyBreakdown()` function
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/investment/sip/page.tsx`
- [ ] Create input form component
- [ ] Add SIP amount with common presets
- [ ] Add return rate with market averages
- [ ] Add step-up toggle (advanced option)
- [ ] Create wealth multiplier display

### Visualizations
- [ ] Implement growth area chart
- [ ] Create wealth multiplier visualization
- [ ] Implement year-by-year table
- [ ] Add investment vs returns pie chart

### Features
- [ ] Step-up toggle (shows additional options)
- [ ] Compare: SIP vs Lump Sum link
- [ ] Show comparison with fixed deposit returns
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is SIP?
- Definition of SIP
- How SIP works
- Benefits of SIP investing

### Power of Rupee/Dollar Cost Averaging
- Buying at different prices
- Reducing timing risk
- Market volatility benefit

### SIP vs Lump Sum
- When to choose SIP
- When to choose lump sum
- Combining both strategies

### Maximizing SIP Returns
- Starting early
- Step-up SIPs
- Staying invested long-term
- Avoiding premature withdrawal

---

## FAQ Questions

1. What is SIP?
2. How does SIP work?
3. What is the minimum SIP amount?
4. SIP vs Lump Sum - which is better?
5. What returns can I expect from SIP?
6. What is step-up SIP?
7. Should I stop SIP during market crash?
8. How is SIP different from fixed deposit?

---

## Regional Considerations

### India
- SIP is extremely popular for mutual funds
- Show amounts in lakhs/crores
- Mention ELSS for tax saving
- Default return: 12% (equity MF average)

### United States
- Frame as "automatic investing"
- Compare to 401(k) contributions
- Default return: 10% (S&P average)

### United Kingdom
- Compare to ISA contributions
- Default return: 8%

---

## File Checklist

- [ ] `/packages/calculator-core/src/investment/sip.ts`
- [ ] `/packages/calculator-core/src/investment/sip.test.ts`
- [ ] `/apps/web/app/(calculators)/investment/sip/page.tsx`
- [ ] `/apps/web/content/calculators/sip.mdx`

---

## Verification Steps

### Calculation Accuracy (Without Step-Up)
- [ ] SIP: 10,000, Return: 12%, Years: 10
  - Total Investment: 12,00,000
  - Maturity: ~23,23,391
  - Wealth Gain: ~11,23,391
  - Multiplier: ~1.94x

### With Step-Up
- [ ] SIP: 10,000, Return: 12%, Years: 10, Step-up: 10%
  - Higher maturity due to increasing contributions

### Regional Formatting
- [ ] India: Shows lakhs (23.23L)
- [ ] US: Shows thousands ($232,339)
