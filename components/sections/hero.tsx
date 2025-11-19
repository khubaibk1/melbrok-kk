"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import { ArrowRight } from "lucide-react"

export default function Hero() {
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
    <section className="relative min-h-screen overflow-hidden">
      <Navbar />

      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/71-home-1-backgrounds.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Fixed sidebar buttons */}
      {/* <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-40 space-y-2">
        <motion.div
          className="bg-blue-600 text-white px-4 py-3 rounded-l-lg cursor-pointer hover:bg-blue-700 transition-colors"
          whileHover={{ x: -5 }}
        >
          <div className="text-xs font-semibold">Demos</div>
        </motion.div>
        <motion.div
          className="bg-green-600 text-white px-4 py-3 rounded-l-lg cursor-pointer hover:bg-green-700 transition-colors"
          whileHover={{ x: -5 }}
        >
          <div className="text-xs font-semibold">Buy Now</div>
        </motion.div>
      </div> */}

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Hero Content */}
        <div className="min-h-screen flex items-center pt-40">
          <motion.div
            className="w-full flex justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-8 text-center max-w-4xl">
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <span className="relative text-xs font-semibold text-black bg-gradient-to-r from-green-400 to-emerald-500 px-2 py-1 rounded-full overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-500/20 animate-pulse"></span>
                  <span className="relative flex items-center gap-1">
                    <span className="text-[8px]">✨</span>
                    NEXT-GEN
                  </span>
                </span>
                <span className="text-white text-sm font-medium">AI-Accelerated Product Development</span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight text-white"
                variants={itemVariants}
              >
                Build Smarter.
                <br />
                Launch Faster.
              </motion.h1>

              {/* Description */}
              <motion.p className="text-gray-300 text-xl leading-relaxed max-w-3xl mx-auto" variants={itemVariants}>
                Melbrok Technologies combines AI technology with expert developers to
                <br />
                turn your idea into a market-ready product — in record time.
              </motion.p>

              {/* Client Avatars */}
              <motion.div className="flex items-center justify-center gap-4 pt-4" variants={itemVariants}>
                <div className="flex -space-x-2">
                  {[
                    "/71-home-1-client-1.png",
                    "/71-home-1-client-2.png",
                    "/71-home-1-client-3.png",
                    "/71-home-1-client-4.png",
                    "/71-home-1-client-5.png"
                  ].map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`Client ${index + 1}`}
                      className="w-10 h-10 rounded-full border-2 border-white"
                    />
                  ))}
                </div>
                <span className="text-gray-400 text-sm font-medium ml-4">2000+ Happy Clients</span>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div className="flex flex-col sm:flex-row gap-4 pt-8 pb-12 justify-center" variants={itemVariants}>
                <motion.button
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/30"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  → Start Your Project
                </motion.button>
                <motion.button
                  className="px-8 py-4 border-2 border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  → See Our Process
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Image Section */}
        <motion.div 
          className="pb-24 flex justify-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="relative w-full max-w-4xl">
            <img
              src="/71-home-1-1-1024x645.png"
              alt="Project showcase"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
