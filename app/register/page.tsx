"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      // ★ 波線が消える安全な書き方
      setUser(data?.user ?? null);
    };

    loadUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <header className="w-full bg-emerald-700 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">青森バドコネクト</h1>

      {/* ★ ログインしている時だけ右上に表示 ★ */}
      {user && (
        <div className="flex items-center gap-4">
          <span className="font-medium">ログイン中：{user.email}</span>
          <button
            onClick={handleLogout}
            className="rounded border border-white px-3 py-1 hover:bg-white hover:text-emerald-700 transition"
          >
            ログアウト
          </button>
        </div>
      )}
    </header>
  );
}
