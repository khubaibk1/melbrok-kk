"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronDown, Search } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const threshold = window.innerHeight * 0.8
      setIsScrolled(scrollPosition > threshold)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const dropdownOptions = {
    Home: [
      { name: "Home", href: "/" },
    ],
    Services: [
      { name: "AI-Accelerated Development", href: "/services/ai-development" },
      { name: "Custom Software & Apps", href: "/services/custom-development" },
      { name: "Prototyping & UX Design", href: "/services/prototyping-ux" },
      { name: "AI Integration & Automation", href: "/services/ai-integration" },
      { name: "Cloud Architecture & DevOps", href: "/services/cloud-devops" },
      { name: "Startup Growth Consulting", href: "/services/startup-consulting" },
    ],
    Pages: [
      { name: "About Us", href: "/about" },
      { name: "Team", href: "/team" },
      { name: "Portfolio", href: "#portfolio" },
      { name: "Blog", href: "#blog" },
      { name: "FAQ", href: "#faq" },
    ],
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-black/95 backdrop-blur-xl shadow-2xl shadow-blue-900/20 border-b border-white/10" 
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >

      {isScrolled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-transparent to-purple-900/10 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex items-center justify-between h-24 pt-4">
          {/* Logo */}
          <motion.div 
            className="flex items-center" 
            whileHover={{ scale: 1.05 }}
          >
            <a href="/">
              <img
                src="/mb1.png"
                alt="Logo"
                className="h-15 w-auto"
              />
            </a>
          </motion.div>

          <div className="hidden lg:flex items-center">
            <div className={`flex items-center rounded-full px-8 py-3 border transition-all duration-500 ${
              isScrolled 
                ? "bg-white/5 border-white/20 backdrop-blur-sm" 
                : "bg-black/30 backdrop-blur-sm border-white/10"
            }`}>
              {Object.entries(dropdownOptions).map(([label, options]) => (
                <div
                  key={label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <motion.button
                    className="flex items-center gap-1 text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium"
                  >
                    {label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${openDropdown === label ? "rotate-180" : ""}`}
                    />
                  </motion.button>

                  {openDropdown === label && (
                    <motion.div
                      className="absolute top-full left-0 mt-2 w-56 bg-black/95 border border-white/20 rounded-xl shadow-2xl backdrop-blur-md py-2 z-50"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      {options.map((option) => (
                        <a
                          key={option.name}
                          href={option.href}
                          className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {option.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}

              <motion.a
                href="#pricing"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium"
              >
                Pricing
              </motion.a>

              <motion.a
                href="/contact"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium"
              >
                Contacts
              </motion.a>

              <motion.button
                className="text-white hover:text-blue-400 transition-colors px-3 py-2"
                whileHover={{ scale: 1.1 }}
              >
                <Search size={18} />
              </motion.button>
            </div>
          </div>
          <motion.button
            className="hidden lg:block px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-blue-500/30 text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            → Get Started
          </motion.button>
          <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <motion.div
            className="lg:hidden pb-4 space-y-2 bg-black/90 backdrop-blur-md rounded-lg mt-2 p-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <a href="/" className="block text-gray-300 hover:text-white py-2">Home</a>
            <a href="/services" className="block text-gray-300 hover:text-white py-2">Services</a>
            <a href="#pricing" className="block text-gray-300 hover:text-white py-2">Pricing</a>
            <a href="#pages" className="block text-gray-300 hover:text-white py-2">Pages</a>
            <a href="/contact" className="block text-gray-300 hover:text-white py-2">Contacts</a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}