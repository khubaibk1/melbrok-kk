"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/sections/footer"

export default function ProjectsPage() {
  const projects = [
    {
      title: "Sellvia – E-commerce Platform",
      description: "Complete e-commerce solution with inventory management and analytics for modern businesses.",
      image: "/sellvia.png",
      tag: "Saas",
      tagColor: "bg-green-500/20 text-green-400 border-green-500/30",
      href: "/projects/sellvia"
    },
    {
      title: "D-edge – Hotel Trading Platform",
      description: "Be a Member, Trade Hotels, and Enjoy the Membership Benefits with Tremor movement.",
      image: "/d-edge.png",
      tag: "HOTEL TRADING",
      tagColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      href: "/projects/d-edge"
    },
    {
      title: "AI Agent – Recruitment Assistant",
      description: "AI agent trained in recruitment that scrapes real-time web pages and provides intelligent answers.",
      image: "/agent.png",
      tag: "AI ASSISTANT",
      tagColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      href: "/projects/ai-agent"
    },
    {
      title: "Woodmart – Modern E-commerce Platform",
      description: "All category modern ecommerce project with comprehensive features and advanced functionality.",
      image: "/ecommerce.png",
      tag: "E-COMMERCE",
      tagColor: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      href: "/projects/woodmart"
    },
  ]

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <section className="pt-32 pb-24 relative overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block px-4 py-1.5 mb-6 border border-gray-700 rounded-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-xs font-medium text-gray-400">Our Projects</span>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Where Ideas Become<br />Products
            </motion.h1>
            <motion.p
              className="text-gray-400 text-base max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              See how we turn ideas into high-performance digital products.
            </motion.p>
          </motion.div>

          {/* Project Cards */}
          <motion.div
            className="grid md:grid-cols-2 gap-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="group relative bg-black rounded-2xl overflow-hidden transition-all duration-300 border border-gray-800 hover:border-gray-600"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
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
        </div>
      </section>

      <Footer />
    </div>
  )
}