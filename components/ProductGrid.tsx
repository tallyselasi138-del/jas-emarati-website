"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";

import { products } from "../app/data/products";

const categories = [
  "All",
  ...new Set(products.map((product) => product.category)),
];

export default function ProductGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Search */}

      <div className="mb-12">
        <div className="relative max-w-2xl mx-auto">

          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
            size={22}
          />

          <input
            type="text"
            placeholder="Search products or brands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-gray-300 bg-white py-4 pl-14 pr-5 shadow-lg focus:border-yellow-400 focus:ring-4 focus:ring-yellow-200 outline-none transition"
          />

        </div>
      </div>

      {/* Categories */}

      <div className="flex flex-wrap justify-center gap-4 mb-12">

        {categories.map((item) => (

          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
              category === item
                ? "bg-yellow-400 text-black shadow-lg"
                : "bg-white border border-gray-200 hover:border-yellow-400 hover:bg-yellow-50"
            }`}
          >
            {item}
          </button>

        ))}

      </div>

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <div>

          <h2 className="text-3xl font-bold text-gray-900">
            Product Catalogue
          </h2>

          <p className="text-gray-500 mt-2">
            Browse our complete industrial product range.
          </p>

        </div>

        <span className="rounded-full bg-yellow-100 px-5 py-3 font-semibold text-yellow-700">
          {filteredProducts.length} Products
        </span>

      </div>

      {/* Products */}

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

        {filteredProducts.map((product) => (

          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group"
          >

            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-2xl">

              {/* Image */}

              <div className="relative bg-gray-50">

                <div className="absolute left-4 top-4 z-10 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                  Featured
                </div>

                <Image
                  src={product.images[0]}
                  alt={product.name}
                  width={500}
                  height={400}
                  className="h-64 w-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-6">

                <Image
                  src={product.logo}
                  alt={product.brand}
                  width={120}
                  height={50}
                  className="mb-4 h-10 w-auto object-contain"
                />

                <span className="w-fit rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold uppercase text-yellow-700">
                  {product.brand}
                </span>

                <h3 className="mt-4 text-xl font-bold text-gray-900 transition group-hover:text-yellow-500">
                  {product.name}
                </h3>

                <p className="mt-2 text-gray-500">
                  {product.category}
                </p>

                <div className="mt-5 flex items-center">

                  <span className="mr-2 h-2 w-2 rounded-full bg-green-500"></span>

                  <span className="text-sm font-semibold text-green-700">
                    {product.availability}
                  </span>

                </div>

                <div className="mt-auto pt-6">

                  <div className="flex items-center justify-center rounded-xl bg-black py-3 font-bold text-white transition-all duration-300 group-hover:bg-yellow-400 group-hover:text-black">

                    View Product

                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </Link>

        ))}

      </div>
    </>
  );
}