function Services() {

  const services = [
    {
      title: "Social Media Advertising",
      desc: "High-performing Facebook, Instagram & Google ads that generate real leads and sales."
    },
    {
      title: "Website Design & Development",
      desc: "Fast, mobile-friendly and SEO optimized websites that convert visitors into customers."
    },
    {
      title: "Performance Marketing",
      desc: "Data-driven campaigns focused on ROI, conversions and business growth."
    },
    {
      title: "Content Creation & Reels",
      desc: "Engaging social media content and reels that increase reach and brand awareness."
    },
    {
      title: "Branding & Creatives",
      desc: "Professional designs, posters, thumbnails and ad creatives for strong brand identity."
    },
    {
      title: "Lead Generation",
      desc: "Targeted strategies to capture quality leads and boost customer acquisition."
    }
  ]

  return (
    <section id="services" className="bg-slate-800 text-white py-20 px-8">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-4">
          Our Services
        </h2>

        <p className="text-gray-400 text-center mb-10">
          Complete digital solutions to grow your business online
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {services.map((service, index) => (

            <div
              key={index}
              className="bg-slate-900 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300"
            >

              <h3 className="text-xl font-semibold text-orange-400 mb-2">
                {service.title}
              </h3>

              <p className="text-gray-300 text-sm">
                {service.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Services
