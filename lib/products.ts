export type Product = {
  id: number;
  name: string;
  category: "shoes" | "clothing" | "accessories" | "cosmetics" | "perfumes";
  price: number;
  image: string;
  description: string;
  whatsapp: string;
};

export type AdminProduct = {
  id: number;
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
  { value: "shoes", label: "Shoes" },
  { value: "clothing", label: "Clothing" },
  { value: "accessories", label: "Accessories" },
  { value: "cosmetics", label: "Cosmetics" },
  { value: "perfumes", label: "Perfumes" },
] as const;

export const defaultProductImage = "/images/accessories/accessories.png";

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Jordan Shoes",
    category: "shoes",
    price: 999,
    image: "/images/shoes/shoes.png",
    description: "Premium imported shoes with superior comfort.",
    whatsapp: "919398239063",
  },

  {
    id: 2,
    name: "Premium T-Shirt",
    category: "clothing",
    price: 799,
    image: "/images/clothing/clothing.png",
    description: "Premium imported T-Shirt.",
    whatsapp: "919398239063",
  },

  {
    id: 3,
    name: "Premium Accessories",
    category: "accessories",
    price: 299,
    image: "/images/accessories/accessories.png",
    description: "Luxury accessories collection.",
    whatsapp: "919398239063",
  },

  {
    id: 4,
    name: "Premium Cosmetics",
    category: "cosmetics",
    price: 399,
    image: "/images/cosmetics/cosmetics.png",
    description: "Imported cosmetics.",
    whatsapp: "919398239063",
  },

  {
    id: 5,
    name: "Premium Perfume",
    category: "perfumes",
    price: 599,
    image: "/images/perfume/perfume.png",
    description: "Long lasting imported perfume.",
    whatsapp: "919398239063",
  },
];