"use client"

import { motion } from "framer-motion"
import Navbar from "@/components/navbar"

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <Navbar />

      {/* Background Image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/71-home-1-backgrounds.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      
      {/* Mobile Background Overlay */}
      <div className="absolute inset-0 bg-black/20 md:bg-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Hero Content */}
        <div className="min-h-screen flex items-center pt-32 md:pt-40 flex-col">
          <motion.div
            className="w-full flex justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-6 md:space-y-8 text-center max-w-4xl flex flex-col items-center">
              
              {/* --- UPDATED BADGE SECTION STARTS HERE --- */}
              <motion.div
                className="inline-flex items-center p-1 pr-4 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                whileHover={{ scale: 1.05 }}
              >
                {/* Inner Pill (The NEXT-GEN part) */}
                <span className="flex items-center gap-1.5 bg-[#FFF4D6] text-black px-3 py-1 rounded-full mr-3 shadow-sm">
                  
                  {/* Custom Double Star SVG (Black Color) */}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Small Star (Top Left) */}
                    <path d="M5.5 1L7 5.5L11.5 7L7 8.5L5.5 13L4 8.5L-0.5 7L4 5.5L5.5 1Z" fill="black"/>
                    {/* Big Star (Bottom Right) */}
                    <path d="M15 6L17.5 13.5L25 16L17.5 18.5L15 26L12.5 18.5L5 16L12.5 13.5L15 6Z" fill="black"/>
                  </svg>

                  <span className="text-[10px] font-extrabold tracking-wide leading-none mt-[1px]">NEXT-GEN</span>
                </span>
                
                {/* Outer Text */}
                <span className="text-white/90 text-sm font-medium tracking-wide">AI-Accelerated Product Development</span>
              </motion.div>
              {/* --- UPDATED BADGE SECTION ENDS HERE --- */}

              {/* Main Heading */}
              <motion.h1
                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-white tracking-tight"
                variants={itemVariants}
              >
                <span className="block sm:inline">Build Smarter.</span>
                <br className="hidden sm:block" />
                <span className="block sm:inline sm:ml-4 md:ml-0 md:block">Launch Faster.</span>
              </motion.h1>

              {/* Description */}
              <motion.p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto px-4 md:px-0 font-medium" variants={itemVariants}>
                Melbrok Solutions combines AI technology with expert developers to
                <br className="hidden md:block" />
                turn your idea into a market-ready product — in record time.
              </motion.p>

              {/* Client Avatars */}
              <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4" variants={itemVariants}>
                <div className="flex -space-x-3">
                  {[
                    "/71-home-1-client-1.png",
                    "/71-home-1-client-2.png",
                    "/71-home-1-client-3.png",
                    "/71-home-1-client-4.png",
                    "/71-home-1-client-5.png"
                  ].map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt={`Client ${index + 1}`}
                      className="w-10 h-10 rounded-full border-[3px] border-black object-cover"
                    />
                  ))}
                </div>
                <span className="text-gray-300 text-sm font-medium ml-2">2000+ Happy Clients</span>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 md:pt-8 pb-8 md:pb-12 justify-center px-4 md:px-0 w-full sm:w-auto" variants={itemVariants}>
                  <motion.a
                    href="/contact"
                    className="px-8 py-4 bg-[#4F46E5] text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#4338ca] transition-all shadow-[0_0_20px_rgba(79,70,229,0.5)] text-sm sm:text-base cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                  <span className="mr-1">→</span> Start Your Project
                </motion.a>
                <motion.a
                  href="/contact"
                  className="px-8 py-4 border border-white/20 bg-white/5 text-white rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base backdrop-blur-sm cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="mr-1">→</span> See Our Process
                </motion.a>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div 
            className="pb-24 w-full flex justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src="/71-home-1-1-1024x645.png"
                alt="Project showcase"
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// "use client"

// import { motion } from "framer-motion"
// import Navbar from "@/components/navbar"
// import { ArrowRight } from "lucide-react"

// export default function Hero() {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.3,
//       },
//     },
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.8, ease: "easeOut" },
//     },
//   }

//   return (
//     <section className="relative min-h-screen overflow-hidden">
//       <Navbar />

//       {/* Background Image */}
//       <div
//         className="absolute inset-0"
//         style={{
//           backgroundImage: "url(/71-home-1-backgrounds.png)",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//         }}
//       />
      
//       {/* Mobile Background Overlay */}
//       <div className="absolute inset-0 bg-black/20 md:bg-transparent" />

//       {/* Fixed sidebar buttons */}
//       <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-40 space-y-2">
//         <motion.div
//           className="bg-blue-600 text-white px-4 py-3 rounded-l-lg cursor-pointer hover:bg-blue-700 transition-colors"
//           whileHover={{ x: -5 }}
//         >
//           <div className="text-xs font-semibold">Demos</div>
//         </motion.div>
//         <motion.div
//           className="bg-green-600 text-white px-4 py-3 rounded-l-lg cursor-pointer hover:bg-green-700 transition-colors"
//           whileHover={{ x: -5 }}
//         >
//           <div className="text-xs font-semibold">Buy Now</div>
//         </motion.div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6">
//         {/* Hero Content */}
//         <div className="min-h-screen flex items-center pt-32 md:pt-40">
//           <motion.div
//             className="w-full flex justify-center"
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//           >
//             <motion.div variants={itemVariants} className="space-y-6 md:space-y-8 text-center max-w-4xl">
//               {/* Badge */}
//               <motion.div
//                 className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm"
//                 whileHover={{ scale: 1.05 }}
//               >
//                 <span className="relative text-xs font-semibold text-black bg-gradient-to-r from-green-400 to-emerald-500 px-2 py-1 rounded-full overflow-hidden hidden md:block">
//                   <span className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-500/20 animate-pulse"></span>
//                   <span className="relative flex items-center gap-1">
//                     <span className="text-[8px]">✨</span>
//                     NEXT-GEN
//                   </span>
//                 </span>
//                 <span className="text-white text-sm font-medium">AI-Accelerated Product Development</span>
//               </motion.div>

//               {/* Main Heading */}
//               <motion.h1
//                 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-white"
//                 variants={itemVariants}
//               >
//                 <span className="block sm:inline">Build Smarter.</span>
//                 <br className="hidden sm:block" />
//                 <span className="block sm:inline sm:ml-4 md:ml-0 md:block">Launch Faster.</span>
//               </motion.h1>

//               {/* Description */}
//               <motion.p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto px-4 md:px-0" variants={itemVariants}>
//                 Softy Solutions combines AI technology with expert developers to
//                 <br className="hidden md:block" />
//                 turn your idea into a market-ready product — in record time.
//               </motion.p>

//               {/* Client Avatars */}
//               <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4" variants={itemVariants}>
//                 <div className="flex -space-x-2">
//                   {[
//                     "/71-home-1-client-1.png",
//                     "/71-home-1-client-2.png",
//                     "/71-home-1-client-3.png",
//                     "/71-home-1-client-4.png",
//                     "/71-home-1-client-5.png"
//                   ].map((src, index) => (
//                     <img
//                       key={index}
//                       src={src}
//                       alt={`Client ${index + 1}`}
//                       className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white"
//                     />
//                   ))}
//                 </div>
//                 <span className="text-gray-400 text-sm font-medium">2000+ Happy Clients</span>
//               </motion.div>

//               {/* CTA Buttons */}
//               <motion.div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 md:pt-8 pb-8 md:pb-12 justify-center px-4 md:px-0" variants={itemVariants}>
//                 <motion.button
//                   className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/30 text-sm sm:text-base"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   → Start Your Project
//                 </motion.button>
//                 <motion.button
//                   className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   → See Our Process
//                 </motion.button>
//               </motion.div>
//             </motion.div>
//           </motion.div>
//         </div>

//         {/* Image Section */}
//         <motion.div 
//           className="pb-24 flex justify-center"
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 1 }}
//         >
//           <div className="relative w-full max-w-4xl">
//             <img
//               src="/71-home-1-1-1024x645.png"
//               alt="Project showcase"
//               className="w-full h-auto rounded-2xl shadow-2xl"
//             />
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }
