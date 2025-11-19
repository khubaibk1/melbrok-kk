"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Play } from "lucide-react"

export default function VideoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="py-16 md:py-20 bg-black relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-8 md:mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4">How We Work</h2>
          <p className="text-gray-400 text-base md:text-lg">Watch our process in action</p>
        </motion.div>

        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative w-full pt-[56.25%] bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-600/30 rounded-xl md:rounded-2xl overflow-hidden cursor-pointer group">
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-all flex items-center justify-center">
              <motion.button
                className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play size={32} className="fill-white ml-1 md:ml-2" />
              </motion.button>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20"></div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
