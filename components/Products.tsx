"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { AdminProduct } from "../lib/types";
import { defaultProductImage, productCategories } from "../lib/types";
import { getSupabaseClient } from "../lib/supabase";

type ProductsProps = {
  category?: string;
};

type SortOption =
  | "newest"
  | "oldest"
  | "price-low"
  | "price-high"
  | "name-asc"
  | "name-desc";

export default function Products({ category }: ProductsProps) {
  const [allProducts, setAllProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(category || "");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedStock, setSelectedStock] = useState("all"); // 'all' | 'instock'
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  // Sync category prop changes
  useEffect(() => {
    setSelectedCategory(category || "");
  }, [category]);

  useEffect(() => {
    let mounted = true;

    async function loadProducts() {
      try {
        setLoading(true);

        const supabase = getSupabaseClient();

        const { data, error } = await supabase
          .from("products")
          .select("*");

        if (error) {
          throw error;
        }

        if (!mounted) return;

        setAllProducts((data as AdminProduct[]) ?? []);
      } catch (err) {
        console.error(err);

        if (mounted) {
          setAllProducts([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    void loadProducts();

    return () => {
      mounted = false;
    };
  }, []);

  // Compute unique brands dynamically
  const uniqueBrands = useMemo(() => {
    const brandsSet = new Set(
      allProducts.map((p) => p.brand?.trim()).filter(Boolean)
    );
    return Array.from(brandsSet).sort();
  }, [allProducts]);

  // Compute filtered and sorted products
  const products = useMemo(() => {
    let list = [...allProducts];

    // Search bar search term
    const search = searchTerm.trim().toLowerCase();
    if (search) {
      list = list.filter(
        (product) =>
          product.name.toLowerCase().includes(search) ||
          product.brand.toLowerCase().includes(search) ||
          product.category.toLowerCase().includes(search)
      );
    }

    // Category filter
    if (selectedCategory) {
      list = list.filter((product) => product.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand) {
      list = list.filter((product) => product.brand === selectedBrand);
    }

    // Stock filter
    if (selectedStock === "instock") {
      list = list.filter((product) => product.stock > 0);
    }

    // Sort order
    list.sort((a, b) => {
      const aTime = a.created_at ? new Date(a.created_at).getTime() : 0;
      const bTime = b.created_at ? new Date(b.created_at).getTime() : 0;
      switch (sortBy) {
        case "oldest":
          return aTime - bTime;

        case "price-low":
          return a.price - b.price;

        case "price-high":
          return b.price - a.price;

        case "name-asc":
          return a.name.localeCompare(b.name);

        case "name-desc":
          return b.name.localeCompare(a.name);

        default:
          return bTime - aTime;
      }
    });

    return list;
  }, [allProducts, searchTerm, selectedCategory, selectedBrand, selectedStock, sortBy]);

  // Reset filters action
  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory(category || "");
    setSelectedBrand("");
    setSelectedStock("all");
    setSortBy("newest");
  };

  const hasActiveFilters =
    searchTerm !== "" ||
    selectedCategory !== (category || "") ||
    selectedBrand !== "" ||
    selectedStock !== "all" ||
    sortBy !== "newest";

  // Category title display helper
  const getCategoryTitle = (cat: string) => {
    if (cat === "shoes") return "Arba Chappals";
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  return (
    <section className="bg-black px-4 sm:px-6 py-16 md:py-20 md:px-10 relative overflow-hidden">
      {/* subtle ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A227]/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="mb-8 md:mb-12 text-center text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {category
            ? `${getCategoryTitle(category)} Collection`
            : "Store Catalog"}
        </h2>

        {/* Premium search and filter panel */}
        <div className="mb-10 md:mb-12 rounded-2xl border border-neutral-900 bg-neutral-950 p-4 sm:p-6 shadow-xl space-y-4 sm:space-y-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input with SVG Icon */}
            <div className="relative w-full lg:flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                type="text"
                placeholder="Search premium catalog by name, brand, or tag..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-neutral-900 bg-black/60 pl-12 pr-5 py-3.5 text-white outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all duration-300 text-sm"
              />
            </div>

            {/* Clear filters button */}
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="w-full lg:w-auto px-6 py-3.5 rounded-xl border border-dashed border-[#C9A227]/40 text-[#C9A227] hover:border-[#C9A227] hover:bg-[#C9A227]/5 text-sm font-semibold transition-all duration-300 cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Filters Select Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
                Category
              </label>
              <select
                value={selectedCategory}
                disabled={!!category}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-xl border border-neutral-900 bg-black/60 px-4 py-3 text-white text-sm outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="">All Categories</option>
                {productCategories.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
                Brand
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full rounded-xl border border-neutral-900 bg-black/60 px-4 py-3 text-white text-sm outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all duration-300"
              >
                <option value="">All Brands</option>
                {uniqueBrands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Stock Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
                Availability
              </label>
              <select
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
                className="w-full rounded-xl border border-neutral-900 bg-black/60 px-4 py-3 text-white text-sm outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all duration-300"
              >
                <option value="all">All Products</option>
                <option value="instock">In Stock Only</option>
              </select>
            </div>

            {/* Sorting Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full rounded-xl border border-neutral-900 bg-black/60 px-4 py-3 text-white text-sm outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all duration-300"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="price-low">Price: Low → High</option>
                <option value="price-high">Price: High → Low</option>
                <option value="name-asc">Name: A → Z</option>
                <option value="name-desc">Name: Z → A</option>
              </select>
            </div>
          </div>

          {/* Results details info */}
          <div className="border-t border-neutral-900/60 pt-4 flex items-center justify-between text-xs text-neutral-400">
            <span>
              Showing {products.length} {products.length === 1 ? "product" : "products"} found
            </span>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl bg-neutral-950 border border-neutral-900 p-5 shadow-lg"
              >
                <div className="h-60 rounded-xl bg-neutral-900" />
                <div className="mt-4 h-6 w-3/4 rounded bg-neutral-900" />
                <div className="mt-3 h-4 w-1/2 rounded bg-neutral-900" />
                <div className="mt-5 h-12 rounded bg-neutral-900" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950 p-12 text-center text-neutral-400">
            No products match your current search criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const mainImage =
                product.images?.[0] || defaultProductImage;
              const displayCategory =
                product.category === "shoes" ? "Arba Chappals" : product.category;

              return (
                <div
                  key={product.id}
                  className="group relative rounded-2xl border border-neutral-900 bg-neutral-950 p-[1px] hover:border-[#C9A227]/40 shadow-lg hover:shadow-[0_15px_30px_rgba(201,162,39,0.12)] hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between"
                >
                  <div className="relative overflow-hidden rounded-2xl h-64 w-full bg-neutral-900">
                    {/* Featured badge */}
                    {product.featured && (
                      <span className="absolute top-3 right-3 bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#AA7C11] text-black text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md z-10">
                        Featured
                      </span>
                    )}

                    {/* Product image */}
                    <Link href={`/product/${product.id}`} className="block w-full h-full relative">
                      <Image
                        src={mainImage}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        priority={product.featured}
                      />
                    </Link>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Brand and category */}
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-neutral-500 font-bold">
                        <span>{product.brand || "Zam Zam"}</span>
                        <span className="capitalize">{displayCategory}</span>
                      </div>

                      {/* Name */}
                      <h3 className="line-clamp-1 text-lg font-bold text-white mt-2 group-hover:text-yellow-400/90 transition-colors duration-300">
                        {product.name}
                      </h3>

                      {/* Price */}
                      <p className="mt-2 text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#AA7C11]">
                        ₹{product.price}
                      </p>
                    </div>

                    <div>
                      {/* Stock status badge */}
                      <div className="mt-4 flex items-center justify-between text-xs border-t border-neutral-900 pt-3">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            product.stock > 0 ? "text-green-400" : "text-red-400"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              product.stock > 0 ? "bg-green-400" : "bg-red-400"
                            }`}
                          />
                          {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </span>

                        <span className="text-neutral-500 font-light">
                          {product.stock} available
                        </span>
                      </div>

                      {/* Action buttons - Stack vertically on extra-small mobile viewports */}
                      <div className="mt-5 flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <Link
                          href={`/product/${product.id}`}
                          className="flex-1 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#AA7C11] py-3 text-center text-xs font-bold text-black shadow-md hover:scale-[1.02] hover:shadow-[0_4px_15px_rgba(201,162,39,0.3)] transition-all duration-300"
                        >
                          View Details
                        </Link>

                        <a
                          href={`https://wa.me/919398239063?text=Hi, I'm interested in ${product.name} (₹${product.price})`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 rounded-xl border border-[#C9A227] py-3 text-center text-xs font-bold text-[#C9A227] hover:bg-[#C9A227]/10 hover:scale-[1.02] hover:text-white transition-all duration-300 cursor-pointer"
                        >
                          Order
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}