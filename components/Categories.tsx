import Image from "next/image";

const categories = [
  {
    name: "Shoes",
    image: "/images/shoes/shoes.png",
  },
  {
    name: "Clothing",
    image: "/images/clothing/clothing.png",
  },
  {
    name: "Accessories",
    image: "/images/accessories/accessories.png",
  },
  {
    name: "Cosmetics",
    image: "/images/cosmetics/cosmetics.png",
  },
  {
    name: "Perfumes",
    image: "/images/perfume/perfume.png",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#111111] px-8 lg:px-16 py-20">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-[#C9A227] mb-12">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {categories.map((category) => (
            <div
              key={category.name}
              className="bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-yellow-600/20 duration-300 cursor-pointer"
            >
              <Image
                src={category.image}
                alt={category.name}
                width={400}
                height={300}
                className="w-full h-44 object-cover"
              />

              <div className="p-5 text-center">
                <h3 className="text-xl font-bold text-white">
                  {category.name}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  View Collection
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}