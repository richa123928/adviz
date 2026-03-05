import rajatImg from "../assets/rajatImg.jpeg"
import amanImg from "../assets/amanImg.jpeg"

function Founders() {
  return (
    <section className="bg-slate-900 text-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-3">
          Meet Our Founders
        </h2>

        <p className="text-gray-400 text-center mb-12">
          The minds behind Adviz driving digital growth and creative strategy
        </p>

        {/* Founders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Rajat */}
          <div className="bg-slate-800 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">

            <img
              src={rajatImg}
              alt="Rajat Yadav"
              className="w-36 h-36 mx-auto rounded-full object-cover mb-4 border-4 border-orange-500"
            />

            <h3 className="text-xl font-semibold text-orange-500">
              Rajat Yadav
            </h3>

            <p className="text-gray-400 mb-4">
              Founder & Digital Marketing Strategist
            </p>

            <p className="text-gray-300 text-sm leading-relaxed">
              Rajat leads Adviz with a vision to help brands grow using
              performance-driven advertising, creative campaigns and
              data-backed marketing strategies.
            </p>

          </div>

          {/* Aman */}
          <div className="bg-slate-800 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">

            <img
              src={amanImg}
              alt="Aman Yadav"
              className="w-36 h-36 mx-auto rounded-full object-cover mb-4 border-4 border-orange-500"
            />

            <h3 className="text-xl font-semibold text-orange-500">
              Aman Yadav
            </h3>

            <p className="text-gray-400 mb-4">
              Co-Founder & Creative Director
            </p>

            <p className="text-gray-300 text-sm leading-relaxed">
              Aman focuses on creative branding, content strategy and visual
              storytelling that helps businesses connect better with their
              audience.
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Founders
