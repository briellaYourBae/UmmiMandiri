import { Link } from "react-router-dom";

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#fffcf5] text-emerald-950">
      <header className="border-t-4 border-amber-400 border-b border-emerald-950/10 bg-[#fffcf5]">
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8"
        >
          <Link
            to="/"
            className="inline-flex min-h-11 flex-col justify-center hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
          >
            <span className="font-display text-lg font-bold leading-tight">
              Ummi Mandiri
            </span>
            <span className="mt-1 hidden text-[0.65rem] font-medium uppercase tracking-[0.16em] text-stone-600 sm:block">
              Poklahsar · Panembangan
            </span>
          </Link>
          <div className="flex items-center gap-2 text-sm font-medium sm:gap-7">
            <Link
              to="/produk"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-1 hover:border-amber-500 hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Katalog
            </Link>
            <a
              href="/#profil"
              className="inline-flex min-h-11 items-center border-b-2 border-transparent px-1 hover:border-amber-500 hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Profil
            </a>
          </div>
        </nav>
      </header>
      {children}
      <footer className="bg-emerald-950 px-5 py-9 text-sm text-amber-50 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xl font-semibold">Ummi Mandiri</p>
            <p className="mt-2 max-w-lg leading-6 text-emerald-100">
              Dusun II, Desa Panembangan, Kecamatan Cilongok, Kabupaten
              Banyumas.
            </p>
          </div>
          <Link
            to="/produk"
            className="inline-flex min-h-11 items-center font-medium text-amber-200 underline decoration-amber-500 underline-offset-4 hover:text-white active:text-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
          >
            Lihat katalog produk
          </Link>
        </div>
      </footer>
    </div>
  );
}
