import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageHero, SectionHeading } from '@/components/sections'

export const metadata: Metadata = {
  title: 'Careers – Cleaning & Support Jobs in Birmingham',
  description:
    'Join Sparkle Hub Services. Cleaning, supervisor and non-regulated community support jobs across Birmingham and the West Midlands with flexible hours and training.',
  alternates: { canonical: '/careers' },
}

const roles = [
  {
    title: 'Cleaner',
    type: 'Part-time & full-time',
    text: 'Office, commercial and communal area cleaning. Early morning, daytime and evening shifts available.',
  },
  {
    title: 'Cleaning Supervisor',
    type: 'Full-time',
    text: 'Lead a team across multiple sites, carry out quality audits and be the first point of contact for clients.',
  },
  {
    title: 'Community Support Worker',
    type: 'Flexible hours',
    text: 'Provide practical, non-regulated support such as shopping, household tasks and companionship. No personal care.',
  },
  {
    title: 'Caretaker / Site Assistant',
    type: 'Temporary & permanent',
    text: 'Support schools, housing blocks and public buildings with general site duties and light maintenance.',
  },
]

const benefits = [
  'Competitive pay, paid weekly or monthly',
  'Flexible hours to fit around family life',
  'Paid training and induction',
  'Uniform and equipment provided',
  'Opportunities to progress to supervisor roles',
  'Supportive, friendly local team',
]

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build a rewarding career with Sparkle Hub"
        intro="We are always looking for reliable, friendly people to join our cleaning and community support teams across Birmingham and the West Midlands."
        image="/images/careers.png"
        imageAlt="Smiling cleaner in a navy uniform holding cleaning supplies"
      />

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
        <SectionHeading eyebrow="Current opportunities" title="Roles we regularly recruit for" />
        <ul className="grid gap-6 md:grid-cols-2">
          {roles.map((r) => (
            <li key={r.title} className="flex flex-col gap-3 rounded-xl border bg-card p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-primary">{r.title}</h3>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-primary">{r.type}</span>
              </div>
              <p className="leading-relaxed text-muted-foreground">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="Why join us" title="We look after the people who look after our clients" />
            <ul className="flex flex-col gap-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-teal" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <p className="text-sm leading-relaxed text-muted-foreground">
              All roles are subject to right-to-work checks and references. Some roles require an enhanced DBS check,
              which we will arrange.
            </p>
          </div>
          <div className="flex flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm md:p-10">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold text-primary">Register your interest</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Tell us about yourself and we will be in touch about suitable vacancies.
              </p>
            </div>
            <EnquiryForm type="careers" />
          </div>
        </div>
      </section>
    </>
  )
}
