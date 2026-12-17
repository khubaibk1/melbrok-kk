"use client"

import { useRef, useState } from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const projects = [
   {
    id: 1,
    title: "Melbro",
    category: "AI Voice Agents",
    description: "Private AI voice agents that talk, book and sell in English and Urdu",
    image: "/melbro.jpg",
    tags: ["Voice AI", "Next.js", "Spline 3D"],
    link: "/projects/melbro",
  },
   {
    id: 2,
    title: "SaaS Dashboard",
    category: "Full Stack",
    description: "Created an analytics dashboard for real-time data visualization",
    image: "/71-project-3.png",
    tags: ["Next.js", "PostgreSQL", "Recharts"],
    link: "/projects/saas-dashboard",
  },
  {
    id: 3,
    title: "Nova Hire",
    category: "Recruitment Platform",
    description: "AI-powered recruitment platform connecting talent with opportunities",
    image: "/71-project-1-1024x673.png",
    tags: ["React", "AI", "Node.js"],
    link: "/projects/nova-hire",
  },
  {
    id: 4,
    title: "Techinhouse",
    category: "Smart Home Website",
    description: "Cinematic smart-home website with full-screen video scenes for every system",
    image: "/techinhouse.jpg",
    tags: ["Next.js", "Video", "Smart Home"],
    link: "/projects/techinhouse",
  },
 
 
]

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % (projects.length - 2))
  }

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + (projects.length - 2)) % (projects.length - 2))
  }

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-1/2 left-1/3 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Projects</h2>
          <p className="text-gray-400 text-lg">Proven results across diverse industries</p>
        </div>

        <div className="relative">
          <button
            onClick={prevProject}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 p-3 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-600/30 rounded-full transition-all pointer-events-auto cursor-pointer"
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          
          <button
            onClick={nextProject}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 p-3 bg-purple-600/20 hover:bg-purple-600/40 border border-purple-600/30 rounded-full transition-all pointer-events-auto cursor-pointer"
          >
            <ChevronRight size={20} className="text-white" />
          </button>

          <div className="overflow-hidden mx-12 pointer-events-none py-8">
            <div 
              className="flex gap-6 transition-transform duration-500"
              style={{ transform: `translateX(-${currentIndex * 33.33}%)` }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="flex-shrink-0 w-1/3 group pointer-events-auto"
                >
                  <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-600/30 rounded-xl overflow-hidden hover:border-purple-600/60 transition-all hover:shadow-xl">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover hover:scale-110 transition-transform duration-300"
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

                      <Link href={project.link} className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 hover:translate-x-2 transition-all text-sm cursor-pointer">
                        View Project <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: projects.length - 2 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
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
