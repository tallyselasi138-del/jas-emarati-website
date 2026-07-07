import Image from "next/image";
import Link from "next/link";
import { products } from "../app/data/products";

export default function FeaturedProducts() {
  const featured = products.slice(0, 8);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-yellow-500 font-bold uppercase tracking-widest">
            Featured Collection
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Our Featured Products
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Explore our best-selling machinery, diamond tools,
            abrasives, polishing systems and industrial accessories
            trusted by professionals throughout the UAE.
          </p>

        </div>

        {/* Products */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {featured.map((product) => (

            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Image */}

              <div className="relative h-60 bg-gray-100 overflow-hidden">

                <Image
                  src={product.images?.[0]}
                  alt={product.name}
                  fill
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute top-4 left-4">
                  <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                    Featured
                  </span>
                </div>

              </div>

              {/* Content */}

              <div className="p-6">

                <p className="text-sm font-semibold text-yellow-500 uppercase">
                  {product.brand}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-900 group-hover:text-yellow-500 transition">
                  {product.name}
                </h3>

                <p className="mt-3 text-gray-500 text-sm">
                  {product.category}
                </p>

                <div className="mt-6 flex items-center justify-between">

                  <span className="text-green-600 font-semibold">
                    ✓ In Stock
                  </span>

                  <span className="text-black font-semibold group-hover:text-yellow-500 transition">
                    View →
                  </span>

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* Button */}

        <div className="text-center mt-16">

          <Link
            href="/products"
            className="inline-block bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-yellow-500 hover:text-black transition duration-300"
          >
            View Complete Catalogue
          </Link>

        </div>

      </div>
    </section>
  );
}