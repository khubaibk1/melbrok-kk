"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Star, Grid3X3, Sparkles, Users } from "lucide-react"

export default function SphereSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const features = [
    {
      icon: Star,
      title: "AI-Generated Prototypes",
      description: "Get wireframes and mockups in hours, not weeks.",
      color: "text-yellow-400"
    },
    {
      icon: Grid3X3,
      title: "Accelerated Development",
      description: "AI-assisted coding speeds up delivery.",
      color: "text-blue-400"
    },
    {
      icon: Sparkles,
      title: "Smart QA Testing",
      description: "AI-driven testing for fewer bugs and smoother launches.",
      color: "text-purple-400"
    },
    {
      icon: Users,
      title: "Full Support",
      description: "A dedicated team to guide you every step of the way.",
      color: "text-green-400"
    }
  ]

  return (
    <section ref={ref} className="py-16 md:py-24 bg-black relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - 3D Model */}
          <motion.div
            className="flex justify-center lg:justify-start"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src="/71-home-1-2-1024x1007.png"
                alt="3D Sphere Model"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>

          {/* Right side - Feature Cards */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Vertical divider line */}
              <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-800/50 transform -translate-x-1/2"></div>
              {/* Horizontal divider line */}
              <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-px bg-gray-800/50 transform -translate-y-1/2"></div>
              
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    className="group p-8 bg-transparent border-0 transition-all duration-300"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: "easeOut" }}
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex flex-col items-start space-y-4">
                      <div className={`${feature.color} mb-2`}>
                        <Icon size={32} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-gray-400 text-base leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
