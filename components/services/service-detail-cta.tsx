"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, CheckCircle, Calendar, MessageCircle, Phone } from "lucide-react"

interface ServiceDetailCTAProps {
  service: {
    title: string
    gradient: string
    pricing: {
      starting: string
      timeline: string
      includes: string[]
    }
  }
}

export default function ServiceDetailCTA({ service }: ServiceDetailCTAProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71-home-1-backgrounds-tXBUoF14ErXcfQMqvKfprxUVj5GkK0.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.1,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Pricing Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Transform your development process with our {service.title.toLowerCase()} service
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                
                {/* Pricing Info */}
                <div>
                  <div className="mb-8">
                    <div className="flex items-baseline gap-4 mb-4">
                      <span className="text-5xl font-bold text-white">{service.pricing.starting}</span>
                      <span className="text-gray-400">starting price</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-semibold text-purple-400">{service.pricing.timeline}</span>
                      <span className="text-gray-400">typical timeline</span>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <h4 className="text-xl font-bold text-white">What's Included:</h4>
                    {service.pricing.includes.map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                        <span className="text-gray-200">{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.button
                    className={`w-full py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-500/50 text-lg`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Start Your Project <ArrowRight size={20} />
                  </motion.button>
                </div>

                {/* Contact Options */}
                <div>
                  <h4 className="text-2xl font-bold text-white mb-8">Get In Touch</h4>
                  <div className="space-y-4">
                    {[
                      {
                        icon: Calendar,
                        title: "Schedule Consultation",
                        desc: "Book a free 30-minute strategy call",
                        action: "Book Now",
                        gradient: "from-blue-500 to-cyan-500"
                      },
                      {
                        icon: MessageCircle,
                        title: "Live Chat",
                        desc: "Get instant answers to your questions",
                        action: "Start Chat",
                        gradient: "from-green-500 to-emerald-500"
                      },
                      {
                        icon: Phone,
                        title: "Call Us",
                        desc: "Speak directly with our experts",
                        action: "Call Now",
                        gradient: "from-purple-500 to-pink-500"
                      }
                    ].map((contact, index) => {
                      const Icon = contact.icon
                      return (
                        <motion.div
                          key={index}
                          className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/40 transition-all cursor-pointer"
                          whileHover={{ scale: 1.02 }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${contact.gradient} flex items-center justify-center`}>
                            <Icon size={20} className="text-white" />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-white font-semibold">{contact.title}</h5>
                            <p className="text-gray-400 text-sm">{contact.desc}</p>
                          </div>
                          <button className="text-purple-400 hover:text-purple-300 transition-colors font-semibold">
                            {contact.action}
                          </button>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Frequently Asked Questions</h3>
            <p className="text-gray-300">Common questions about our {service.title.toLowerCase()} service</p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {[
              {
                question: "How long does the implementation take?",
                answer: "Typically 4-8 weeks depending on project complexity and requirements. We provide detailed timeline during consultation."
              },
              {
                question: "Do you provide ongoing support?",
                answer: "Yes, we include 3 months of support with every project, plus optional extended support packages."
              },
              {
                question: "Can you integrate with existing systems?",
                answer: "Absolutely! We specialize in seamless integration with your current tech stack and workflows."
              },
              {
                question: "What if I'm not satisfied with the results?",
                answer: "We offer a 30-day satisfaction guarantee and will work with you to ensure the solution meets your expectations."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <h4 className="text-white font-semibold mb-3">{faq.question}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Development Process?
            </h3>
            <p className="text-gray-300 text-lg mb-8">
              Join hundreds of companies that have accelerated their growth with our AI-powered solutions
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.button
                className={`px-10 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-500/50 text-lg`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Today <ArrowRight size={22} />
              </motion.button>
              <motion.button
                className="px-10 py-4 border-2 border-purple-500 text-white rounded-xl font-semibold hover:bg-purple-500/10 transition-colors text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View More Services
              </motion.button>
            </div>

            <div className="flex justify-center gap-12 mt-12 text-center">
              <div>
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-gray-400 text-sm">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">98%</p>
                <p className="text-gray-400 text-sm">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="text-gray-400 text-sm">Support Available</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}