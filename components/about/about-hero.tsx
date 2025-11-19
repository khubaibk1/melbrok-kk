"use client"

export default function AboutHero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center px-6 md:px-12 lg:px-24 overflow-hidden pt-32">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/71-home-1-backgrounds.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-black/40 z-0" />
      
      <div className="relative z-10 text-center max-w-3xl">
        <p className="text-blue-400 text-sm font-semibold mb-4 tracking-wider">ABOUT US</p>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
          Why we are the<br />best
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          By combining innovation with technical expertise, we help businesses optimize performance, connect systems, and bring new ideas to life.
        </p>
      </div>
    </section>
  )
}
