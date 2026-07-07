import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
<div className="relative h-[500px] rounded-3xl bg-white shadow-xl border border-gray-200 flex items-center justify-center">
  <Image
    src="/images/about-logo.png"
    alt="JAS Emarati"
    fill
    className="object-contain p-4"
  />
</div>

          {/* RIGHT CONTENT */}

          <div>

            <span className="text-yellow-500 uppercase tracking-widest font-semibold">
              About JAS Emarati
            </span>

            <h2 className="text-5xl font-bold mt-4 leading-tight">
              Trusted Supplier of Stone Tools &
              Industrial Solutions in the UAE
            </h2>

            <p className="mt-8 text-gray-600 leading-8 text-lg">
              JAS Emarati is a trusted supplier of premium machinery,
              abrasives, cutting tools, polishing systems, industrial
              adhesives and stone fabrication accessories for marble,
              granite and tile professionals throughout the UAE.
            </p>

            <p className="mt-6 text-gray-600 leading-8 text-lg">
              We partner with internationally recognized manufacturers
              to deliver reliable products, technical expertise and
              dependable service to contractors, fabricators and
              industrial businesses.
            </p>

            {/* FEATURES */}

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="flex items-center gap-3">
                <div className="text-yellow-500 text-xl">✔</div>
                <span className="font-semibold">
                  Premium Brands
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-yellow-500 text-xl">✔</div>
                <span className="font-semibold">
                  UAE-wide Delivery
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-yellow-500 text-xl">✔</div>
                <span className="font-semibold">
                  Technical Support
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-yellow-500 text-xl">✔</div>
                <span className="font-semibold">
                  Professional Quality
                </span>
              </div>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-3 gap-8 mt-14">

              <div>
                <h3 className="text-4xl font-bold text-yellow-500">
                  20+
                </h3>

                <p className="text-gray-600 mt-2">
                  Product Categories
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-yellow-500">
                  UAE
                </h3>

                <p className="text-gray-600 mt-2">
                  Nationwide Supply
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-yellow-500">
                  100%
                </h3>

                <p className="text-gray-600 mt-2">
                  Quality Focus
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}