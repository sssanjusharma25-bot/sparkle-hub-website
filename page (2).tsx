import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'
import { services } from '@/lib/site'

const service = services.commercial

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: `/${service.slug}` },
  openGraph: { title: service.metaTitle, description: service.metaDescription, images: [service.image] },
}

export default function Page() {
  return <ServicePage service={service} />
}
