import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-emerald-700 px-6 py-5 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <h1 className="text-xl font-bold">青森バドコネクト</h1>

          <nav className="flex gap-4 text-sm">
            <Link href="/login" className="hover:underline">
              ログイン
            </Link>
            <Link href="/signup" className="hover:underline">
              会員登録
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <p className="mb-3 font-medium text-emerald-700">
          青森県のバドミントン仲間を見つけよう
        </p>

        <h2 className="mb-6 text-4xl font-bold text-slate-900">
          練習したい人と、すぐにつながる
        </h2>

        <p className="mx-auto mb-10 max-w-2xl text-slate-600">
          地域、日時、競技レベルから練習を探したり、
          自分で新しい練習会を募集したりできます。
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/practices"
            className="rounded-lg bg-emerald-700 px-7 py-3 font-semibold text-white hover:bg-emerald-800"
          >
            練習募集を探す
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            新着の練習募集
          </h3>
          <p className="text-slate-500">
            現在、表示できる募集はありません。
          </p>
        </div>
      </section>
    </main>
  );
}