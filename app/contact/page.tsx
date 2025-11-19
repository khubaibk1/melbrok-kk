import Navbar from "@/components/navbar"
import ContactHero from "@/components/contact/contact-hero"
import ContactInfo from "@/components/contact/contact-info"
import AllLocations from "@/components/contact/all-locations"
import ContactForm from "@/components/contact/contact-form"
import Footer from "@/components/sections/footer"

export default function ContactPage() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      <ContactHero />
      <ContactInfo />
      <AllLocations />
      <ContactForm />
      <Footer />
    </main>
  )
}
