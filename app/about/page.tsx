
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="text-center mb-16">

            <h1 className="text-5xl font-bold">
              About JAS Emarati
            </h1>

            <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
              Supplying premium stone tools, machinery, adhesives and
              industrial solutions to professionals across the UAE.
            </p>

          </div>

          {/* Company Story */}

          <div className="bg-white rounded-3xl shadow-lg p-10 mb-12">

            <h2 className="text-3xl font-bold mb-6">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-8 text-lg">
              JAS Emarati is a trusted supplier of professional stone
              fabrication products, industrial machinery, adhesives,
              polishing solutions and accessories for the marble,
              granite, porcelain and construction industries.

              <br />
              <br />

              We partner with internationally recognized manufacturers
              to provide contractors, fabricators and construction
              companies with reliable products that meet the highest
              standards of quality and performance.
            </p>

          </div>

          {/* Mission & Vision */}

          <div className="grid md:grid-cols-2 gap-8 mb-12">

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h3 className="text-2xl font-bold mb-5">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-8">
                To provide high-quality industrial products,
                dependable service and long-term value to our
                customers throughout the UAE.
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8">

              <h3 className="text-2xl font-bold mb-5">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-8">
                To become one of the UAE's leading suppliers of
                professional stone and construction solutions while
                building lasting relationships with customers and
                international brands.
              </p>

            </div>

          </div>

          {/* Company Statistics */}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <h2 className="text-5xl font-bold text-yellow-500">
                20+
              </h2>

              <p className="mt-4 text-gray-600 font-semibold">
                Products
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <h2 className="text-5xl font-bold text-yellow-500">
                9+
              </h2>

              <p className="mt-4 text-gray-600 font-semibold">
                International Brands
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <h2 className="text-5xl font-bold text-yellow-500">
                100%
              </h2>

              <p className="mt-4 text-gray-600 font-semibold">
                Quality Products
              </p>

            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition duration-300">

              <h2 className="text-5xl font-bold text-yellow-500">
                UAE
              </h2>

              <p className="mt-4 text-gray-600 font-semibold">
                Serving Customers
              </p>

            </div>

          </div>

          {/* Why Choose Us */}

          <div className="bg-white rounded-3xl shadow-lg p-10">

            <h2 className="text-3xl font-bold mb-8">
              Why Choose JAS Emarati?
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div>✔ Premium international brands</div>

              <div>✔ Professional stone fabrication products</div>

              <div>✔ Quality industrial machinery</div>

              <div>✔ Reliable technical support</div>

              <div>✔ Fast customer service</div>

              <div>✔ Trusted supplier across the UAE</div>

            </div>

          </div>

          {/* Call To Action */}

          <div className="mt-16 bg-black text-white rounded-3xl p-12 text-center">

            <h2 className="text-4xl font-bold">
              Ready to Find the Right Products?
            </h2>

            <p className="mt-6 text-gray-300 max-w-2xl mx-auto text-lg">
              Explore our range of professional stone tools,
              machinery, adhesives and industrial solutions.
            </p>

            <Link
              href="/products"
              className="inline-block mt-8 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              View Products
            </Link>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

