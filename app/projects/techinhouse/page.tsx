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
  Film,
  LayoutGrid,
  Sofa,
  PanelsTopLeft,
  Languages,
  Accessibility,
  Code2,
} from "lucide-react";

const LIVE_URL = "https://techinhouse-melbrok.vercel.app";

export default function TechinhouseProjectPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const stats = [
    { value: "7", label: "Smart systems" },
    { value: "4", label: "Lifestyle scenes" },
    { value: "6", label: "Cinematic videos" },
    { value: "EN / RU", label: "Languages" },
  ];

  const systems = [
    { title: "Switches & Panels", text: "Bring lighting, room temperature and everyday scenes together on one wall panel." },
    { title: "Lighting Control", text: "Adjust individual lights or bring the whole room into an evening scene with one touch." },
    { title: "Heating Floor", text: "Choose a comfortable floor temperature for each room and schedule warmth around your day." },
    { title: "Home Cinema", text: "A private screening room with coordinated lighting, sound and seating. Start the film and let the lights fade." },
    { title: "Security & CCTV", text: "Check entrances and outdoor spaces from one place, with night vision and motion alerts." },
    { title: "Water Leak Protection", text: "Sensors near appliances and plumbing detect leaks and trigger a shut-off before water spreads." },
    { title: "Electrical Automation Panel", text: "A central cabinet connects the electrical circuits, controls and sensors behind each room." },
  ];

  const scenes = [
    { title: "Fireplace Evening", text: "Warm perimeter lighting brings out the natural stone and draws attention to the fireplace." },
    { title: "Home Cinema", text: "One scene lowers the ambient light and brings the screen and sound system to life." },
    { title: "Romantic Evening", text: "A soft, low-light setting connects the dining area with the rest of the home." },
    { title: "Exclusive Cinema", text: "A dedicated home theater with acoustic finishes, recessed lighting and individual recliners." },
  ];

  const faqs = [
    {
      question: "What is Techinhouse?",
      answer:
        "Techinhouse is a luxury smart-home brand concept: one connected home that brings together lighting, heating, entertainment and security. The website presents each system as a full-screen cinematic scene.",
    },
    {
      question: "What did Melbrok build?",
      answer:
        "The website itself: the skippable intro film, the full-screen video sections for each system, the detail panels, the lifestyle scenes gallery, the EN/RU language toggle and the responsive navigation, deployed on Vercel. The Techinhouse concept and original design are by Bproject.",
    },
    {
      question: "Which systems does the site cover?",
      answer:
        "Seven: switches and control panels, lighting control, underfloor heating, home cinema, security and CCTV, water leak protection, and the electrical automation panel that ties them together.",
    },
    {
      question: "How does it stay fast with so much video?",
      answer:
        "Each section video loads only its metadata up front and shows a lightweight WebP poster until it plays. Videos are muted and play inline, so they autoplay on phones without taking over the screen.",
    },
    {
      question: "Is it accessible?",
      answer:
        "Detail views use the browser's native dialog element, so focus and the Esc key work as expected, and section navigation switches from smooth scrolling to instant jumps for visitors who prefer reduced motion.",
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
              <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                SMART HOME
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                Techinhouse – <br /> Smart House <br /> Systems
              </h1>
              <p className="text-xl text-gray-400 max-w-md mb-8">
                A cinematic website for a luxury smart-home brand, where lighting, climate, cinema and security come to life through full-screen video scenes.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/20 transition"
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
                Techinhouse is a smart living concept by Bproject. Website developed by Melbrok.
              </p>
            </div>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-800 border border-gray-800 hover:border-blue-500/40 transition"
              aria-label="Open the Techinhouse live site"
            >
              <img
                src="/techinhouse.jpg"
                alt="Techinhouse site: a smart living room with marble walls and ambient lighting under the Techinhouse wordmark"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md">
                techinhouse-melbrok.vercel.app <ArrowUpRight size={12} />
              </span>
            </a>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#111] p-6 rounded-2xl border border-gray-800 text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Smart Living, Shown Not Told</h2>
            <p className="text-xl text-gray-400">Every system presented as a scene you can step into</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Film size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Cinematic Video Scenes</h3>
              <p className="text-gray-400">A skippable intro film opens the site, and each system gets its own full-screen looping video, with lightweight posters while it loads.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <LayoutGrid size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Every System in Detail</h3>
              <p className="text-gray-400">Lighting, heating, cinema, security, leak protection and the electrical panel each open a detail panel that explains what they do in plain language.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sofa size={24} className="text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Lifestyle Scenes</h3>
              <p className="text-gray-400">Fireplace Evening, Home Cinema, Romantic Evening and Exclusive Cinema show the systems working together in real rooms.</p>
            </div>
          </div>
        </section>

        {/* SYSTEMS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Seven Connected Systems</h2>
            <p className="text-xl text-gray-400">One home, controlled from one place</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {systems.map((c, idx) => (
              <div key={c.title} className="bg-[#111] p-6 rounded-xl border border-gray-800 hover:border-blue-500/40 transition">
                <div className="text-blue-400 font-mono text-sm mb-3">{String(idx + 1).padStart(2, "0")}</div>
                <h3 className="text-lg font-bold mb-2">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SCENES */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Scenes for Every Evening</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {scenes.map((s) => (
              <div key={s.title} className="bg-gradient-to-br from-blue-900/20 to-[#111] p-8 rounded-2xl border border-gray-800">
                <h3 className="text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-gray-400 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* UNDER THE HOOD */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Under the Hood</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <PanelsTopLeft size={22} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Native Dialog Panels</h3>
              <p className="text-gray-400 text-sm">Details, showroom and contact views open in the browser's native dialog, with proper focus handling and Esc to close.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Languages size={22} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">English & Russian</h3>
              <p className="text-gray-400 text-sm">A language switcher in the header serves the site to English- and Russian-speaking clients.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Accessibility size={22} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Motion-Aware Navigation</h3>
              <p className="text-gray-400 text-sm">Section jumps scroll smoothly, and switch to instant for visitors who prefer reduced motion.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Code2 size={22} className="text-blue-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Next.js on Vercel</h3>
              <p className="text-gray-400 text-sm">Built with Next.js, React and Tailwind CSS, and deployed on Vercel for fast global delivery.</p>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="bg-[#1A1A1A] text-white px-4 py-2 rounded-full text-sm font-medium inline-block mb-4 border border-gray-800">
                Project Details
              </span>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight mt-2">
                Behind the Techinhouse Website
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
                        openFaqIndex === idx ? "bg-blue-500 text-white" : "bg-[#fff] text-black"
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
          <div className="bg-gradient-to-r from-blue-900/20 to-blue-800/10 border border-blue-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Want Your Product to Feel This Premium?</h2>
            <p className="text-xl text-gray-400 mb-8">We build cinematic websites that let customers experience a product before they buy it.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/20 transition"
              >
                Visit Live Site <ArrowUpRight size={18} />
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 border border-blue-500/30 text-blue-400 rounded-full font-semibold hover:bg-blue-500/10 transition"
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
