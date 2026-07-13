import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Products from "../../components/Products";

export default function ShoesPage() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Header />

      <section className="py-16 text-center">
        <h1 className="text-5xl font-bold text-[#C9A227]">
          Arba Chappals Collection
        </h1>

        <p className="mt-4 text-gray-400">
          Premium imported Arba Chappals for every style.
        </p>
      </section>

      <Products category="shoes" />

      <Footer />
    </main>
  );
}