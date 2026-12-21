import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/produk" element={<CatalogPage />} />
        <Route path="/produk/:slug" element={<ProductDetailPage />} />
        <Route
          path="*"
          element={
            <main className="min-h-screen bg-amber-50 px-5 py-16 text-emerald-950">
              <h1 className="text-3xl font-semibold">Halaman belum tersedia</h1>
              <p className="mt-3 text-stone-700">
                Halaman ini belum dibuat dalam prototipe.
              </p>
              <a
                href="/"
                className="mt-6 inline-flex min-h-11 items-center font-semibold text-emerald-900 underline hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
              >
                Kembali ke beranda
              </a>
            </main>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
