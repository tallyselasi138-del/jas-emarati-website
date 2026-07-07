import Link from "next/link";
import {
  Settings,
  Gem,
  FlaskConical,
  Sparkles,
  Package,
  Headset,
} from "lucide-react";

const services = [
  {
    icon: Settings,
    title: "Stone Machinery",
    description:
      "Professional cutting, polishing and fabrication machines for marble, granite and engineered stone.",
  },
  {
    icon: Gem,
    title: "Diamond Tools",
    description:
      "Premium blades, core bits, cup wheels, profiling tools and polishing pads for precision work.",
  },
  {
    icon: FlaskConical,
    title: "Industrial Adhesives",
    description:
      "High-quality epoxy, polyester, stone repair and bonding solutions from trusted manufacturers.",
  },
  {
    icon: Sparkles,
    title: "Abrasives & Polishing",
    description:
      "Complete polishing systems that deliver exceptional finishes on natural and engineered stone.",
  },
  {
    icon: Package,
    title: "Industrial Accessories",
    description:
      "Reliable consumables, fabrication accessories and workshop essentials for daily operations.",
  },
  {
    icon: Headset,
    title: "Technical Support",
    description:
      "Expert product recommendations and professional support to help you choose the right solution.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-yellow-500 font-bold uppercase tracking-[0.2em]">
            What We Offer
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Industrial Products & Services
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            JAS Emarati supplies premium machinery, diamond tools,
            abrasives, adhesives and industrial accessories trusted
            by stone fabrication professionals throughout the UAE.
          </p>
        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-yellow-500
hover:bg-gradient-to-b hover:from-white hover:to-yellow-50 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-9 w-9 text-black" strokeWidth={2} />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 transition-colors group-hover:text-yellow-500">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}

        <div className="mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center rounded-xl bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-yellow-500 hover:text-black"
          >
            Browse All Products
          </Link>
        </div>

      </div>
    </section>
  );
}