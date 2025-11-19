"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Star, Play } from "lucide-react"
import Image from "next/image"

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const testimonials = [
    {
      type: "text",
      text: "Melbrok Technologies took our rough concept and turned it into a polished SaaS product in just 8 weeks. The speed and quality blew us away!",
      author: "Alex Carter, Founder of TaskFly",
      rating: 5
    },
    {
      type: "text",
      text: "Their AI-powered workflow is a game-changer. We launched ahead of schedule and under budget.",
      author: "Lena Torres, CEO of BrightFinance",
      rating: 5
    },
    {
      type: "image",
      image: "/71-home-1-7.png"
    },
    {
      type: "text",
      text: "Melbrok Technologies turned our scattered idea into a polished MVP in under two months. The AI-driven workflow saved us months of trial and error.",
      author: "Sofia Patel, Co-Founder of EcoLink",
      rating: 5
    },
    {
      type: "image",
      image: "/71-home-1-8.png"
    },
    {
      type: "text",
      text: "They didn't just build our product — they challenged our thinking and made it better. Their AI prototypes helped us pivot early on, the first try.",
      author: "Raquel Wright, CEO of FlowPilot",
      rating: 5
    }
  ]

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/71-home-1-background-3.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.3,
        }}
      />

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
            <span className="text-xs font-medium text-gray-400">Testimonials</span>
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Trusted by Innovators<br />Worldwide
          </motion.h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              className="group relative bg-black/60 backdrop-blur-sm rounded-2xl overflow-hidden transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {item.type === "text" ? (
                <div className="p-8 min-h-[320px] flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-white text-base leading-relaxed mb-6">
                      "{item.text}"
                    </p>
                  </div>
                  <p className="text-gray-400 text-sm">
                    — {item.author}
                  </p>
                </div>
              ) : (
                <div className="relative w-full h-[320px]">
                  <Image
                    src={item.image}
                    alt="Client"
                    fill
                    className="object-cover"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center cursor-pointer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play size={24} className="text-black ml-1" fill="black" />
                    </motion.div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
