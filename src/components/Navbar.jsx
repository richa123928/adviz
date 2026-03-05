import { useState } from "react"

function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-slate-900 text-white px-8 py-4 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-2xl font-extrabold">
          <span className="text-white">Ad</span>
          <span className="text-orange-500">viz</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center">

          <a href="#home">
            <li className="hover:text-orange-400 cursor-pointer">Home</li>
          </a>

          <a href="#services">
            <li className="hover:text-orange-400 cursor-pointer">Services</li>
          </a>

          <a href="#industries">
            <li className="hover:text-orange-400 cursor-pointer">Industries</li>
          </a>

          <a href="#portfolio">
            <li className="hover:text-orange-400 cursor-pointer">Our Work</li>
          </a>

          <a href="#contact">
            <li className="hover:text-orange-400 cursor-pointer">Contact</li>
          </a>

          <a href="#contact">
            <button className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg font-semibold">
              Get Quote
            </button>
          </a>

        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-slate-800 p-4 rounded-lg space-y-3">

          <a href="#home" onClick={() => setIsOpen(false)}>
            <p className="hover:text-orange-400 cursor-pointer">Home</p>
          </a>

          <a href="#services" onClick={() => setIsOpen(false)}>
            <p className="hover:text-orange-400 cursor-pointer">Services</p>
          </a>

          <a href="#industries" onClick={() => setIsOpen(false)}>
            <p className="hover:text-orange-400 cursor-pointer">Industries</p>
          </a>

          <a href="#portfolio" onClick={() => setIsOpen(false)}>
            <p className="hover:text-orange-400 cursor-pointer">Our Work</p>
          </a>

          <a href="#contact" onClick={() => setIsOpen(false)}>
            <p className="hover:text-orange-400 cursor-pointer">Contact</p>
          </a>

          <a href="#contact" onClick={() => setIsOpen(false)}>
            <button className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-lg font-semibold w-full">
              Get Quote
            </button>
          </a>

        </div>
      )}

    </nav>
  )
}

export default Navbar
