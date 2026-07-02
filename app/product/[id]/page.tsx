import Image from "next/image";
import { notFound } from "next/navigation";

import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import { products } from "../../../lib/products";

type Props = {
  params: {
    id: string;
  };
};

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.id === Number(params.id));

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Header />

      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">
        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={700}
            height={700}
            className="w-full rounded-2xl object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[#C9A227] uppercase tracking-[4px]">
            {product.category}
          </p>

          <h1 className="text-5xl font-bold mt-3">
            {product.name}
          </h1>

          <p className="text-3xl text-[#C9A227] font-bold mt-5">
            ₹{product.price}
          </p>

          <p className="text-gray-300 mt-6 leading-8">
            {product.description}
          </p>

          <a
            href={`https://wa.me/919398239063?text=Hi, I want to order ${product.name}`}
            target="_blank"
            className="mt-8 w-fit bg-[#C9A227] text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-500 transition"
          >
            Order on WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}