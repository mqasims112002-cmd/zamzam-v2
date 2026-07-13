"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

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
      <div className="bg-black text-gray-300 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-2">
          <span className="truncate">📍 Barkas, Hyderabad</span>

          <div className="flex gap-4 sm:gap-6">
            <a href="tel:+919398239063" className="hover:text-[#C9A227] transition">
              📞 <span className="hidden xs:inline">9398239063</span>
            </a>

            <a href="tel:+918247495384" className="hover:text-[#C9A227] transition">
              📞 <span className="hidden xs:inline">8247495384</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 sm:h-24 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
          <Image
            src="/logo.png"
            alt="Zam Zam Collection Barkas"
            width={180}
            height={60}
            priority
            className="w-[100px] sm:w-[150px] lg:w-[180px] h-auto object-contain"
          />
          <div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#C9A227] leading-none">
              ZAM ZAM
            </h1>
            <p className="text-white tracking-[4px] sm:tracking-[6px] text-[10px] sm:text-sm mt-0.5 sm:mt-1">
              COLLECTION
            </p>
            <p className="text-gray-400 text-[8px] sm:text-xs mt-0.5 sm:mt-1">
              Barkas, Hyderabad
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-white font-medium text-sm xl:text-base">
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

        {/* Hamburger Menu Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800 text-white hover:text-[#C9A227] hover:border-[#C9A227]/40 transition duration-300 relative z-50 cursor-pointer"
        >
          {isOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Mobile Navigation Drawer Backdrop */}
        <div
          className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
            isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Mobile Navigation Drawer Body */}
        <div
          className={`fixed top-0 right-0 bottom-0 z-40 w-72 bg-neutral-950 border-l border-neutral-900 p-6 pt-28 flex flex-col gap-6 shadow-2xl transition-transform duration-300 ease-out transform lg:hidden ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-3 px-4 rounded-xl hover:bg-neutral-900 text-neutral-300 hover:text-[#C9A227] font-semibold transition text-sm flex items-center justify-between cursor-pointer"
              >
                {item.name}
                <span className="text-neutral-600 text-xs">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}