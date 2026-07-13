"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "../../../lib/supabase";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const supabase = getSupabaseClient();
    const verifySession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        setErrorMsg("Session expired or invalid. Please request a new link.");
      }
    };
    void verifySession();
  }, []);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) {
      setErrorMsg("Please enter a new password.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const supabase = getSupabaseClient();
      const { error } = await supabase.auth.updateUser({
        password: password.trim(),
      });

      if (error) {
        throw new Error(error.message || "Failed to update password.");
      }

      setSuccessMsg("Password updated successfully. Redirecting...");
      setTimeout(() => {
        router.push("/admin/login");
      }, 2000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Password update failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
      {/* ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#C9A227]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md rounded-3xl p-[1px] bg-gradient-to-tr from-neutral-800/80 via-neutral-900 to-[#C9A227]/40 shadow-2xl relative z-10">
        <div className="bg-neutral-950/90 rounded-3xl p-8 md:p-10 space-y-6">
          <form onSubmit={handleReset} className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-extrabold text-[#C9A227] tracking-tight">
                Update Password
              </h1>
              <p className="text-neutral-500 text-xs mt-2 uppercase tracking-[4px]">
                Zam Zam Collection
              </p>
            </div>

            {errorMsg && (
              <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-xs text-red-400 text-center">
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
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-900 text-white outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-wider text-neutral-400 font-bold">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black border border-neutral-900 text-white outline-none focus:border-[#C9A227]/60 focus:ring-1 focus:ring-[#C9A227]/40 transition-all text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-[#C9A227] to-[#AA7C11] text-black font-extrabold rounded-xl text-center shadow-[0_4px_20px_rgba(201,162,39,0.25)] hover:shadow-[0_4px_35px_rgba(201,162,39,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 cursor-pointer text-sm font-semibold"
            >
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
