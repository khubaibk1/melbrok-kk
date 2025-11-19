"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Built a scalable e-commerce platform that increased sales by 250%",
    image: "/71-project-1-1024x673.png",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 2,
    title: "Mobile Banking App",
    category: "Mobile Development", 
    description: "Developed a secure mobile banking solution with 500k+ users",
    image: "/71-project-2.png",
    tags: ["React Native", "Firebase", "Security"],
  },
  {
    id: 3,
    title: "SaaS Dashboard",
    category: "Full Stack",
    description: "Created an analytics dashboard for real-time data visualization",
    image: "/71-project-3.png",
    tags: ["Next.js", "PostgreSQL", "Recharts"],
  },
  {
    id: 4,
    title: "AI Chatbot System",
    category: "AI Integration",
    description: "Integrated advanced AI for customer support automation",
    image: "/71-project-4-600x395.png",
    tags: ["LLM API", "NLP", "Python"],
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const getVisibleProjects = () => {
    const visible = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % projects.length
      visible.push({ ...projects[index], displayIndex: i })
    }
    return visible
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
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h2>
          <p className="text-gray-400 text-lg">Proven results across diverse industries</p>
        </motion.div>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevProject}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-600/30 rounded-full transition-all"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          
          <button
            onClick={nextProject}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-600/30 rounded-full transition-all"
          >
            <ChevronRight size={20} className="text-white" />
          </button>

          {/* Projects Container */}
          <div className="overflow-hidden mx-12">
            <motion.div
              className="flex gap-6"
              animate={{ x: `${-currentIndex * (100 / 3)}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="flex-shrink-0 w-1/3 group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-600/30 rounded-xl overflow-hidden hover:border-purple-600/60 transition-all group-hover:scale-105">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="mb-4">
                        <span className="text-sm text-purple-400 font-semibold">{project.category}</span>
                        <h3 className="text-xl font-bold mt-2">{project.title}</h3>
                      </div>

                      <p className="text-gray-400 mb-4 text-sm">{project.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-full border border-purple-600/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <motion.div
                        className="flex items-center gap-2 text-purple-400 group-hover:translate-x-2 transition-transform text-sm"
                        whileHover={{ x: 5 }}
                      >
                        View Project <ArrowRight size={14} />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-purple-400" : "bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}