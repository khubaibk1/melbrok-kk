"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"

export default function WhyChooseUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const [currentText, setCurrentText] = useState(0)

  const animatedTexts = [
    { text: "a SaaS platform", color: "text-[#FDF8C5]" },
    { text: "a custom app", color: "text-[#FDF8C5]" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % animatedTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      title: "Expert + AI Combo",
      description: "Innovation with human insight",
      image: "/71-home-1-3-tablet.png"
    },
    {
      title: "Lower Development Costs",
      description: "Save up to 40% without sacrificing quality",
      image: "/71-home-1-4.png"
    },
    {
      title: "Scalable Architecture",
      description: "Always ready for growth and pivots",
      image: "/71-home-1-5.png"
    },
    {
      title: "3x Faster Delivery",
      description: "Agile sprints powered by AI acceleration",
      image: "/71-home-1-6-tablet.png"
    }
  ]

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-black">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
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
            <span className="text-xs font-medium text-gray-400">Why Choose Us</span>
          </motion.div>
          <motion.h2
            className="text-2xl md:text-4xl lg:text-5xl font-medium text-white mb-4 leading-tight px-4 md:px-0"
            style={{ fontStyle: 'oblique' }}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            AI + Human Expertise =<br className="hidden sm:block" />
            <span className="block sm:inline text-gray-400">Your Competitive Edge</span>
          </motion.h2>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Desktop Grid Layout */}
          <div className="hidden md:block space-y-6">
            {/* Row 1: Small + Large */}
            <div className="grid grid-cols-12 gap-6 h-80">
              {/* Card 1 - Small (4 columns) */}
              <motion.div
                className="col-span-4 relative bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden p-6 h-full"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={features[0].image}
                    alt={features[0].title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{features[0].title}</h3>
                <p className="text-gray-400 text-sm">{features[0].description}</p>
              </motion.div>

              {/* Card 2 - Large (8 columns) */}
              <motion.div
                className="col-span-8 relative bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden p-6 h-full"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={features[1].image}
                    alt={features[1].title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{features[1].title}</h3>
                <p className="text-gray-400 text-sm">{features[1].description}</p>
              </motion.div>
            </div>

            {/* Row 2: Large + Small */}
            <div className="grid grid-cols-12 gap-6 h-80">
              {/* Card 3 - Large (8 columns) */}
              <motion.div
                className="col-span-8 relative bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden p-6 h-full"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={features[2].image}
                    alt={features[2].title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{features[2].title}</h3>
                <p className="text-gray-400 text-sm">{features[2].description}</p>
              </motion.div>

              {/* Card 4 - Small (4 columns) */}
              <motion.div
                className="col-span-4 relative bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden p-6 h-full"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative w-full h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={features[3].image}
                    alt={features[3].title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{features[3].title}</h3>
                <p className="text-gray-400 text-sm">{features[3].description}</p>
              </motion.div>
            </div>
          </div>

          {/* Mobile Single Column Layout */}
          <div className="md:hidden space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="relative bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden p-6"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Text with Animation */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <p className="text-gray-400 text-lg md:text-xl lg:text-2xl flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 px-4 md:px-0">
            <span className="flex items-center gap-2">
              <img src="/melbrok-icon.png" alt="Melbrok" className="w-6 h-6 md:w-8 md:h-8" />
              <span>Melbrok Solutions can help you with</span>
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={currentText}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className={`${animatedTexts[currentText].color} font-semibold`}
              >
                {animatedTexts[currentText].text}
              </motion.span>
            </AnimatePresence>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
