# Feature: Retirement Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Investment/Retirement
> **URL:** `/investment/retirement`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Help users plan for retirement by projecting their retirement corpus based on current savings, monthly contributions, and expected returns. Show whether they're on track to meet retirement goals and what adjustments might be needed.

---

## Success Criteria

- Projects retirement corpus accurately
- Shows retirement readiness status
- Calculates required savings adjustments
- Models post-retirement phase
- Shows corpus depletion timeline
- Regional retirement account context
- Mobile responsive

---

## Inputs

### Basic Inputs
| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Current Age | Number | 18-70 | 30 |
| Retirement Age | Number | 45-80 | 60 |
| Current Savings | Currency | >= 0 | 100,000 |
| Monthly Contribution | Currency | >= 0 | 10,000 |
| Annual Contribution Increase | Percentage | 0-20 | 5% |

### Return & Inflation
| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Pre-retirement Return | Percentage | 1-30 | 10% |
| Post-retirement Return | Percentage | 1-20 | 6% |
| Inflation Rate | Percentage | 1-15 | 3% |

### Retirement Goals
| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Desired Monthly Income (Today's value) | Currency | > 0 | 50,000 |
| Life Expectancy | Number | 70-100 | 85 |

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Years to Retirement | Retirement age - current age | Number |
| Retirement Corpus Needed | Target at retirement | Currency |
| Projected Corpus | What you'll have | Currency |
| Surplus/Shortfall | Difference | Currency |
| Retirement Readiness | On Track / Behind / Ahead | Status |
| Monthly Income at Retirement | Inflation-adjusted | Currency |
| Required Monthly Savings | To meet goal | Currency |
| Corpus Depletion Age | When money runs out | Age/Year |

---

## Formula

```
Retirement Corpus Needed:
Monthly_Retirement = Monthly_Today × (1 + inflation)^years_to_retirement
Annual_Retirement = Monthly_Retirement × 12

Using 4% withdrawal rule:
Corpus_Needed = Annual_Retirement / 0.04

Or with specific depletion:
Corpus_Needed = PV of annuity (annual payments for retirement years)

Projected Corpus:
FV_current_savings = Current × (1 + pre_return)^years
FV_contributions = SIP formula with step-up

Total_Projected = FV_current + FV_contributions

Corpus Depletion:
Simulate year by year:
- Add post-retirement returns
- Subtract inflation-adjusted withdrawals
- Find year when corpus = 0
```

---

## Visualizations

### 1. Corpus Growth & Depletion Chart
- X-axis: Age (current → life expectancy)
- Y-axis: Corpus value
- Phases:
  - Accumulation (growth curve up to retirement)
  - Retirement (horizontal/declining after retirement)
- Goal line (target corpus)
- Depletion point marked

### 2. Retirement Readiness Gauge
```
         BEHIND        ON TRACK        AHEAD
    [--------|---------|----●----|-------]
    0%      50%       80%  92%  100%   150%

    You're 92% on track!
    Small adjustments can get you there.
```

### 3. Summary Cards
```
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ Years to        │ │ Corpus          │ │ Monthly Income  │
│ Retirement      │ │ Needed          │ │ at Retirement   │
│     30          │ │  ₹2.5 Cr        │ │   ₹1,21,363     │
└─────────────────┘ └─────────────────┘ └─────────────────┘

┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│ Projected       │ │ Shortfall       │ │ Additional      │
│ Corpus          │ │                 │ │ Monthly Needed  │
│  ₹2.3 Cr        │ │   ₹20 L         │ │     ₹2,500      │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

### 4. Year-by-Year Table
| Age | Year | Contribution | Corpus | Status |
|-----|------|--------------|--------|--------|
| 30 | 2024 | 120,000 | 220,000 | Accumulating |
| 31 | 2025 | 126,000 | 368,200 | Accumulating |
| ... | ... | ... | ... | ... |
| 60 | 2054 | - | 2,500,000 | Retirement |
| 61 | 2055 | - | 2,400,000 | Withdrawing |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/investment/retirement.ts`
- [ ] Implement `calculateRetirementCorpusNeeded()` function
- [ ] Implement `projectAccumulationPhase()` function
- [ ] Implement `simulateRetirementPhase()` function
- [ ] Implement `calculateRequiredSavings()` function
- [ ] Implement `findDepletionAge()` function
- [ ] Handle step-up contributions
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/investment/retirement/page.tsx`
- [ ] Create multi-step or tabbed form:
  - [ ] Personal info (age)
  - [ ] Current savings
  - [ ] Goals
  - [ ] Assumptions (returns, inflation)
- [ ] Create readiness gauge
- [ ] Create adjustment recommendations

### Visualizations
- [ ] Implement growth/depletion chart
- [ ] Create readiness gauge
- [ ] Implement summary cards
- [ ] Create year-by-year table

### Features
- [ ] "What if" scenarios:
  - [ ] Retire earlier/later
  - [ ] Save more/less
  - [ ] Different return assumptions
- [ ] Best/worst/expected case scenarios
- [ ] Show adjustment options
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add regional context

---

## Educational Content Outline

### Understanding Retirement Planning
- Why plan early
- Power of compounding
- Inflation's impact

### The 4% Rule
- What it means
- When it applies
- Alternatives

### Retirement Accounts
- US: 401(k), IRA, Roth
- India: PPF, NPS, EPF
- UK: ISA, SIPP

### Common Mistakes
- Starting late
- Underestimating inflation
- Being too conservative
- Not adjusting over time

---

## FAQ Questions

1. How much do I need to retire?
2. What is the 4% rule?
3. How does inflation affect retirement?
4. When should I start saving for retirement?
5. What return rate should I expect?
6. How do I know if I'm on track?
7. What if I want to retire early?
8. Should I be more conservative as I age?

---

## Regional Context

### India
- Mention PPF, NPS, EPF
- Default inflation: 6%
- Show amounts in crores for large values

### United States
- Mention 401(k), IRA
- Social Security context
- Default inflation: 3%

### United Kingdom
- Mention State Pension age
- ISA/SIPP context
- Default inflation: 2%

---

## File Checklist

- [ ] `/packages/calculator-core/src/investment/retirement.ts`
- [ ] `/packages/calculator-core/src/investment/retirement.test.ts`
- [ ] `/apps/web/app/(calculators)/investment/retirement/page.tsx`
- [ ] `/apps/web/content/calculators/retirement.mdx`

---

## Verification Steps

### Basic Calculation
- [ ] Age: 30, Retire: 60, Current: ₹1L, Monthly: ₹10K, Return: 10%
  - Years to retirement: 30
  - Verify projected corpus
  - Verify corpus needed

### Shortfall Scenario
- [ ] Low savings rate with high income goal
  - Shows shortfall clearly
  - Shows required adjustment

### Depletion Test
- [ ] Corpus lasts through life expectancy
- [ ] Test early depletion scenario
- [ ] Test surplus at end of life

### Edge Cases
- [ ] Already at retirement age
- [ ] Very high current savings (already enough)
- [ ] Zero current savings
