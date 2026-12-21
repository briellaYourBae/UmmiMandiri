import settings from "../data/settings.json";

const rupiah = new Intl.NumberFormat("id-ID");

export function isWhatsAppConfigured() {
  return /^[1-9]\d{7,14}$/.test(settings.whatsappNumber);
}

export function generateWhatsAppContactLink(message) {
  if (!isWhatsAppConfigured()) {
    throw new Error("Nomor WhatsApp belum valid.");
  }
  if (typeof message !== "string" || !message.trim()) {
    throw new Error("Pesan WhatsApp tidak boleh kosong.");
  }

  return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function generateWhatsAppLink({
  product,
  variant,
  qty,
  buyerName,
  address,
  note = "",
}) {
  if (!isWhatsAppConfigured()) {
    throw new Error("Nomor WhatsApp belum valid.");
  }
  if (
    !product ||
    typeof product !== "object" ||
    typeof product.name !== "string" ||
    !product.name.trim() ||
    !Number.isSafeInteger(product.priceIdr) ||
    product.priceIdr < 1
  ) {
    throw new Error("Data produk tidak valid.");
  }
  if (!Number.isSafeInteger(qty) || qty < 1) {
    throw new Error("Jumlah minimal 1 dan harus berupa bilangan bulat.");
  }
  if (typeof buyerName !== "string" || !buyerName.trim()) {
    throw new Error("Nama pembeli wajib diisi.");
  }
  if (typeof address !== "string" || !address.trim()) {
    throw new Error("Alamat pengiriman wajib diisi.");
  }
  if (typeof note !== "string") {
    throw new Error("Catatan pesanan tidak valid.");
  }
  if (variant && variant !== product.variant) {
    throw new Error("Varian tidak sesuai dengan produk yang dipilih.");
  }

  const subtotal = product.priceIdr * qty;
  if (!Number.isSafeInteger(subtotal)) {
    throw new Error("Total pesanan tidak valid.");
  }

  const variantText = variant ? ` (${variant})` : "";
  const lines = [
    `Halo Mas, aku mau beli *${product.name}*${variantText} sebanyak ${qty}.`,
    `Total: Rp ${rupiah.format(subtotal)}`,
    `Nama: ${buyerName.trim()}`,
    `Alamat Kirim: ${address.trim()}`,
    ...(note.trim() ? [`Catatan: ${note.trim()}`] : []),
    "Mohon dibantu dicek ongkir dan ketersediaannya ya, terima kasih.",
  ];

  return `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
