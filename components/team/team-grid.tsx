"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Linkedin, Twitter, Mail } from "lucide-react"

export default function TeamGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const team = [
    {
      name: "Ethan White",
      role: "AI Solutions Architect",
      image: "/71-profile-1-768x934.png"
    },
    {
      name: "Maya Brooks",
      role: "Lead UX/UI Designer",
      image: "/71-profile-2-768x934.png"
    },
    {
      name: "Ryan Chen",
      role: "Full-Stack Developer",
      image: "/71-profile-3-768x934.png"
    },
    {
      name: "Liam Carter",
      role: "Front-End Specialist",
      image: "/71-profile-4-768x934.png"
    },
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      image: "/71-profile-5.png"
    },
    {
      name: "David Martinez",
      role: "DevOps Engineer",
      image: "/71-profile-6.png"
    }
  ]

  return (
    <section ref={ref} className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Leadership Team
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Meet the talented individuals driving innovation and excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative rounded-2xl overflow-hidden bg-gray-900">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={768}
                  height={934}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                    <button className="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors">
                      <Linkedin size={18} className="text-white" />
                    </button>
                    <button className="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors">
                      <Twitter size={18} className="text-white" />
                    </button>
                    <button className="p-2 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-colors">
                      <Mail size={18} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-gray-400">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
