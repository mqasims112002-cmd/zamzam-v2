"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0c0c0c] text-white py-12 lg:py-24">
      {/* ambient gold glow gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C9A227]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-[#AA7C11]/8 blur-[160px] rounded-full pointer-events-none" />

      {/* decorative circular lines */}
      <div className="absolute top-[12%] right-[12%] w-[350px] h-[350px] rounded-full border border-[#C9A227]/5 pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-[250px] h-[250px] rounded-full border border-neutral-900/60 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-8 lg:px-16 gap-10 lg:gap-16 relative z-10">
        {/* Left text column */}
        <div
          className={`max-w-xl flex flex-col transition-all duration-1000 ease-out transform ${
            isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-[1px] bg-gradient-to-r from-[#D4AF37] to-transparent" />
            <p className="text-[10px] sm:text-sm font-semibold uppercase tracking-[4px] sm:tracking-[6px] text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11]">
              Luxury Fashion Collection
            </p>
          </div>

          <h1 className="mt-4 sm:mt-6 text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] text-white">
            Premium Arba Chappals,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F5E5C9] to-[#AA7C11] filter drop-shadow-[0_2px_10px_rgba(201,162,39,0.15)]">
              Clothing &amp; Accessories
            </span>
          </h1>

          <p className="mt-6 sm:mt-8 text-neutral-400 text-sm sm:text-lg leading-relaxed font-light">
            Step into a world of ultimate refinement. Zam Zam Collection curates
            a bespoke selection of premium Arba Chappals, exquisite clothing, statement
            accessories, cosmetics, and perfumes—crafted for those who demand
            distinction and luxury.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/shop"
              className="px-8 py-4 bg-gradient-to-r from-[#C9A227] to-[#AA7C11] text-black font-bold rounded-xl text-center shadow-[0_4px_20px_rgba(201,162,39,0.25)] hover:shadow-[0_4px_30px_rgba(201,162,39,0.5)] hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto block"
            >
              Shop Now
            </Link>

            <a
              href="https://wa.me/919398239063?text=Hi,%20I'm%20interested%20in%20Zam%20Zam%20Collection%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-[#C9A227] text-[#C9A227] font-semibold rounded-xl text-center hover:bg-[#C9A227]/10 hover:border-yellow-400 hover:text-white hover:scale-[1.03] transition-all duration-300 w-full sm:w-auto block"
            >
              Contact on WhatsApp
            </a>
          </div>

          <div className="mt-10 sm:mt-14 flex gap-8 sm:gap-12 border-t border-neutral-800/60 pt-6 sm:pt-8 justify-around sm:justify-start">
            <div className="flex flex-col">
              <h3 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#AA7C11]">
                500+
              </h3>
              <p className="text-[10px] sm:text-sm text-neutral-400 tracking-wider font-light mt-1 uppercase">
                Happy Customers
              </p>
            </div>

            <div className="flex flex-col">
              <h3 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#AA7C11]">
                100+
              </h3>
              <p className="text-[10px] sm:text-sm text-neutral-400 tracking-wider font-light mt-1 uppercase">
                Premium Products
              </p>
            </div>
          </div>
        </div>

        {/* Right image column */}
        <div
          className={`relative w-full max-w-sm sm:max-w-md lg:max-w-[580px] transition-all duration-1000 delay-200 ease-out transform ${
            isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* subtle gold ambient pulsing glow behind the image */}
          <div className="absolute -inset-4 bg-gradient-to-r from-[#C9A227]/15 to-[#AA7C11]/5 blur-3xl rounded-full opacity-70 pointer-events-none animate-pulse" />

          {/* luxury frame wrapper with a fine gradient border */}
          <div className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-tr from-neutral-800/80 via-neutral-900 to-[#C9A227]/40 shadow-2xl">
            <div className="relative rounded-3xl overflow-hidden bg-neutral-950">
              <Image
                src="/images/shoes/shoes.png"
                alt="Premium Arba Chappals Showcase"
                width={650}
                height={650}
                priority
                className="w-full h-auto object-cover rounded-3xl transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}