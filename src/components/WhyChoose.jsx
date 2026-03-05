function WhyChoose() {
  return (
    <section id="about" className="bg-slate-900 text-white py-20 px-8">


      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Why Choose <span className="text-orange-500">Adviz</span>?
          </h2>

          <p className="text-gray-300 mb-6">
            We focus on delivering real business growth using data-driven
            social media marketing strategies.
          </p>

          <ul className="space-y-3 text-gray-300">

            <li>✔ Experienced Marketing Team</li>
            <li>✔ Affordable Pricing Plans</li>
            <li>✔ High ROI Campaigns</li>
            <li>✔ 24/7 Client Support</li>

          </ul>
        </div>

        {/* Right Side Box */}
        <div className="bg-slate-800 p-8 rounded-xl text-center">
          <h3 className="text-2xl font-semibold mb-3">
            500+ Campaigns Managed
          </h3>

          <p className="text-gray-400">
            Helping brands grow through smart advertising strategies.
          </p>
        </div>

      </div>

    </section>
  )
}

export default WhyChoose
