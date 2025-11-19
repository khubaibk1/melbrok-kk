"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Zap, 
  Code2, 
  Palette, 
  Bot, 
  Cloud, 
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Star
} from "lucide-react"
import Link from "next/link"

export default function ServicesGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  const services = [
    {
      id: "ai-development",
      title: "AI-Accelerated Product Development",
      icon: Zap,
      shortDesc: "Leverage artificial intelligence to accelerate your product development lifecycle",
      fullDesc: "Transform your product development with AI-powered tools and methodologies. We integrate machine learning, automated testing, and intelligent code generation to reduce development time by up to 60% while maintaining the highest quality standards.",
      features: [
        "AI-Powered Code Generation",
        "Automated Testing & QA",
        "Intelligent Bug Detection",
        "Performance Optimization",
        "Predictive Analytics",
        "Smart Documentation"
      ],
      technologies: ["TensorFlow", "PyTorch", "OpenAI GPT", "AutoML", "MLOps"],
      pricing: "Starting from $15,000",
      timeline: "4-8 weeks",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      id: "custom-development",
      title: "Custom Software & App Development",
      icon: Code2,
      shortDesc: "Build scalable, high-performance applications tailored to your business needs",
      fullDesc: "Create powerful, custom software solutions that perfectly align with your business objectives. From web applications to mobile apps, we deliver robust, scalable, and maintainable code using the latest technologies and best practices.",
      features: [
        "Full-Stack Web Development",
        "Native & Cross-Platform Mobile Apps",
        "API Development & Integration",
        "Database Design & Optimization",
        "Real-time Applications",
        "Progressive Web Apps (PWA)"
      ],
      technologies: ["React", "Next.js", "Node.js", "React Native", "Flutter", "PostgreSQL"],
      pricing: "Starting from $12,000",
      timeline: "6-12 weeks",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      id: "prototyping-ux",
      title: "Prototyping & UX Design",
      icon: Palette,
      shortDesc: "Design intuitive user experiences that convert visitors into customers",
      fullDesc: "Create stunning, user-centric designs that not only look beautiful but also drive business results. Our design process combines user research, rapid prototyping, and iterative testing to ensure optimal user experience and conversion rates.",
      features: [
        "User Research & Analysis",
        "Interactive Prototyping",
        "UI/UX Design Systems",
        "Usability Testing",
        "Conversion Optimization",
        "Brand Identity Design"
      ],
      technologies: ["Figma", "Adobe Creative Suite", "Framer", "Principle", "InVision"],
      pricing: "Starting from $8,000",
      timeline: "3-6 weeks",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      gradient: "from-pink-600 to-rose-600"
    },
    {
      id: "ai-integration",
      title: "AI Integration & Automation",
      icon: Bot,
      shortDesc: "Integrate intelligent automation to streamline your business processes",
      fullDesc: "Revolutionize your operations with AI-powered automation solutions. From chatbots to predictive analytics, we help you implement intelligent systems that reduce manual work, improve accuracy, and provide valuable business insights.",
      features: [
        "Intelligent Chatbots & Virtual Assistants",
        "Process Automation",
        "Predictive Analytics",
        "Natural Language Processing",
        "Computer Vision Solutions",
        "Machine Learning Models"
      ],
      technologies: ["OpenAI", "Dialogflow", "TensorFlow", "Hugging Face", "AWS AI/ML"],
      pricing: "Starting from $10,000",
      timeline: "4-10 weeks",
      image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=800&h=600&fit=crop",
      gradient: "from-green-600 to-teal-600"
    },
    {
      id: "cloud-devops",
      title: "Cloud Architecture & DevOps",
      icon: Cloud,
      shortDesc: "Build scalable, secure cloud infrastructure with automated deployment pipelines",
      fullDesc: "Design and implement robust cloud architectures that scale with your business. Our DevOps expertise ensures reliable, automated deployments, monitoring, and maintenance of your applications across leading cloud platforms.",
      features: [
        "Cloud Migration & Architecture",
        "CI/CD Pipeline Setup",
        "Infrastructure as Code",
        "Container Orchestration",
        "Monitoring & Logging",
        "Security & Compliance"
      ],
      technologies: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Jenkins"],
      pricing: "Starting from $18,000",
      timeline: "6-14 weeks",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
      gradient: "from-indigo-600 to-purple-600"
    },
    {
      id: "startup-consulting",
      title: "Startup Growth Consulting",
      icon: TrendingUp,
      shortDesc: "Strategic technology consulting to accelerate your startup's growth",
      fullDesc: "Navigate the complex technology landscape with expert guidance tailored for startups. From MVP development to scaling strategies, we provide comprehensive consulting services to help your startup achieve sustainable growth and market success.",
      features: [
        "MVP Development Strategy",
        "Technology Stack Selection",
        "Scalability Planning",
        "Go-to-Market Technology",
        "Investor-Ready Tech Demos",
        "Team Building & Hiring"
      ],
      technologies: ["Lean Startup", "Agile", "Growth Hacking", "Analytics", "A/B Testing"],
      pricing: "Starting from $5,000",
      timeline: "2-8 weeks",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
      gradient: "from-orange-600 to-red-600"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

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
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block px-6 py-3 mb-8 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/40 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Our Service Portfolio
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            Comprehensive Technology Solutions
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
            From concept to deployment, we provide end-to-end technology services that drive innovation and accelerate your business growth
          </p>
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="relative p-8 bg-gradient-to-br from-purple-900/10 to-blue-900/10 backdrop-blur-sm border border-purple-500/20 rounded-3xl hover:border-purple-500/60 transition-all duration-500 overflow-hidden group-hover:shadow-2xl group-hover:shadow-purple-500/20">
                  
                  {/* Background gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  {/* Service image */}
                  <div className="relative mb-6 rounded-2xl overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg`}>
                        <Icon size={24} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 group-hover:bg-clip-text transition-all">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {service.fullDesc}
                    </p>

                    {/* Key Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-purple-400 mb-3 uppercase tracking-wide">Key Features</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {service.features.slice(0, 4).map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle size={14} className="text-green-400 flex-shrink-0" />
                            <span className="text-xs text-gray-400">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-blue-400 mb-3 uppercase tracking-wide">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Pricing & Timeline */}
                    <div className="flex justify-between items-center mb-6 p-4 bg-white/5 rounded-xl border border-white/10">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Starting Price</p>
                        <p className="text-lg font-bold text-white">{service.pricing}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400 mb-1">Timeline</p>
                        <p className="text-lg font-bold text-white">{service.timeline}</p>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Link href={`/services/${service.id}`}>
                      <motion.button
                        className={`w-full py-4 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold flex items-center justify-center gap-3 hover:shadow-lg transition-all`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Learn More <ArrowRight size={18} />
                      </motion.button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}