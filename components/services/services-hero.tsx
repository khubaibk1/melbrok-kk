"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import { ArrowRight, Sparkles } from "lucide-react"

export default function ServicesHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      <Navbar />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71-home-1-backgrounds-tXBUoF14ErXcfQMqvKfprxUVj5GkK0.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center justify-center">
        <motion.div
          className="w-full flex justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="space-y-8 text-center max-w-4xl">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-purple-500/50 rounded-full backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-white text-sm font-semibold">Premium Services</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-white text-balance"
              variants={itemVariants}
            >
              Transform Your
              <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Digital Vision
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-gray-200 text-xl leading-relaxed text-balance max-w-3xl mx-auto" 
              variants={itemVariants}
            >
              From AI-powered solutions to custom development, we deliver cutting-edge technology services 
              that accelerate your business growth and digital transformation journey.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div className="flex flex-col sm:flex-row gap-6 pt-6 justify-center" variants={itemVariants}>
              <motion.button
                className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-500/50 text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Services <ArrowRight size={22} />
              </motion.button>
              <motion.button
                className="px-10 py-4 border-2 border-purple-500 text-white rounded-xl font-semibold hover:bg-purple-500/10 transition-colors text-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
            </motion.div>

            {/* Service Stats */}
            <motion.div className="flex gap-12 pt-12 flex-wrap justify-center" variants={itemVariants}>
              <div className="text-center">
                <p className="text-3xl font-bold text-white mb-2">6+</p>
                <p className="text-gray-300 text-sm">Core Services</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white mb-2">200+</p>
                <p className="text-gray-300 text-sm">Projects Delivered</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white mb-2">24/7</p>
                <p className="text-gray-300 text-sm">Support Available</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-white mb-2">98%</p>
                <p className="text-gray-300 text-sm">Client Satisfaction</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}