"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Code, 
  Shield, 
  Search, 
  Zap, 
  TrendingUp, 
  FileText,
  CheckCircle,
  ArrowRight
} from "lucide-react"

interface ServiceDetailContentProps {
  service: {
    features: Array<{
      title: string
      description: string
      icon: string
    }>
    technologies: string[]
    benefits: string[]
    process: Array<{
      step: string
      description: string
    }>
    gradient: string
  }
}

const iconMap = {
  code: Code,
  shield: Shield,
  search: Search,
  zap: Zap,
  "trending-up": TrendingUp,
  "file-text": FileText
}

export default function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(https://hebbkx1anhila5yf.public.blob.vercel-storage.com/71-home-1-backgrounds-tXBUoF14ErXcfQMqvKfprxUVj5GkK0.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.05,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Features Section */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.div
              className="inline-block px-6 py-3 mb-6 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Key Features
              </span>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Powerful Features That Drive Results
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Our comprehensive suite of AI-powered tools and methodologies designed to transform your development process
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.features.map((feature, index) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap] || Code
              return (
                <motion.div
                  key={index}
                  className="group p-8 bg-gradient-to-br from-purple-900/10 to-blue-900/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl hover:border-purple-500/60 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:shadow-lg transition-all`}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Icon size={28} className="text-white" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Technologies & Benefits Section */}
        <motion.div
          className="grid lg:grid-cols-2 gap-16 mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Technologies */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-8">Technologies We Use</h3>
            <div className="grid grid-cols-2 gap-4">
              {service.technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-purple-500/40 transition-all"
                  whileHover={{ scale: 1.02 }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <span className="text-white font-semibold">{tech}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-8">Key Benefits</h3>
            <div className="space-y-4">
              {service.benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:border-green-500/40 transition-all"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                  <span className="text-white">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Proven Process
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              A systematic approach to ensure successful implementation and maximum ROI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {service.process.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Connection Line */}
                {index < service.process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-purple-500 to-transparent z-0" />
                )}
                
                <div className="relative z-10 text-center">
                  <motion.div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 mx-auto text-white font-bold text-xl shadow-lg`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </motion.div>
                  
                  <h4 className="text-xl font-bold text-white mb-4">{step.step}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Case Study Preview */}
        <motion.div
          className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm border border-purple-500/30 rounded-3xl p-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Success Story</h3>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                "Working with Melbrok Technologies transformed our development process completely. We reduced our time-to-market by 60% and significantly improved code quality through their AI-powered development tools."
              </p>
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face" 
                  alt="Client"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-white font-semibold">John Smith</p>
                  <p className="text-gray-400 text-sm">CTO, TechCorp</p>
                </div>
              </div>
              <motion.button
                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                whileHover={{ x: 5 }}
              >
                Read Full Case Study <ArrowRight size={16} />
              </motion.button>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop" 
                alt="Case Study"
                className="w-full h-80 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Time Saved", value: "60%" },
                    { label: "Bug Reduction", value: "75%" },
                    { label: "ROI", value: "300%" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                      <p className="text-xs text-gray-300">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}