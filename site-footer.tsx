import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cleaningServices, company, companyLinks, supportServices } from '@/lib/site'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo inverted />
          <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
            Birmingham-based commercial cleaning, non-regulated community support and staffing services for councils,
            housing associations, schools, businesses and private customers across the West Midlands.
          </p>
        </div>

        <FooterColumn title="Cleaning" links={cleaningServices} className="lg:col-span-2" />
        <FooterColumn title="Support" links={supportServices} className="lg:col-span-2" />
        <FooterColumn title="Company" links={companyLinks} className="lg:col-span-2" />

        <div className="flex flex-col gap-4 lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">Contact</h2>
          <ul className="flex flex-col gap-3 text-sm text-primary-foreground/80">
            <li>
              <a href={company.phoneHref} className="flex items-start gap-2 hover:text-accent">
                <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-start gap-2 break-all hover:text-accent">
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {company.location}
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {company.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {company.name}. All rights reserved. Registered in England & Wales.
          </p>
          <p>Community support services are non-regulated and do not include personal care.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
  className,
}: {
  title: string
  links: { label: string; href: string }[]
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-4 ${className ?? ''}`}>
      <h2 className="text-sm font-semibold uppercase tracking-widest text-accent">{title}</h2>
      <ul className="flex flex-col gap-3 text-sm text-primary-foreground/80">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-accent">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
