import Image from "next/image";
import Link from "next/link";
import { brands } from "../app/data/brands";

export default function Brands() {
  return (
    <section id="brands" className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-yellow-500 font-bold uppercase tracking-widest">
            Global Manufacturers
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Trusted Brands We Supply
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            We proudly supply products from internationally recognized
            manufacturers known for innovation, reliability and
            professional performance.
          </p>

        </div>

        {/* Logos */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

          {brands.map((brand) => (

            <Link
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group"
            >

              <div className="bg-white border border-gray-200 rounded-3xl h-44 flex items-center justify-center shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

                <div className="relative w-40 h-20">

                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    fill
                    className="object-contain group-hover:scale-110 transition duration-300"
                  />

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* Bottom CTA */}

        <div className="text-center mt-16">

          <Link
            href="/brands"
            className="inline-block bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-yellow-500 hover:text-black transition duration-300"
          >
            Explore All Brands
          </Link>

        </div>

      </div>

    </section>
  );
}