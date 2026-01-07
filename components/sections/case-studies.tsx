"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"

const cases = [
  {
    title: "Sellvia",
    category: "E-commerce Platform",
    description: "Complete e-commerce solution with inventory management and analytics",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Built a scalable e-commerce platform that increased sales by 250%",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Mobile Banking App",
    category: "Mobile Development",
    description: "Developed a secure mobile banking solution with 500k+ users",
    tags: ["React Native", "Firebase", "Security"],
  },
  {
    title: "SaaS Dashboard",
    category: "Full Stack",
    description: "Created an analytics dashboard for real-time data visualization",
    tags: ["Next.js", "PostgreSQL", "Recharts"],
  },
]

export default function CaseStudies() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section ref={ref} className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-1/2 left-1/3 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Case Studies</h2>
          <p className="text-gray-400 text-lg">Proven results across diverse industries</p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {cases.map((caseItem, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group p-8 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-600/30 rounded-xl hover:border-purple-600/60 transition-all cursor-pointer"
              whileHover={{ y: -10, boxShadow: "0 20px 60px rgba(168, 85, 247, 0.2)" }}
            >
              <div className="mb-4">
                <span className="text-sm text-purple-400 font-semibold">{caseItem.category}</span>
                <h3 className="text-2xl font-bold mt-2">{caseItem.title}</h3>
              </div>

              <p className="text-gray-400 mb-6">{caseItem.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {caseItem.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-purple-900/50 text-purple-300 text-sm rounded-full border border-purple-600/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                className="flex items-center gap-2 text-purple-400 group-hover:translate-x-2 transition-transform"
                whileHover={{ x: 5 }}
              >
                View Case Study <ArrowRight size={16} />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
