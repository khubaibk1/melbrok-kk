export default function ContactInfo() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Contact<br />Information
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            We're here to walk alongside you on your wellness journey. Whether you have questions about our services, want to book an appointment, or simply need guidance, our team is ready to help.
          </p>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-white font-semibold mb-2">Address:</h3>
              <p className="text-gray-400">
                World Trade Center<br />
                Giga Mall, Islamabad<br />
                Pakistan
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-2">Open:</h3>
              <p className="text-gray-400">
                Monday - Sunday,<br />
                9am – 10pm EST

              </p>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <img 
            src="/google-map-placeholder-shortcode-bw.png" 
            alt="Map" 
            className="w-full rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm p-4 rounded-lg text-center">
            <p className="text-sm text-gray-300">
              This is a placeholder map for demonstration purposes.<br />
              To display a real Google Map, use the Google Map Shortcode
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
