import { useEffect, useRef, useState } from "react";
import { generateWhatsAppLink } from "../lib/whatsapp.js";

const rupiah = new Intl.NumberFormat("id-ID");

export default function OrderModal({ products, initialProduct, onClose }) {
  const [productSlug, setProductSlug] = useState(initialProduct.slug);
  const [quantity, setQuantity] = useState("1");
  const [buyerName, setBuyerName] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const dialogRef = useRef(null);
  const product = products.find((item) => item.slug === productSlug);
  const variants = product?.variantGroup
    ? products.filter((item) => item.variantGroup === product.variantGroup)
    : [];
  const numericQuantity = Number(quantity);
  const subtotal =
    product && Number.isSafeInteger(numericQuantity) && numericQuantity > 0
      ? product.priceIdr * numericQuantity
      : 0;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const focusableSelector =
      'button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), a[href]';

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll(focusableSelector);
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("[data-dialog-close]")?.focus();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!buyerName.trim() || !address.trim()) {
      setError("Nama pembeli dan alamat wajib diisi.");
      return;
    }

    try {
      const link = generateWhatsAppLink({
        product,
        variant: product.variant,
        qty: numericQuantity,
        buyerName: buyerName.trim(),
        address: address.trim(),
        note: note.trim(),
      });
      window.location.assign(link);
    } catch (submitError) {
      setError(submitError.message);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-gray-950/50 p-0 sm:items-center sm:p-4">
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-emerald-800">
              Pesanan via WhatsApp
            </p>
            <h2
              id="order-title"
              className="mt-1 text-2xl font-semibold text-gray-950"
            >
              Form pemesanan
            </h2>
          </div>
          <button
            type="button"
            data-dialog-close
            onClick={onClose}
            aria-label="Tutup form"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-gray-300 text-xl hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            ×
          </button>
        </div>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="order-product"
              className="mb-1 block text-sm font-medium"
            >
              Nama produk
            </label>
            <input
              id="order-product"
              readOnly
              value={`${product.name}${product.variant ? ` (${product.variant})` : ""}`}
              className="min-h-11 w-full rounded-lg border border-gray-300 bg-gray-100 px-3 text-gray-700"
            />
          </div>
          {variants.length > 1 && (
            <div>
              <label
                htmlFor="order-variant"
                className="mb-1 block text-sm font-medium"
              >
                Varian
              </label>
              <select
                id="order-variant"
                value={productSlug}
                onChange={(event) => {
                  setProductSlug(event.target.value);
                  setError("");
                }}
                className="min-h-11 w-full rounded-lg border border-gray-300 bg-white px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                {variants.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.variant}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label
              htmlFor="order-quantity"
              className="mb-1 block text-sm font-medium"
            >
              Jumlah
            </label>
            <input
              id="order-quantity"
              type="number"
              min="1"
              step="1"
              required
              value={quantity}
              onChange={(event) => {
                setQuantity(event.target.value);
                setError("");
              }}
              className="min-h-11 w-full rounded-lg border border-gray-300 px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            />
          </div>
          <div>
            <label
              htmlFor="buyer-name"
              className="mb-1 block text-sm font-medium"
            >
              Nama pembeli
            </label>
            <input
              id="buyer-name"
              type="text"
              autoComplete="name"
              required
              value={buyerName}
              onChange={(event) => {
                setBuyerName(event.target.value);
                setError("");
              }}
              className="min-h-11 w-full rounded-lg border border-gray-300 px-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            />
          </div>
          <div>
            <label
              htmlFor="shipping-address"
              className="mb-1 block text-sm font-medium"
            >
              Alamat / kota pengiriman
            </label>
            <textarea
              id="shipping-address"
              required
              rows="2"
              placeholder="rt/rw - desa - kecamatan - kabupaten/kota - provinsi"
              value={address}
              onChange={(event) => {
                setAddress(event.target.value);
                setError("");
              }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            />
          </div>
          <div>
            <label
              htmlFor="order-note"
              className="mb-1 block text-sm font-medium"
            >
              Catatan tambahan{" "}
              <span className="font-normal text-gray-600">(opsional)</span>
            </label>
            <textarea
              id="order-note"
              rows="2"
              placeholder="Kirim sore"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
            />
          </div>
          <div className="rounded-lg bg-emerald-50 p-4 text-sm">
            <p className="flex justify-between gap-3">
              <span>Harga satuan</span>
              <span>Rp {rupiah.format(product.priceIdr)}</span>
            </p>
            <p className="mt-2 flex justify-between gap-3">
              <span>Jumlah</span>
              <span>{quantity || 0}</span>
            </p>
            <p className="mt-3 flex justify-between gap-3 border-t border-emerald-200 pt-3 font-bold text-emerald-900">
              <span>Total</span>
              <span>Rp {rupiah.format(subtotal)}</span>
            </p>
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-emerald-800 px-4 py-3 font-semibold text-white hover:bg-emerald-900 active:bg-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Kirim Pesanan ke WhatsApp
          </button>
        </form>
      </section>
    </div>
  );
}
