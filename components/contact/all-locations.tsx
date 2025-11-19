import { ArrowRight } from "lucide-react"

export default function AllLocations() {
  const locations = [
    {
      name: "World Trade Center",
      image: "/71-contacts-1.png",
      address: "World Trade Center, Giga Mall, Islamabad, Pakistan",
      hours: "Monday - Sunday, 9am – 7pm EST"
    },
    {
      name: "World Trade Center",
      image: "/71-contacts-2.png",
      address: "World Trade Center, Giga Mall, Islamabad, Pakistan",
      hours: "Monday - Sunday, 9am – 9pm EST"
    }
  ]

  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-black">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">All Locations</h2>
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        {locations.map((location) => (
          <div key={location.name} className="group">
            <div className="relative overflow-hidden rounded-2xl mb-6">
              <img 
                src={location.image} 
                alt={location.name}
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            
            <h3 className="text-2xl font-bold mb-4">{location.name}</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm font-semibold mb-2">Address:</p>
                <p className="text-sm text-gray-400">{location.address}</p>
              </div>
              <div>
                <p className="text-sm font-semibold mb-2">Open:</p>
                <p className="text-sm text-gray-400">{location.hours}</p>
              </div>
            </div>
            
            <button className="flex items-center gap-2 text-sm font-semibold hover:gap-3 transition-all">
              + Get Directions
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
