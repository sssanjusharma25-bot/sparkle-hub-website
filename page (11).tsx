import type { Metadata } from 'next'
import { Eyebrow, QuoteSection, SplitHeading } from '@/components/home-sections'
import { PriceCalculator } from '@/components/price-calculator'

export const metadata: Metadata = {
  title: 'Cleaning Price Calculator',
  description:
    'Get an instant guide price for commercial, school, communal, healthcare and deep cleaning or community support in Birmingham and the West Midlands.',
  alternates: { canonical: '/pricing' },
}

const notes = [
  { q: 'How accurate is the estimate?', a: 'It is a guide based on typical sites. We confirm a fixed price after a free site visit.' },
  { q: 'Is VAT included?', a: 'Prices shown exclude VAT. Your written quote will show VAT clearly.' },
  { q: 'Do you supply products and equipment?', a: 'Yes. Professional equipment and COSHH-assessed products are included.' },
]

export default function PricingPage() {
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-16 md:py-24">
          <div className="flex flex-col gap-4">
            <Eyebrow>Price calculator</Eyebrow>
            <SplitHeading as="h1" lead="Instant cleaning" accent="estimate." />
            <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              Choose a service, the size of your site and how often you need us. Your guide price updates as you go.
            </p>
          </div>
          <PriceCalculator />
          <dl className="grid gap-6 md:grid-cols-3">
            {notes.map((n) => (
              <div key={n.q} className="flex flex-col gap-2 rounded-2xl bg-background p-6">
                <dt className="font-bold text-primary">{n.q}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{n.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <QuoteSection />
    </>
  )
}
