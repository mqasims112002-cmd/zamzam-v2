"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();

  const [password, setPassword] = useState("");

  function login() {
    if (password === "zamzam123") {
      localStorage.setItem("admin", "true");
      router.push("/admin/dashboard");
    } else {
      alert("Wrong Password");
    }
  }

  return (
    <main className="min-h-screen bg-[#111111] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#1a1a1a] rounded-3xl p-8 shadow-xl">

        <h1 className="text-4xl font-bold text-[#C9A227] text-center">
          Admin Login
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Zam Zam Collection
        </p>

        <input
          type="password"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mt-8 px-4 py-3 rounded-xl bg-[#111111] border border-gray-700 text-white outline-none"
        />

        <button
          onClick={login}
          className="w-full mt-6 bg-[#C9A227] text-black font-bold py-3 rounded-xl hover:bg-yellow-500 duration-300"
        >
          Login
        </button>

      </div>
    </main>
  );
}