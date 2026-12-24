import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, FileText } from 'lucide-react'
import { Eyebrow, SplitHeading } from '@/components/home-sections'
import { CtaBand } from '@/components/sections'
import { policies } from '@/lib/policies'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Policies & Standards',
  description:
    'Sparkle Hub Services Ltd policies: health and safety, equality, diversity and inclusion, adult safeguarding, privacy and data protection, complaints, and environmental sustainability.',
  alternates: { canonical: '/policies' },
}

const standards = [
  {
    title: 'COSHH',
    text: 'Every cleaning product is assessed under COSHH, with safety data sheets held and staff trained in safe use.',
  },
  {
    title: 'Insurance',
    text: 'Public liability and employers’ liability insurance, with certificates available on request.',
  },
  {
    title: 'Community support scope',
    text: 'Our community support is non-regulated and does not include personal care or any CQC-regulated activity.',
  },
  {
    title: 'Modern slavery',
    text: 'Zero tolerance of modern slavery and human trafficking, with right-to-work checks for all staff.',
  },
]

export default function PoliciesPage() {
  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-16 md:py-24">
          <Eyebrow>Policies & standards</Eyebrow>
          <SplitHeading as="h1" lead="Standards you can" accent="rely on." />
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            The policies that guide how we work with councils, housing providers, schools, businesses and the people we
            support. Signed copies and procurement documents are available on request.
          </p>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-16 md:py-24">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {policies.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/policies/${p.slug}`}
                className="group flex h-full flex-col gap-4 rounded-3xl border p-7 transition-colors hover:border-primary hover:bg-secondary"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <FileText className="size-5" aria-hidden="true" />
                </span>
                <h2 className="text-xl font-extrabold text-primary">{p.title}</h2>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                <span className="flex items-center gap-2 text-sm font-bold text-teal">
                  Read policy <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-8">
          <h2 className="text-2xl font-extrabold text-primary">Other standards</h2>
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {standards.map((s) => (
              <div key={s.title} className="flex flex-col gap-2 border-t pt-5">
                <dt className="font-bold text-primary">{s.title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{s.text}</dd>
              </div>
            ))}
          </dl>
          <p className="rounded-2xl bg-secondary p-6 text-sm leading-relaxed">
            To request policy documents, insurance certificates or procurement information, email{' '}
            <a href={`mailto:${company.email}`} className="font-bold text-primary underline underline-offset-4">
              {company.email}
            </a>
            .
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
