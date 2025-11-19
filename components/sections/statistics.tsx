"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"

const stats = [
  { number: 120, suffix: "k", label: "Users Served" },
  { number: 50, suffix: "+", label: "Projects Completed" },
  { number: 99.9, suffix: "%", label: "Uptime" },
  { number: 10, suffix: "M+", label: "Revenue Generated" },
]

export default function Statistics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayed, setDisplayed] = useState(Array(stats.length).fill(0))

  useEffect(() => {
    if (!isInView) return

    stats.forEach((stat, idx) => {
      let current = 0
      const increment = stat.number / 50
      const interval = setInterval(() => {
        current += increment
        if (current >= stat.number) {
          current = stat.number
          clearInterval(interval)
        }
        setDisplayed((prev) => {
          const newDisplayed = [...prev]
          newDisplayed[idx] = current
          return newDisplayed
        })
      }, 20)
    })
  }, [isInView])

  return (
    <section ref={ref} className="py-16 md:py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-4 md:p-6"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.div className="text-4xl md:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-2">
                {Math.floor(displayed[index])}
                {stat.suffix}
              </motion.div>
              <p className="text-gray-400 text-sm md:text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
