"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { CheckCircle } from "lucide-react"

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      await fetch('https://formsubmit.co/info@melbrok.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      setSubmitted(true)
      form.reset()
    } catch (error) {
      console.error('Error:', error)
    }
  }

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
          {submitted ? (
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-2xl p-12 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <CheckCircle size={40} className="text-purple-400" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4">Message Sent Successfully!</h3>
              <p className="text-gray-300 text-lg mb-6">
                Thank you for reaching out to us. We have received your message and our team will get back to you within 24 hours.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full font-semibold transition cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Ask a Question</h2>
              <p className="text-gray-400 mb-8">
                If you have any questions, you can contact us. Please fill out the form below.
              </p>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <div className="grid sm:grid-cols-2 gap-6">
                  <Input 
                    name="name"
                    placeholder="Name"
                    required
                    className="bg-zinc-900 border-zinc-800 text-white placeholder:text-gray-500 rounded-lg h-12"
                  />
                  <Input 
                    name="email"
                    type="email"
                    placeholder="E-Mail"
                    required
                    className="bg-zinc-900 border-zinc-800 text-white placeholder:text-gray-500 rounded-lg h-12"
                  />
                </div>
                
                <Textarea 
                  name="message"
                  placeholder="Your Message" 
                  rows={6}
                  required
                  className="bg-zinc-900 border-zinc-800 text-white placeholder:text-gray-500 rounded-lg resize-none"
                />
                
                <Button type="submit" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 rounded-full text-base cursor-pointer">
                  Send Message
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
