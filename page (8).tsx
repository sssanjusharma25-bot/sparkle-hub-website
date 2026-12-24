import { HeroSlider } from '@/components/hero-slider'
import {
  AboutSection,
  CareersSection,
  EstimateSection,
  PublicSectorSection,
  QuoteSection,
  SectorStrip,
  ServicesSection,
} from '@/components/home-sections'

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <SectorStrip />
      <ServicesSection />
      <AboutSection />
      <PublicSectorSection />
      <EstimateSection />
      <QuoteSection />
      <CareersSection />
    </>
  )
}
