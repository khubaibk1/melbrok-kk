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
                World Trade Center Islamabad,<br />
                4th floor, office A51
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-2">Open:</h3>
              <p className="text-gray-400">
                Monday - Sunday,<br />
                24/7
              </p>
            </div>
          </div>
        </div>
        
        <div className="relative h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.230267890474!2d73.09283931521088!3d33.71116098070234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0xf4f3e8e5c873c7e3!2sWorld%20Trade%20Center%20Islamabad!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl"
          />
        </div>
      </div>
    </section>
  )
}
