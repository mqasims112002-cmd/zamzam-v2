import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Header />

      <section className="max-w-5xl mx-auto px-6 py-20">

        <h1 className="text-5xl font-bold text-[#C9A227] text-center">
          Contact Us
        </h1>

        <p className="text-center text-gray-400 mt-4">
          We&apos;d love to hear from you.
        </p>

        <div className="mt-16 grid md:grid-cols-2 gap-10">

          <div className="bg-[#1a1a1a] p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-[#C9A227] mb-6">
              Contact Information
            </h2>

            <p className="mb-4">
              📍 Barkas, Hyderabad
            </p>

            <p className="mb-4">
              📞 +91 9398239063
            </p>

            <p className="mb-4">
              📞 +91 8247495384
            </p>

            <p className="mb-4">
              📷 Instagram: @zamzam_collection_barkas
            </p>

            <p>
              📘 Facebook: Zamzamcollectionbarkas
            </p>
          </div>

          <div className="bg-[#1a1a1a] p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-[#C9A227] mb-6">
              Quick Actions
            </h2>

            <a
              href="https://wa.me/919398239063"
              target="_blank"
              className="block bg-[#C9A227] text-center text-black py-4 rounded-xl font-bold mb-4"
            >
              WhatsApp Us
            </a>

            <a
              href="https://maps.app.goo.gl/SnBj6kfqnpvijeCo7?g_st=ac"
              target="_blank"
              className="block border border-[#C9A227] text-center py-4 rounded-xl"
            >
              Open Google Maps
            </a>
          </div>

        </div>

      </section>

      <Footer />
    </main>
  );
}