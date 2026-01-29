# Feature: Savings Goal Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Financial
> **URL:** `/financial/savings-goal`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Help users determine how much they need to save regularly to reach a financial goal by a target date. Show the path to their goal with milestones and progress visualization.

---

## Success Criteria

- Calculates required regular savings amount
- Supports different contribution frequencies
- Shows progress timeline with milestones
- Accounts for existing savings and returns
- Visual goal tracking
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Goal Amount | Currency | > 0 | 100,000 |
| Current Savings | Currency | >= 0 | 0 |
| Time to Goal | Number | 1 - 50 | 5 |
| Time Unit | Select | Required | Years |
| Expected Return | Percentage | 0 - 30 | 6% |
| Contribution Frequency | Select | Required | Monthly |

### Contribution Frequency Options
- Weekly
- Bi-weekly
- Monthly
- Quarterly

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Required Contribution | Amount to save each period | Currency |
| Total Contributions | Sum of all contributions | Currency |
| Current Savings Growth | Growth of existing savings | Currency |
| Interest/Returns Earned | Total returns | Currency |
| Final Amount | Should equal goal | Currency |
| Number of Contributions | Total contribution count | Number |

---

## Formula

```
Required Contribution (with existing savings):

First, calculate future value of current savings:
FV_current = Current × (1 + r)^n

Remaining goal:
Remaining = Goal - FV_current

Required periodic payment (PMT):
PMT = Remaining × r / ((1 + r)^n - 1)

Where:
- r = Periodic rate (annual rate / periods per year)
- n = Total number of periods
```

---

## Visualizations

### 1. Goal Progress Line Chart
- X-axis: Time periods
- Y-axis: Amount
- Lines/Areas:
  - Current savings growth
  - Contributions cumulative
  - Goal line (horizontal target)
- Milestone markers (25%, 50%, 75%, 100%)

### 2. Goal Achievement Timeline
```
[Today]----[25%]----[50%]----[75%]----[Goal!]
  $0       $25K     $50K     $75K     $100K
           Y1       Y2.5      Y4       Y5
```

### 3. Breakdown Table
| Period | Contribution | Interest | Total | Progress |
|--------|--------------|----------|-------|----------|
| Year 1 | 18,000 | 600 | 18,600 | 19% |
| Year 2 | 18,000 | 1,700 | 38,300 | 38% |
| ... | ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/financial/savings-goal.ts`
- [ ] Implement `calculateRequiredSavings()` function
- [ ] Implement `generateSavingsSchedule()` function
- [ ] Implement `calculateMilestones()` function
- [ ] Support different frequencies
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/financial/savings-goal/page.tsx`
- [ ] Create input form component
- [ ] Add goal amount with presets (Emergency fund, Vacation, etc.)
- [ ] Add time slider
- [ ] Add frequency selector
- [ ] Create visual progress indicator

### Visualizations
- [ ] Implement goal progress chart
- [ ] Create milestone timeline
- [ ] Implement breakdown table
- [ ] Add progress bar/gauge

### Features
- [ ] "What if" scenarios:
  - [ ] "Save more, reach faster"
  - [ ] "Lower goal, save less"
  - [ ] "Higher return impact"
- [ ] Implement save and share
- [ ] Add goal naming for saved calculations

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### Setting Financial Goals
- SMART goals framework
- Common savings goals
- Prioritizing goals

### The Math Behind Saving
- Power of starting early
- Impact of returns
- Consistency matters

### Savings Strategies
- Pay yourself first
- Automating savings
- Adjusting as income grows

### Choosing the Right Account
- High-yield savings
- Money market accounts
- Investment accounts for longer goals

---

## FAQ Questions

1. How much should I save each month?
2. Should I invest or save for my goal?
3. What if I can't meet the required savings amount?
4. How do I choose a realistic time frame?
5. What return rate should I expect?
6. Should I prioritize multiple goals?
7. How often should I review my savings goal?

---

## File Checklist

- [ ] `/packages/calculator-core/src/financial/savings-goal.ts`
- [ ] `/packages/calculator-core/src/financial/savings-goal.test.ts`
- [ ] `/apps/web/app/(calculators)/financial/savings-goal/page.tsx`
- [ ] `/apps/web/content/calculators/savings-goal.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] Goal: 100,000, Current: 0, Time: 5 years, Rate: 6%, Monthly
  - Required: ~1,434/month

- [ ] Goal: 100,000, Current: 20,000, Time: 5 years, Rate: 6%, Monthly
  - FV of current: ~26,765
  - Required: ~1,049/month

### Edge Cases
- [ ] Zero current savings
- [ ] Current savings already exceed goal
- [ ] Zero return rate
- [ ] Very short time frame
