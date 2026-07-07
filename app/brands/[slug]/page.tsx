
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";

import { brands } from "../../data/brands";
import { products } from "../../data/products";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params;

  const brand = brands.find((item) => item.slug === slug);

  if (!brand) {
    notFound();
  }

  const brandProducts = products.filter(
    (product) => product.brand === brand.name
  );

  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">

        <div className="max-w-7xl mx-auto px-6">

          {/* Brand Header */}

          <div className="bg-white rounded-3xl shadow-lg p-10 mb-16">

            <div className="flex flex-col md:flex-row items-center gap-8">

              <Image
                src={brand.logo}
                alt={brand.name}
                width={220}
                height={120}
                className="h-24 w-auto object-contain"
              />

              <div>

                <h1 className="text-5xl font-bold">
                  {brand.name}
                </h1>

                <p className="text-gray-600 mt-5 text-lg leading-8">
                  {brand.description}
                </p>

                <div className="mt-6">

                  <span className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full font-semibold">

                    {brandProducts.length} Products

                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* Products */}

          <h2 className="text-3xl font-bold mb-10">

            Products

          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {brandProducts.map((product) => (

              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group"
              >

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 h-full">

                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    width={500}
                    height={400}
                    className="w-full h-56 object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="p-6">

                    <h3 className="text-xl font-bold group-hover:text-yellow-500 transition">

                      {product.name}

                    </h3>

                    <p className="text-gray-500 mt-2">

                      {product.category}

                    </p>

                    <div className="mt-6">

                      <span className="inline-block bg-yellow-400 px-5 py-3 rounded-lg font-bold">

                        View Product

                      </span>

                    </div>

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

