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
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin 
} from "lucide-react";

export default function SellviaPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is Sellvia?",
      answer: "Sellvia is a comprehensive e-commerce platform that partners with 3,000+ stores worldwide to boost sales and elevate rankings through our affiliate program."
    },
    {
      question: "How does the affiliate program work?",
      answer: "Join our affiliate program and earn by promoting products. Reach your sales targets and receive payouts directly to your account with flexible working hours."
    },
    {
      question: "What are the earning opportunities?",
      answer: "Make up to $5,000+ monthly with high-ticket products in the estimated $500 Billion E-commerce Industry with competitive pay and bonuses."
    },
    {
      question: "What support do affiliates receive?",
      answer: "We provide an All-in-One Workstation, flexible working hours, high earning potential, and unwavering support for all our affiliates."
    },
    {
      question: "How do I get started with Sellvia?",
      answer: "Simply sign up for our affiliate program, access the Affiliate Hub, and start earning with our proven strategies and support system."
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
                Sellvia – <br /> E-commerce <br /> Platform
              </h1>
              <p className="text-xl text-gray-400 max-w-md">
                Partner directly with 3,000+ stores worldwide. Boosting Sales 🚀 Elevating Ranks 📊
              </p>
              <div className="flex gap-4 mt-8">
                <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full font-semibold hover:shadow-lg transition cursor-pointer">
                  Get Started
                </button>
                <button className="px-6 py-3 border border-gray-600 text-white rounded-full font-semibold hover:bg-gray-800 transition cursor-pointer">
                  Sign In | Create Account
                </button>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gray-800">
              <img 
                src="/sellvia.png" 
                alt="Sellvia Platform" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* PARTNER LOGOS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="flex justify-center items-center gap-12 opacity-60">
            <div className="text-2xl font-bold">Target</div>
            <div className="text-2xl font-bold">Etsy</div>
            <div className="text-2xl font-bold">Amazon</div>
            <div className="text-2xl font-bold">Shopify</div>
          </div>
        </section>

        {/* AFFILIATE PROGRAM FEATURES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Earn with Our Affiliate Program</h2>
            <p className="text-xl text-gray-400">Get paid today!</p>
            <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
              Join our affiliate program and start earning from the comfort of your home. By promoting our products and reaching your sales targets, you can receive payouts directly to your account.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-xl font-bold mb-4">All-in-One Workstation</h3>
              <p className="text-gray-400">Boost productivity with our integrated All-in-One Workstation.</p>
            </div>
            
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⏰</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Flexible Working Hours</h3>
              <p className="text-gray-400">Work on your own schedule with our flexible hours.</p>
            </div>
            
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-bold mb-4">High Earning Potential</h3>
              <p className="text-gray-400">Achieve high earnings with our competitive pay and bonuses.</p>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">We Want You at Sellvia.</h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p>
                  At Sellvia, we specialize in collaborating with registered e-commerce store owners and product sellers worldwide, dedicated to transforming your business landscape. With a stellar track record of over 740+ proven success stories, we've propelled e-commerce stores from ground zero to hundreds of thousands in revenue within their first 3 months.
                </p>
                <p>
                  Become a part of success stories. At Sellvia, we specialize in teaming up with global e-commerce stores, and we're looking for affiliates like you to be the driving force behind their triumph.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold mb-2">Increased Revenue</h3>
                <p className="text-gray-400 text-sm">Our proven strategies are designed to boost your sales and elevate your revenue streams.</p>
              </div>
              <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold mb-2">Improved Product Ranking</h3>
                <p className="text-gray-400 text-sm">Rise to the top with our Sales Affiliates to enhance your product visibility and rankings.</p>
              </div>
              <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold mb-2">Brand Recognition</h3>
                <p className="text-gray-400 text-sm">Elevate your brand to new heights with increased visibility and recognition.</p>
              </div>
              <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold mb-2">Supplier Discount</h3>
                <p className="text-gray-400 text-sm">Leverage your increased revenue to negotiate better deals and discounts from your suppliers.</p>
              </div>
            </div>
          </div>
        </section>

        {/* EARNING SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Start earning $5,000+ monthly as a Sellvia</h2>
            <p className="text-xl text-gray-400">Make up to $5,000 per sale with high-ticket products. Affiliate in the estimated $500 Billion E-commerce Industry.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Subscriptions</h3>
              <h4 className="text-green-400 font-semibold mb-2">Refundable Purchases</h4>
              <p className="text-gray-400 text-sm">Once you receive the item order, proceed with your purchase, and expect your balance to be refunded within 5 minutes.</p>
            </div>
            
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Cashback Rewards</h3>
              <p className="text-gray-400 text-sm">Enjoy a cashback reward starting from 1% on every purchase, varying with your membership plans.</p>
            </div>
            
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Daily Quota</h3>
              <p className="text-gray-400 text-sm">Each membership plan stipulates a minimum daily quota for product orders. To qualify for profit sharing at the end of the week, ensure you fulfill your daily orders.</p>
            </div>
            
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-bold mb-3">Weekly Revenue</h3>
              <p className="text-gray-400 text-sm">Every 5 days, partner stores distribute their revenue profit. Maintain a weekly transaction volume of at least $25,000 to qualify for profit sharing.</p>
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
                Why Choose Sellvia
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
                      ? 'bg-green-500 text-white' 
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
            <h2 className="text-5xl font-bold mb-4">Success Stories with Sellvia</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "Mom Earns Over $44,897 with Sellvia. A Remarkable Success Story that motivates",
                author: "Sarah Johnson",
                role: "Stay-at-home Mom"
              },
              {
                text: "Student Gains Financial Independence with Sellvia. A Journey to Success",
                author: "Mike Chen",
                role: "College Student"
              },
              {
                text: "Entrepreneur Achieves $100,000 Milestone with Sellvia. An Inspiring Tale of Persistence",
                author: "David Rodriguez",
                role: "Business Owner"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#111] p-8 rounded-2xl border border-gray-800 flex flex-col justify-between h-full hover:border-gray-600 transition">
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

        {/* CTA SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="bg-gradient-to-r from-green-900/20 to-green-800/20 border border-green-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Sellvia Journey?</h2>
            <p className="text-xl text-gray-400 mb-8">Join thousands of successful affiliates earning with Sellvia today!</p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full font-semibold hover:shadow-lg transition cursor-pointer">
                Access Affiliate Hub
              </button>
              <button className="px-8 py-4 border border-green-500/30 text-green-400 rounded-full font-semibold hover:bg-green-500/10 transition cursor-pointer">
                Download Sellvia Handbook
              </button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}