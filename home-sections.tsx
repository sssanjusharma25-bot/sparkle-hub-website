import Image from 'next/image'
import Link from 'next/link'
import { Building, Building2, ChevronRight, GraduationCap, Hospital, House, Landmark, Mail, Phone, Sparkle } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PriceCalculator } from '@/components/price-calculator'
import { ServicesAccordion } from '@/components/services-accordion'
import { policies } from '@/lib/policies'
import { company } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, inverted = false }: { children: React.ReactNode; inverted?: boolean }) {
  return (
    <p
      className={cn(
        'flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em]',
        inverted ? 'text-accent' : 'text-teal',
      )}
    >
      <Sparkle className={cn('size-4', inverted ? 'fill-accent text-accent' : 'fill-teal text-teal')} aria-hidden="true" />
      {children}
    </p>
  )
}

export function SplitHeading({
  lead,
  accent,
  inverted = false,
  as: Tag = 'h2',
}: {
  lead: string
  accent: string
  inverted?: boolean
  as?: 'h1' | 'h2'
}) {
  return (
    <Tag
      className={cn(
        'text-balance text-4xl font-extrabold leading-[1.05] md:text-5xl',
        inverted ? 'text-primary-foreground' : 'text-primary',
      )}
    >
      {lead} <span className={cn('serif-accent', inverted ? 'text-accent' : 'text-teal')}>{accent}</span>
    </Tag>
  )
}

const sectorList = [
  { label: 'Councils', icon: Landmark },
  { label: 'Housing associations', icon: House },
  { label: 'Schools', icon: GraduationCap },
  { label: 'Businesses', icon: Building2 },
  { label: 'Healthcare', icon: Hospital },
]

export function SectorStrip() {
  return (
    <section aria-label="Who we work with" className="border-b bg-secondary">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-6">
        {sectorList.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-3 text-sm font-bold text-primary">
            <Icon className="size-6 text-teal" strokeWidth={1.5} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col gap-4">
          <Eyebrow>Our services</Eyebrow>
          <SplitHeading lead="Find the right" accent="service." />
        </div>
        <ServicesAccordion />
      </div>
    </section>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl rounded-bl-[5rem]">
          <Image
            src="/images/support.png"
            alt="Sparkle Hub support worker sharing a conversation with an older woman at home"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>About Sparkle Hub</Eyebrow>
          <SplitHeading lead="Local support for" accent="everyday life." />
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Based in Birmingham, we help people look after their surroundings and stay connected. A visit might mean a
            chat over tea, help with shopping or company on the way to a local activity.
          </p>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Our community services are non-regulated and do not include personal or medical care.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/community-support"
              className="inline-flex rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
            >
              Enquire about support
            </Link>
            <Link
              href="/about"
              className="inline-flex rounded-full border border-primary/25 px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:border-primary"
            >
              About us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PublicSectorSection() {
  return (
    <section id="public-sector" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <Eyebrow>Public sector</Eyebrow>
          <SplitHeading lead="Your building," accent="your schedule." />
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Tell us about your shared areas, opening hours and access requirements. We&apos;ll work with your team to
            agree a cleaning schedule for your school, housing development or public building.
          </p>
          <details className="group max-w-xl border-b pb-4" open>
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-bold text-primary [&::-webkit-details-marker]:hidden">
              <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden="true" />
              Policies and standards
            </summary>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {policies.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/policies/${p.slug}`}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-teal hover:bg-secondary"
                  >
                    <Building className="size-4 shrink-0" aria-hidden="true" />
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl rounded-br-[7rem]">
          <Image
            src="/images/public-building.png"
            alt="Spotless communal entrance hall and staircase in a residential building"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}

export function EstimateSection() {
  return (
    <section id="estimate" className="scroll-mt-20 bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex flex-col gap-4">
            <Eyebrow>Price calculator</Eyebrow>
            <SplitHeading lead="Get an instant" accent="estimate." />
          </div>
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Choose a service, size and frequency for a guide price in seconds. We&apos;ll confirm a fixed quote after a
            free, no-obligation site visit.
          </p>
        </div>
        <PriceCalculator />
      </div>
    </section>
  )
}

export function QuoteSection() {
  return (
    <section id="quote" className="scroll-mt-20 bg-gradient-to-b from-navy-deep to-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <Eyebrow inverted>Request a quote</Eyebrow>
          <SplitHeading lead="Let’s talk about" accent="your space." inverted />
          <p className="max-w-lg text-pretty leading-relaxed text-primary-foreground/80">
            Share your postcode, preferred days and the type of help you need. We&apos;ll confirm availability and
            pricing with you.
          </p>
          <div className="flex flex-col gap-3 text-sm font-semibold">
            <a href={company.phoneHref} className="flex items-center gap-2.5 hover:text-accent">
              <Phone className="size-4" aria-hidden="true" /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 hover:text-accent">
              <Mail className="size-4" aria-hidden="true" /> {company.email}
            </a>
          </div>
        </div>
        <div className="rounded-3xl bg-card p-6 text-card-foreground shadow-2xl md:p-8">
          <EnquiryForm type="quote" />
        </div>
      </div>
    </section>
  )
}

export function CareersSection() {
  return (
    <section id="careers" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl rounded-tr-[5rem]">
          <Image
            src="/images/careers.png"
            alt="Sparkle Hub cleaning team at work in a modern office"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>Careers</Eyebrow>
          <SplitHeading lead="Join" accent="Sparkle Hub." />
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Interested in cleaning or community support work in the West Midlands? Email your CV and let us know your
            preferred area and availability.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent('Job application')}`}
              className="inline-flex rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
            >
              Apply by email
            </a>
            <Link
              href="/careers"
              className="inline-flex rounded-full border border-primary/25 px-6 py-3.5 text-sm font-bold text-primary transition-colors hover:border-primary"
            >
              View roles
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">Attach your CV in your email app.</p>
        </div>
      </div>
    </section>
  )
}
