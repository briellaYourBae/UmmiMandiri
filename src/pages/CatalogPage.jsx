import { useCallback, useState } from "react";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard.jsx";
import OrderModal from "../components/OrderModal.jsx";
import SiteLayout from "../components/SiteLayout.jsx";
import { generateWhatsAppContactLink } from "../lib/whatsapp.js";

export default function CatalogPage() {
  const [orderProduct, setOrderProduct] = useState(null);
  const closeOrder = useCallback(() => setOrderProduct(null), []);
  const askAboutMoreProducts = generateWhatsAppContactLink(
    "Halo, saya melihat katalog Poklahsar Ummi Mandiri. Apakah ada menu atau varian lain yang tersedia, termasuk Abon Lele Pedas? Mohon info nama produk, harga, stok, dan foto produknya. Terima kasih.",
  );

  return (
    <SiteLayout>
      <main>
        <header className="border-b border-gray-200 bg-[#f3eddf]">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Poklahsar Ummi Mandiri · Panembangan
            </p>
            <h1 className="font-display mt-3 text-5xl font-semibold sm:text-6xl">
              Katalog Produk
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-gray-700">
              Produk dengan foto kemasan tersedia. Harga dan stok mengikuti
              informasi penjual; konfirmasi kembali ketersediaannya sebelum
              memesan.
            </p>
          </div>
        </header>
        <section
          aria-label="Daftar produk"
          className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14"
        >
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} onOrder={setOrderProduct} />
              </li>
            ))}
          </ul>
          <aside className="mt-10 flex flex-col gap-5 rounded-2xl border border-emerald-900/15 bg-emerald-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
                Cari menu lain?
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-emerald-950 sm:text-3xl">
                Tanyakan langsung kepada penjual.
              </h2>
              <p className="mt-2 leading-6 text-gray-700">
                Varian Abon Lele Pedas belum ditampilkan karena belum ada foto
                kemasan khusus. Tanyakan ketersediaan dan pilihan menu lainnya
                melalui WhatsApp.
              </p>
            </div>
            <a
              href={askAboutMoreProducts}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-lg bg-emerald-800 px-5 py-3 text-center font-semibold text-white hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            >
              Tanya menu via WhatsApp
              <span className="sr-only"> (membuka tab baru)</span>
            </a>
          </aside>
        </section>
      </main>
      {orderProduct && (
        <OrderModal
          key={orderProduct.slug}
          products={products}
          initialProduct={orderProduct}
          onClose={closeOrder}
        />
      )}
    </SiteLayout>
  );
}
