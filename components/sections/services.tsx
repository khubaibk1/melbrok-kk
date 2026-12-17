"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link" // 1. Link import kiya

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  // 2. Har project object mein 'href' add kiya taaki wo sahi page par le jaye
  const projects = [
    {
      title: "Melbro – AI Voice Agents",
      description: "Private AI voice agents for websites, phone lines and apps that answer in English and Urdu, book appointments and hand off to your team.",
      image: "/melbro.jpg",
      tag: "AI VOICE AGENTS",
      tagColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      href: "/projects/melbro",
      liveUrl: "https://melbro.vercel.app/"
    },
    {
      title: "911 Carrera 4S – Car Configurator",
      description: "Concept car configurator: pick a paint and wheels, see the car update instantly from six angles, and watch the price change with every choice.",
      image: "/porsche-911.jpg",
      tag: "CAR CONFIGURATOR",
      tagColor: "bg-red-500/20 text-red-400 border-red-500/30",
      href: "/projects/911-configurator",
      liveUrl: "https://porche-melbrok.vercel.app/"
    },
    
    {
      title: "SUN – Solar Flower Experience",
      description: "Cinematic, scroll-driven product site for a 12-petal solar flower that follows the sun and powers a home.",
      image: "/sun-solar.jpg",
      tag: "INTERACTIVE WEB",
      tagColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      href: "/projects/sun",
      liveUrl: "https://solar-melbrok.vercel.app/"
    },
    {
      title: "Techinhouse – Smart House Systems",
      description: "Cinematic smart-home website where lighting, climate, cinema and security come to life through full-screen video scenes.",
      image: "/techinhouse.jpg",
      tag: "SMART HOME",
      tagColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      href: "/projects/techinhouse",
      liveUrl: "https://techinhouse-melbrok.vercel.app"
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
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md hover:bg-white hover:text-black transition-colors"
                >
                  Live site <ArrowUpRight size={12} />
                </a>
              )}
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
