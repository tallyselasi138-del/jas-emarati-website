export default function Products() {

  const categories = [

    {
      title: "Stone Adhesives",
      products: [
        "JAS Mastic",
        "Hydro Glue",
        "Nero Glue",
      ],
    },

    {
      title: "Cutting Tools",
      products: [
        "Ceramic Cutting Blade",
        "Porcelain Cutting Blade",
        "Zero Cutting Blade",
        "Vacuum Brazed Hole Saw",
      ],
    },

    {
      title: "Polishing",
      products: [
        "Wet Polishing Pad",
        "Velcro Paper",
      ],
    },

    {
      title: "Accessories",
      products: [
        "Marble Angle",
        "Nails",
      ],
    },

  ];

  return (

    <section id="products" className="py-24 bg-gray-100">

      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-5xl font-bold text-center mb-4">
          Our Products
        </h2>

        <p className="text-center text-gray-600 mb-16">
          Professional tools and consumables for marble and granite fabrication.
        </p>

        {categories.map((category) => (

          <div key={category.title} className="mb-16">

            <h3 className="text-3xl font-bold text-yellow-500 mb-8">
              {category.title}
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

              {category.products.map((product) => (

                <div
                  key={product}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
                >
                  <h4 className="font-bold text-lg mb-3">
                    {product}
                  </h4>

                  <button className="bg-yellow-400 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300">
                    Request Quote
                  </button>
                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>

  );
}