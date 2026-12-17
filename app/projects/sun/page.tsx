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
  MousePointer2,
  Gauge,
  Layers,
  Monitor,
  Smartphone,
  Code2,
} from "lucide-react";

const LIVE_URL = "https://solar-melbrok.vercel.app/";

export default function SunProjectPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const stats = [
    { value: "12", label: "Solar petals" },
    { value: "2-axis", label: "Sun tracking" },
    { value: "8", label: "Story chapters" },
    { value: "30s", label: "Scroll-scrubbed film" },
  ];

  const chapters = [
    { title: "First light", text: "A 12-petal solar flower that follows the sun." },
    { title: "Assembly", text: "Twelve petals come together around the hub." },
    { title: "Tracking", text: "The cursor takes the sun’s place: move it, and the flower turns to follow." },
    { title: "Follows the sun", text: "SUN turns to the sun on two axes." },
    { title: "Light to energy", text: "Light becomes current and runs from the tip of every petal to the hub." },
    { title: "Power home", text: "The energy goes into the house: the lamps along the path, the porch, the windows floor by floor." },
    { title: "Night", text: "At night SUN lies face to the sky and waits for the morning." },
    { title: "Mark", text: "Power your home with your own sun." },
  ];

  const faqs = [
    {
      question: "What is SUN?",
      answer:
        "SUN® is a concept for a residential solar flower: twelve solar petals on a two-axis tracker that open at first light, follow the sun across the sky, send the energy into the home, and lie face to the sky at night. The website tells that story as one interactive film.",
    },
    {
      question: "What did Melbrok build?",
      answer:
        "The interactive web experience: the scroll- and touch-driven film player, the canvas frame renderer, the chapter system, the live telemetry HUD and counters, the cursor interaction and the responsive layout, deployed on Vercel. The SUN concept and its original design and motion are by Fantik Studio.",
    },
    {
      question: "How does scrubbing stay smooth?",
      answer:
        "Instead of seeking the video element directly, frames are drawn to a canvas using requestVideoFrameCallback, with nearby frames prefetched and cached. Scrolling backwards and forwards stays fluid, with momentum, rather than stuttering on every seek.",
    },
    {
      question: "Does it work on phones and wide screens?",
      answer:
        "Yes. On touch devices you swipe to scrub through the story and the film plays inline. On ultra-wide monitors the frame is recomposed so the scene fills the screen without stretching the product.",
    },
    {
      question: "Can visitors pre-order?",
      answer:
        "No. It's a portfolio demo: the Pre-order button opens a contact panel for the design studio instead of a checkout.",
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
              <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                INTERACTIVE WEB
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                SUN – <br /> Solar Flower <br /> Experience
              </h1>
              <p className="text-xl text-gray-400 max-w-md mb-8">
                A cinematic, scroll-driven product site for a 12-petal solar flower that follows the sun on two axes and powers a home, from first light to nightfall.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-black rounded-full font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition"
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
                SUN® is a concept by Fantik Studio. Interactive web experience developed by Melbrok.
              </p>
            </div>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-800 border border-gray-800 hover:border-amber-500/40 transition"
              aria-label="Open the SUN live site"
            >
              <img
                src="/sun-solar.jpg"
                alt="SUN solar flower site: the flower turning toward the sun beside a house, with live efficiency readout"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md">
                solar-melbrok.vercel.app <ArrowUpRight size={12} />
              </span>
            </a>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#111] p-6 rounded-2xl border border-gray-800 text-center">
                <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">A Product Story You Control</h2>
            <p className="text-xl text-gray-400">One continuous film, driven by scroll, touch and cursor</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Film size={24} className="text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Scroll-Driven Storytelling</h3>
              <p className="text-gray-400">Scroll, swipe or trackpad scrubs a 30-second film with natural momentum, so visitors move through the product story at their own pace.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <MousePointer2 size={24} className="text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">The Cursor Becomes the Sun</h3>
              <p className="text-gray-400">In the Tracking chapter the pointer takes the sun’s place. Move it and the light follows, and the flower turns to track it.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gauge size={24} className="text-amber-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Live Telemetry HUD</h3>
              <p className="text-gray-400">Time of day, sun altitude and battery charge update with every frame, alongside counters for petals in place, 94% efficiency and petals lit.</p>
            </div>
          </div>
        </section>

        {/* CHAPTERS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The Story in Eight Chapters</h2>
            <p className="text-xl text-gray-400">From sunrise to night, in one continuous scroll</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {chapters.map((c, idx) => (
              <div key={c.title} className="bg-[#111] p-6 rounded-xl border border-gray-800 hover:border-amber-500/40 transition">
                <div className="text-amber-400 font-mono text-sm mb-3">{String(idx).padStart(2, "0")}</div>
                <h3 className="text-lg font-bold mb-2">{c.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{c.text}</p>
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
              <Layers size={22} className="text-amber-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Frame-Accurate Canvas Renderer</h3>
              <p className="text-gray-400 text-sm">Video frames are drawn to a canvas via requestVideoFrameCallback, with nearby frames prefetched and cached for smooth scrubbing in both directions.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Monitor size={22} className="text-amber-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Ultra-Wide Layouts</h3>
              <p className="text-gray-400 text-sm">On wide screens the frame is recomposed slice by slice, so the scene fills the display without stretching the product.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Smartphone size={22} className="text-amber-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Touch, Sound & Replay</h3>
              <p className="text-gray-400 text-sm">Swipe to scrub on mobile, an optional soundtrack with a mute toggle, chapter navigation dots and one-tap replay.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Code2 size={22} className="text-amber-400 mb-4" />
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
                Behind the SUN Experience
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
                        openFaqIndex === idx ? "bg-amber-500 text-black" : "bg-[#fff] text-black"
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
          <div className="bg-gradient-to-r from-amber-900/20 to-amber-800/10 border border-amber-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Want a Launch People Remember?</h2>
            <p className="text-xl text-gray-400 mb-8">We build interactive, story-driven websites that turn a product into an experience.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 to-amber-500 text-black rounded-full font-semibold hover:shadow-lg hover:shadow-amber-500/20 transition"
              >
                Visit Live Site <ArrowUpRight size={18} />
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 border border-amber-500/30 text-amber-400 rounded-full font-semibold hover:bg-amber-500/10 transition"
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
