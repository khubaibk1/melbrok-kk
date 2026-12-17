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
  Palette,
  Rotate3d,
  Calculator,
  Layers,
  Zap,
  Printer,
  Code2,
} from "lucide-react";

const LIVE_URL = "https://porche-melbrok.vercel.app/";

export default function CarConfiguratorProjectPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const stats = [
    { value: "7", label: "Metallic paints" },
    { value: "4", label: "Wheel designs" },
    { value: "6", label: "Camera views" },
    { value: "Live", label: "Price & monthly payment" },
  ];

  const paints = [
    { name: "Jet Black", hex: "#090909" },
    { name: "GT Silver", hex: "#c9c9ca" },
    { name: "Gentian Blue", hex: "#071b4c" },
    { name: "Carmine Red", hex: "#ac1337" },
    { name: "Aventurine Green", hex: "#3a3c34" },
    { name: "Carrara White", hex: "#f0f0ef" },
    { name: "Racing Yellow", hex: "#f8d946" },
  ];

  const wheels = ["RS Spyder", "Carrera Classic", "Carrera S", "Carrera"];
  const views = ["Front", "Rear", "Side", "From above", "Cockpit", "Interior"];

  const faqs = [
    {
      question: "What is this project?",
      answer:
        "A single-page car configurator concept for the 911 Carrera 4S. Visitors choose a metallic paint and a wheel design, see the car update from six angles, and get a live total price and monthly payment, with a quote summary they can print or save as a PDF.",
    },
    {
      question: "Is this an official Porsche website?",
      answer:
        "No. It's an unofficial portfolio concept built by Melbrok to show how a premium product configurator can work. It is not affiliated with or endorsed by Porsche AG, and the prices shown are illustrative.",
    },
    {
      question: "How does the paint change so quickly?",
      answer:
        "The car photos are recoloured right in the browser: each view is drawn to a canvas and the body panels are tinted pixel by pixel to the chosen paint, so there's no need for a separate photo of every colour and wheel combination.",
    },
    {
      question: "Does it work on phones?",
      answer:
        "Yes. Swipe or scroll to move between the six views, and the colour, wheel and price panels stack for smaller screens.",
    },
    {
      question: "Can this be built for other products?",
      answer:
        "Yes. The same pattern (live visual preview, option pickers and running price) works for any product with choices: vehicles, furniture, bikes, kitchens or custom hardware.",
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
              <span className="bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                CAR CONFIGURATOR
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mt-6 mb-6 leading-tight">
                911 Carrera 4S – <br /> Car <br /> Configurator
              </h1>
              <p className="text-xl text-gray-400 max-w-md mb-8">
                A premium car configurator concept: pick a paint and wheels, see the car update instantly from six angles, and watch the price and monthly payment change with every choice.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={LIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-red-500/20 transition"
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
              <p className="text-xs text-gray-500 mt-6 max-w-md">
                Unofficial portfolio concept built by Melbrok. Not affiliated with or endorsed by Porsche AG; names and marks belong to their owners.
              </p>
            </div>
            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden bg-gray-800 border border-gray-800 hover:border-red-500/40 transition"
              aria-label="Open the car configurator live site"
            >
              <img
                src="/porsche-911.jpg"
                alt="Car configurator: a yellow 911 Carrera 4S with paint swatches, wheel options and a live total price"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md">
                porche-melbrok.vercel.app <ArrowUpRight size={12} />
              </span>
            </a>
          </div>
        </section>

        {/* STATS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="bg-[#111] p-6 rounded-2xl border border-gray-800 text-center">
                <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Build It, See It, Price It</h2>
            <p className="text-xl text-gray-400">Every choice shows up on the car and in the price at once</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette size={24} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Instant Paint & Wheels</h3>
              <p className="text-gray-400">Choose from seven metallic paints and four wheel designs, and the car updates on screen the moment you click.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Rotate3d size={24} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Six Views, One Scroll</h3>
              <p className="text-gray-400">Scroll or swipe through front, rear, side, top-down, cockpit and interior views of your configuration.</p>
            </div>

            <div className="bg-[#111] p-8 rounded-2xl border border-gray-800 text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calculator size={24} className="text-red-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Live Price & Quote</h3>
              <p className="text-gray-400">The total price and monthly payment update with every option, and the quote summary can be printed or saved as a PDF.</p>
            </div>
          </div>
        </section>

        {/* OPTIONS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">The Options</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-[#111] p-6 rounded-2xl border border-gray-800">
              <h3 className="text-lg font-bold mb-5">Metallic Paints</h3>
              <ul className="space-y-3">
                {paints.map((p) => (
                  <li key={p.name} className="flex items-center gap-3 text-gray-300 text-sm">
                    <span className="w-6 h-6 rounded-full border border-white/20 shrink-0" style={{ background: p.hex }} />
                    {p.name}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111] p-6 rounded-2xl border border-gray-800">
              <h3 className="text-lg font-bold mb-5">Wheel Designs</h3>
              <ul className="space-y-3">
                {wheels.map((w, i) => (
                  <li key={w} className="flex items-center gap-3 text-gray-300 text-sm">
                    <span className="text-red-500 font-mono text-xs w-6">{String(i + 1).padStart(2, "0")}</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111] p-6 rounded-2xl border border-gray-800">
              <h3 className="text-lg font-bold mb-5">Camera Views</h3>
              <ul className="space-y-3">
                {views.map((v, i) => (
                  <li key={v} className="flex items-center gap-3 text-gray-300 text-sm">
                    <span className="text-red-500 font-mono text-xs w-6">{String(i + 1).padStart(2, "0")}</span>
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* UNDER THE HOOD */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Under the Hood</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Layers size={22} className="text-red-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">In-Browser Recolouring</h3>
              <p className="text-gray-400 text-sm">Each view is drawn to a canvas and the body panels are tinted pixel by pixel, so one photo per angle covers every paint.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Zap size={22} className="text-red-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Preloaded Views</h3>
              <p className="text-gray-400 text-sm">Images are preloaded and decoded once, then reused, so switching views and options feels instant.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Printer size={22} className="text-red-400 mb-4" />
              <h3 className="text-lg font-bold mb-3">Print-Ready Quote</h3>
              <p className="text-gray-400 text-sm">The quote summary lists the chosen paint, wheels, total and monthly payment, ready to print or save as a PDF.</p>
            </div>

            <div className="bg-[#111] p-6 rounded-xl border border-gray-800">
              <Code2 size={22} className="text-red-400 mb-4" />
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
                Behind the Configurator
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
                        openFaqIndex === idx ? "bg-red-600 text-white" : "bg-[#fff] text-black"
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
          <div className="bg-gradient-to-r from-red-900/20 to-red-800/10 border border-red-500/30 rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Need a Configurator for Your Product?</h2>
            <p className="text-xl text-gray-400 mb-8">Let customers build, see and price your product in real time.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-red-500/20 transition"
              >
                Visit Live Site <ArrowUpRight size={18} />
              </a>
              <Link
                href="/contact"
                className="px-8 py-4 border border-red-500/30 text-red-400 rounded-full font-semibold hover:bg-red-500/10 transition"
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
