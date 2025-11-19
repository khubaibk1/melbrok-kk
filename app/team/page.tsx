import Navbar from "@/components/navbar"
import Footer from "@/components/sections/footer"
import TeamHero from "@/components/team/team-hero"
import TeamGrid from "@/components/team/team-grid"
import TeamContact from "@/components/team/team-contact"

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <TeamHero />
      <TeamGrid />
      <TeamContact />
      <Footer />
    </main>
  )
}
