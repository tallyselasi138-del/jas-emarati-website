import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Company */}
        <div>
          <h2 className="text-3xl font-extrabold text-yellow-400 mb-6">
            JAS EMARATI
          </h2>

          <p className="text-gray-400 leading-8">
            Trusted supplier of premium stone machinery,
            diamond tools, abrasives, industrial adhesives
            and fabrication accessories across the UAE.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-gray-400">

            <li>
              <Link href="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-yellow-400 transition">
                About
              </Link>
            </li>

            <li>
              <Link href="/products" className="hover:text-yellow-400 transition">
                Products
              </Link>
            </li>

            <li>
              <Link href="/brands" className="hover:text-yellow-400 transition">
                Brands
              </Link>
            </li>

            <li>
              <Link href="/contact" className="hover:text-yellow-400 transition">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-bold mb-6">
            Contact
          </h3>

          <div className="space-y-5 text-gray-400">

            <div className="flex items-start gap-3">
              <Phone
                size={18}
                className="text-yellow-400 mt-1"
              />
              <span>+971 58 649 7018</span>
            </div>

            <div className="flex items-start gap-3">
              <Mail
                size={18}
                className="text-yellow-400 mt-1"
              />
              <span>Jesralseyouhh@gmail.com</span>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                size={18}
                className="text-yellow-400 mt-1"
              />
              <span>Sharjah, United Arab Emirates</span>
            </div>

          </div>
        </div>

       {/* Follow Us */}
<div>
  <h3 className="text-xl font-bold mb-6">
    Follow Us
  </h3>

  <a
    href="https://www.instagram.com/jesralseyouh?igsh=MXZxYW55Z3k0NjFkaA=="
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-gray-900 hover:bg-yellow-400 hover:text-black transition duration-300"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
    >
      <path d="M7.75 2C4.57 2 2 4.57 2 7.75v8.5C2 19.43 4.57 22 7.75 22h8.5C19.43 22 22 19.43 22 16.25v-8.5C22 4.57 19.43 2 16.25 2h-8.5zm0 2h8.5A3.75 3.75 0 0120 7.75v8.5A3.75 3.75 0 0116.25 20h-8.5A3.75 3.75 0 014 16.25v-8.5A3.75 3.75 0 017.75 4zm8.75 1a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
    </svg>

    <span>Instagram</span>
  </a>
</div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} JAS Emarati. All rights reserved.
          </p>

          <p className="text-gray-500 text-sm">
            Designed for quality stone & industrial solutions.
          </p>

        </div>
      </div>

    </footer>
  );
}