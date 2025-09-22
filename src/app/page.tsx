import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-cyan-400">
          Welcome to GadgetHub
        </h2>
        <p className="text-lg text-gray-400">
          Discover the latest electronics, smart gadgets, and accessories.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Gadgets"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-cyan-500"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-gray-800 p-6 rounded-xl shadow hover:bg-gray-700">
          <h3 className="text-xl font-semibold text-cyan-400">Smartphones</h3>
          <p className="mt-2 text-gray-300">Latest mobile devices at best deals.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow hover:bg-gray-700">
          <h3 className="text-xl font-semibold text-cyan-400">Laptops</h3>
          <p className="mt-2 text-gray-300">Performance laptops for work & gaming.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow hover:bg-gray-700">
          <h3 className="text-xl font-semibold text-cyan-400">Wearables</h3>
          <p className="mt-2 text-gray-300">Smartwatches & fitness trackers.</p>
        </div>
      </div>
    </section>
  );
}
