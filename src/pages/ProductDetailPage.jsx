import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../data/products.json";
import OrderModal from "../components/OrderModal.jsx";
import SiteLayout from "../components/SiteLayout.jsx";

const rupiah = new Intl.NumberFormat("id-ID");

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const [orderOpen, setOrderOpen] = useState(false);
  const closeOrder = useCallback(() => setOrderOpen(false), []);

  if (!product) {
    return (
      <SiteLayout>
        <main className="mx-auto max-w-6xl px-5 py-16">
          <h1 className="text-3xl font-semibold">Produk tidak ditemukan</h1>
          <Link
            to="/produk"
            className="mt-5 inline-flex min-h-11 items-center underline hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
          >
            Kembali ke katalog
          </Link>
        </main>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          to="/produk"
          className="inline-flex min-h-11 items-center font-medium text-emerald-900 underline decoration-amber-500 underline-offset-4 hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
        >
          Kembali ke katalog
        </Link>
        <article className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <figure className="self-start rounded-2xl border border-emerald-950/10 bg-amber-100/70 p-3 sm:p-5">
            <img
              src={product.image}
              alt={`Kemasan ${product.name}${product.variant ? ` ${product.variant}` : ""}`}
              width="800"
              height="600"
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-xl bg-[#F3F4F6] object-contain"
            />
            <figcaption className="px-1 pb-1 pt-4 text-xs font-medium uppercase tracking-[0.14em] text-stone-600">
              Foto kemasan produk
            </figcaption>
          </figure>
          <div className="py-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
              Produk Ummi Mandiri · {product.weightGrams} g
            </p>
            <h1 className="font-display mt-3 text-5xl font-semibold leading-tight sm:text-6xl">
              {product.name}
              {product.variant ? ` ${product.variant}` : ""}
            </h1>
            <p className="mt-5 text-lg leading-8 text-stone-700">
              {product.description}
            </p>
            <dl className="mt-7 divide-y divide-emerald-950/10 border-y border-emerald-950/10">
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-stone-600">Varian</dt>
                <dd className="font-semibold">{product.variant || "-"}</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-stone-600">Berat bersih</dt>
                <dd className="font-semibold">{product.weightGrams} g</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-stone-600">Ukuran kemasan</dt>
                <dd className="font-semibold">{product.packageSizeCm} cm</dd>
              </div>
              <div className="flex justify-between gap-4 py-4">
                <dt className="text-stone-600">Stok (data dummy)</dt>
                <dd className="font-semibold">{product.stock}</dd>
              </div>
            </dl>
            <div className="mt-7 rounded-xl border border-emerald-950/10 bg-white p-5 sm:p-6">
              <p className="text-sm font-medium text-stone-600">
                Harga satuan (data dummy)
              </p>
              <p className="font-display mt-1 text-3xl font-semibold">
                Rp {rupiah.format(product.priceIdr)}
              </p>
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                Beli via WhatsApp
              </button>
            </div>
          </div>
        </article>
      </main>
      {orderOpen && (
        <OrderModal
          key={product.slug}
          products={products}
          initialProduct={product}
          onClose={closeOrder}
        />
      )}
    </SiteLayout>
  );
}
