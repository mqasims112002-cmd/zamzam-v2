export type AdminProduct = {
  id: string;
  created_at?: string;
  name: string;
  category: "shoes" | "clothing" | "accessories" | "cosmetics" | "perfumes";
  brand: string;
  price: number;
  description: string;
  colors: string[];
  sizes: string[];
  stock: number;
  featured: boolean;
  images: string[];
};

export const productCategories = [
  { value: "shoes", label: "Arba Chappals" },
  { value: "clothing", label: "Clothing" },
  { value: "accessories", label: "Accessories" },
  { value: "cosmetics", label: "Cosmetics" },
  { value: "perfumes", label: "Perfumes" },
] as const;

export const defaultProductImage = "/images/accessories/accessories.png";
