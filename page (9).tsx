import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Eyebrow } from '@/components/home-sections'
import { getPolicy, policies } from '@/lib/policies'
import { company } from '@/lib/site'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const policy = getPolicy(slug)
  if (!policy) return {}
  return {
    title: policy.title,
    description: policy.summary,
    alternates: { canonical: `/policies/${policy.slug}` },
  }
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const policy = getPolicy(slug)
  if (!policy) notFound()

  return (
    <>
      <section className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-14 md:py-20">
          <Link href="/policies" className="flex w-fit items-center gap-2 text-sm font-bold text-teal hover:underline">
            <ArrowLeft className="size-4" aria-hidden="true" /> All policies
          </Link>
          <Eyebrow>Policy</Eyebrow>
          <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-tight text-primary md:text-5xl">
            {policy.title}
          </h1>
          <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{policy.summary}</p>
          <p className="text-sm font-semibold text-muted-foreground">Last reviewed: {policy.updated}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-20 lg:grid-cols-12">
        <nav aria-label="Policies" className="lg:col-span-4">
          <ul className="flex flex-col gap-1 rounded-2xl border p-4 lg:sticky lg:top-24">
            {policies.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/policies/${p.slug}`}
                  aria-current={p.slug === policy.slug ? 'page' : undefined}
                  className={cn(
                    'block rounded-lg px-3 py-2.5 text-sm font-semibold',
                    p.slug === policy.slug ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-secondary',
                  )}
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article className="flex flex-col gap-10 lg:col-span-8">
          {policy.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-4">
              <h2 className="text-2xl font-extrabold text-primary">{s.heading}</h2>
              {s.paragraphs?.map((para) => (
                <p key={para.slice(0, 40)} className="leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
              {s.points && (
                <ul className="flex flex-col gap-3">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section className="flex flex-col gap-3 rounded-2xl bg-secondary p-6">
            <h2 className="text-lg font-extrabold text-primary">Contact</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Questions about this policy can be sent to{' '}
              <a href={`mailto:${company.email}`} className="font-bold text-primary underline underline-offset-4">
                {company.email}
              </a>{' '}
              or by phone on{' '}
              <a href={company.phoneHref} className="font-bold text-primary underline underline-offset-4">
                {company.phone}
              </a>
              . This policy is reviewed annually by the Director of {company.name}.
            </p>
          </section>
        </article>
      </div>
    </>
  )
}
