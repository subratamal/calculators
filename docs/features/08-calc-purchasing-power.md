# Feature: Future Purchasing Power Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Financial
> **URL:** `/financial/purchasing-power`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate how inflation erodes the purchasing power of money over time. Help users understand what today's money will be worth in the future and how much they'll need to maintain their current lifestyle.

---

## Success Criteria

- Shows purchasing power decline over time
- Calculates "amount needed" to maintain value
- Regional inflation rate defaults
- Visual erosion timeline
- Easy to understand results
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Current Amount | Currency | > 0 | 100,000 |
| Inflation Rate | Percentage | 0.1 - 20 | Regional |
| Time Period | Number (years) | 1 - 50 | 10 |

### Regional Inflation Defaults
- US: 3%
- India: 5-6%
- UK: 2%
- EU: 2%

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Future Purchasing Power | Real value after inflation | Currency |
| Purchasing Power Lost | Amount eroded | Currency |
| Percentage Loss | % reduction in value | Percentage |
| Amount Needed | Future amount to match current | Currency |
| Real Rate of Return Needed | To maintain purchasing power | Percentage |

---

## Formula

```
Future Purchasing Power:
FPP = Current / (1 + inflation)^years

Purchasing Power Lost:
Loss = Current - FPP

Amount Needed (to maintain current value):
Needed = Current × (1 + inflation)^years

Real Return:
If investment return > inflation, purchasing power grows
Real Return = ((1 + nominal) / (1 + inflation)) - 1
```

---

## Visualizations

### 1. Purchasing Power Decline Chart
- X-axis: Years
- Y-axis: Value
- Lines:
  - Nominal value (flat line at current amount)
  - Real purchasing power (declining curve)
- Shaded area showing erosion

### 2. Then vs Now Comparison
```
TODAY                 IN 10 YEARS
┌─────────┐          ┌─────────┐
│ $100,000│    →     │ $74,409 │
│ (100%)  │          │ (74.4%) │
└─────────┘          └─────────┘

Lost: $25,591 (25.6%)
```

### 3. Year-by-Year Erosion Table
| Year | Purchasing Power | Lost This Year | Total Lost | % of Original |
|------|------------------|----------------|------------|---------------|
| 1 | 97,087 | 2,913 | 2,913 | 97.1% |
| 2 | 94,260 | 2,827 | 5,740 | 94.3% |
| ... | ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/financial/purchasing-power.ts`
- [ ] Implement `calculateFuturePurchasingPower()` function
- [ ] Implement `calculateAmountNeeded()` function
- [ ] Implement `generateErosionSchedule()` function
- [ ] Implement `calculateRealReturn()` function
- [ ] Add regional inflation defaults
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/financial/purchasing-power/page.tsx`
- [ ] Create input form component
- [ ] Show regional inflation presets
- [ ] Create comparison visualization
- [ ] Create decline chart

### Visualizations
- [ ] Implement decline line chart
- [ ] Create before/after comparison cards
- [ ] Implement erosion table
- [ ] Add inflation comparison (show different rates)

### Features
- [ ] Regional inflation presets
- [ ] "What return do I need?" reverse calculator
- [ ] Compare with investment returns
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is Purchasing Power?
- Definition explained simply
- Inflation's silent impact
- Real vs nominal values

### How Inflation Affects Your Money
- Historical inflation rates
- Compound effect over time
- Why cash loses value

### Protecting Your Purchasing Power
- Investment options
- Inflation-beating strategies
- Asset classes vs inflation

### Planning for Inflation
- Retirement planning considerations
- Salary adjustments
- Long-term financial goals

---

## FAQ Questions

1. What is purchasing power?
2. How does inflation affect my savings?
3. What is a good inflation rate assumption?
4. How can I protect against inflation?
5. What investments beat inflation?
6. Should I worry about deflation?
7. How is inflation calculated?

---

## File Checklist

- [ ] `/packages/calculator-core/src/financial/purchasing-power.ts`
- [ ] `/packages/calculator-core/src/financial/purchasing-power.test.ts`
- [ ] `/apps/web/app/(calculators)/financial/purchasing-power/page.tsx`
- [ ] `/apps/web/content/calculators/purchasing-power.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] Amount: 100,000, Inflation: 3%, Years: 10
  - Future Purchasing Power: 74,409
  - Amount Needed: 134,392

- [ ] Amount: 100,000, Inflation: 6%, Years: 20
  - Future Purchasing Power: 31,180
  - Amount Needed: 320,714

### Regional Defaults
- [ ] US shows ~3% default
- [ ] India shows ~5-6% default
- [ ] UK/EU shows ~2% default
