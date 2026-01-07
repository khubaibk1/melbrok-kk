"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronDown, Search } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileDropdown, setMobileDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 250)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const dropdownOptions = {
    Services: [
      { name: "AI-Accelerated Development", href: "/services/ai-development" },
      { name: "Custom Software & Apps", href: "/services/custom-development" },
      { name: "Prototyping & UX Design", href: "/services/prototyping-ux" },
      { name: "AI Integration & Automation", href: "/services/ai-integration" },
      { name: "Cloud Architecture & DevOps", href: "/services/cloud-devops" },
      { name: "Startup Growth Consulting", href: "/services/startup-consulting" },
    ],
  }

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : ''
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-24 pt-4">
          {/* Logo */}
          <motion.a href="/" className="flex items-center cursor-pointer" whileHover={{ scale: 1.05 }}>
            <img
              src="/melbrok-logo.png"
              alt="Melbrok Logo"
              className="h-16 w-auto"
            />
          </motion.a>

          {/* Navigation Menu */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center bg-black/30 backdrop-blur-sm rounded-full px-8 py-3 border border-white/10">
              <motion.a
                href="/"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium cursor-pointer"
              >
                Home
              </motion.a>
              {Object.entries(dropdownOptions).map(([label, options]) => (
                <div
                  key={label}
                  className="relative group"
                >
                  <motion.button
                    className="flex items-center gap-1 text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium cursor-pointer"
                  >
                    {label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform group-hover:rotate-180`}
                    />
                  </motion.button>

                  <motion.div
                    className="absolute top-full left-0 mt-0 w-56 bg-black/95 border border-white/20 rounded-xl shadow-2xl backdrop-blur-md py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {options.map((option) => (
                      <a
                        key={option.name}
                        href={option.href}
                        className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm cursor-pointer"
                      >
                        {option.name}
                      </a>
                    ))}
                  </motion.div>
                </div>
              ))}

              <motion.a
                href="/about"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium cursor-pointer"
              >
                About Us
              </motion.a>
              
              <motion.a
                href="/team"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium cursor-pointer"
              >
                Team
              </motion.a>

              <motion.a
                href="#pricing"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium cursor-pointer"
              >
                Pricing
              </motion.a>

              <motion.a
                href="/contact"
                className="text-white hover:text-blue-400 transition-colors px-6 py-2 text-sm font-medium cursor-pointer"
              >
                Contacts
              </motion.a>

              <motion.button
                className="text-white hover:text-blue-400 transition-colors px-3 py-2 cursor-pointer"
                whileHover={{ scale: 1.1 }}
              >
                <Search size={18} />
              </motion.button>
            </div>
          </div>

          {/* Get Started Button */}
          <motion.a
            href="/contact"
            className="hidden lg:block px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-blue-500/30 text-sm cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            → Get Started
          </motion.a>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            className="lg:hidden pb-4 space-y-2 bg-black/90 backdrop-blur-md rounded-lg mt-2 p-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <a href="/" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>Home</a>
            {Object.entries(dropdownOptions).map(([label, options]) => (
              <div key={label} className="space-y-1">
                <button
                  className="flex items-center justify-between w-full text-gray-300 hover:text-white py-2 text-left"
                  onClick={() => setMobileDropdown(mobileDropdown === label ? null : label)}
                >
                  {label}
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${mobileDropdown === label ? "rotate-180" : ""}`}
                  />
                </button>
                {mobileDropdown === label && (
                  <motion.div
                    className="pl-4 space-y-1"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    {options.map((option) => (
                      <a
                        key={option.name}
                        href={option.href}
                        className="block text-gray-400 hover:text-white py-1 text-sm"
                        onClick={() => setIsOpen(false)}
                      >
                        {option.name}
                      </a>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
            <a href="/about" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>About Us</a>
            <a href="/team" className="block text-gray-300 hover:text-white py-2" onClick={() => setIsOpen(false)}>Team</a>
            <a href="#pricing" className="block text-gray-300 hover:text-white py-2">Pricing</a>
            <a href="/contact" className="block text-gray-300 hover:text-white py-2">Contacts</a>
            <div className="pt-4">
              <a href="/contact" className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full font-semibold text-white text-sm block text-center cursor-pointer">
                → Get Started
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
