import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Info } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { CtaBand, PageHero, SectionHeading } from '@/components/sections'
import { allServices, type Service } from '@/lib/site'

export function ServicePage({ service }: { service: Service }) {
  const related = allServices.filter((s) => s.href !== `/${service.slug}`).slice(0, 4)

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.headline}
        intro={service.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      />

      {service.notice && (
        <div className="border-b bg-secondary">
          <div className="mx-auto flex max-w-7xl items-start gap-4 px-6 py-6">
            <Info className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-foreground">
              <strong className="font-semibold text-primary">Important: </strong>
              {service.notice}
            </p>
          </div>
        </div>
      )}

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <SectionHeading eyebrow="Overview" title={`${service.title} you can rely on`} />
          {service.overview.map((p) => (
            <p key={p.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
        <aside className="flex flex-col gap-4 rounded-xl border bg-secondary p-8 lg:col-span-5">
          <h2 className="text-lg font-bold text-primary">Ideal for</h2>
          <ul className="flex flex-wrap gap-2">
            {service.idealFor.map((item) => (
              <li key={item} className="rounded-full border bg-background px-4 py-1.5 text-sm font-medium text-primary">
                {item}
              </li>
            ))}
          </ul>
          <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
            Serving Birmingham, Solihull, Sandwell, Dudley, Walsall, Wolverhampton, Coventry and surrounding areas.
          </p>
        </aside>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
          <SectionHeading eyebrow="What is included" title="A detailed, agreed scope of work" />
          <div className="grid gap-6 md:grid-cols-2">
            {service.includes.map((group) => (
              <div key={group.title} className="flex flex-col gap-5 rounded-xl border bg-card p-8">
                <h3 className="text-xl font-bold text-primary">{group.title}</h3>
                <ul className="flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-relaxed text-foreground">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/10">
                        <Check className="size-3.5 text-teal" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
        <SectionHeading eyebrow="How it works" title="From first conversation to consistent results" />
        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 border-t-2 border-accent pt-6">
              <span className="text-sm font-semibold text-teal">Step {i + 1}</span>
              <h3 className="text-lg font-bold text-primary">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHeading eyebrow="FAQs" title="Common questions" />
            <div className="flex flex-col divide-y rounded-xl border">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-primary">
                    {faq.q}
                    <span className="text-xl text-teal transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="pt-3 leading-relaxed text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>

          <div id="quote" className="flex scroll-mt-32 flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm md:p-10">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold text-primary">Request a {service.title.toLowerCase()} quote</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Free, no-obligation quotations. We usually respond within one working day.
              </p>
            </div>
            <EnquiryForm type="quote" defaultService={service.title} />
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16">
          <h2 className="text-2xl font-extrabold text-primary">Other services</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex items-center justify-between gap-4 rounded-xl border bg-card px-6 py-5 font-semibold text-primary transition-colors hover:border-accent"
              >
                {s.label}
                <ArrowRight className="size-4 text-teal transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
