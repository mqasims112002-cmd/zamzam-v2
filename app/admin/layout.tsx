"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { getSupabaseClient } from "../../lib/supabase";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [sessionEmail, setSessionEmail] = useState("");

  const isPublicRoute =
    pathname === "/admin" ||
    pathname === "/admin/login" ||
    pathname === "/admin/reset-password";

  useEffect(() => {
    if (isPublicRoute) {
      setLoading(false);
      return;
    }

    const supabase = getSupabaseClient();
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/admin/login");
      } else {
        setSessionEmail(session.user?.email || "");
        setLoading(false);
      }
    };

    void checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" && !isPublicRoute) {
        router.push("/admin/login");
      } else if (event === "SIGNED_IN" && session) {
        setSessionEmail(session.user?.email || "");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [pathname, router, isPublicRoute]);

  async function handleLogout() {
    const confirmed = window.confirm("Are you sure you want to sign out?");
    if (!confirmed) return;
    try {
      const supabase = getSupabaseClient();
      await supabase.auth.signOut();
      router.push("/admin/login");
    } catch (err) {
      console.error(err);
    }
  }

  if (loading && !isPublicRoute) {
    return (
      <div className="min-h-screen bg-black text-[#C9A227] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-[#C9A227] border-t-transparent rounded-full animate-spin" />
        <p className="text-sm uppercase tracking-[4px] font-light">Authenticating Concierge...</p>
      </div>
    );
  }

  // Render public pages directly (Login, Reset Password, etc.)
  if (isPublicRoute) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between">
      <div className="flex-1 flex flex-col">
        {/* Admin Navigation Header */}
        <header className="bg-neutral-950 border-b border-neutral-900 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/admin/dashboard" className="flex items-center gap-2">
                <span className="text-lg font-black text-[#C9A227] tracking-tight">
                  ZAM ZAM
                </span>
                <span className="bg-neutral-900 border border-neutral-800 text-[10px] uppercase tracking-wider text-neutral-400 px-2 py-0.5 rounded">
                  Admin
                </span>
              </Link>

              {/* Quick links */}
              <nav className="hidden sm:flex items-center gap-4 text-xs font-semibold text-neutral-400">
                <Link href="/admin/dashboard" className="hover:text-white transition">Dashboard</Link>
                <Link href="/admin/products" className="hover:text-white transition">Products</Link>
                <Link href="/admin/orders" className="hover:text-white transition">Orders</Link>
                <Link href="/admin/settings" className="hover:text-white transition">Settings</Link>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <span className="hidden md:inline text-xs text-neutral-500 font-light truncate max-w-[150px]">
                {sessionEmail}
              </span>
              <button
                onClick={handleLogout}
                className="text-xs font-semibold text-red-400 hover:text-red-300 border border-red-950 hover:bg-red-950/20 px-3 py-1.5 rounded-lg transition cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1">
          {children}
        </div>
      </div>

      {/* Admin mini footer */}
      <footer className="bg-neutral-950 text-center text-[10px] text-neutral-600 py-4 border-t border-neutral-900">
        Zam Zam Collection Admin Console • All Rights Reserved
      </footer>
    </div>
  );
}
