import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "JAS Emarati | Stone Machinery, Diamond Tools & Industrial Supplies UAE",
  description:
    "JAS Emarati is a leading supplier of stone machinery, diamond tools, abrasives, adhesives and industrial accessories in Sharjah, UAE. Premium quality for professionals.",
  keywords: [
    "stone machinery UAE",
    "diamond tools Sharjah",
    "marble tools UAE",
    "granite cutting tools",
    "industrial adhesives UAE",
    "abrasives supplier UAE",
    "JAS Emarati",
  ],
  openGraph: {
    title: "JAS Emarati | Industrial Stone Solutions UAE",
    description:
      "Premium stone machinery, tools and industrial supplies across the UAE.",
    type: "website",
    locale: "en_US",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900 overflow-x-hidden">

        {children}

        <FloatingWhatsApp />

      </body>
    </html>
  );
}