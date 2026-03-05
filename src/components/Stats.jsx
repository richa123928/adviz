import { useEffect, useState } from "react"

function StatCard({ number, label }) {

  const [count, setCount] = useState(0)

  useEffect(() => {

    let start = 0
    const end = number
    const duration = 1500
    const stepTime = Math.abs(Math.floor(duration / end))

    const timer = setInterval(() => {
      start += 1
      setCount(start)

      if (start === end) {
        clearInterval(timer)
      }
    }, stepTime)

    return () => clearInterval(timer)

  }, [number])

  return (
    <div className="bg-slate-800 p-6 rounded-xl text-center shadow-lg hover:scale-105 transition">

      <h3 className="text-3xl font-bold text-orange-500">
        {count}+
      </h3>

      <p className="text-gray-300 mt-2">
        {label}
      </p>

    </div>
  )
}

function Stats() {

  return (
    <section className="bg-slate-900 text-white py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <StatCard number={120} label="Campaigns Completed" />
          <StatCard number={50} label="Happy Clients" />
          <StatCard number={8} label="Industries Served" />
          <StatCard number={3} label="Years Experience" />

        </div>

      </div>

    </section>
  )
}

export default Stats
