"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function Companies() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const companies = [
    { name: "Aura", logo: "/71-partner-1.svg" },
    { name: "Pera", logo: "/71-partner-2.svg" },
    { name: "Unicoin", logo: "/71-partner-3.svg" },
    { name: "Heline", logo: "/71-partner-4.svg" },
    { name: "Flikbox", logo: "/71-partner-5.svg" }
  ]

  const duplicatedCompanies = [...companies, ...companies, ...companies]

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-black">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-center text-gray-400 text-xl mb-12 font-medium">
            More than 100+ companies trust us worldwide
          </p>
          
          <div className="relative overflow-hidden">
            <motion.div
              className="flex items-center gap-20 whitespace-nowrap"
              animate={{
                x: ["-50%", "-100%"]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 30,
                  ease: "linear"
                }
              }}
            >
              {duplicatedCompanies.map((company, index) => (
                <div key={index} className="flex items-center justify-center flex-shrink-0">
                  <img 
                    src={company.logo} 
                    alt={company.name}
                    className="h-12 w-auto object-contain filter brightness-0 invert"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="text-center max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
           <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-12 leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
            At Melbrok Technologies, we harness AI-assisted design, development, and testing to help startups move from idea to launch up to{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-bold">
              3x faster
            </span>{" "}
            than traditional agencies.
          </h2>

          <motion.a
            href="/contact"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/30 text-lg cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            → Find Out More
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
