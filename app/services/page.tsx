import ServicesHero from "@/components/services/services-hero"
import ServicesGrid from "@/components/services/services-grid"
import ServicesCTA from "@/components/services/services-cta"
import Footer from "@/components/sections/footer"

export default function ServicesPage() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <ServicesHero />
      <ServicesGrid />
      <ServicesCTA />
      <Footer />
    </main>
  )
}