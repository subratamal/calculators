import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@workspace/ui/components/accordion'
import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card'

const faqs = [
  {
    question: 'What is the difference between simple and compound interest?',
    answer:
      'Simple interest is calculated only on the principal amount, while compound interest is calculated on both the principal and the accumulated interest. Over time, compound interest results in significantly higher returns because you earn interest on your interest.',
  },
  {
    question: 'How often should interest compound for the best returns?',
    answer:
      "More frequent compounding leads to higher returns. Daily compounding will give you slightly more than monthly, which will give you more than annually. However, the difference between monthly and daily compounding is usually minimal. What matters more is the interest rate and how long you stay invested.",
  },
  {
    question: 'Is the compound interest calculation accurate for stocks?',
    answer:
      "This calculator assumes a fixed interest rate, which works well for savings accounts, CDs, and bonds. Stock market returns vary year to year, so the actual results will differ. However, it's still useful for estimating potential growth using average historical returns.",
  },
  {
    question: 'What is a realistic annual return rate to use?',
    answer:
      'This depends on your investment type. High-yield savings accounts might offer 4-5%, bonds typically 5-7%, and the stock market has historically averaged about 10% before inflation (around 7% after inflation). Use conservative estimates for financial planning.',
  },
  {
    question: 'How does inflation affect my compound interest calculations?',
    answer:
      "Inflation reduces the purchasing power of your money over time. If you earn 7% annually but inflation is 3%, your real return is about 4%. For more accurate planning, consider using 'real' (inflation-adjusted) returns in your calculations.",
  },
  {
    question: 'Can I use this calculator for loan calculations?',
    answer:
      'This calculator is designed for investment growth. For loan calculations, use our Loan EMI Calculator, which accounts for the differences in how loan interest is calculated and how payments reduce your principal.',
  },
]

export function FAQSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Frequently Asked Questions</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
