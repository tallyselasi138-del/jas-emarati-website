import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductGrid from "../../components/ProductGrid";

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black text-white">

        {/* Decorative glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(234,179,8,0.18),transparent_50%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">

          {/* Badge */}
          <span className="inline-block rounded-full bg-yellow-400/20 border border-yellow-400/30 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-yellow-300">
            Product Catalogue
          </span>

          {/* Title (MOBILE OPTIMIZED) */}
          <h1 className="mt-6 sm:mt-8 text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            Industrial Products
            <span className="block text-yellow-400">
              Built for Professionals
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 sm:mt-8 max-w-3xl mx-auto text-base sm:text-lg leading-7 sm:leading-8 text-gray-300 px-2 sm:px-0">
            Discover our complete range of premium machinery, diamond tools,
            abrasives, industrial adhesives and fabrication accessories trusted
            by professionals throughout the UAE.
          </p>

        </div>
      </section>

      {/* CATALOG SECTION */}

      <section className="bg-gray-100 py-16 sm:py-20 min-h-screen">

        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <ProductGrid />

        </div>

      </section>

      <Footer />
    </>
  );
}