"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function SphereSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, margin: "-100px" })

  // Common Color for all icons (Creamy Yellow)
  const iconColor = "#FDF8C5"

  const features = [
    {
      // Icon 1: 4-Pointed Star (Concave)
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill={iconColor} />
        </svg>
      ),
      title: "AI-Generated Prototypes",
      description: "Get wireframes and mockups in hours, not weeks."
    },
    {
      // Icon 2: Square Box made of smaller squares (8 dots)
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="6" height="6" fill={iconColor} />
          <rect x="9" y="2" width="6" height="6" fill={iconColor} />
          <rect x="16" y="2" width="6" height="6" fill={iconColor} />
          <rect x="2" y="9" width="6" height="6" fill={iconColor} />
          {/* Center empty */}
          <rect x="16" y="9" width="6" height="6" fill={iconColor} />
          <rect x="2" y="16" width="6" height="6" fill={iconColor} />
          <rect x="9" y="16" width="6" height="6" fill={iconColor} />
          <rect x="16" y="16" width="6" height="6" fill={iconColor} />
        </svg>
      ),
      title: "Accelerated Development",
      description: "AI-assisted coding speeds up delivery."
    },
    {
      // Icon 3: Flower / Snowflake Shape
      icon: (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
           <path d="M12 2V6M12 18V22M2 12H6M18 12H22M4.9 4.9L7.7 7.7M16.3 16.3L19.1 19.1M4.9 19.1L7.7 16.3M16.3 7.7L19.1 4.9" stroke={iconColor} strokeWidth="3" strokeLinecap="round" />
        </svg>
      ),
      title: "Smart QA Testing",
      description: "AI-driven testing for fewer bugs and smoother launches."
    },
    {
      // Icon 4: Pinwheel / Turbine
      icon: (
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 12L12 2L16 2L16 12Z" fill={iconColor} transform="rotate(0 12 12)" />
          <path d="M12 12L12 2L16 2L16 12Z" fill={iconColor} transform="rotate(72 12 12)" />
          <path d="M12 12L12 2L16 2L16 12Z" fill={iconColor} transform="rotate(144 12 12)" />
          <path d="M12 12L12 2L16 2L16 12Z" fill={iconColor} transform="rotate(216 12 12)" />
          <path d="M12 12L12 2L16 2L16 12Z" fill={iconColor} transform="rotate(288 12 12)" />
        </svg>
      ),
      title: "Full Support",
      description: "A dedicated team to guide you every step of the way."
    }
  ]

  return (
    <section ref={ref} className="py-16 md:py-24 bg-black relative overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - 3D Model */}
          <motion.div
            className="flex justify-center lg:justify-start"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src="/71-home-1-2-1024x1007.png"
                alt="3D Sphere Model"
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>

          {/* Right side - Feature Cards */}
          <motion.div
            className="space-y-0" // Removed vertical space, grid handles it
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative grid grid-cols-1 sm:grid-cols-2">
              
              {/* Vertical divider line (Visible Grid) */}
              <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-white/15 transform -translate-x-1/2"></div>
              
              {/* Horizontal divider line (Visible Grid) */}
              <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-px bg-white/15 transform -translate-y-1/2"></div>
              
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  // Added borders for mobile view, specific padding for desktop to look like grid
                  className={`
                    group p-8 md:p-10 bg-transparent transition-all duration-300
                    ${index === 0 ? "sm:border-b-0 sm:border-r-0 border-b border-white/10 sm:pb-10" : ""}
                    ${index === 1 ? "sm:border-b-0 border-b border-white/10 sm:pb-10" : ""}
                    ${index === 2 ? "sm:border-r-0 border-b sm:border-b-0 border-white/10 sm:pt-10" : ""}
                    ${index === 3 ? "sm:pt-10" : ""}
                  `}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: "easeOut" }}
                >
                  <div className="flex flex-col items-start space-y-5">
                    {/* Icon Container */}
                    <div className="mb-2 transition-transform duration-300 group-hover:scale-110">
                      {feature.icon}
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// "use client"

// import { motion } from "framer-motion"
// import { useInView } from "framer-motion"
// import { useRef } from "react"
// import { Star, Grid3X3, Sparkles, Users } from "lucide-react"

// export default function SphereSection() {
//   const ref = useRef(null)
//   const isInView = useInView(ref, { once: false, margin: "-100px" })

//   const features = [
//     {
//       icon: Star,
//       title: "AI-Generated Prototypes",
//       description: "Get wireframes and mockups in hours, not weeks.",
//       color: "text-yellow-400"
//     },
//     {
//       icon: Grid3X3,
//       title: "Accelerated Development",
//       description: "AI-assisted coding speeds up delivery.",
//       color: "text-blue-400"
//     },
//     {
//       icon: Sparkles,
//       title: "Smart QA Testing",
//       description: "AI-driven testing for fewer bugs and smoother launches.",
//       color: "text-purple-400"
//     },
//     {
//       icon: Users,
//       title: "Full Support",
//       description: "A dedicated team to guide you every step of the way.",
//       color: "text-green-400"
//     }
//   ]

//   return (
//     <section ref={ref} className="py-16 md:py-24 bg-black relative overflow-hidden">
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
//           {/* Left side - 3D Model */}
//           <motion.div
//             className="flex justify-center lg:justify-start"
//             initial={{ opacity: 0, y: 50 }}
//             animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//           >
//             <motion.div
//               className="w-80 h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px]"
//               whileHover={{ scale: 1.05 }}
//               transition={{ duration: 0.3 }}
//             >
//               <img
//                 src="/71-home-1-2-1024x1007.png"
//                 alt="3D Sphere Model"
//                 className="w-full h-full object-contain drop-shadow-2xl"
//               />
//             </motion.div>
//           </motion.div>

//           {/* Right side - Feature Cards */}
//           <motion.div
//             className="space-y-8"
//             initial={{ opacity: 0, y: 50 }}
//             animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
//             transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
//           >
//             <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-8">
//               {/* Vertical divider line */}
//               <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-800/50 transform -translate-x-1/2"></div>
//               {/* Horizontal divider line */}
//               <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-px bg-gray-800/50 transform -translate-y-1/2"></div>
              
//               {features.map((feature, index) => {
//                 const Icon = feature.icon
//                 return (
//                   <motion.div
//                     key={index}
//                     className="group p-8 bg-transparent border-0 transition-all duration-300"
//                     initial={{ opacity: 0, y: 50 }}
//                     animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
//                     transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: "easeOut" }}
//                     whileHover={{ y: -5 }}
//                   >
//                     <div className="flex flex-col items-start space-y-4">
//                       <div className={`${feature.color} mb-2`}>
//                         <Icon size={32} />
//                       </div>
//                       <div>
//                         <h3 className="text-2xl font-bold text-white mb-3 leading-tight">
//                           {feature.title}
//                         </h3>
//                         <p className="text-gray-400 text-base leading-relaxed">
//                           {feature.description}
//                         </p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )
//               })}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }
