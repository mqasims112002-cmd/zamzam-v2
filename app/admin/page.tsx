"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "../../lib/supabase";

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    const supabase = getSupabaseClient();
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/admin/login");
      } else {
        router.push("/admin/dashboard");
      }
    };
    void checkUser();
  }, [router]);

  return (
    <div className="min-h-screen bg-black text-[#C9A227] flex flex-col items-center justify-center gap-4">
      <div className="w-12 h-12 border-4 border-[#C9A227] border-t-transparent rounded-full animate-spin" />
      <p className="text-sm uppercase tracking-[4px] font-light">Loading Admin Session...</p>
    </div>
  );
}