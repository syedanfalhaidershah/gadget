export default function ContactPage() {
  return (
    <section className="max-w-lg mx-auto space-y-6 text-gray-300">
      <h2 className="text-3xl font-bold text-cyan-400">Contact Us</h2>
      <p>
        Need help or have a query? Get in touch with our support team today!
      </p>

      <form className="space-y-4 bg-gray-800 p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-cyan-500 p-2 rounded bg-gray-900 text-white"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-cyan-500 p-2 rounded bg-gray-900 text-white"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-cyan-500 p-2 rounded bg-gray-900 text-white"
        />
        <button
          type="submit"
          className="w-full bg-cyan-500 text-black font-bold p-2 rounded hover:bg-cyan-600"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
