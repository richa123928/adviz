function Industries() {

  const industries = [
    "Healthcare",
    "Fashion & Apparel",
    "Retail",
    "Food & Beverage",
    "Electronics & Gadgets",
    "Security & CCTV",
    "Hospitality",
    "Beauty & Wellness",
    "Fitness & Gym"
  ]

  return (
    <section
      id="industries"
      className="bg-slate-900 text-white py-20 px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-center mb-3">
          Industries We Serve
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12">
          Adviz helps businesses across multiple industries grow digitally
          through strategic advertising, branding and performance marketing.
        </p>

        {/* Industry Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {industries.map((item, index) => (

            <div
              key={index}
              className="
                bg-slate-800
                p-6
                rounded-xl
                text-center
                shadow-md
                hover:bg-orange-500
                hover:text-black
                hover:scale-105
                transition
                duration-300
                cursor-default
              "
            >

              <h3 className="font-semibold text-lg">
                {item}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Industries

