"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Facebook, Instagram, Twitter } from "lucide-react"

export default function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="relative overflow-hidden bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/71-background-footer-1-1.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
        }}
      />

      <div className="relative z-10">
        {/* CTA Content */}
        <div className="py-32 px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-block px-4 py-1.5 mb-6 border border-gray-700 rounded-full"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-xs font-medium text-gray-400">Your Product Could Be Next</span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Let's Build Your<br />Next Big Thing<br />Together
            </motion.h2>

            <motion.p
              className="text-gray-400 text-base md:text-lg mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              With Softy Solutions, you don't just build faster — you build smarter.<br />
              Let's make your launch unforgettable.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <motion.a
                href="/contact"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight size={18} />
                Get Started Now
              </motion.a>
              <motion.a
                href="/contact"
                className="px-8 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight size={18} />
                Schedule a Demo
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-800 py-8 px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {/* Footer Links */}
            <div className="flex flex-wrap justify-center gap-8 mb-8 text-sm">
              <a href="/about" className="text-gray-400 hover:text-white transition-colors cursor-pointer">About Us</a>
              <a href="/#services" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Our Services</a>
              <a href="/blog" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Blog Page</a>
              <a href="/shop" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Shop</a>
              <a href="/contact" className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contacts</a>
            </div>

            {/* Copyright & Social */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-500 text-sm">
               Melbrok © 2026 - All Rights Reserved
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
