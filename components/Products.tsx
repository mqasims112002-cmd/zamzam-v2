import Image from "next/image";
import { products } from "../lib/products";

type ProductsProps = {
  category?: string;
};

export default function Products({ category }: ProductsProps) {
  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  return (
    <section className="px-10 py-20 bg-[#111111]">
      <h2 className="text-4xl font-bold text-center text-[#C9A227] mb-10">
        {category
          ? `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`
          : "Featured Products"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-[#1a1a1a] rounded-2xl p-5 shadow-lg hover:scale-105 duration-300"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              className="rounded-xl w-full h-60 object-cover"
            />

            <h3 className="text-2xl font-bold mt-4">
              {product.name}
            </h3>

            <p className="text-[#C9A227] text-xl font-semibold mt-2">
              ₹{product.price}
            </p>

            <p className="text-gray-400 mt-2">
              {product.description}
            </p>

            <a
              href={`https://wa.me/${product.whatsapp}?text=Hi, I'm interested in ${product.name} (₹${product.price})`}
              target="_blank"
              className="block mt-5 w-full text-center bg-[#C9A227] text-black py-3 rounded-xl font-bold hover:bg-yellow-500 duration-300"
            >
              Order on WhatsApp
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}