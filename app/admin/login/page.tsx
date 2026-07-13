"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "../../../lib/supabase";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [view, setView] = useState<"login" | "forgot">("login");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg("Please enter both email and password.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (error) {
        throw new Error(error.message || "Invalid credentials.");
      }

      router.push("/admin");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg("Please enter your email address.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });

      if (error) {
        throw new Error(error.message || "Could not send reset email.");
      }

      setSuccessMsg("Reset instructions have been sent to your email.");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to trigger reset.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
      {/* ambient gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#C9A227]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md rounded-3xl p-[1px] bg-gradient-to-tr from-neutral-800/80 via-neutral-900 to-[#C9A227]/40 shadow-2xl relative z-10">
        <div className="bg-neutral-950/90 rounded-3xl p-8 md:p-10 space-y-6">
          
          {view === "login" ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-extrabold text-[#C9A227] tracking-tight">
                  Admin Login
                </h1>
                <p className="text-neutral-500 text-xs mt-2 uppercase tracking-[4px]">
                  Zam Zam Collection
                </p>
              </div>

              {errorMsg && (
                <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400 text-center animate-pulse">
                  {errorMsg}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="admin@zamzamcollection.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-900 text-white outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setView("forgot");
                        setErrorMsg("");
                        setSuccessMsg("");
                      }}
                      className="text-[10px] text-[#C9A227] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-900 text-white outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-[#C9A227] to-[#AA7C11] text-black font-extrabold rounded-xl text-center shadow-[0_4px_20px_rgba(201,162,39,0.25)] hover:shadow-[0_4px_35px_rgba(201,162,39,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 cursor-pointer text-sm font-semibold"
              >
                {loading ? "Authenticating..." : "Login"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div className="text-center">
                <h1 className="text-3xl font-extrabold text-[#C9A227] tracking-tight">
                  Reset Password
                </h1>
                <p className="text-neutral-500 text-xs mt-2 uppercase tracking-[4px]">
                  Zam Zam Collection
                </p>
              </div>

              {errorMsg && (
                <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400 text-center animate-pulse">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="p-4 rounded-xl border border-green-500/30 bg-green-500/10 text-xs text-green-400 text-center">
                  {successMsg}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="admin@zamzamcollection.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-900 text-white outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-[#C9A227] to-[#AA7C11] text-black font-extrabold rounded-xl text-center shadow-[0_4px_20px_rgba(201,162,39,0.25)] hover:shadow-[0_4px_35px_rgba(201,162,39,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 cursor-pointer text-sm font-semibold"
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setView("login");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="w-full py-3 border border-neutral-800 text-neutral-400 font-semibold rounded-xl text-center hover:bg-neutral-900/60 hover:text-white transition duration-300 text-xs cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </main>
  );
}
