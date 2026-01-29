# Feature: Lump Sum Investment Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Investment
> **URL:** `/investment/lump-sum`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the future value of a one-time lump sum investment, showing how a single investment grows over time through compound returns. Help users understand growth potential and compare with other investment options.

---

## Success Criteria

- Accurate lump sum growth calculations
- Multiple compounding frequency options
- Shows doubling time (Rule of 72)
- Growth milestones visualization
- Year-by-year breakdown
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Investment Amount | Currency | > 0 | 100,000 |
| Expected Return Rate | Percentage | 1 - 50 | 12% |
| Investment Period | Number (years) | 1 - 40 | 10 |
| Compounding Frequency | Select | Required | Annually |

### Compounding Frequency Options
- Annually
- Semi-annually
- Quarterly
- Monthly

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Maturity Value | Final value after period | Currency |
| Total Returns | Profit earned | Currency |
| Absolute Return | Total % gain | Percentage |
| CAGR | Compound annual growth rate | Percentage |
| Doubling Time | Years to 2x (Rule of 72) | Years |
| Wealth Multiplier | Maturity / Investment | Ratio |

---

## Formula

```
Future Value:
FV = PV × (1 + r/n)^(n×t)

Where:
- FV = Future Value
- PV = Present Value (investment)
- r = Annual rate (decimal)
- n = Compounding frequency
- t = Time in years

Absolute Return:
AR = (FV - PV) / PV × 100%

CAGR:
CAGR = (FV/PV)^(1/t) - 1

Doubling Time (Rule of 72):
Time = 72 / (Return Rate %)
```

---

## Visualizations

### 1. Growth Line Chart
- X-axis: Years
- Y-axis: Value
- Single line showing exponential growth
- Milestone markers (2x, 3x, 4x points)
- Grid lines for reference

### 2. Growth Milestones
```
Investment: ₹1,00,000
    │
    ├── Year 0:  ₹1,00,000 (1x)
    │
    ├── Year 6:  ₹2,00,000 (2x) ←── Doubling
    │
    ├── Year 12: ₹4,00,000 (4x)
    │
    └── Year 18: ₹8,00,000 (8x)
```

### 3. Year-by-Year Table
| Year | Opening Value | Returns | Closing Value | Cumulative Return |
|------|---------------|---------|---------------|-------------------|
| 1 | 100,000 | 12,000 | 112,000 | 12% |
| 2 | 112,000 | 13,440 | 125,440 | 25.4% |
| ... | ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/investment/lump-sum.ts`
- [ ] Implement `calculateLumpSum()` function
- [ ] Implement `calculateCAGR()` function
- [ ] Implement `calculateDoublingTime()` function
- [ ] Implement `findMilestones()` function
- [ ] Implement `generateYearlyBreakdown()` function
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/investment/lump-sum/page.tsx`
- [ ] Create input form component
- [ ] Add investment amount with presets
- [ ] Add return rate with benchmarks
- [ ] Add compounding frequency selector
- [ ] Display doubling time prominently

### Visualizations
- [ ] Implement growth line chart
- [ ] Create milestone timeline
- [ ] Implement year-by-year table
- [ ] Add comparison overlay option

### Features
- [ ] Show Rule of 72 doubling time
- [ ] Compare: Lump Sum vs SIP link
- [ ] Show comparison with FD/savings rates
- [ ] Add "What if" scenarios
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is Lump Sum Investment?
- Definition
- When to invest lump sum
- Sources of lump sum (bonus, inheritance, etc.)

### Power of Compound Growth
- Exponential vs linear growth
- Time in market matters
- Starting early advantage

### Lump Sum vs SIP
- Risk comparison
- Market timing considerations
- Which is better when

### Rule of 72
- Quick mental math
- Estimating doubling time
- Examples with different rates

---

## FAQ Questions

1. What is lump sum investment?
2. Is lump sum better than SIP?
3. What is the Rule of 72?
4. What returns can I expect?
5. Where should I invest lump sum?
6. Is it safe to invest lump sum in volatile markets?
7. How does compounding frequency affect returns?
8. What is CAGR?

---

## File Checklist

- [ ] `/packages/calculator-core/src/investment/lump-sum.ts`
- [ ] `/packages/calculator-core/src/investment/lump-sum.test.ts`
- [ ] `/apps/web/app/(calculators)/investment/lump-sum/page.tsx`
- [ ] `/apps/web/content/calculators/lump-sum.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] Amount: 100,000, Rate: 12%, Years: 10, Annual
  - Maturity: 310,585
  - Returns: 210,585
  - CAGR: 12%
  - Multiplier: 3.1x

- [ ] Amount: 100,000, Rate: 12%, Years: 10, Monthly
  - Maturity: 330,039 (slightly higher due to monthly compounding)

### Doubling Time
- [ ] At 12%: ~6 years (72/12)
- [ ] At 8%: ~9 years (72/8)
- [ ] At 6%: ~12 years (72/6)

### Milestone Verification
- [ ] 2x milestone appears at correct year
- [ ] 3x, 4x milestones calculated correctly
