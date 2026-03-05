function Process() {
  return (
    <section className="bg-slate-800 text-white py-20 px-8">

      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            How <span className="text-orange-500">Adviz</span> Works
          </h2>

          <p className="text-gray-400 mt-2">
            Our simple and effective advertising process
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">01</h3>
            <p className="font-semibold">Strategy Planning</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">02</h3>
            <p className="font-semibold">Ad Creation</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">03</h3>
            <p className="font-semibold">Campaign Launch</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl text-center hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-2">04</h3>
            <p className="font-semibold">Optimization & Growth</p>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Process
