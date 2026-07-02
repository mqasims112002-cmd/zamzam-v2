import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-8 lg:px-16 py-20 gap-12">

        {/* Left */}
        <div className="max-w-xl">

          <p className="text-[#C9A227] uppercase tracking-[5px] font-semibold">
            Premium Fashion Store
          </p>

          <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
            Walk With
            <br />
            <span className="text-[#C9A227]">
              Style & Confidence
            </span>
          </h1>

          <p className="mt-8 text-gray-300 text-lg leading-8">
            Discover premium shoes, clothing, accessories,
            cosmetics and perfumes — all carefully selected
            to elevate your style.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <button className="bg-[#C9A227] text-black font-bold px-8 py-4 rounded-xl hover:scale-105 duration-300 shadow-lg">
              Shop Now
            </button>

            <button className="border-2 border-[#C9A227] text-[#C9A227] font-semibold px-8 py-4 rounded-xl hover:bg-[#C9A227] hover:text-black duration-300">
              WhatsApp Order
            </button>

          </div>

          <div className="mt-10 flex gap-10">

            <div>
              <h3 className="text-3xl font-bold text-[#C9A227]">
                500+
              </h3>
              <p className="text-gray-400">
                Happy Customers
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#C9A227]">
                100+
              </h3>
              <p className="text-gray-400">
                Premium Products
              </p>
            </div>

          </div>

        </div>

        {/* Right */}
        <div className="relative">

          <div className="absolute inset-0 bg-[#C9A227]/20 blur-3xl rounded-full"></div>

          <Image
            src="/images/shoes/shoes.png"
            alt="Premium Shoes"
            width={650}
            height={650}
            priority
            className="relative rounded-3xl hover:scale-105 duration-500"
          />

        </div>

      </div>
    </section>
  );
}