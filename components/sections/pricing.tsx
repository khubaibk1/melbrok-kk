"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Check, ArrowRight } from "lucide-react"

export default function Pricing() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const plans = [
    {
      badge: "For early-stage products",
      badgeColor: "bg-yellow-100 text-black",
      name: "MVP Launch",
      price: "$3,500/project",
      features: [
        "AI-assisted design & development",
        "1-month launch timeline",
        "Email & chat support"
      ],
      buttonStyle: "border border-white text-white hover:bg-white/10",
      cardBorder: "border-gray-800"
    },
    {
      badge: "For scaling startups",
      badgeColor: "bg-gray-200 text-black",
      name: "Growth Build",
      price: "$7,500/project",
      features: [
        "Full-stack development",
        "AI-accelerated QA & integrations",
        "Weekly strategy calls"
      ],
      buttonStyle: "border border-white text-white hover:bg-white/10",
      cardBorder: "border-gray-800"
    },
    {
      badge: "For complex or high-scale projects",
      badgeColor: "bg-gradient-to-r from-blue-600 to-purple-600 text-white",
      name: "Custom Enterprise",
      price: "Tailored Quote",
      features: [
        "Dedicated AI + human team",
        "Advanced architecture planning",
        "SLA-backed performance"
      ],
      buttonStyle: "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-500/50",
      cardBorder: "border-blue-600"
    }
  ]

  return (
    <section ref={ref} id="pricing" className="py-24 relative overflow-hidden bg-black">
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
            <span className="text-xs font-medium text-gray-400">Plans Overview</span>
          </motion.div>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Startup-Friendly Pricing
          </motion.h2>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative bg-black border ${plan.cardBorder} rounded-3xl p-8 transition-all duration-300`}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Badge */}
              <div className="mb-6">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${plan.badgeColor}`}>
                  {plan.badge}
                </span>
              </div>

              {/* Plan Name & Price */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-xl text-gray-300">{plan.price}</p>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-800 mb-8"></div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check size={20} className="text-white mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${plan.buttonStyle}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowRight size={18} />
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
