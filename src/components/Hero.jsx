import heroImage from "../assets/hero.jpg"

function Hero() {
  return (
    <section id="home" className="bg-slate-900 text-white py-20 px-8">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Content */}
        <div className="space-y-6">

          {/* Badge */}
          <p className="text-orange-400 font-semibold">
             Digital Marketing & Website Agency
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Scale Your Business With
            <span className="text-orange-500">
              {" "}Smart Marketing & Website Solutions
            </span>
          </h1>

          <p className="text-gray-300">
            Adviz helps businesses grow using high-performing social media advertising
            and modern websites that convert visitors into real customers.
          </p>

          <div className="flex gap-4 flex-wrap">

            <a href="tel:+919368741576">
              <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold shadow-lg">
                Get Free Marketing & Website Consultation
              </button>
            </a>

            <a href="#contact">
              <button className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-black">
                Contact Us
              </button>
            </a>

          </div>

        </div>

        {/* Right Section */}
        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Adviz Marketing Agency"
            className="w-80 rounded-xl shadow-lg"
          />
        </div>

      </div>

    </section>
  )
}

export default Hero

