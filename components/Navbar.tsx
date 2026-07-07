"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="text-xl sm:text-2xl font-extrabold text-yellow-400"
        >
          JAS EMARATI
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/#about">About</Link></li>
          <li><Link href="/#services">Services</Link></li>
          <li><Link href="/products">Products</Link></li>
          <li><Link href="/brands">Brands</Link></li>
          <li><Link href="/#contact">Contact</Link></li>
        </ul>

        {/* WhatsApp */}
        <a
          href="https://wa.me/971586497018"
          className="hidden md:block bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold"
        >
          WhatsApp
        </a>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 px-6 py-4 space-y-4">
          <Link onClick={() => setOpen(false)} href="/">Home</Link>
          <Link onClick={() => setOpen(false)} href="/#about">About</Link>
          <Link onClick={() => setOpen(false)} href="/#services">Services</Link>
          <Link onClick={() => setOpen(false)} href="/products">Products</Link>
          <Link onClick={() => setOpen(false)} href="/brands">Brands</Link>
          <Link onClick={() => setOpen(false)} href="/#contact">Contact</Link>

          <a
            href="https://wa.me/971586497018"
            className="block mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg text-center font-semibold"
          >
            WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}