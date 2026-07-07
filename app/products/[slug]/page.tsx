import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ProductGallery from "../../../components/ProductGallery";

import { products } from "../../data/products";

/* =========================
   🔍 SEO (IMPORTANT PART)
========================= */

export async function generateMetadata({ params }: any) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    return {
      title: "Product Not Found | JAS Emarati",
      description: "This product does not exist in our catalogue.",
    };
  }

  return {
    title: `${product.name} | JAS Emarati`,
    description: product.description?.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description?.slice(0, 160),
      images: product.images?.[0] ? [product.images[0]] : [],
    },
  };
}

/* =========================
   PAGE COMPONENT
========================= */

type PageProps = {
  params: {
    slug: string;
  };
};

export default function ProductPage({ params }: PageProps) {
  const product = products.find((item) => item.slug === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product.category &&
        item.id !== product.id
    )
    .slice(0, 4);

  return (
    <>
      <Navbar />

      <section className="bg-gray-100 py-20 min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          {/* PRODUCT LAYOUT */}
          <div className="grid lg:grid-cols-2 gap-14 items-start">

            {/* Gallery */}
            <ProductGallery
              images={product.images}
              name={product.name}
            />

            {/* Details */}
            <div>

              <Image
                src={product.logo}
                alt={product.brand}
                width={150}
                height={60}
                className="h-12 w-auto mb-6"
              />

              {/* Badges */}
              <div className="flex gap-3 flex-wrap">
                <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-bold">
                  {product.category}
                </span>

                <span className="bg-black text-white px-4 py-2 rounded-full text-sm font-bold">
                  {product.brand}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl font-bold mt-6">
                {product.name}
              </h1>

              {/* Description */}
              <p className="text-gray-600 mt-6 text-lg leading-8">
                {product.description}
              </p>

              {/* Availability */}
              <div className="mt-6 flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
                <span className="text-green-600 font-semibold">
                  {product.availability}
                </span>
              </div>

              {/* Applications */}
              <div className="mt-10 bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-lg mb-4">
                  Applications
                </h3>

                <ul className="space-y-2 text-gray-600">
                  {product.applications.map((app: string) => (
                    <li key={app}>• {app}</li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              <div className="mt-6 bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-lg mb-4">
                  Features
                </h3>

                <ul className="space-y-2 text-gray-600">
                  {product.features.map((feature: string) => (
                    <li key={feature}>✓ {feature}</li>
                  ))}
                </ul>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/971586497018?text=${encodeURIComponent(
                  `Hello, I’m interested in ${product.name}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-10 bg-yellow-400 hover:bg-black hover:text-white transition px-8 py-4 rounded-xl font-bold"
              >
                Request Quote
              </a>

            </div>
          </div>

          {/* RELATED PRODUCTS */}
          <div className="mt-24">

            <h2 className="text-3xl font-bold mb-10">
              Related Products
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {relatedProducts.map((related) => (

                <Link
                  key={related.id}
                  href={`/products/${related.slug}`}
                  className="group"
                >

                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition">

                    <Image
                      src={related.images[0]}
                      alt={related.name}
                      width={500}
                      height={400}
                      className="w-full h-52 object-contain p-6 group-hover:scale-110 transition"
                    />

                    <div className="p-6">

                      <h3 className="font-bold text-lg group-hover:text-yellow-500 transition">
                        {related.name}
                      </h3>

                      <p className="text-gray-500 mt-2">
                        {related.category}
                      </p>

                    </div>

                  </div>

                </Link>

              ))}

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}