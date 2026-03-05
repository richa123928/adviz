import emailjs from "emailjs-com"

function Contact() {

  const sendEmail = (e) => {
    e.preventDefault()

    emailjs.sendForm(
      "service_k3f2t57",
      "template_9vqmjgo",
      e.target,
      "gdj2jqShedkGB458d"
    )
    .then(() => {
      alert("Message sent successfully 🚀")
      e.target.reset()
    })
    .catch((error) => {
      console.log(error)
      alert("Something went wrong ❌")
    })
  }

  return (
    <section id="contact" className="bg-slate-900 text-white py-20 px-8">


      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-3xl font-bold mb-4">
          Ready To <span className="text-orange-500">Grow Your Business</span>?
        </h2>

        <p className="text-gray-300 mb-8">
          Contact Adviz today and start scaling your business with smart advertising.
        </p>

        <div className="bg-slate-800 p-8 rounded-xl">

          <form onSubmit={sendEmail} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-3 rounded bg-slate-900 text-white outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-3 rounded bg-slate-900 text-white outline-none"
            />

            <textarea
              rows="4"
              name="message"
              placeholder="Your Message"
              required
              className="w-full p-3 rounded bg-slate-900 text-white outline-none"
            ></textarea>

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold w-full"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default Contact

