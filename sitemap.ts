import type { MetadataRoute } from 'next'
import { policies } from '@/lib/policies'
import { allServices, company, companyLinks } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    ...allServices.map((s) => s.href),
    ...companyLinks.map((l) => l.href),
    ...policies.map((p) => `/policies/${p.slug}`),
  ]
  return [...new Set(paths)].map((path) => ({
    url: `${company.url}${path === '/' ? '' : path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }))
}
