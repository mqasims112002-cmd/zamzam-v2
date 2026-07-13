"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Arba Chappals", href: "/shoes" },
    { name: "Clothing", href: "/clothing" },
    { name: "Accessories", href: "/accessories" },
    { name: "Cosmetics", href: "/cosmetics" },
    { name: "Perfumes", href: "/perfumes" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-md border-b border-gray-800">
      {/* Top Bar */}
      <div className="bg-black text-gray-300 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2">
          <span>📍 Barkas, Hyderabad</span>

          <div className="flex gap-6">
            <a href="tel:+919398239063" className="hover:text-[#C9A227]">
              📞 9398239063
            </a>

            <a href="tel:+918247495384" className="hover:text-[#C9A227]">
              📞 8247495384
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-6 flex-shrink-0">
          <Image
            src="/logo.png"
            alt="Zam Zam Collection Barkas"
            width={180}
            height={60}
            priority
            className="w-[180px] h-auto object-contain"
          />
          <div>
            <h1 className="text-3xl font-extrabold text-[#C9A227] leading-none">
              ZAM ZAM
            </h1>
            <p className="text-white tracking-[6px] text-sm mt-1">
              COLLECTION
            </p>
            <p className="text-gray-400 text-xs mt-1">
              Barkas, Hyderabad
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-white font-medium">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="hover:text-[#C9A227] transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}