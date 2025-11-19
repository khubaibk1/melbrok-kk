"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import { ArrowRight, Star, CheckCircle } from "lucide-react"

interface ServiceDetailHeroProps {
  service: {
    title: string
    subtitle: string
    description: string
    image: string
    gradient: string
    pricing: {
      starting: string
      timeline: string
    }
  }
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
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
    <section className="relative min-h-screen overflow-hidden pt-20">
      <Navbar />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71-home-1-backgrounds-tXBUoF14ErXcfQMqvKfprxUVj5GkK0.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-purple-500/50 rounded-full backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-white text-sm font-semibold">Premium Service</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="text-4xl md:text-6xl font-bold leading-tight text-white"
              variants={itemVariants}
            >
              {service.title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              className="text-xl text-gray-200 leading-relaxed" 
              variants={itemVariants}
            >
              {service.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p 
              className="text-gray-300 leading-relaxed text-lg" 
              variants={itemVariants}
            >
              {service.description}
            </motion.p>

            {/* Key Benefits */}
            <motion.div className="space-y-3" variants={itemVariants}>
              {[
                "60% faster development cycles",
                "90% reduction in manual testing", 
                "50% fewer production bugs"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                  <span className="text-gray-200">{benefit}</span>
                </div>
              ))}
            </motion.div>

            {/* Pricing Info */}
            <motion.div 
              className="flex items-center gap-8 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm"
              variants={itemVariants}
            >
              <div>
                <p className="text-sm text-gray-400 mb-1">Starting Price</p>
                <p className="text-2xl font-bold text-white">{service.pricing.starting}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Timeline</p>
                <p className="text-2xl font-bold text-white">{service.pricing.timeline}</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div className="flex flex-col sm:flex-row gap-4 pt-4" variants={itemVariants}>
              <motion.button
                className={`px-8 py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-500/50`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Now <ArrowRight size={20} />
              </motion.button>
              <motion.button
                className="px-8 py-4 border-2 border-purple-500 text-white rounded-xl font-semibold hover:bg-purple-500/10 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule Consultation
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative"
            variants={itemVariants}
          >
            <div className="relative rounded-3xl overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Floating Stats */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Success Rate", value: "98%" },
                    { label: "Time Saved", value: "60%" },
                    { label: "Bug Reduction", value: "50%" }
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 + index * 0.1 }}
                    >
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-xs text-gray-300">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${service.gradient} rounded-full blur-xl opacity-60`} />
            <div className={`absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-full blur-xl opacity-40`} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}