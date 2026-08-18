"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";
import Link from "next/link";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
    };
    loadUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-sm text-gray-600 mb-2">青森県のバドミントン仲間を見つけよう</p>

      <h1 className="text-3xl font-bold mb-4">練習したい人と、すぐにつながる</h1>

      <p className="text-gray-700 leading-relaxed mb-8">
        地域・日付・レベルから練習募集を探したり、
        自分で新しく練習募集を作成することができます。
      </p>

      <button className="w-full bg-emerald-700 text-white py-3 rounded-lg font-semibold hover:bg-emerald-800 transition mb-12">
        練習募集を探す
      </button>

      <h2 className="text-xl font-bold mb-4">新着の練習募集</h2>

      <div className="rounded-lg border p-6 bg-white text-center text-gray-600 mb-12">
        現在、表示できる募集はありません。
      </div>

      <div className="rounded-lg border p-6 bg-white text-center">
        {user ? (
          <>
            <p className="mb-4 font-medium">ログイン中：{user.email}</p>

            <button
              onClick={handleLogout}
              className="block w-full rounded bg-red-600 py-3 font-semibold text-white hover:bg-red-700"
            >
              ログアウト
            </button>
          </>
        ) : (
          <>
            <p className="mb-4 font-medium">ログインしていません</p>

            <Link
              href="/login"
              className="block w-full rounded bg-emerald-700 py-3 mb-3 font-semibold text-white hover:bg-emerald-800"
            >
              ログイン
            </Link>

            <Link
              href="/register"
              className="block w-full rounded bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
            >
              会員登録
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
