import { Link } from "react-router-dom";

const rupiah = new Intl.NumberFormat("id-ID");

export default function ProductCard({ product, onOrder }) {
  const summary = [
    product.variant,
    `${product.weightGrams} g`,
    `Stok: ${product.stock}`,
  ]
    .filter(Boolean)
    .join(" • ");

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-4 transition-shadow hover:shadow-md sm:p-5">
      <img
        src={product.image}
        alt={`Kemasan ${product.name}${product.variant ? ` ${product.variant}` : ""}`}
        width={product.imageWidth}
        height={product.imageHeight}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full rounded-lg bg-[#F3F4F6] object-contain"
      />
      <h2 className="mt-4 text-xl font-semibold text-gray-950">
        {product.name}
      </h2>
      <p className="mt-1 text-sm text-gray-600">{summary}</p>
      <p className="mt-3 text-lg font-bold text-emerald-800">
        Rp {rupiah.format(product.priceIdr)}
      </p>
      <div className="mt-auto flex gap-2 pt-4">
        <Link
          to={`/produk/${product.slug}`}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-emerald-800 px-3 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-50 active:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Detail
        </Link>
        <button
          type="button"
          onClick={() => onOrder(product)}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-emerald-800 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          + Beli via WA
        </button>
      </div>
    </article>
  );
}
