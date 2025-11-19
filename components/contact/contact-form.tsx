"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactForm() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <img 
            src="/71-contacts-3.png" 
            alt="Contact person" 
            className="w-full rounded-2xl"
          />
        </div>
        
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ask a Question</h2>
          <p className="text-gray-400 mb-8">
            If you have any questions, you can contact us. Please fill out the form below.
          </p>
          
          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Input 
                placeholder="Name" 
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-gray-500 rounded-lg h-12"
              />
              <Input 
                type="email"
                placeholder="E-Mail" 
                className="bg-zinc-900 border-zinc-800 text-white placeholder:text-gray-500 rounded-lg h-12"
              />
            </div>
            
            <Textarea 
              placeholder="Your Message" 
              rows={6}
              className="bg-zinc-900 border-zinc-800 text-white placeholder:text-gray-500 rounded-lg resize-none"
            />
            
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 rounded-full text-base">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
