"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/contact"

export default function ContactHero() {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden pt-32">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/71-background-3.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/40 z-0" />
      
      <div className="relative z-10 max-w-2xl text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Contact Us Easily<br />Online
        </h1>
        <p className="text-gray-300 text-lg mb-8 mx-auto">
          Start your path to psychological wellness with our thoroughly selected specialists.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center">
          <Link href="/about">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 rounded-full text-base cursor-pointer">
              + More About Us
            </Button>
          </Link>
          
          <div>
            <p className="text-sm text-gray-400 mb-1">WhatsApp Us:</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-semibold hover:text-green-400 transition-colors"
            >
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
