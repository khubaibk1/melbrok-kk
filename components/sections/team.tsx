"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

export default function Team() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const team = [
    {
      name: "Muhammad Khalid",
      role: "Chief Executive Officer",
      image: "/muhammad-khalid.jpeg"
    },
    {
      name: "Khubaib Khalid",
      role: "Chief Technology Officer",
      image: "/khubaib-khalid.jpeg"
    },
    {
      name: "Zohaib Khalid",
      role: "AI Development Lead",
      image: "/zohaib-khalid.jpeg"
    },
    {
      name: "Abdul Rafay",
      role: "Web & App Development Lead",
      image: "/abdul-rafay.jpeg"
    },
    // {
    //   name: "Waleed Alam",
    //   role: "Marketing Lead",
    //   image: "/marketing-lead.jpeg"
    // }
  ]

  const scrollingTexts = [
    "Where AI Meets Human Expertise",
    "AI-Accelerated Product Development",
    "From Idea to MVP in 8 Weeks",
    "Build Smarter. Launch Faster.",
    "Where AI Meets Human Expertise",
    "AI-Accelerated Product Development",
    "From Idea to MVP in 8 Weeks"
  ]

  return (
    <section ref={ref} id="team" className="py-24 relative overflow-hidden bg-black">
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
            <span className="text-xs font-medium text-gray-400">Meet Melbrokers</span>
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            The Minds Behind the<br />Machines
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Our team blends creativity, technical skill, and strategic thinking with AI innovation<br />
            — so your product gets the best of both worlds.
          </motion.p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="relative rounded-2xl overflow-hidden bg-gray-900 h-96">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={768}
                  height={934}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <p className="text-sm text-gray-400">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scrolling Text Marquee */}
      <div className="relative overflow-hidden py-6 border-t border-gray-800">
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {scrollingTexts.map((text, index) => (
            <div key={index} className="flex items-center gap-8">
              <span className="text-xl md:text-2xl font-semibold text-white tracking-wide" style={{ fontStyle: 'oblique' }}>{text}</span>
              <span className="text-[#FDF8C5] text-xl">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
