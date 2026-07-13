import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "Arba Chappals",
    image: "/images/shoes/shoes.png",
    description: "Premium imported Arba Chappals.",
    href: "/shoes",
  },
  {
    name: "Clothing",
    image: "/images/clothing/clothing.png",
    description: "Elegant collections for all occasions.",
    href: "/clothing",
  },
  {
    name: "Accessories",
    image: "/images/accessories/accessories.png",
    description: "Bespoke styling accents.",
    href: "/accessories",
  },
  {
    name: "Cosmetics",
    image: "/images/cosmetics/cosmetics.png",
    description: "Refined beauty and skincare essentials.",
    href: "/cosmetics",
  },
  {
    name: "Perfumes",
    image: "/images/perfume/perfume.png",
    description: "Exquisite fragrances and scents.",
    href: "/perfumes",
  },
];

export default function Categories() {
  return (
    <section className="bg-black py-16 md:py-24 px-4 sm:px-6 md:px-10 relative overflow-hidden">
      {/* subtle ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A227]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[10px] sm:text-sm font-semibold uppercase tracking-[4px] sm:tracking-[6px] text-[#C9A227] mb-3">
            Premium Curation
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Shop by Category
          </h2>
          <div className="mt-3 w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C9A227] to-transparent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative block overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-950 p-[1px] hover:border-[#C9A227]/40 shadow-lg hover:shadow-[0_15px_30px_rgba(201,162,39,0.12)] hover:-translate-y-2 transition-all duration-500"
            >
              {/* Outer border gold outline wrapper */}
              <div className="relative overflow-hidden rounded-2xl h-[340px] sm:h-[420px] w-full">
                {/* Image */}
                <Image
                  src={category.image}
                  alt={category.name}
                  width={400}
                  height={500}
                  className="h-full w-full object-cover rounded-2xl transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-500 rounded-2xl" />

                {/* Text and details content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 z-20">
                  {/* Subtle decorative accent border line */}
                  <div className="w-6 h-[1px] bg-[#C9A227] mb-3 transition-all duration-500 group-hover:w-12" />

                  <h3 className="text-xl sm:text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#F5E5C9] group-hover:from-[#D4AF37] group-hover:to-[#AA7C11] transition-all duration-500">
                    {category.name}
                  </h3>

                  <p className="text-neutral-400 text-xs sm:text-sm mt-2 opacity-80 group-hover:opacity-100 transition-opacity duration-500 font-light line-clamp-2">
                    {category.description}
                  </p>

                  {/* View collection call to action */}
                  <span className="text-xs uppercase tracking-[3px] text-[#C9A227] mt-4 font-semibold opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    Explore →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}