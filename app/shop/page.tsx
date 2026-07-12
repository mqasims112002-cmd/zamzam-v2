import Header from "../../components/Header";
import Products from "../../components/Products";
import Footer from "../../components/Footer";

type ShopPageProps = {
  searchParams: Promise<{
    category?: string;
  }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Header />

      <section className="py-16 text-center">
        <h1 className="text-5xl font-bold text-[#C9A227]">
          {category
            ? `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`
            : "Shop"}
        </h1>

        <p className="mt-4 text-gray-400">
          {category
            ? `Browse our ${category} collection.`
            : "Browse all our premium collections."}
        </p>
      </section>

      <Products category={category} />

      <Footer />
    </main>
  );
}