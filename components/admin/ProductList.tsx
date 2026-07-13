"use client";

import { useMemo, useState } from "react";
import type { AdminProduct } from "../../lib/types";
import { productCategories } from "../../lib/types";

type ProductListProps = {
  products: AdminProduct[];
  onEdit: (product: AdminProduct) => void;
  onDelete: (product: AdminProduct) => void;
  loading: boolean;
};

export default function ProductList({ products, onEdit, onDelete, loading }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortBy] = useState("newest");

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase();

    const sorted = [...products].sort((left, right) => {
      const leftDate = left.created_at ? new Date(left.created_at).getTime() : 0;
      const rightDate = right.created_at ? new Date(right.created_at).getTime() : 0;

      return sortOrder === "newest" ? rightDate - leftDate : leftDate - rightDate;
    });

    return sorted.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.brand.toLowerCase().includes(normalizedSearch);
      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [categoryFilter, products, searchTerm, sortOrder]);

  if (loading) {
    return <div className="rounded-xl bg-[#1b1b1b] p-6 text-gray-300">Loading products...</div>;
  }

  return (
    <section className="mt-8 space-y-5 rounded-xl bg-[#1b1b1b] p-6 md:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white">Product Inventory</h2>
          <p className="mt-1 text-sm text-gray-400">Search, filter and manage your full catalog.</p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <input
            className="rounded-lg border border-gray-700 bg-[#111111] p-3 text-sm text-white outline-none focus:border-yellow-500"
            placeholder="Search by name or brand"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="rounded-lg border border-gray-700 bg-[#111111] p-3 text-sm text-white outline-none focus:border-yellow-500"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All categories</option>
            {productCategories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>

          <select
            className="rounded-lg border border-gray-700 bg-[#111111] p-3 text-sm text-white outline-none focus:border-yellow-500"
            value={sortOrder}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-700 p-6 text-center text-gray-400">
          No products match your current search.
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredProducts.map((product) => {
            const displayCategory =
              product.category === "shoes" ? "Arba Chappals" : product.category;

            return (
              <article key={product.id} className="flex flex-col gap-4 rounded-xl border border-gray-800 bg-[#111111] p-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                  <img
                    src={product.images?.[0] || "/images/accessories/accessories.png"}
                    alt={product.name}
                    className="h-24 w-24 rounded-lg object-cover"
                  />

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      {product.featured ? (
                        <span className="rounded-full bg-yellow-500/15 px-2 py-1 text-xs font-semibold text-yellow-300">
                          Featured
                        </span>
                      ) : null}
                    </div>
                    <p className="text-sm text-gray-400">{product.brand}</p>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-300">
                      <span className="capitalize">Category: {displayCategory}</span>
                      <span>Price: {product.price}</span>
                      <span>Stock: {product.stock}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onEdit(product)}
                    className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-black transition hover:bg-yellow-400"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(product)}
                    className="rounded-lg border border-red-500/40 px-4 py-2 font-semibold text-red-300 transition hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
