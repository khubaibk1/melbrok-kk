"use client"

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm gap-4">
          <p>© 2025 Melbrok Technologies. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/about" className="hover:text-white transition-colors cursor-pointer">
              About Us
            </a>
            <a href="/#services" className="hover:text-white transition-colors cursor-pointer">
              Services
            </a>
            <a href="/contact" className="hover:text-white transition-colors cursor-pointer">
              Contact
            </a>
            <a href="/privacy" className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
