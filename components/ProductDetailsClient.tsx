"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";
import type { AdminProduct } from "../lib/types";
import { defaultProductImage } from "../lib/types";

type ProductDetailsClientProps = {
  product: AdminProduct;
};

export default function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const allImages = product.images && product.images.length > 0 ? product.images : [defaultProductImage];
  const [activeImage, setActiveImage] = useState(allImages[0]);
  const [isFading, setIsFading] = useState(false);

  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "");
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "");

  const handleThumbnailClick = (img: string) => {
    if (img === activeImage) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveImage(img);
      setIsFading(false);
    }, 150);
  };

  const waText =
    `Hi, I want to order ${product.name} (Price: ₹${product.price})` +
    (selectedColor ? `, Color: ${selectedColor}` : "") +
    (selectedSize ? `, Size: ${selectedSize}` : "");

  const displayCategory = product.category === "shoes" ? "Arba Chappals" : product.category;

  return (
    <main className="min-h-screen bg-black text-white flex flex-col justify-between">
      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-20 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start relative z-10 w-full">
        {/* Left Side: Product Gallery */}
        <div className="flex flex-col gap-4 sm:gap-6 w-full">
          {/* Main Image View */}
          <div className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-tr from-neutral-800/80 via-neutral-900 to-[#C9A227]/40 shadow-2xl h-[300px] sm:h-[450px] lg:h-[550px] w-full flex items-center justify-center bg-neutral-950">
            <div className="relative w-full h-full rounded-3xl overflow-hidden flex items-center justify-center">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                className={`object-contain p-4 rounded-3xl transition-opacity duration-300 ${
                  isFading ? "opacity-0" : "opacity-100"
                }`}
              />
            </div>
          </div>

          {/* Thumbnails list */}
          {allImages.length > 1 && (
            <div className="flex flex-wrap gap-2.5">
              {allImages.map((imageUrl, index) => {
                const isActive = imageUrl === activeImage;

                return (
                  <button
                    key={`${imageUrl}-${index}`}
                    onClick={() => handleThumbnailClick(imageUrl)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-neutral-950 transition-all duration-300 ${
                      isActive
                        ? "border-2 border-[#C9A227] scale-105 shadow-[0_0_15px_rgba(201,162,39,0.3)]"
                        : "border border-neutral-900 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={imageUrl}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Side: Product Details Info */}
        <div className="flex flex-col lg:sticky lg:top-28 gap-5 sm:gap-6 w-full mt-4 lg:mt-0">
          {/* Category Tag */}
          <span className="w-fit bg-[#C9A227]/10 border border-[#C9A227]/30 text-[#C9A227] text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full capitalize">
            {displayCategory}
          </span>

          <div>
            {/* Product Name */}
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {product.name}
            </h1>

            {/* Brand */}
            {product.brand && (
              <p className="text-xs font-bold uppercase tracking-[4px] text-neutral-500 mt-2">
                {product.brand}
              </p>
            )}
          </div>

          {/* Price */}
          <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F5E5C9] to-[#AA7C11] w-fit">
            ₹{product.price}
          </div>

          {/* Stock status badge */}
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                product.stock > 0 ? "bg-green-400 animate-pulse" : "bg-red-400"
              }`}
            />
            <span
              className={`text-sm font-semibold ${
                product.stock > 0 ? "text-green-400" : "text-red-400"
              }`}
            >
              {product.stock > 0 ? `${product.stock} items in stock` : "Out of Stock"}
            </span>
          </div>

          {/* Colors selection */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold">
                Available Colors
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const isSelected = color === selectedColor;

                  return (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2.5 text-xs font-semibold rounded-full border transition-all duration-300 min-h-[44px] flex items-center justify-center ${
                        isSelected
                          ? "border-[#C9A227] bg-[#C9A227]/10 text-[#C9A227] shadow-[0_0_10px_rgba(201,162,39,0.2)]"
                          : "border-neutral-800 bg-neutral-950/60 text-neutral-400 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sizes selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold">
                Available Sizes
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize;

                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2.5 text-xs font-bold rounded-lg border transition-all duration-300 min-w-[50px] min-h-[44px] flex items-center justify-center ${
                        isSelected
                          ? "border-[#C9A227] bg-[#C9A227]/10 text-[#C9A227] shadow-[0_0_10px_rgba(201,162,39,0.2)]"
                          : "border-neutral-800 bg-[#111] text-neutral-400 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Description card */}
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950/50 p-5 sm:p-6 shadow-inner hover:border-neutral-800/80 transition-all duration-300">
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block mb-3">
              Product Story
            </span>
            <p className="text-neutral-400 text-sm leading-relaxed font-light whitespace-pre-line">
              {product.description || "No description provided."}
            </p>
          </div>

          {/* Sticky/Checkout options */}
          <div className="flex flex-col gap-3.5 mt-2">
            <a
              href={`https://wa.me/919398239063?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-gradient-to-r from-[#C9A227] to-[#AA7C11] text-black font-extrabold rounded-xl text-center shadow-[0_4px_20px_rgba(201,162,39,0.25)] hover:shadow-[0_4px_30px_rgba(201,162,39,0.5)] hover:scale-[1.02] transition-all duration-300 block text-sm"
            >
              Order on WhatsApp
            </a>

            <Link
              href="/shop"
              className="w-full py-4 border border-neutral-800 text-neutral-400 font-semibold rounded-xl text-center hover:bg-neutral-900/60 hover:text-white hover:scale-[1.02] transition-all duration-300 block text-sm"
            >
              Back to Shop
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
