"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/footer";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  PhoneCall,
  CalendarCheck,
  ShieldCheck,
  BookOpen,
  Plug,
  Rocket,
  Mic,
  Box,
  MessageSquare,
  Code2,
  GraduationCap,
} from "lucide-react";

const LIVE_URL = "https://melbro.vercel.app/";

export default function MelbroProjectPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const stats = [
    { value: "24/7", label: "Always on" },
    { value: "EN + اردو", label: "English & Urdu" },
    { value: "3", label: "Channels: web, phone, app" },
    { value: "14-day", label: "Paid pilot to start" },
  ];

  const plans = [
    {
      name: "Web Agent",
      blurb: "A talking agent on your website",
      price: "$99",
      unit: "/month",
      note: "$300 setup · 500 minutes included",
      points: ["Trained on your website and documents", "Answers in English and Urdu", "Captions and a voice your visitors choose", "Transcripts of every conversation"],
    },
    {
      name: "AI Receptionist",
      blurb: "Answers your phone, day and night",
      price: "$299",
      unit: "/month",
      note: "Setup from $500 · 2,000 minutes included",
      points: ["Your own phone number, or forward your line", "Books appointments into your calendar", "Sends your team a summary of every call", "Everything in Web Agent"],
      popular: true,
    },
    {
      name: "App Copilot",
      blurb: "A voice copilot inside your software",
      price: "From $1,000",
      unit: "/month",
      note: "Project fee, quoted after a call",
      points: ["Navigates, finds records and fills in forms", "Respects each user's role and permissions", "Asks before it submits anything", "A full audit trail of its actions"],
    },
    {
      name: "Private Deployment",
      blurb: "On your own servers",
      price: "Annual licence",
      unit: "",
      note: "Priced after a call",
      points: ["Nothing leaves your infrastructure", "Any of the plans above, installed for you", "Support and updates included", "For banks, hospitals and government"],
    },
  ];

  const trust = [
    { title: "Private by design", text: "Runs on Melbro's servers or yours. No outside AI company hears your calls." },
    { title: "Answers you approved", text: "It speaks from the content you signed off on, and says so when it doesn't know." },
    { title: "Asks before acting", text: "Bookings, forms and changes are read back and confirmed first." },
    { title: "Every word on record", text: "Transcripts of every conversation, for your team to review." },
  ];

  const faqs = [
    {
      question: "Who is Melbro for?",
      answer:
        "Businesses that run on calls and appointments, not voicemail. Clinics, labs, testing centres, property and service businesses use Melbro to answer every caller, book the visit and hand the team a clean summary.",
    },
    {
      question: "Which languages does it speak?",
      answer:
        "English and Urdu, including callers who mix the two. Visitors on the website can pick the language and the voice they prefer, with live captions.",
    },
    {
      question: "Where does customer data go?",
      answer:
        "Nowhere outside your control. Melbro runs on private infrastructure, either Melbro's servers or your own, and no outside AI company hears your customers.",
    },
    {
      question: "What can it connect to?",
      answer:
        "Calendars, CRMs and your own software, so it can book, look things up and fill in forms. It always reads back and asks before it submits anything.",
    },
    {
      question: "How do businesses get started?",
      answer:
        "Every plan starts with a 14-day paid pilot, set up by the Melbro team. If the business stays, the setup fee is credited. Extra minutes are $0.09 each.",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-black text-white pt-32 pb-20">

        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="bg-orange-500/20 text-orange-400 border border-orange-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                AI VOICE AGENTS
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                Melbro – <br /> AI Voice <br /> Agents
              </h1>
              <p className="text-xl text-gray-400 max-w-md mb-8">
                A talking AI agent for your website, phone line and app. It answers in English and Urdu, books appointments and hands off to your team.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-400 to-orange-500 text-black rounded-full font-semibold hover:shadow-lg hover:shadow-orange-500/20 transition"
                >
                  Visit Live Site <ArrowUpRight size={18} />
                </a>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-gray-700 text-gray-300 rounded-full font-semibold hover:border-gray-500 hover:text-white transition"
                >
                  <ArrowLeft size={18} /> All Projects
                </Link>
              </div>
              <p className="text-xs text-gray-500 mt-6">
                A Melbrok product. Site design by Imran Hossen; 3D robot made with Spline.
              </p>
            </div>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-800 border border-gray-800 hover:border-orange-500/40 transition"
              aria-label="Open the Melbro live site"
            >
              <img
                src="/melbro.jpg"
                alt="Melbro site: 3D robot saying Hi, I'm Melbro beside the headline Agents that talk, book and sell, with call and language stats"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md">
                melbro.vercel.app <ArrowUpRight size={12} />
              </span>
            </a>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#111] p-6 rounded-2xl border border-gray-800 text-center">
                <div className="text-3xl md:text-5xl font-bold text-orange-400 mb-2">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* BENEFITS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for Businesses That Run on Calls</h2>
            <p className="text-xl text-gray-400">Answer every caller, book the visit, hand your team a clean summary</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <PhoneCall size={24} className="text-orange-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Never Miss a Call</h3>
              <p className="text-gray-400">It answers every caller and website visitor at once, nights and weekends included.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CalendarCheck size={24} className="text-orange-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Books While You Sleep</h3>
              <p className="text-gray-400">It finds a free slot, books the appointment and reads the details back to confirm.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={24} className="text-orange-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Your Data Stays Yours</h3>
              <p className="text-gray-400">It runs on private infrastructure. No outside AI company hears your customers.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How Melbro Works</h2>
            <p className="text-xl text-gray-400">One agent on your website, phone and app, set up and run by our team</p>
          </div>

          <div className="space-y-12">
            {[
              { icon: BookOpen, title: "Teach it your business", text: "We load your website and documents. It learns your services, prices and policies, and answers only from what you approved." },
              { icon: Plug, title: "Connect your tools", text: "Calendars, CRMs and your own software, so it can book, look things up and fill in forms. It asks before it submits anything." },
              { icon: Rocket, title: "Launch it everywhere", text: "A talking agent on your website, a number your customers can call, and a voice copilot inside your app." },
            ].map((step, idx) => (
              <div key={step.title} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold">{idx + 1}</div>
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{step.text}</p>
                </div>
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="h-48 bg-gradient-to-br from-orange-900/30 to-[#111] border border-gray-800 rounded-xl flex items-center justify-center">
                    <step.icon size={48} className="text-orange-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PLANS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Plans</h2>
            <p className="text-xl text-gray-400">Every plan includes English and Urdu, private hosting and transcripts of every conversation</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative bg-[#111] p-6 rounded-2xl border flex flex-col ${p.popular ? "border-orange-500/60" : "border-gray-800"}`}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-6 bg-orange-500 text-black text-xs font-bold px-3 py-1 rounded-full">Most popular</span>
                )}
                <h3 className="text-xl font-bold mb-1">{p.name}</h3>
                <p className="text-gray-400 text-sm mb-5">{p.blurb}</p>
                <div className="mb-1">
                  <span className="text-3xl font-bold text-orange-400">{p.price}</span>
                  <span className="text-gray-400 text-sm">{p.unit}</span>
                </div>
                <p className="text-gray-500 text-xs mb-5">{p.note}</p>
                <ul className="space-y-2 text-sm text-gray-300">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2"><span className="text-orange-400">•</span>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-8">
            Extra minutes are $0.09 each. Every plan starts with a 14-day paid pilot, and the setup fee is credited if you stay.
          </p>
        </section>

        {/* TRUST */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trust.map((t) => (
              <div key={t.title} className="bg-[#111] p-6 rounded-xl border border-gray-800">
                <h3 className="text-lg font-bold mb-3">{t.title}</h3>
                <p className="text-gray-400 text-sm">{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EDU AGENT */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="bg-gradient-to-br from-orange-900/25 via-[#111] to-[#111] border border-orange-500/30 rounded-2xl p-8 md:p-12 grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <span className="text-orange-400 text-sm font-semibold">New · Edu Agent</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">A live teacher for every student</h2>
              <p className="text-gray-300 leading-relaxed">
                Pick your class and subject, and Edu Agent teaches face to face: it explains with examples on a live whiteboard, writes as it speaks, checks you have really understood, and keeps the lesson on track like the best tuition teacher. Class 1 to 12, Matric, FSc, O and A Level, in English and Urdu.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-32 h-32 rounded-full bg-orange-500/20 flex items-center justify-center">
                <GraduationCap size={56} className="text-orange-400" />
              </div>
            </div>
          </div>
        </section>

        {/* UNDER THE HOOD */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">On the Website</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Mic size={22} className="text-orange-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Talk to It Live</h3>
              <p className="text-gray-400 text-sm">Visitors start a real voice session in the browser, choose a voice (Ahmed or Ayesha) and a language, and follow along with live captions.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Box size={22} className="text-orange-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Interactive 3D Robot</h3>
              <p className="text-gray-400 text-sm">The Melbro robot is a real-time 3D scene built with Spline, giving the agent a friendly face.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <MessageSquare size={22} className="text-orange-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Ask the Agent & Book a Demo</h3>
              <p className="text-gray-400 text-sm">Visitors can type a question for the agent, or request a demo built on their own business straight from the page.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Code2 size={22} className="text-orange-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Next.js on Vercel</h3>
              <p className="text-gray-400 text-sm">Built with Next.js and React, with server routes for agent sessions and demo requests, deployed on Vercel.</p>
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
                Why Choose Melbro
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleFaq(idx)}
                  className={`bg-[#111] p-6 rounded-xl border transition cursor-pointer ${
                    openFaqIndex === idx
                      ? "border-gray-500 bg-[#161616]"
                      : "border-gray-800 hover:border-gray-600"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-semibold text-lg ${openFaqIndex === idx ? "text-white" : "text-gray-300"}`}>
                      {faq.question}
                    </span>
                    <div
                      className={`rounded-full p-1.5 transition-colors ${
                        openFaqIndex === idx ? "bg-orange-500 text-black" : "bg-[#fff] text-black"
                      }`}
                    >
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

        {/* CTA SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="bg-gradient-to-r from-orange-900/20 to-orange-800/10 border border-orange-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Hear Melbro for Yourself</h2>
            <p className="text-xl text-gray-400 mb-8">Talk to the agent live, or book a demo built on your own business.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-400 to-orange-500 text-black rounded-full font-semibold hover:shadow-lg hover:shadow-orange-500/20 transition"
              >
                Talk to Melbro <ArrowUpRight size={18} />
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 border border-orange-500/30 text-orange-400 rounded-full font-semibold hover:bg-orange-500/10 transition"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
