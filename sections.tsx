import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { company } from '@/lib/site'
import { cn } from '@/lib/utils'

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string
  title: string
  intro: string
  image: string
  imageAlt: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/30" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-5 px-6 py-20 md:py-28">
        <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h1>
        <p className="max-w-2xl text-pretty text-lg leading-relaxed text-primary-foreground/85">{intro}</p>
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: string
  intro?: string
  align?: 'left' | 'center'
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-4', align === 'center' && 'items-center text-center', className)}>
      {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal">{eyebrow}</p>}
      <h2 className="max-w-3xl text-balance text-3xl font-extrabold tracking-tight text-primary md:text-4xl">{title}</h2>
      {intro && <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  )
}

export function CtaBand({
  title = 'Ready for a cleaner, better-supported space?',
  text = 'Tell us about your building, site or support needs and we will prepare a tailored, no-obligation quotation.',
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-balance text-3xl font-extrabold tracking-tight">{title}</h2>
          <p className="text-pretty leading-relaxed text-primary-foreground/80">{text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/contact#quote"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Get a free quote <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <div className="flex flex-col gap-1 text-sm">
            <a href={company.phoneHref} className="flex items-center gap-2 hover:text-accent">
              <Phone className="size-4" aria-hidden="true" /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-accent">
              <Mail className="size-4" aria-hidden="true" /> {company.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
