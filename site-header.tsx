'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { cleaningServices, company, supportServices } from '@/lib/site'
import { cn } from '@/lib/utils'

const primaryLinks = [
  { label: 'About us', href: '/about' },
  { label: 'Public sector', href: '/#public-sector' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Policies', href: '/policies' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const servicesActive = [...cleaningServices, ...supportServices].some((s) => s.href === pathname)

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <button
              type="button"
              aria-haspopup="true"
              className={cn(
                'flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold hover:text-teal',
                servicesActive ? 'text-teal' : 'text-primary',
              )}
            >
              Services
              <ChevronDown className="size-4 transition-transform group-hover:rotate-180" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3 opacity-0 transition-all group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-6 rounded-2xl border bg-popover p-6 shadow-xl">
                <MegaColumn title="Cleaning" items={cleaningServices} pathname={pathname} />
                <MegaColumn title="Support & Staffing" items={supportServices} pathname={pathname} />
              </div>
            </div>
          </div>

          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-semibold hover:text-teal',
                pathname === link.href ? 'text-teal' : 'text-primary',
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={company.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-primary hover:text-teal xl:flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {company.phone}
          </a>
          <Link
            href="/#quote"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep sm:inline-flex"
          >
            Get a quote
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-background lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6">
            <MobileGroup title="Menu" items={[{ label: 'Home', href: '/' }, ...primaryLinks]} pathname={pathname} />
            <MobileGroup title="Cleaning" items={cleaningServices} pathname={pathname} />
            <MobileGroup title="Support & Staffing" items={supportServices} pathname={pathname} />
            <div className="flex flex-col gap-3 border-t pt-6">
              <Link
                href="/#quote"
                className="rounded-full bg-primary px-5 py-3 text-center text-sm font-bold text-primary-foreground"
              >
                Get a quote
              </Link>
              <a href={company.phoneHref} className="flex items-center gap-2 text-sm text-foreground/80">
                <Phone className="size-4" aria-hidden="true" /> {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-sm text-foreground/80">
                <Mail className="size-4" aria-hidden="true" /> {company.email}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}

type LinkItem = { label: string; href: string }

function MegaColumn({ title, items, pathname }: { title: string; items: LinkItem[]; pathname: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</p>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'rounded-lg px-3 py-2 text-sm font-semibold hover:bg-secondary',
            pathname === item.href ? 'bg-secondary text-teal' : 'text-primary',
          )}
        >
          {item.label}
        </Link>
      ))}
    </div>
  )
}

function MobileGroup({ title, items, pathname }: { title: string; items: LinkItem[]; pathname: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="mb-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</p>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            'rounded-lg px-3 py-2.5 text-base font-semibold',
            pathname === item.href ? 'bg-secondary text-teal' : 'text-primary',
          )}
        >
          {item.label}
        </Link>
      ))}
    </div>
  )
}
