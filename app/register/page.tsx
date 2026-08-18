"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";

export default function RegisterPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      if (error.code === "user_already_exists") {
        alert("このメールアドレスはすでに登録されています");
      } else {
        alert("登録に失敗しました");
      }
      return;
    }

    alert("登録が完了しました。ログインしてください。");
    router.push("/login");
  };

  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <h1 className="text-2xl font-bold mb-6">会員登録</h1>

      <input
        type="email"
        placeholder="メールアドレス"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="password"
        placeholder="パスワード"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-3 rounded mb-6"
      />

      <button
        onClick={handleRegister}
        className="w-full rounded bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
      >
        会員登録
      </button>
    </main>
  );
}
