'use client'

import React, { useState } from "react";
import Navbar from "@/components/navbar"; 
import Footer from "@/components/sections/footer"; 
import { 
  ArrowRight, 
  ArrowLeft, 
  Star, 
  ChevronDown, 
  ChevronUp,
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin 
} from "lucide-react"; 

export default function WoodmartPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is Woodmart?",
      answer: "Woodmart is a comprehensive modern e-commerce platform designed for all categories of products. It provides advanced functionality for online stores with a focus on user experience and performance."
    },
    {
      question: "What features does Woodmart offer?",
      answer: "Woodmart includes advanced product filtering, multi-vendor support, responsive design, SEO optimization, payment gateway integration, and comprehensive inventory management."
    },
    {
      question: "Is Woodmart suitable for all business sizes?",
      answer: "Yes, Woodmart is scalable and can accommodate small startups to large enterprises with its flexible architecture and customizable features."
    },
    {
      question: "How does Woodmart handle mobile commerce?",
      answer: "Woodmart is fully responsive and optimized for mobile devices, providing seamless shopping experiences across all screen sizes with touch-friendly interfaces."
    },
    {
      question: "What support is available for Woodmart?",
      answer: "We provide comprehensive documentation, 24/7 technical support, regular updates, and a dedicated support team to ensure your e-commerce success."
    }
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-32 pb-20">
        
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                E-COMMERCE
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                Woodmart – <br /> Modern <br /> E-commerce
              </h1>
              <p className="text-xl text-gray-400 max-w-md">
                All category modern ecommerce project with comprehensive features and advanced functionality.
              </p>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gray-800 border border-gray-700">
              <img 
                src="/ecommerce.png" 
                alt="Woodmart E-commerce Platform" 
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>
        </section>

        {/* PROJECT DESCRIPTION & SIDEBAR */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-8 text-gray-300 leading-relaxed">
              <h2 className="text-4xl text-white font-semibold mb-6">Project Description</h2>
              <p>
                Woodmart represents the pinnacle of modern e-commerce development, combining cutting-edge technology with intuitive design. Our platform serves businesses across all categories, from fashion and electronics to home goods and digital products.
              </p>
              <p>
                Built with scalability in mind, Woodmart offers a comprehensive suite of features including advanced product management, multi-vendor capabilities, and seamless payment processing. The platform is designed to grow with your business.
              </p>
              
              {/* Image Slider */}
              <div className="relative mt-12 group">
                <div className="h-[400px] w-full bg-gray-800 rounded-xl overflow-hidden">
                  <img src="/ecommerce.png" alt="E-commerce Dashboard" className="w-full h-full object-cover" />
                </div>
                <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-green-500 text-white p-3 rounded-full hover:scale-110 transition">
                  <ArrowLeft size={20} />
                </button>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-green-500 text-white p-3 rounded-full hover:scale-110 transition">
                  <ArrowRight size={20} />
                </button>
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                   <div className="w-2 h-2 rounded-full bg-white"></div>
                   <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                   <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                </div>
              </div>

              <div className="pt-8 space-y-6">
                 <p>
                    Our e-commerce solution incorporates the latest trends in online retail, including AI-powered recommendations, advanced analytics, and seamless mobile experiences that drive conversions.
                 </p>
                 <p>
                    With Woodmart, businesses can expect increased sales, improved customer satisfaction, and streamlined operations through our comprehensive management tools and automated processes.
                 </p>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-[#111111] p-8 rounded-2xl border border-gray-800 sticky top-24">
                
                {/* Date */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">Start Date / End Date</h3>
                  <div className="text-gray-400 text-sm space-y-1">
                    <p>Start: Monday, 9:00am - 12:00pm</p>
                    <p>End: Friday, 2:00pm - 5:00pm</p>
                  </div>
                  <span className="inline-block mt-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded">
                    COMPLETED
                  </span>
                </div>

                {/* Author */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">Project Author</h3>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-400 overflow-hidden border-2 border-gray-700">
                      <img src="/web-lead.jpeg" alt="Zohaib Khalid" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Zohaib Khalid</p>
                      <p className="text-sm text-gray-500">Web Development Lead</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Contact Links</h3>
                  <div className="flex gap-3">
                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                      <div key={idx} className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition cursor-pointer">
                        <Icon size={16} />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* ACCORDION SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="bg-[#1A1A1A] text-white px-4 py-2 rounded-full text-sm font-medium inline-block mb-4 border border-gray-800">
                Find Out What to Expect
              </span>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-2">
                Why This Project <br /> Matters
              </h2>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  onClick={() => toggleFaq(idx)}
                  className={`bg-[#111] p-6 rounded-xl border transition cursor-pointer ${openFaqIndex === idx ? 'border-gray-600 bg-[#161616]' : 'border-gray-800 hover:border-gray-600'}`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-semibold text-lg ${openFaqIndex === idx ? 'text-white' : 'text-gray-300'}`}>
                        {faq.question}
                    </span>
                    <div className={`rounded-full p-1.5 transition-colors ${openFaqIndex === idx ? 'bg-green-500 text-white' : 'bg-green-500 text-white opacity-50'}`}>
                      {openFaqIndex === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  
                  {openFaqIndex === idx && (
                    <div className="mt-4 text-gray-400 text-sm leading-relaxed border-t border-gray-800 pt-4 animate-in fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Testimonials</h2>
            <p className="text-gray-400">Featured Endorsements & Contributor Spotlights</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Woodmart transformed our online presence completely. Sales increased by 300% within the first quarter of launch.",
                author: "Sarah Johnson",
                role: "CEO of Fashion Forward"
              },
              {
                text: "The platform's flexibility and scalability allowed us to expand from 100 to 10,000 products seamlessly.",
                author: "Mike Chen",
                role: "Founder of TechGear"
              },
              {
                text: "Customer experience improved dramatically with Woodmart's intuitive design and fast loading times.",
                author: "Emily Rodriguez",
                role: "Marketing Director at HomeStyle"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#111] p-8 rounded-2xl border border-gray-800 flex flex-col justify-between h-full hover:border-gray-600 transition duration-300">
                <div>
                  <div className="flex gap-1 text-green-400 mb-6">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="#10b981" />)}
                  </div>
                  <p className="text-gray-300 text-lg mb-8 leading-relaxed">"{item.text}"</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500">— {item.author}, {item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RELATED PROJECTS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <h2 className="text-5xl font-bold text-center mb-12">Related Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Sellvia – E-commerce Platform",
                desc: "Complete e-commerce solution with inventory management and analytics for modern businesses.",
                tag: "E-commerce",
                img: "/sellvia.png"
              },
              {
                title: "SUN – Solar Flower Experience",
                desc: "Cinematic, scroll-driven product site for a 12-petal solar flower that follows the sun and powers a home.",
                tag: "Interactive",
                img: "/sun-solar.jpg"
              },
              {
                title: "D-edge – Hotel Trading Platform",
                desc: "Be a Member, Trade Hotels, and Enjoy the Membership Benefits with Tremor movement.",
                tag: "Trading",
                img: "/d-edge.png"
              }
            ].map((project, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <span className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    {project.tag.toUpperCase()}
                  </span>
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500 opacity-80 group-hover:opacity-100" 
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-green-400 transition">{project.title}</h3>
                <p className="text-gray-400 text-sm">{project.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM NAVIGATION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-800 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <button className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white group-hover:scale-110 transition">
                <ArrowLeft size={18} />
              </div>
              <span className="font-semibold text-lg group-hover:text-green-400 transition">Sellvia – E-commerce Platform</span>
            </button>
            
            <button className="flex items-center gap-4 group">
              <span className="font-semibold text-lg group-hover:text-green-400 transition">SUN – Solar Flower Experience</span>
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white group-hover:scale-110 transition">
                <ArrowRight size={18} />
              </div>
            </button>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}