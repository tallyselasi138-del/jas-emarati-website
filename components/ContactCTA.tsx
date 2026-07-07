import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="py-24 bg-black">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <span className="text-yellow-400 uppercase tracking-widest font-semibold">
          Get Started
        </span>

        <h2 className="text-5xl font-bold text-white mt-4">
          Looking for Professional Stone Tools?
        </h2>

        <p className="text-gray-300 text-lg leading-8 mt-6 max-w-3xl mx-auto">
          Whether you need cutting tools, polishing systems,
          industrial adhesives or fabrication accessories,
          our team is ready to help you choose the right solution.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

          <Link
            href="/products"
            className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
          >
            Browse Products
          </Link>

          <a
            href="https://wa.me/971586497018"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-black transition"
          >
            Chat on WhatsApp
          </a>

        </div>

      </div>

    </section>
  );
}