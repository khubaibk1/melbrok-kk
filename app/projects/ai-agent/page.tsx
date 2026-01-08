"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/footer";
import { 
  ArrowRight, 
  ArrowLeft, 
  Star, 
  ChevronDown, 
  ChevronUp,
  Bot,
  Search,
  Zap
} from "lucide-react";

export default function AIAgentPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is the AI Agent?",
      answer: "Our AI Agent is an intelligent recruitment website assistant trained in AI that scrapes real-time web pages to gather data and provide accurate answers to users based on current information."
    },
    {
      question: "How does real-time web scraping work?",
      answer: "The AI Agent continuously monitors and extracts data from recruitment websites, job boards, and career pages to ensure users receive the most up-to-date information available."
    },
    {
      question: "What kind of recruitment data can it provide?",
      answer: "The agent can provide job listings, company information, salary ranges, application requirements, hiring trends, and candidate insights from various recruitment platforms."
    },
    {
      question: "How accurate is the information provided?",
      answer: "Our AI Agent provides highly accurate information by cross-referencing multiple sources and using advanced AI algorithms to verify and validate the scraped data."
    },
    {
      question: "Can it integrate with existing recruitment systems?",
      answer: "Yes, the AI Agent is designed to integrate seamlessly with existing ATS, CRM systems, and recruitment workflows to enhance your current processes."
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
              <span className="bg-purple-500/20 text-purple-400 border border-purple-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                AI ASSISTANT
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                AI Agent – <br /> Recruitment <br /> Assistant
              </h1>
              <p className="text-xl text-gray-400 max-w-md mb-8">
                AI agent trained in recruitment that scrapes real-time web pages and provides intelligent answers based on current data.
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full font-semibold hover:shadow-lg transition cursor-pointer">
                Try AI Agent
              </button>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gray-800">
              <img 
                src="/agent.png" 
                alt="AI Agent Platform" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Intelligent Recruitment Assistant</h2>
            <p className="text-xl text-gray-400">Powered by real-time data scraping and AI intelligence</p>
          </div>
          {/* /khubaib watch this */}

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={24} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Real-Time Web Scraping</h3>
              <p className="text-gray-400">Continuously monitors and extracts data from recruitment websites, job boards, and career pages for up-to-date information.</p>
            </div>
            
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Bot size={24} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">AI-Powered Responses</h3>
              <p className="text-gray-400">Advanced AI algorithms analyze scraped data to provide intelligent, contextual answers to recruitment queries.</p>
            </div>
            
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap size={24} className="text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Instant Data Processing</h3>
              <p className="text-gray-400">Lightning-fast processing of recruitment data to deliver immediate insights and recommendations.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How AI Agent Works</h2>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <h3 className="text-2xl font-bold">Data Collection</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  The AI Agent continuously scrapes recruitment websites, job boards, and company career pages to gather the most current job listings, company information, and market trends.
                </p>
              </div>
              <div>
                <div className="h-64 bg-gray-800 rounded-xl flex items-center justify-center">
                  <Search size={48} className="text-purple-400" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="h-64 bg-gray-800 rounded-xl flex items-center justify-center">
                  <Bot size={48} className="text-purple-400" />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                  <h3 className="text-2xl font-bold">AI Processing</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Advanced AI algorithms analyze and process the collected data, identifying patterns, trends, and relevant information to create a comprehensive knowledge base.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                  <h3 className="text-2xl font-bold">Intelligent Responses</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  When users ask questions, the AI Agent provides accurate, contextual answers based on the most recent data, helping with recruitment decisions and insights.
                </p>
              </div>
              <div>
                <div className="h-64 bg-gray-800 rounded-xl flex items-center justify-center">
                  <Zap size={48} className="text-purple-400" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CAPABILITIES SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Agent Capabilities</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Job Market Analysis</h3>
              <p className="text-gray-400 text-sm">Real-time analysis of job market trends, salary ranges, and demand patterns across industries.</p>
            </div>
            
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Company Insights</h3>
              <p className="text-gray-400 text-sm">Comprehensive company profiles, culture insights, and hiring patterns from multiple sources.</p>
            </div>
            
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Candidate Matching</h3>
              <p className="text-gray-400 text-sm">Intelligent matching of candidates to job requirements based on skills, experience, and preferences.</p>
            </div>
            
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Recruitment Automation</h3>
              <p className="text-gray-400 text-sm">Automated screening, scheduling, and follow-up processes to streamline recruitment workflows.</p>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="bg-[#1A1A1A] text-white px-4 py-2 rounded-full text-sm font-medium inline-block mb-4 border border-gray-800">
                Find Out What to Expect
              </span>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-2">
                Why Choose AI Agent
              </h2>
            </div>
            
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  onClick={() => toggleFaq(idx)}
                  className={`bg-[#111] p-6 rounded-xl border transition cursor-pointer ${
                    openFaqIndex === idx 
                    ? 'border-gray-500 bg-[#161616]' 
                    : 'border-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-semibold text-lg ${openFaqIndex === idx ? 'text-white' : 'text-gray-300'}`}>
                        {faq.question}
                    </span>
                    <div className={`rounded-full p-1.5 transition-colors ${
                      openFaqIndex === idx 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-[#fff] text-black'
                    }`}>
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

        {/* SUCCESS STORIES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Success Stories with AI Agent</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "AI Agent revolutionized our recruitment process. We now have access to real-time market data that helps us make better hiring decisions.",
                author: "Sarah Thompson",
                role: "HR Director"
              },
              {
                text: "The real-time web scraping feature saves us hours of manual research. We get instant insights on candidates and market trends.",
                author: "Michael Rodriguez",
                role: "Recruitment Manager"
              },
              {
                text: "Our hiring efficiency improved by 60% after implementing AI Agent. The intelligent responses are incredibly accurate and helpful.",
                author: "Emily Chen",
                role: "Talent Acquisition Lead"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#111] p-8 rounded-2xl border border-gray-800 flex flex-col justify-between h-full hover:border-gray-600 transition">
                <div>
                  <div className="flex gap-1 text-purple-400 mb-6">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="#a855f7" />)}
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

        {/* CTA SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="bg-gradient-to-r from-purple-900/20 to-purple-800/20 border border-purple-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Recruitment?</h2>
            <p className="text-xl text-gray-400 mb-8">Experience the power of AI-driven recruitment assistance with real-time data insights!</p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full font-semibold hover:shadow-lg transition cursor-pointer">
                Try AI Agent
              </button>
              <button className="px-8 py-4 border border-purple-500/30 text-purple-400 rounded-full font-semibold hover:bg-purple-500/10 transition cursor-pointer">
                Learn More
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}