"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const expertise = [
  {
    title: "Fast Development",
    description: "Rapid prototyping and development cycles without compromising quality",
  },
  {
    title: "Full Stack Design",
    description: "End-to-end design and development expertise across all platforms",
  },
  {
    title: "AI Integration",
    description: "Smart AI solutions integrated seamlessly into your applications",
  },
  {
    title: "Cloud Native",
    description: "Modern cloud-first architecture and deployment strategies",
  },
]

export default function Expertise() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -bottom-1/2 left-1/3 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-balance">Your Competitive Edge</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We combine cutting-edge technology with expert strategy to deliver solutions that drive real business
              growth.
            </p>
          </motion.div>

          <motion.div
            className="space-y-4 md:space-y-6 order-1 md:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
          >
            {expertise.map((item, index) => (
              <motion.div
                key={index}
                className="p-6 bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-600/30 rounded-lg hover:border-purple-600/60 transition-all"
                whileHover={{ x: 10 }}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: index * 0.1 }}
              >
                <h3 className="text-lg md:text-xl font-semibold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm md:text-base">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
