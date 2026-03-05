function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-8 text-center">

      <h2 className="text-white text-xl font-bold mb-2">
        Adviz Digital Marketing
      </h2>

      <p>Email: advizdigitalworld@gmail.com</p>
      <p>Phone: +91 9368741576</p>

      <p className="mt-4 text-sm">
        © {new Date().getFullYear()} Adviz. All Rights Reserved.
      </p>

    </footer>
  )
}

export default Footer
