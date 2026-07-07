"use client";

import { usePathname } from "next/navigation";
import { products } from "../app/data/products";

export default function FloatingWhatsApp() {
  const pathname = usePathname();

  // Default lead structure
  let message = {
    type: "general",
    text: "Hello, I would like more information about your products.",
  };

  // ================================
  // 🧠 ENTERPRISE INTELLIGENCE LAYER
  // ================================

  // PRODUCT PAGE DETECTION
  if (pathname?.includes("/products/")) {
    const slug = pathname.split("/products/")[1];

    const product = products.find((p) => p.slug === slug);

    message = {
      type: "product_inquiry",
      text: product
        ? `Hello, I am interested in:\n\n📦 Product: ${product.name}\n🏷️ Brand: ${product.brand}\n📂 Category: ${product.category}\n\nPlease share price, availability and specifications.`
        : `Hello, I am interested in a product (ID: ${slug}).`,
    };
  }

  // PRODUCTS LIST PAGE
  else if (pathname === "/products") {
    message = {
      type: "catalogue_inquiry",
      text:
        "Hello, I would like to explore your full product catalogue for stone machinery and industrial tools.",
    };
  }

  // BRANDS PAGE
  else if (pathname === "/brands") {
    message = {
      type: "brand_inquiry",
      text:
        "Hello, I would like information about your brands and product manufacturers.",
    };
  }

  // CONTACT PAGE
  else if (pathname === "/contact") {
    message = {
      type: "contact",
      text: "Hello, I would like to speak with your sales team.",
    };
  }

  // ================================
  // 📦 ENTERPRISE MESSAGE FORMATTER
  // ================================

  const finalMessage = encodeURIComponent(
    `🟡 JAS EMARATI LEAD ENQUIRY\n\n` +
      `📌 Type: ${message.type}\n` +
      `🌐 Page: ${pathname}\n\n` +
      `${message.text}\n\n` +
      `— Sent from website`
  );

  const whatsappUrl = `https://wa.me/971586497018?text=${finalMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      {/* Pulse ring */}
      <span className="absolute inline-flex h-14 w-14 rounded-full bg-green-400 opacity-60 animate-ping"></span>

      {/* Button */}
      <div className="relative w-14 h-14 flex items-center justify-center rounded-full bg-green-500 text-white shadow-2xl hover:scale-110 transition-all duration-300">
        {/* WhatsApp Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white"
        >
          <path d="M19.11 17.41c-.29-.14-1.72-.85-1.99-.95-.27-.1-.46-.14-.66.15-.2.29-.76.95-.94 1.14-.17.2-.35.22-.64.07-.29-.15-1.23-.45-2.34-1.43-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.59.13-.13.29-.35.43-.52.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.58-.91-2.16-.24-.58-.48-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.29-1.04 1.01-1.04 2.46 0 1.45 1.06 2.86 1.21 3.06.15.2 2.08 3.17 5.04 4.45.7.3 1.25.48 1.67.62.7.22 1.34.19 1.84.11.56-.08 1.72-.7 1.96-1.37.24-.67.24-1.25.17-1.37-.07-.12-.27-.19-.56-.33z" />
          <path d="M16.02 3C8.84 3 3 8.77 3 15.89c0 2.52.74 4.97 2.14 7.08L3 29l6.21-2.03a13.11 13.11 0 006.81 1.89h.01c7.18 0 13.02-5.77 13.02-12.89C29.05 8.77 23.2 3 16.02 3zm0 23.53h-.01a10.88 10.88 0 01-5.56-1.53l-.4-.24-3.69 1.2 1.21-3.6-.26-.37a10.57 10.57 0 01-1.66-5.7c0-5.87 4.83-10.64 10.77-10.64 5.94 0 10.77 4.77 10.77 10.64 0 5.87-4.83 10.64-10.77 10.64z" />
        </svg>
      </div>

      {/* Tooltip */}
      <div className="absolute right-16 top-3 opacity-0 group-hover:opacity-100 transition bg-black text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap">
        Chat with Sales Team
      </div>
    </a>
  );
}