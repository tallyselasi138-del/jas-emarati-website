
import Image from "next/image";
import Link from "next/link";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import { brands } from "../data/brands";
import { products } from "../data/products";

export default function BrandsPage() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h1 className="text-5xl font-bold">
              Our Brands
            </h1>

            <p className="text-gray-600 mt-5 text-lg">
              We proudly supply products from internationally recognized manufacturers.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {brands.map((brand) => {

              const totalProducts = products.filter(
                (product) => product.brand === brand.name
              ).length;

              return (

                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="group"
                >

                  <div className="bg-white rounded-2xl shadow-lg p-8 h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                    <div className="flex justify-center mb-8">

                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        width={180}
                        height={80}
                        className="h-16 w-auto object-contain"
                      />

                    </div>

                    <h2 className="text-2xl font-bold text-center group-hover:text-yellow-500 transition">

                      {brand.name}

                    </h2>

                    <p className="text-gray-600 text-center mt-5 leading-7">

                      {brand.description}

                    </p>

                    <div className="mt-8 text-center">

                      <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">

                        {totalProducts} Products

                      </span>

                    </div>

                  </div>

                </Link>

              );
            })}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

