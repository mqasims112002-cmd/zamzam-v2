"use client";

import { useEffect, useState } from "react";
import ProductForm from "@/components/admin/ProductForm";
import ProductList from "@/components/admin/ProductList";
import type { AdminProduct } from "@/lib/products";
import { getSupabaseClient } from "@/lib/supabase";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  async function loadProducts() {
    try {
      const supabase = getSupabaseClient();
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        throw new Error(error.message || "Unable to load products.");
      }

      setProducts((data as AdminProduct[]) || []);
      setStatusMessage("");
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void loadProducts();
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  async function handleDelete(product: AdminProduct) {
    const confirmed = window.confirm(`Delete ${product.name}?`);
    if (!confirmed) return;

    try {
      const supabase = getSupabaseClient();
      const imageUrls = Array.isArray(product.images) ? product.images : [];
      const storagePaths = imageUrls
        .map((url) => {
          const pathParts = url.split("/products/");
          const safePath = pathParts[1] ? pathParts[1].split("?")[0] : "";
          return safePath ? decodeURIComponent(safePath) : "";
        })
        .filter(Boolean);

      if (storagePaths.length > 0) {
        await supabase.storage.from("products").remove(storagePaths);
      }

      const { error } = await supabase.from("products").delete().eq("id", product.id);
      if (error) {
        throw new Error(error.message || "Unable to delete the product.");
      }

      setStatusMessage("Product deleted successfully.");
      await loadProducts();
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : "Unable to delete the product.");
    }
  }

  return (
    <main className="min-h-screen bg-[#111111] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold text-yellow-400 sm:text-4xl">Product Manager</h1>
        <p className="mt-2 text-gray-400">Manage your full catalog with a professional admin workflow.</p>

        {statusMessage ? (
          <div className="mt-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-300">
            {statusMessage}
          </div>
        ) : null}

        <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <ProductForm
            key={editingProduct?.id ?? "new"}
            editingProduct={editingProduct}
            onSaved={() => {
              setEditingProduct(null);
              void loadProducts();
              setStatusMessage("Product saved successfully.");
            }}
            onCancelEdit={() => setEditingProduct(null)}
          />

          <div className="space-y-6">
            <ProductList
              products={products}
              loading={loading}
              onEdit={(product) => setEditingProduct(product)}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
