import {
  ServicesSection,
  AboutSection,
  PublicSectorSection,
  EstimateSection,
  QuoteSection,
  CareersSection,
} from "@/home-sections";

export default function Home() {
  return (
    <main>
      {/* Existing hero slider must remain here */}

      <ServicesSection />
      <AboutSection />
      <PublicSectorSection />
      <EstimateSection />
      <QuoteSection />
      <CareersSection />
    </main>
  );
}
