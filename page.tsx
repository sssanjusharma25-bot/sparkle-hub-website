import type { Metadata } from 'next'
import Image from 'next/image'
import { BadgeCheck } from 'lucide-react'
import { CtaBand, PageHero, SectionHeading } from '@/components/sections'
import { sectors } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Sparkle Hub Services Ltd is a Birmingham-based cleaning, community support and staffing company serving councils, housing associations, schools and businesses across the West Midlands.',
  alternates: { canonical: '/about' },
}

const values = [
  { title: 'Reliability', text: 'We turn up, on time, every time — and communicate clearly if anything changes.' },
  { title: 'Respect', text: 'For your building, your residents, your staff and the people we support.' },
  { title: 'Quality', text: 'Agreed specifications, supervisor audits and a commitment to getting it right.' },
  { title: 'Community', text: 'Local people, employed fairly, serving the communities they live in.' },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Birmingham company built on care, consistency and trust"
        intro="Sparkle Hub Services Ltd delivers professional cleaning, non-regulated community support and staffing services across Birmingham and the West Midlands."
        image="/images/about.png"
        imageAlt="Sparkle Hub supervisor reviewing a checklist with a cleaner"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Who we are" title="Cleaning and support services that make a real difference" />
          <p className="leading-relaxed text-muted-foreground">
            We started Sparkle Hub Services with a simple aim: to provide a cleaning and support partner that public
            bodies, housing providers, schools and businesses can genuinely depend on. Today we deliver contract
            cleaning, communal area cleaning, deep cleaning, practical community support and staffing solutions.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Our teams are recruited locally, carefully vetted, trained and supervised. We invest in our people because
            we know that motivated, well-supported staff deliver the best results for our clients and the communities
            they serve.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Our community support services are non-regulated and do not include personal care. Where someone needs
            regulated care, we signpost them to appropriate CQC-registered providers.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src="/images/staffing.png"
            alt="Sparkle Hub team members in uniform at a briefing"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
          <SectionHeading eyebrow="Our values" title="What guides everything we do" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="flex flex-col gap-3 rounded-xl border bg-card p-6">
                <BadgeCheck className="size-6 text-teal" aria-hidden="true" />
                <h3 className="text-lg font-bold text-primary">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-20">
        <SectionHeading
          eyebrow="Who we serve"
          title="Trusted across the public and private sector"
          intro="We tailor every service to the standards, reporting and safeguarding requirements of each client."
        />
        <ul className="flex flex-wrap gap-3">
          {sectors.map((s) => (
            <li key={s} className="rounded-full border px-5 py-2.5 text-sm font-semibold text-primary">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  )
}
