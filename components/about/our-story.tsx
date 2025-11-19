"use client"

import { motion } from "framer-motion"

export default function OurStory() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            We are a team of passionate innovators dedicated to building modern solutions for businesses that want to grow, adapt, and thrive in a fast-changing digital world. Our mission is rooted in a simple strategy: to deliver meaningful results for our clients. With a focus on collaboration and innovation, we help take ideas and turn them into reality.
          </p>
          <p className="text-gray-400 leading-relaxed">
            From startups to established enterprises, our diverse expertise and commitment to excellence, ensuring that each solution we deliver is tailored to meet the unique needs of those we serve. Together, we are committed to helping you succeed in ways you never thought possible, one project at a time.
          </p>
        </motion.div>
        
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="/71-about-1.png" 
            alt="Our Story" 
            className="w-full rounded-2xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
