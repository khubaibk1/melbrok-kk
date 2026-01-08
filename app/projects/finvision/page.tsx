"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar"; 
import Footer from "@/components/sections/footer";
import Link from "next/link"; 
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

export default function FinVisionPage() {
  // --- FAQ STATE ---
  // Default 0 index open rakha hai taki page load pe pehla question khula mile
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // --- FINVISION DATA ---
  const faqs = [
    {
      question: "What is FinVision?",
      answer: "FinVision is a predictive finance dashboard that helps businesses and individuals analyze financial data, forecast future trends, and make smarter financial decisions using AI-driven insights."
    },
    {
      question: "Who can benefit from using FinVision?",
      answer: "FinVision is designed for startups, small and medium-sized businesses, financial analysts, and individuals who want clear financial forecasting, budget tracking, and data-driven recommendations."
    },
    {
      question: "How does FinVision make financial predictions?",
      answer: "The platform uses advanced AI algorithms and machine learning models to analyze past financial data, market conditions, and spending patterns to create accurate forecasts and scenario simulations."
    },
    {
      question: "Is my financial data secure with FinVision?",
      answer: "Yes. FinVision uses bank-level encryption, multi-factor authentication, and strict privacy protocols to ensure all user data remains safe and confidential."
    },
    {
      question: "Can FinVision integrate with other financial tools?",
      answer: "Absolutely. FinVision can connect with accounting software, banking APIs, and ERP systems, making it easy to centralize financial insights in one place."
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
              {/* Tag Style - Yellow Background as per FinVision design */}
              <span className="bg-[#EDF096] text-black text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                TECHNOLOGY
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                FinVision – <br /> Predictive <br /> Finance <br /> Dashboard
              </h1>
              <p className="text-xl text-gray-400 max-w-md">
                Real-time forecasting and personalized investment insights using data modeling.
              </p>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-[#111]">
              {/* Dashboard UI Placeholder */}
              <img 
                src="/api/placeholder/800/600" 
                alt="FinVision Dashboard" 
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
                The European languages are members of the same family. Their separate existence is a myth. For science, music, sport, etc, Europe uses the same vocabulary. The languages only differ in their grammar, their pronunciation and their most common words.
              </p>
              <p>
                The new common language will be more simple and regular than the existing European languages. It will be as simple as Occidental; in fact, it will be Occidental.
              </p>
              
              {/* Slider Section */}
              <div className="relative mt-12 mb-12 flex justify-between items-center py-10 border-t border-b border-gray-800">
                 {/* Left Arrow */}
                 <button className="bg-[#EDF096] text-black p-3 rounded-full hover:scale-110 transition">
                    <ArrowLeft size={20} />
                 </button>

                 {/* Dots */}
                 <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                    <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                 </div>

                 {/* Right Arrow */}
                 <button className="bg-[#EDF096] text-black p-3 rounded-full hover:scale-110 transition">
                    <ArrowRight size={20} />
                 </button>
              </div>

              <div className="space-y-6">
                 <p>
                    Everyone realizes why a new common language would be desirable: one could refuse to pay expensive translators. To achieve this, it would be necessary to have uniform grammar, pronunciation and more common words.
                 </p>
                 <p>
                    The new common language will be more simple and regular than the existing European languages. It will be as simple as Occidental; in fact, it will be Occidental.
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
                    <p>Start: Monday, 12:30pm - 3:00pm</p>
                    <p>End: Tuesday, 9:00am - 11:00am</p>
                  </div>
                  <span className="inline-block mt-4 bg-[#EDF096] text-black text-[10px] font-bold px-2 py-1 rounded">
                    ONGOING
                  </span>
                </div>

                {/* Author: Ethan White */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4">Project Author</h3>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gray-600 overflow-hidden border-2 border-gray-700">
                      <img src="/api/placeholder/100/100" alt="Ethan White" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Ethan White</p>
                      <p className="text-sm text-gray-500">AI Solutions Architect</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-xl font-semibold mb-4">Contact Links</h3>
                  <div className="flex gap-3">
                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                      <div key={idx} className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center text-gray-400 hover:bg-[#EDF096] hover:text-black transition cursor-pointer">
                        <Icon size={16} />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION (Purple Buttons) */}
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
                  className={`bg-[#111] p-6 rounded-xl border transition cursor-pointer ${
                    openFaqIndex === idx 
                    ? 'border-gray-600 bg-[#161616]' 
                    : 'border-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-semibold text-lg ${openFaqIndex === idx ? 'text-white' : 'text-gray-300'}`}>
                        {faq.question}
                    </span>
                    {/* PURPLE BUTTON as per FinVision Design */}
                    <div className={`rounded-full p-1.5 transition-colors ${
                      openFaqIndex === idx 
                      ? 'bg-[#9333EA] text-white shadow-[0_0_10px_rgba(147,51,234,0.5)]' 
                      : 'bg-[#9333EA] text-white opacity-80'
                    }`}>
                      {openFaqIndex === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                  
                  {/* Expanded Content */}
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
                text: "Their AI-powered workflow is a game-changer. We launched ahead of schedule and under budget.",
                author: "Lena Torres",
                role: "CEO of BrightFinance"
              },
              {
                text: "Softy Solutions turned our scattered idea into a polished MVP in under two months. The AI-driven workflow saved us months of trial and error.",
                author: "Sofia Patel",
                role: "Co-Founder at EcoLink"
              },
              {
                text: "They didn't just build our product — they challenged our thinking and made it better. Their AI prototypes nailed 90% of our vision on the first try.",
                author: "Daniel Wright",
                role: "CEO of FlowPilot"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#111] p-8 rounded-2xl border border-gray-800 flex flex-col justify-between h-full hover:border-gray-600 transition">
                <div>
                  <div className="flex gap-1 text-[#EDF096] mb-6">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="#EDF096" />)}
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
                title: "NovaHire – AI Recruitment Platform",
                desc: "Automated candidate screening, matching, and outreach using machine learning.",
                tag: "Technology",
                img: "/api/placeholder/400/300"
              },
              {
                title: "RetailSense – Smart Store Analytics",
                desc: "AI-powered shopper insights and predictive inventory.",
                tag: "Retail",
                img: "/api/placeholder/400/300"
              },
              {
                title: "MedAssist – Virtual Health Companion",
                desc: "AI chatbot and patient tracking platform.",
                tag: "Healthcare",
                img: "/api/placeholder/400/300"
              }
            ].map((project, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <span className="absolute top-4 left-4 bg-[#EDF096] text-black text-xs font-bold px-3 py-1 rounded-full z-10">
                    {project.tag.toUpperCase()}
                  </span>
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500 opacity-80 group-hover:opacity-100" 
                  />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#EDF096] transition">{project.title}</h3>
                <p className="text-gray-400 text-sm">{project.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* BOTTOM NAVIGATION (Updated for FinVision) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-800 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Previous Project: MedAssist */}
            <Link href="/projects/medassist" className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-[#EDF096] flex items-center justify-center text-black group-hover:scale-110 transition">
                <ArrowLeft size={18} />
              </div>
              <span className="font-semibold text-lg group-hover:text-[#EDF096] transition">MedAssist – Virtual Health Companion</span>
            </Link>
            
            {/* Next Project: RetailSense */}
            <Link href="/projects/retailsense" className="flex items-center gap-4 group">
              <span className="font-semibold text-lg group-hover:text-[#EDF096] transition">RetailSense – Smart Store Analytics</span>
              <div className="w-10 h-10 rounded-full bg-[#EDF096] flex items-center justify-center text-black group-hover:scale-110 transition">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}