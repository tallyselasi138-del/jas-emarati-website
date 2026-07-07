
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <div className="text-center mb-16">

            <h1 className="text-5xl font-bold">
              Contact Us
            </h1>

            <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
              Have a question about our products or need a quotation?
              Our team is ready to assist you.
            </p>

          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Contact Information */}

            <div className="bg-white rounded-3xl shadow-lg p-10">

              <h2 className="text-3xl font-bold mb-8">
                Get In Touch
              </h2>

              <div className="space-y-8">

                <div>
                  <h3 className="font-bold text-xl">
                    📍 Location
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Al Saja'a sharjah, United Arab Emirates
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    ☎ Phone
                  </h3>

                  <p className="text-gray-600 mt-2">
                    +971 58 649 7018
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    📧 Email
                  </h3>

                  <p className="text-gray-600 mt-2">
                    info@jasemarati.com
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    💬 WhatsApp
                  </h3>

                  <a
                    href="https://wa.me/971586497018"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition"
                  >
                    Chat on WhatsApp
                  </a>
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    🕒 Business Hours
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Monday – Sunday
                    <br />
                    8:00 AM – 10:00 PM
                  </p>
                </div>

              </div>

            </div>

            {/* Contact Form */}

            <div className="bg-white rounded-3xl shadow-lg p-10">

              <h2 className="text-3xl font-bold mb-8">
                Send Us a Message
              </h2>

              <form className="space-y-6">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border rounded-xl p-4"
                />

                <input
                  type="text"
                  placeholder="Company (Optional)"
                  className="w-full border rounded-xl p-4"
                />

                <textarea
                  rows={6}
                  placeholder="How can we help you?"
                  className="w-full border rounded-xl p-4"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 hover:bg-black hover:text-white transition py-4 rounded-xl font-bold"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

