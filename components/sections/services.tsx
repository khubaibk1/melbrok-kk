"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Link from "next/link" // 1. Link import kiya

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  // 2. Har project object mein 'href' add kiya taaki wo sahi page par le jaye
  const projects = [
     {
      title: "Sellvia – E-commerce Platform",
      description: "Complete e-commerce solution with inventory management and analytics for modern businesses.",
      image: "/sellvia.png",
      tag: "Saas",
      tagColor: "bg-green-500/20 text-green-400 border-green-500/30",
      href: "/projects/sellvia" // Link to Sellvia Page
    },
     {
      title: "D-edge – Hotel Trading Platform",
      description: "Be a Member, Trade Hotels, and Enjoy the Membership Benefits with Tremor movement.",
      image: "/d-edge.png",
      tag: "HOTEL TRADING",
      tagColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      href: "/projects/d-edge" // Link to D-edge Page
    },
    
    {
      title: "AI Agent – Recruitment Assistant",
      description: "AI agent trained in recruitment that scrapes real-time web pages and provides intelligent answers.",
      image: "/agent.png",
      tag: "AI ASSISTANT",
      tagColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      href: "/projects/ai-agent" // Link to AI Agent Page
    },
    {
      title: "Woodmart – Modern E-commerce Platform",
      description: "All category modern ecommerce project with comprehensive features and advanced functionality.",
      image: "/ecommerce.png",
      tag: "E-COMMERCE",
      tagColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      href: "/projects/woodmart" // Link to Woodmart Page
    },
   
   
  ]

  return (
    <section ref={ref} id="services" className="py-24 relative overflow-hidden bg-black">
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
            <span className="text-xs font-medium text-gray-400">Our Projects</span>
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Where Ideas Become<br />Products
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            See how we turn ideas into high-performance digital products.
          </motion.p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group relative bg-black rounded-2xl overflow-hidden transition-all duration-300 border border-gray-800 hover:border-gray-600"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* 3. Link component yahan add kiya jo pure card ko clickable banayega */}
              <Link href={project.href} className="block h-full">
                
                {/* Project Image */}
                <div className="relative w-full h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Tag */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full border border-[#FDF8C5]/30 bg-[#FDF8C5]/20 text-[#FDF8C5] backdrop-blur-md">
                      {project.tag}
                    </span>
                  </div>
                </div>
                
                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <Link href="/projects">
            <motion.button
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center gap-2 mx-auto cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowRight size={18} />
              See More Projects
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
