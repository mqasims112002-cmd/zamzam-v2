import Header from "../components/Header";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Products from "../components/Products";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Header />
      <Hero />
      <Categories />
      <Products />
      <Footer />
    </main>
  );
}