import Navbar from "@/components/navbar"
import AboutHero from "@/components/about/about-hero"
import OurStory from "@/components/about/our-story"
import Team from "@/components/sections/team"
import Projects from "@/components/sections/projects"
import Testimonials from "@/components/sections/testimonials"
import CTA from "@/components/sections/cta"
import Footer from "@/components/sections/footer"

export default function AboutPage() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      <AboutHero />
      <OurStory />
      <Team />
      <Projects />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
