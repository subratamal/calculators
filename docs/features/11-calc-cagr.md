# Feature: CAGR Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Investment
> **URL:** `/investment/cagr`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the Compound Annual Growth Rate (CAGR) of an investment given starting and ending values. Help users evaluate and compare investment performance on an annualized basis.

---

## Success Criteria

- Accurate CAGR calculations
- Shows absolute return alongside CAGR
- Benchmark comparisons
- Reverse calculator (find required growth)
- Visual growth trajectory
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Beginning Value | Currency | > 0 | 100,000 |
| Ending Value | Currency | > 0 | 200,000 |
| Number of Years | Number | 0.5 - 50 | 5 |

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| CAGR | Annualized growth rate | Percentage |
| Absolute Return | Total percentage gain/loss | Percentage |
| Total Gain/Loss | Ending - Beginning | Currency |
| Equivalent Simple Interest | For comparison | Percentage |
| Growth Multiplier | Ending / Beginning | Ratio |

---

## Formula

```
CAGR = (EV / BV)^(1/n) - 1

Where:
- CAGR = Compound Annual Growth Rate
- EV = Ending Value
- BV = Beginning Value
- n = Number of years

Absolute Return:
AR = (EV - BV) / BV × 100%

Equivalent Simple Interest:
SI = AR / n
(Annual simple interest that would give same total return)
```

---

## Visualizations

### 1. Growth Trajectory Chart
- X-axis: Years
- Y-axis: Value
- Lines:
  - Actual growth (if linear, curved at CAGR rate)
  - CAGR smooth curve
- Start and end points marked

### 2. Benchmark Comparison
```
Your Investment CAGR: 14.87%

Benchmarks (for comparison):
├── Fixed Deposit:     6%   [====      ]
├── Inflation:         3%   [==        ]
├── Your CAGR:        15%   [==========]
├── Stock Market Avg: 12%   [========  ]
└── Top Performer:    20%   [============]
```

### 3. Summary Card
```
┌─────────────────────────────────────┐
│   ₹1,00,000  →  ₹2,00,000          │
│      in 5 years                     │
│                                     │
│   CAGR: 14.87%                      │
│   Total Return: 100%                │
│   Multiplier: 2x                    │
└─────────────────────────────────────┘
```

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/investment/cagr.ts`
- [ ] Implement `calculateCAGR()` function
- [ ] Implement `calculateAbsoluteReturn()` function
- [ ] Implement `findRequiredCAGR()` (reverse calculator)
- [ ] Implement `projectWithCAGR()` function
- [ ] Handle edge cases (negative growth, < 1 year)
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/investment/cagr/page.tsx`
- [ ] Create input form component
- [ ] Add beginning/ending value inputs
- [ ] Add years input with decimal support
- [ ] Create CAGR result display
- [ ] Create benchmark comparison component

### Visualizations
- [ ] Implement growth trajectory chart
- [ ] Create benchmark comparison bars
- [ ] Create summary card
- [ ] Add animation on calculate

### Features
- [ ] Reverse calculator: "What CAGR do I need?"
  - Input: Beginning, Target, Years
  - Output: Required CAGR
- [ ] Add benchmark comparisons by region
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is CAGR?
- Definition and concept
- Why CAGR matters
- CAGR vs average return

### How CAGR Works
- Smoothing out volatility
- True annualized return
- Comparing different investments

### CAGR vs Other Metrics
- CAGR vs absolute return
- CAGR vs XIRR
- When to use each

### Using CAGR in Investing
- Evaluating fund performance
- Comparing asset classes
- Setting realistic expectations

---

## FAQ Questions

1. What is CAGR?
2. How is CAGR different from average return?
3. What is a good CAGR?
4. Can CAGR be negative?
5. How is CAGR calculated?
6. CAGR vs absolute return - which matters more?
7. Why do funds advertise CAGR?
8. What are the limitations of CAGR?

---

## Regional Benchmarks

### India
- FD: 6-7%
- PPF: 7-8%
- Equity MF: 12-15%
- Gold: 8-10%

### United States
- Savings: 4-5%
- S&P 500: 10-12%
- Bonds: 4-6%

### United Kingdom
- ISA: 4-5%
- FTSE 100: 7-9%

---

## File Checklist

- [ ] `/packages/calculator-core/src/investment/cagr.ts`
- [ ] `/packages/calculator-core/src/investment/cagr.test.ts`
- [ ] `/apps/web/app/(calculators)/investment/cagr/page.tsx`
- [ ] `/apps/web/content/calculators/cagr.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] BV: 100,000, EV: 200,000, Years: 5
  - CAGR: 14.87%
  - Absolute Return: 100%
  - Multiplier: 2x

- [ ] BV: 100,000, EV: 150,000, Years: 3
  - CAGR: 14.47%

- [ ] BV: 100,000, EV: 50,000, Years: 5
  - CAGR: -12.94% (negative growth)

### Edge Cases
- [ ] Years < 1 (fractional years)
- [ ] Negative growth (EV < BV)
- [ ] Very high growth rates
- [ ] Same BV and EV (0% CAGR)

### Reverse Calculator
- [ ] BV: 100,000, Target: 200,000, Years: 5
  - Required CAGR: 14.87%
