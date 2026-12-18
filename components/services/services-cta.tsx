"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, MessageCircle, Calendar, Phone, Mail } from "lucide-react"
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/contact"

export default function ServicesCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp Chat",
      desc: `Message us on WhatsApp: ${WHATSAPP_DISPLAY}`,
      action: "Start Chat",
      gradient: "from-green-500 to-emerald-500",
      href: WHATSAPP_URL
    },
    {
      icon: Calendar,
      title: "Schedule Call",
      desc: "Book a free 30-minute consultation",
      action: "Book Now",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Phone,
      title: "Call Us",
      desc: "Call our experts on WhatsApp",
      action: "Call Now",
      gradient: "from-purple-500 to-pink-500",
      href: WHATSAPP_URL
    },
    {
      icon: Mail,
      title: "Email Us",
      desc: "Send us your project requirements",
      action: "Send Email",
      gradient: "from-orange-500 to-red-500"
    }
  ]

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
        {/* Main CTA Section */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block px-6 py-3 mb-8 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Ready to Get Started?
            </span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            Let's Build Something
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Amazing Together
            </span>
          </h2>
          
          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            Transform your ideas into reality with our expert team. Get a free consultation and discover how we can accelerate your digital transformation journey.
          </p>

          <motion.div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <motion.button
              className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-500/50 text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project <ArrowRight size={22} />
            </motion.button>
            <motion.button
              className="px-10 py-4 border-2 border-purple-500 text-white rounded-xl font-semibold hover:bg-purple-500/10 transition-colors text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Portfolio
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <motion.div
                key={index}
                className="group p-6 bg-gradient-to-br from-purple-900/10 to-blue-900/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl hover:border-purple-500/60 transition-all duration-300 text-center"
                whileHover={{ y: -8 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.gradient} flex items-center justify-center mb-4 mx-auto group-hover:shadow-lg transition-all`}
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon size={28} className="text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-white mb-2">{method.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{method.desc}</p>
                
                {method.href ? (
                  <motion.a
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full py-3 bg-gradient-to-r ${method.gradient} text-white rounded-lg font-semibold hover:shadow-lg transition-all`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {method.action}
                  </motion.a>
                ) : (
                  <motion.button
                    className={`w-full py-3 bg-gradient-to-r ${method.gradient} text-white rounded-lg font-semibold hover:shadow-lg transition-all`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {method.action}
                  </motion.button>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Process Overview */}
        <motion.div
          className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">Our Simple Process</h3>
            <p className="text-gray-300 text-lg">From consultation to delivery, we make it easy</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Free discovery call to understand your needs" },
              { step: "02", title: "Planning", desc: "Detailed project roadmap and timeline" },
              { step: "03", title: "Development", desc: "Agile development with regular updates" },
              { step: "04", title: "Launch", desc: "Deployment, testing, and ongoing support" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center mb-4 mx-auto text-white font-bold text-lg">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-gray-300 text-lg mb-8">
            Join 200+ satisfied clients who have transformed their businesses with our solutions
          </p>
          <div className="flex justify-center gap-8 text-center">
            <div>
              <p className="text-3xl font-bold text-white">200+</p>
              <p className="text-gray-400 text-sm">Happy Clients</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-gray-400 text-sm">Projects Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">98%</p>
              <p className="text-gray-400 text-sm">Success Rate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}