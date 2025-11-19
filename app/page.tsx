import Hero from "@/components/sections/hero"
import Companies from "@/components/sections/companies"
import SphereSection from "@/components/sections/sphere"
import SmartSolutions from "@/components/sections/smart-solutions"
import WhyChooseUs from "@/components/sections/why-choose-us"
import Services from "@/components/sections/services"
import Testimonials from "@/components/sections/testimonials"
import Team from "@/components/sections/team"
import Pricing from "@/components/sections/pricing"
import CTA from "@/components/sections/cta"

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Hero />
      <Companies />
      <SphereSection />
      <SmartSolutions />
      <WhyChooseUs />
      <Services />
      <Testimonials />
      <Team />
      <Pricing />
      <CTA />
    </main>
  )
}
