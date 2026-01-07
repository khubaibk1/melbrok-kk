"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Sparkles, Monitor, Palette, Rocket, Cloud, TrendingUp, ArrowRight } from "lucide-react"

export default function SmartSolutions() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const services = [
    {
      icon: Sparkles,
      title: "AI-Accelerated Product Development",
      desc: "We combine advanced AI tools with expert engineering to take your concept from idea to MVP in record time — without sacrificing quality.",
      iconColor: "text-[#FDF8C5]"
    },
    {
      icon: Monitor,
      title: "Custom Software & App Development",
      desc: "From mobile apps to web platforms, we build scalable, high-performance solutions tailored to your market and business needs.",
      iconColor: "text-[#FDF8C5]"
    },
    {
      icon: Palette,
      title: "Prototyping & UX Design",
      desc: "Rapidly test ideas with interactive AI-generated prototypes and data-backed design decisions that put users first.",
      iconColor: "text-[#FDF8C5]"
    },
    {
      icon: Rocket,
      title: "AI Integration & Automation",
      desc: "Enhance your product with AI features — from predictive analytics to smart chatbots — to improve efficiency and user engagement.",
      iconColor: "text-[#FDF8C5]"
    },
    {
      icon: Cloud,
      title: "Cloud Architecture & DevOps",
      desc: "Deploy with confidence. We design secure, scalable, and cost-efficient cloud infrastructure, with automated testing and CI/CD pipelines.",
      iconColor: "text-[#FDF8C5]"
    },
    {
      icon: TrendingUp,
      title: "Startup Growth Consulting",
      desc: "We're more than a dev shop — we help you refine your business model, optimize workflows, and prepare for funding rounds.",
      iconColor: "text-[#FDF8C5]"
    }
  ]

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-black">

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
            <span className="text-xs font-medium text-gray-400">Our Services</span>
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Smart Solutions for<br />Fast-Growing Startups
          </motion.h2>
          <motion.p
            className="text-gray-400 text-base max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Code, strategy, and AI in perfect sync.
          </motion.p>
        </motion.div>

        {/* Service Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                className="group relative bg-black border border-gray-800 rounded-2xl hover:border-gray-700 transition-all duration-300 overflow-hidden min-h-[380px] flex flex-col"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Top Section - Icon with plain bg */}
                <div className="relative z-10 p-8 pb-4 bg-black">
                  <div className={`w-12 h-12 rounded-lg bg-gray-900/80 flex items-center justify-center ${service.iconColor}`}>
                    <Icon size={24} />
                  </div>
                </div>
                
                {/* Bottom Section - Content with background image */}
                <div className="relative flex-1 flex flex-col">
                  {/* Background Image */}
                  <div
                    className="absolute inset-0 z-0 opacity-20"
                    style={{
                      backgroundImage: "url(/71-home-1-backgrounds.png)",
                      backgroundSize: "cover",
                      backgroundPosition: "bottom center",
                    }}
                  ></div>
                  
                  {/* Content */}
                  <div className="relative z-10 p-8 pt-4 flex flex-col flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="flex items-center justify-center gap-4">
            <span className="text-white text-lg font-medium">Ready to innovate?</span>
            <motion.button
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Rocket size={18} />
              Start Your Project
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
