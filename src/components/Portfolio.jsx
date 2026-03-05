import { useState, useEffect } from "react"

function Portfolio() {

  const works = [
    {
      title: "Hospital Ad Film",
      category: "Healthcare",
      embed: "https://www.instagram.com/reel/DN993heEoIU/"
    },
    {
      title: "Restaurant Promotion",
      category: "Food & Beverage",
      embed: "https://www.instagram.com/reel/DTIQikwj_N9/"
    },
    {
      title: "Bakery & Sweets Informative Reel",
      category: "Food & Beverage",
      embed: "https://www.instagram.com/reel/DQ_kva3jMgH/"
    },
    {
      title: "Clothing Brand Campaign",
      category: "Fashion & Apparel",
      embed: "https://www.instagram.com/reel/DTvUQ-XkitA/"
    },
    {
      title: "Electronics Product Promotion",
      category: "Electronics & Gadgets",
      embed: "https://www.instagram.com/reel/DP8YP81kX0c/"
    },
    {
      title: "Scripted Branding Reel",
      category: "Branding",
      embed: "https://www.instagram.com/reel/DQ8gNwaEdog/"
    },
    {
      title: "Personal Branding Reel",
      category: "Branding",
      embed: "https://www.instagram.com/reel/DQwHiRfEUAa/"
    },
    {
      title: "Personal Branding Reel 2",
      category: "Branding",
      embed: "https://www.instagram.com/reel/DTkuDMEiVUm/"
    },
    {
      title: "Scripted Branding Reel 2",
      category: "Branding",
      embed: "https://www.instagram.com/reel/DRU8R_cEzBx/"
    }
  ]

  const categories = [
    "All",
    "Healthcare",
    "Food & Beverage",
    "Fashion & Apparel",
    "Electronics & Gadgets",
    "Branding"
  ]

  const [activeCategory, setActiveCategory] = useState("All")
  const [filteredWorks, setFilteredWorks] = useState(works)

  // Industry section click sync
  useEffect(() => {
    const handleFilter = (e) => {
      setActiveCategory(e.detail)
    }

    window.addEventListener("filterCategory", handleFilter)

    return () => {
      window.removeEventListener("filterCategory", handleFilter)
    }
  }, [])

  // Filter logic
  useEffect(() => {

    if (activeCategory === "All") {
      setFilteredWorks(works)
    } else {
      setFilteredWorks(
        works.filter(item => item.category === activeCategory)
      )
    }

  }, [activeCategory])

  return (
    <section id="portfolio" className="bg-slate-800 text-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold text-center mb-3">
          Our Work
        </h2>

        <p className="text-gray-400 text-center mb-8">
          Real campaigns delivered by Adviz
        </p>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">

          {categories.map((cat, index) => (

            <button
              key={index}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium transition
              ${
                activeCategory === cat
                  ? "bg-orange-500 text-black shadow-lg"
                  : "bg-slate-700 hover:bg-slate-600"
              }`}
            >
              {cat}
            </button>

          ))}

        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {filteredWorks.map((item, index) => (

            <div
              key={index}
              className="bg-slate-900 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >

              <iframe
                src={`${item.embed}embed/`}
                className="w-full h-[420px]"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              ></iframe>

              <div className="p-4">

                <span className="inline-block bg-orange-500 text-black text-xs px-3 py-1 rounded-full mb-2">
                  {item.category}
                </span>

                <h3 className="font-semibold">
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Portfolio
