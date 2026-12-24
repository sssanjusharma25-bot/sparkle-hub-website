import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageHero } from '@/components/sections'
import { company } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us & Free Quotes',
  description:
    'Contact Sparkle Hub Services Ltd in Birmingham for a free cleaning or community support quotation. Email info@sparklehubservices.co.uk.',
  alternates: { canonical: '/contact' },
}

const details = [
  { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
  { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
  { icon: MapPin, label: 'Based in', value: company.location },
  { icon: Clock, label: 'Office hours', value: company.hours },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s talk about your cleaning or support needs"
        intro="Request a free, no-obligation quotation or send us a general enquiry. We usually respond within one working day."
        image="/images/office.png"
        imageAlt="Cleaner wiping down a desk in a clean office"
      />

      <section aria-label="Contact details" className="border-b">
        <ul className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {details.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/15">
                <Icon className="size-5 text-primary" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</span>
                {href ? (
                  <a href={href} className="break-words font-semibold text-primary hover:text-teal">
                    {value}
                  </a>
                ) : (
                  <span className="font-semibold text-primary">{value}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-5">
          <div id="quote" className="flex scroll-mt-32 flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm md:p-10 lg:col-span-3">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold text-primary">Request a free quotation</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Share a few details about your site and the service you need.
              </p>
            </div>
            <EnquiryForm type="quote" />
          </div>
          <div id="enquiry" className="flex scroll-mt-32 flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm md:p-10 lg:col-span-2">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-extrabold text-primary">General enquiry</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Questions about our services, partnerships or procurement documents.
              </p>
            </div>
            <EnquiryForm type="contact" />
          </div>
        </div>
      </section>
    </>
  )
}
