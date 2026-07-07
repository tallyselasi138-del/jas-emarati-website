import {
  Award,
  Truck,
  Headset,
  ShieldCheck,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Premium Brands",
      description:
        "Authorized supplier of internationally trusted industrial brands.",
    },
    {
      icon: Truck,
      title: "Fast UAE Delivery",
      description:
        "Reliable delivery across Dubai, Abu Dhabi, Sharjah and the entire UAE.",
    },
    {
      icon: Headset,
      title: "Professional Support",
      description:
        "Our experienced team helps you select the right machinery, tools and industrial solutions for every project.",
    },
    {
      icon: ShieldCheck,
      title: "Quality Guaranteed",
      description:
        "Every product is carefully selected to deliver reliability, performance and long-term durability.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-yellow-500 font-bold uppercase tracking-[0.2em]">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Trusted by Stone Professionals Across the UAE
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            JAS Emarati delivers premium industrial products,
            reliable service and technical expertise that help
            contractors, fabricators and workshops achieve
            outstanding results.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-yellow-500 hover:bg-gradient-to-b hover:from-white hover:to-yellow-50 hover:shadow-2xl"
              >

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 shadow-lg transition-transform duration-300 group-hover:scale-110">

                  <Icon
                    className="h-9 w-9 text-black"
                    strokeWidth={2}
                  />

                </div>

                <h3 className="text-2xl font-bold text-gray-900 transition-colors group-hover:text-yellow-500">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}