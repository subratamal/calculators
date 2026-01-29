# Feature: Income Tax Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Tax
> **URL:** `/tax/income-tax`
> **Dependencies:** Foundation, Theme & Locale, Region System

---

## Goal

Calculate income tax liability for multiple regions (US, India, UK) with their respective tax slabs, deductions, and rules. Help users estimate their tax burden and understand their effective tax rate.

---

## Success Criteria

- Supports US, India, and UK tax systems
- Accurate tax bracket calculations
- Shows deduction options
- Displays effective and marginal rates
- Take-home pay calculation
- Annual tax data updates
- Mobile responsive

---

## Regional Support Matrix

| Region | Tax System | Features |
|--------|------------|----------|
| United States | Federal + State | Filing status, standard/itemized deductions |
| India | Old/New Regime | Section 80C/D, HRA, standard deduction |
| United Kingdom | PAYE | Personal allowance, National Insurance |

---

## US Tax Calculator

### Inputs
| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Filing Status | Select | Required | Single |
| Gross Income | Currency | >= 0 | 75,000 |
| Deduction Type | Toggle | Required | Standard |
| Itemized Deductions | Currency | >= 0 | - |
| State | Select | Required | California |
| 401(k) Contributions | Currency | >= 0 | 0 |

### Filing Status Options
- Single
- Married Filing Jointly
- Married Filing Separately
- Head of Household

### Outputs
| Output | Description |
|--------|-------------|
| Taxable Income | After deductions |
| Federal Tax | Federal liability |
| State Tax | State liability |
| FICA | Social Security + Medicare |
| Total Tax | All taxes |
| Effective Rate | Total tax / gross |
| Marginal Rate | Highest bracket |
| Take-Home | Annual net |
| Monthly Take-Home | Net / 12 |

---

## India Tax Calculator

### Inputs
| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Tax Regime | Toggle | Required | New Regime |
| Gross Salary | Currency | >= 0 | 1,000,000 |
| Age Group | Select | Required | Below 60 |
| HRA Received | Currency | >= 0 | 0 |
| Rent Paid | Currency | >= 0 | 0 |
| Metro City | Toggle | - | Yes |
| 80C Investments | Currency | 0-150,000 | 150,000 |
| 80D Health Insurance | Currency | 0-75,000 | 25,000 |
| Home Loan Interest | Currency | 0-200,000 | 0 |

### Age Groups
- Below 60 years
- 60-80 years (Senior Citizen)
- Above 80 years (Super Senior)

### Outputs
| Output | Description |
|--------|-------------|
| Gross Salary | Total earnings |
| HRA Exemption | Calculated exemption |
| Standard Deduction | ₹50,000 |
| Chapter VI-A Deductions | 80C, 80D, etc. |
| Taxable Income | After deductions |
| Tax Before Cess | Calculated tax |
| Cess (4%) | Health & Education |
| Total Tax | Tax + Cess |
| **Regime Comparison** | Old vs New (which is better) |

---

## UK Tax Calculator

### Inputs
| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Annual Salary | Currency | >= 0 | £50,000 |
| Age | Number | 16-100 | 30 |
| Pension Contributions | Currency | >= 0 | 0 |
| Student Loan Plan | Select | - | None |
| Scottish Taxpayer | Toggle | - | No |

### Student Loan Options
- None
- Plan 1
- Plan 2
- Plan 4
- Postgraduate

### Outputs
| Output | Description |
|--------|-------------|
| Gross Salary | Total |
| Personal Allowance | Tax-free amount |
| Taxable Income | After allowance |
| Income Tax | Tax liability |
| National Insurance | NI contributions |
| Student Loan | Repayment |
| Total Deductions | All deductions |
| Net Annual | Take-home yearly |
| Net Monthly | Take-home monthly |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/tax/income-tax/index.ts`
- [ ] Create `/packages/calculator-core/src/tax/income-tax/us.ts`
- [ ] Create `/packages/calculator-core/src/tax/income-tax/india.ts`
- [ ] Create `/packages/calculator-core/src/tax/income-tax/uk.ts`
- [ ] Create tax bracket data files (versioned by year)
- [ ] Implement bracket calculation logic
- [ ] Implement deduction calculations
- [ ] Add input validation
- [ ] Write unit tests

### Tax Data Files
- [ ] `/packages/calculator-core/src/tax/data/us-2024.ts`
- [ ] `/packages/calculator-core/src/tax/data/india-2024-25.ts`
- [ ] `/packages/calculator-core/src/tax/data/uk-2024-25.ts`

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/tax/income-tax/page.tsx`
- [ ] Region-specific form components
- [ ] US: Filing status, state selector
- [ ] India: Regime toggle, deduction sections
- [ ] UK: Student loan, Scottish toggle
- [ ] Results display with breakdown

### Visualizations
- [ ] Income breakdown pie chart (take-home vs taxes)
- [ ] Tax bracket bar chart
- [ ] Regime comparison chart (India)
- [ ] Monthly breakdown table

### Features
- [ ] Auto-detect region from locale context
- [ ] Regime comparison for India
- [ ] Tax optimization tips
- [ ] Save and share
- [ ] Print tax summary

### SEO & Content
- [ ] Add page metadata (per region)
- [ ] Add JSON-LD schemas
- [ ] Create educational content (per region)
- [ ] Create FAQ section
- [ ] Add disclaimer

---

## Educational Content Outline

### Understanding Income Tax
- How tax brackets work
- Progressive taxation
- Marginal vs effective rate

### Deductions and Exemptions
- Standard vs itemized (US)
- Section 80C/80D (India)
- Personal allowance (UK)

### Tax Planning Tips
- Maximize deductions
- Retirement contributions
- Timing strategies

---

## FAQ Questions

1. How are tax brackets calculated?
2. What is the difference between marginal and effective tax rate?
3. Which deductions should I claim?
4. Old vs New regime - which is better? (India)
5. How does filing status affect taxes? (US)
6. What is National Insurance? (UK)
7. When does personal allowance reduce? (UK)
8. How can I reduce my tax liability?

---

## Disclaimer

> "This calculator provides estimates for informational purposes only. Tax laws are complex and change frequently. For accurate tax advice, consult a qualified tax professional."

---

## File Checklist

### Core Files
- [ ] `/packages/calculator-core/src/tax/income-tax/index.ts`
- [ ] `/packages/calculator-core/src/tax/income-tax/us.ts`
- [ ] `/packages/calculator-core/src/tax/income-tax/india.ts`
- [ ] `/packages/calculator-core/src/tax/income-tax/uk.ts`
- [ ] `/packages/calculator-core/src/tax/income-tax/types.ts`

### Data Files
- [ ] `/packages/calculator-core/src/tax/data/us-brackets.ts`
- [ ] `/packages/calculator-core/src/tax/data/india-brackets.ts`
- [ ] `/packages/calculator-core/src/tax/data/uk-brackets.ts`

### Page Files
- [ ] `/apps/web/app/(calculators)/tax/income-tax/page.tsx`

### Content Files
- [ ] `/apps/web/content/calculators/income-tax.mdx`

---

## Verification Steps

### US Tax
- [ ] Single, $75,000, Standard deduction
  - Taxable: ~$61,150
  - Federal tax: ~$9,170
  - Verify state tax

### India Tax
- [ ] ₹10,00,000 salary, New regime
  - Standard deduction: ₹50,000
  - Taxable: ₹9,50,000
  - Tax: ~₹60,000 + cess

### UK Tax
- [ ] £50,000 salary
  - Personal allowance: £12,570
  - Income tax: ~£7,486
  - NI: ~£4,524

---

## Annual Update Process

1. Tax brackets change each financial year
2. Create versioned data files
3. Update default year in calculator
4. Show tax year clearly in UI
5. Add reminder for annual updates
