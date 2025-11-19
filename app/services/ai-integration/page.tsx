"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/sections/footer"
import { ChevronDown, ChevronUp, ArrowLeft, ArrowRight } from "lucide-react"

export default function AIIntegrationPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const services = [
    { name: "AI Integration & Automation", href: "/services/ai-integration", active: true },
    { name: "Custom AI Solutions", href: "/services/custom-development" },
    { name: "Machine Learning Models", href: "/services/prototyping-ux" },
    { name: "AI-Accelerated Product Development", href: "/services/ai-development" },
    { name: "Cloud & DevOps", href: "/services/cloud-devops" },
    { name: "Startup Consulting", href: "/services/startup-consulting" }
  ]

  const offerings = [
    {
      title: "Intelligent Chatbots & Virtual Assistants",
      description: "Deploy AI-powered conversational interfaces that provide 24/7 customer support, handle inquiries, and improve user engagement across multiple channels."
    },
    {
      title: "Process Automation & Workflow Optimization",
      description: "Automate repetitive business processes, streamline workflows, and eliminate manual tasks to increase operational efficiency and reduce human error."
    },
    {
      title: "Predictive Analytics & Business Intelligence",
      description: "Leverage machine learning algorithms to analyze data patterns, predict trends, and generate actionable insights for strategic decision-making."
    },
    {
      title: "Natural Language Processing Solutions",
      description: "Implement advanced text analysis, sentiment analysis, and language understanding capabilities to extract valuable insights from unstructured data."
    },
    {
      title: "Computer Vision & Image Recognition",
      description: "Develop intelligent visual analysis systems for object detection, quality control, security monitoring, and automated image processing tasks."
    }
  ]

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
    }
  ]

  return (
    <main className="bg-black text-white overflow-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/71-backgrund-service-3.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                AI Integration
                <br />
                &
                <br />
                Automation
              </motion.h1>
              
              <motion.p
                className="text-xl text-gray-300 leading-relaxed max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Transform your business operations with intelligent AI integration and automation solutions that streamline processes and boost efficiency.
              </motion.p>
              
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                → Get Started
              </motion.button>
            </motion.div>
            
            {/* Right Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Image
                src="/71-service-4.png"
                alt="AI Integration & Automation"
                width={600}
                height={400}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Sidebar */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Left Sidebar - Services */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-bold text-white mb-6">Our Services</h3>
                <div className="space-y-2">
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      href={service.href}
                      className={`block px-4 py-3 rounded-lg transition-all text-sm ${
                        service.active
                          ? "bg-blue-600 text-white"
                          : "text-gray-400 hover:text-white hover:bg-gray-800"
                      }`}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
                
                <div className="mt-8 p-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-500/30">
                  <h4 className="text-white font-semibold mb-2">Find out More</h4>
                  <div className="space-y-3 mb-4">
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500"
                    />
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm placeholder-gray-400 focus:outline-none focus:border-blue-500"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                      />
                      <select
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                      >
                        <option value="">Year</option>
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                      </select>
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all">
                    → Request a Consultation
                  </button>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-3 space-y-16">
              {/* About Section */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-white mb-6">About AI Integration & Automation</h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  AI Integration & Automation revolutionizes how businesses operate by seamlessly incorporating artificial intelligence into existing workflows and systems. We help organizations automate repetitive tasks, enhance decision-making processes, and create intelligent solutions that adapt to changing business needs.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Our expertise spans chatbot development, process automation, predictive analytics, and intelligent workflow optimization. From customer service automation to data-driven insights, we ensure your business operations are enhanced by cutting-edge AI technology that delivers measurable results and competitive advantages.
                </p>
              </motion.div>

              {/* What We Offer */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-white mb-8">What We Offer?</h2>
                <div className="space-y-3">
                  {offerings.map((offering, index) => (
                    <div
                      key={index}
                      className="bg-gray-900/30 border border-gray-800 rounded-xl overflow-hidden"
                    >
                      <button
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-900/50 transition-all"
                        onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                      >
                        <span className="text-white font-medium text-sm">{offering.title}</span>
                        <div className="flex-shrink-0 ml-4">
                          {openFAQ === index ? (
                            <ChevronUp className="text-gray-400" size={16} />
                          ) : (
                            <ChevronDown className="text-gray-400" size={16} />
                          )}
                        </div>
                      </button>
                      {openFAQ === index && (
                        <motion.div 
                          className="px-6 pb-4"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <p className="text-gray-300 text-sm leading-relaxed">{offering.description}</p>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Our Team */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-white mb-8">Our Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {team.map((member, index) => (
                    <motion.div
                      key={index}
                      className="text-center"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1 * index }}
                    >
                      <div className="relative w-48 h-60 mx-auto mb-4 rounded-2xl overflow-hidden">
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                      <p className="text-gray-400 text-sm">{member.role}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <Link
              href="/services/prototyping-ux"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Previous: Machine Learning Models</span>
            </Link>
            <Link
              href="/services/cloud-devops"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <span>Next: Cloud & DevOps</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}