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
  Play,
  TrendingUp
} from "lucide-react";

export default function DEdgePage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "What is D-edge?",
      answer: "D-edge is an innovative hotel booking trading platform that allows members to trade hotel reservations and enjoy exclusive membership benefits."
    },
    {
      question: "How does hotel trading work?",
      answer: "Our user-friendly platform allows you to seamlessly trade your booked hotel reservations with fellow travelers, giving you flexibility to switch destinations or try different hotel experiences."
    },
    {
      question: "What are the membership benefits?",
      answer: "Members enjoy preferred rates, priority reservations, a dedicated travel concierge, and exclusive member events to elevate your travel experiences."
    },
    {
      question: "How do I start trading hotels?",
      answer: "Simply create a trading account with us and join our exclusive community to unlock amazing hotel trading opportunities."
    },
    {
      question: "Is the platform secure for trading?",
      answer: "Yes, our platform uses cutting-edge D-edge technology combined with seasoned market insights to ensure secure and profitable trading experiences."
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
              <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                HOTEL TRADING
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                D-edge – <br /> Hotel Trading <br /> Platform
              </h1>
              <p className="text-xl text-gray-400 max-w-md mb-8">
                Be a Member, Trade Hotels, and Enjoy the Membership Benefits! Join us as a member, engage in hotel trading, and relish exclusive membership perks!
              </p>
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold hover:shadow-lg transition cursor-pointer">
                Create a Trading Account
              </button>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden bg-gray-800">
              <img 
                src="/d-edge.png" 
                alt="D-edge Platform" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800">
              <div className="text-4xl font-bold text-blue-400 mb-2">0</div>
              <div className="text-gray-400">Active Members</div>
            </div>
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800">
              <div className="text-4xl font-bold text-green-400 mb-2">$14,542.89</div>
              <div className="text-gray-400">Total Balance</div>
              <div className="flex items-center justify-center mt-2">
                <TrendingUp className="text-green-400 mr-1" size={16} />
                <span className="text-green-400 text-sm">3.1%</span>
              </div>
            </div>
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800">
              <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
              <div className="text-gray-400">Success Rate</div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How Tremor Movement Works</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">👤</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Become a Member</h3>
              <p className="text-gray-400 text-sm">Join our exclusive community at Tremor movement to unlock amazing hotel trading opportunities and incredible membership benefits.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🔄</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Trading Made Simple</h3>
              <p className="text-gray-400 text-sm">Trade hotels effortlessly with Tremor movement. Our user-friendly platform takes the hassle out of timeshare exchanges, giving you the flexibility you desire.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Exclusive Benefits</h3>
              <p className="text-gray-400 text-sm">As a member, you'll enjoy preferred rates, priority reservations, a dedicated travel concierge, and exclusive member events. Elevate your travel experiences with Tremor movement.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🚀</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Join Us Today!</h3>
              <p className="text-gray-400 text-sm">Ready for unforgettable adventures? Sign up now at Tremor movement to start trading hotels and enjoying membership perks. Don't miss out!</p>
            </div>
          </div>
        </section>

        {/* HOTEL BOOKING TRADING SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Hotel Booking Trading</h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Experience a new way to explore the world of travel with our innovative Hotel Booking Trading platform. Seamlessly trade your booked hotel reservations with fellow travelers, unlocking a world of possibilities and flexibility. Whether you're looking to switch destinations, try different hotel experiences, or save on accommodation costs, our platform empowers you to exchange your reservations hassle-free.
              </p>
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg transition cursor-pointer flex items-center gap-2">
                Learn More
                <ArrowRight size={18} />
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 relative">
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <Play size={20} className="text-blue-400" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4">Hotel Booking</h3>
                <div className="h-48 bg-gray-800 rounded-lg mb-4"></div>
                <p className="text-gray-400 text-sm">Interactive trading dashboard</p>
              </div>
            </div>
          </div>
        </section>

        {/* TEAM GROWTH STRATEGIES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Market Team's Growth Strategies</h2>
            <p className="text-xl text-gray-400">See Our Team</p>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">1</div>
                  <h3 className="text-2xl font-bold">Turning Insights into Opportunities</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  In the vibrant sphere of hotel bookings, experience reigns supreme. Every member of our Booking Analysis Team has walked the challenging path of hotel booking trading without the support of advanced systems.
                </p>
              </div>
              <div className="order-1 lg:order-2">
                <div className="h-64 bg-gray-800 rounded-xl"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="h-64 bg-gray-800 rounded-xl"></div>
              </div>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                  <h3 className="text-2xl font-bold">Veterans in Hotel Profit Strategies</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  These experts have weathered the storms of the hotel industry, discerning patterns where most see chaos. Their unique skill set, molded by years of hands-on experience, enables them to spot opportunities where comfort intersects with profitability.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                  <h3 className="text-2xl font-bold">Experience Meets Innovation</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Blending old-school wisdom with cutting-edge D-edge technology, our team offers you the best of both worlds. Their seasoned insights, combined with our platform's data-driven strategies, pave the path for unprecedented success.
                </p>
              </div>
              <div className="order-1 lg:order-2">
                <div className="h-64 bg-gray-800 rounded-xl"></div>
              </div>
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
                Why Choose D-edge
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
                      ? 'bg-blue-500 text-white' 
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
            <h2 className="text-5xl font-bold mb-4">Success Stories with D-edge</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "D-edge transformed our hotel booking strategy. We've saved thousands while experiencing luxury accommodations worldwide.",
                author: "Jennifer Martinez",
                role: "Travel Enthusiast"
              },
              {
                text: "The trading platform is incredibly user-friendly. I've exchanged my bookings multiple times with zero hassle.",
                author: "Robert Chen",
                role: "Business Traveler"
              },
              {
                text: "Membership benefits are outstanding. Priority reservations and concierge service make every trip special.",
                author: "Amanda Wilson",
                role: "Frequent Traveler"
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#111] p-8 rounded-2xl border border-gray-800 flex flex-col justify-between h-full hover:border-gray-600 transition">
                <div>
                  <div className="flex gap-1 text-blue-400 mb-6">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="#3b82f6" />)}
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
          <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/20 border border-blue-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Hotel Trading?</h2>
            <p className="text-xl text-gray-400 mb-8">Join Tremor movement today and unlock exclusive hotel trading opportunities!</p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold hover:shadow-lg transition cursor-pointer">
                Create Trading Account
              </button>
              <button className="px-8 py-4 border border-blue-500/30 text-blue-400 rounded-full font-semibold hover:bg-blue-500/10 transition cursor-pointer">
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