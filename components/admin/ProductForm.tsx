"use client";

import { useState, type FormEvent } from "react";
import { getSupabaseClient } from "../../lib/supabase";
import type { AdminProduct } from "../../lib/products";
import { productCategories } from "../../lib/products";
import ColourSelector from "./ColourSelector";
import ImageUploader from "./ImageUploader";
import SizeSelector from "./SizeSelector";

type StatusState = {
  type: "idle" | "success" | "error";
  message: string;
};

type ProductFormProps = {
  editingProduct: AdminProduct | null;
  onSaved: () => void;
  onCancelEdit: () => void;
};

const createInitialFormState = (product: AdminProduct | null = null) => ({
  name: product?.name ?? "",
  category: product?.category ?? ("shoes" as AdminProduct["category"]),
  brand: product?.brand ?? "",
  price: product?.price?.toString() ?? "",
  description: product?.description ?? "",
  colors: product?.colors ?? [],
  sizes: product?.sizes ?? [],
  stock: product?.stock?.toString() ?? "",
  featured: product?.featured ? ("yes" as const) : ("no" as const),
});

export default function ProductForm({ editingProduct, onSaved, onCancelEdit }: ProductFormProps) {
  const [formData, setFormData] = useState(() => createInitialFormState(editingProduct));
  const [images, setImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(() => editingProduct?.images ?? []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusState>({ type: "idle", message: "" });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.brand.trim() ||
      !formData.price ||
      !formData.description.trim() ||
      !formData.stock ||
      (existingImages.length === 0 && images.length === 0)
    ) {
      setStatus({
        type: "error",
        message: "Please complete every required field and add at least one image.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const supabase = getSupabaseClient();

      const uploadedImageUrls = await Promise.all(
        images.map(async (image, index) => {
          const fileExt = image.name.split(".").pop() || "jpg";
          const fileName = `${Date.now()}-${index}.${fileExt}`;
          const { error: uploadError } = await supabase.storage
            .from("products")
            .upload(fileName, image, {
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) {
            throw new Error(uploadError.message || "Image upload failed.");
          }

          const { data: publicUrlData } = supabase.storage
            .from("products")
            .getPublicUrl(fileName);

          return publicUrlData.publicUrl;
        })
      );

      const productPayload = {
        ...(editingProduct ? { id: editingProduct.id } : {}),
        name: formData.name.trim(),
        category: formData.category,
        brand: formData.brand.trim(),
        price: Number(formData.price),
        description: formData.description.trim(),
        colors: formData.colors,
        sizes: formData.sizes,
        stock: Number(formData.stock),
        featured: formData.featured === "yes",
        images: [...existingImages, ...uploadedImageUrls],
      };

      const { error } = await supabase
        .from("products")
        .upsert(productPayload, { onConflict: "id" })
        .select()
        .single();

      if (error) {
        throw new Error(error.message || "Unable to save the product.");
      }

      setFormData(createInitialFormState(null));
      setImages([]);
      setExistingImages([]);
      setStatus({
        type: "success",
        message: editingProduct ? "Product updated successfully." : "Product saved successfully.",
      });
      onSaved();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Something went wrong while saving the product.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-[#1b1b1b] p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-200">Product Name</label>
          <input
            className="w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
            placeholder="Product Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-200">Category</label>
          <select
            className="w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as AdminProduct["category"] })}
          >
            {productCategories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-200">Brand</label>
          <input
            className="w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
            placeholder="Brand"
            value={formData.brand}
            onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-200">Price</label>
          <input
            type="number"
            min="0"
            className="w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
            placeholder="Price"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-200">Description</label>
        <textarea
          className="h-32 w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ColourSelector
          selectedColors={formData.colors}
          onChange={(colors) => setFormData({ ...formData, colors })}
        />

        <SizeSelector
          selectedSizes={formData.sizes}
          onChange={(sizes) => setFormData({ ...formData, sizes })}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-200">Stock Quantity</label>
          <input
            type="number"
            min="0"
            className="w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
            placeholder="Stock"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-200">Featured Product</label>
          <select
            className="w-full rounded-lg border border-gray-700 bg-[#111111] p-3 text-white outline-none focus:border-yellow-500"
            value={formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.value as "yes" | "no" })}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-200">Product Images</label>
        <ImageUploader
          images={images}
          setImages={setImages}
          existingImages={existingImages}
        />
      </div>

      {status.message ? (
        <p className={`text-sm ${status.type === "success" ? "text-green-400" : "text-red-400"}`}>
          {status.message}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-yellow-500 px-4 py-3 font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Saving..." : editingProduct ? "Update Product" : "Save Product"}
        </button>

        {editingProduct ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="w-full rounded-lg border border-gray-700 bg-transparent px-4 py-3 font-bold text-gray-200 transition hover:bg-[#222222]"
          >
            Cancel Edit
          </button>
        ) : null}
      </div>
    </form>
  );
}
