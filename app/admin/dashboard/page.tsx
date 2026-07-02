"use client";

import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#111111] text-white p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-[#C9A227]">
          Admin Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          Welcome to Zam Zam Collection Admin Panel
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <Link
            href="/admin/products"
            className="bg-[#1a1a1a] rounded-2xl p-8 hover:bg-[#222] transition"
          >
            <h2 className="text-2xl font-bold">
              📦 Products
            </h2>

            <p className="mt-2 text-gray-400">
              Add, edit and delete products.
            </p>
          </Link>

          <Link
            href="/admin/orders"
            className="bg-[#1a1a1a] rounded-2xl p-8 hover:bg-[#222] transition"
          >
            <h2 className="text-2xl font-bold">
              🛒 Orders
            </h2>

            <p className="mt-2 text-gray-400">
              View customer orders.
            </p>
          </Link>

          <Link
            href="/"
            className="bg-[#1a1a1a] rounded-2xl p-8 hover:bg-[#222] transition"
          >
            <h2 className="text-2xl font-bold">
              🌐 View Website
            </h2>

            <p className="mt-2 text-gray-400">
              Open the live website.
            </p>
          </Link>

        </div>

      </div>

    </main>
  );
}