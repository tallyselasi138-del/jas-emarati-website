import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center bg-black text-white">
      
      {/* LEFT CONTENT */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10">
        
        <div>
          <span className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold">
            UAE Stone & Industrial Supplier
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
            Premium Stone <span className="text-yellow-400">Tools & Industrial</span> Solutions
          </h1>

          <p className="mt-6 text-gray-300 max-w-lg">
            JAS Emarati supplies professional machinery, adhesives, abrasives,
            cutting tools, polishing products and industrial accessories across the UAE.
          </p>

          <div className="mt-8 flex gap-4">
            <a className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold">
              Explore Products
            </a>

            <a className="border border-white px-6 py-3 rounded-lg font-semibold">
              Contact Us
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-[500px]">
          <Image
            src="/images/hero-photo.png"
            alt="Hero Image"
            fill
            className="object-cover rounded-2xl"
            priority
          />
        </div>

      </div>
    </section>
  );
}