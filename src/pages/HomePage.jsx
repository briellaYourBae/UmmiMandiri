import { Link } from "react-router-dom";
import products from "../data/products.json";
import settings from "../data/settings.json";
import SiteLayout from "../components/SiteLayout.jsx";
import {
  generateWhatsAppContactLink,
  isWhatsAppConfigured,
} from "../lib/whatsapp.js";

const photos = [
  {
    src: "/img/catalog-abon-lele.jpg",
    alt: "Kemasan dengan tulisan Abon Lele",
    caption: "Kemasan bertuliskan Abon Lele",
    width: 800,
    height: 600,
  },
  {
    src: "/img/catalog-kerupuk-duri.jpg",
    alt: "Kemasan dengan tulisan Kerupuk Duri",
    caption: "Kemasan bertuliskan Kerupuk Duri",
    width: 800,
    height: 600,
  },
  {
    src: "/img/catalog-stick-duri.jpg",
    alt: "Kemasan dengan tulisan Stick Duri",
    caption: "Kemasan bertuliskan Stick Duri",
    width: 800,
    height: 600,
  },
  {
    src: "/img/catalog-pastelle.jpg",
    alt: "Kemasan dengan tulisan Pastel Ikan",
    caption: "Kemasan bertuliskan Pastel Ikan",
    width: 800,
    height: 600,
  },
];

export default function HomePage() {
  const contactHref = isWhatsAppConfigured()
    ? generateWhatsAppContactLink(
        "Halo, saya ingin bertanya tentang produk Poklahsar Ummi Mandiri.",
      )
    : null;

  return (
    <SiteLayout>
      <main>
        <section
          id="beranda"
          className="overflow-hidden border-b border-emerald-950/10 bg-[#f3eddf]"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-amber-600"
                />
                Poklahsar · Panembangan
              </p>
              <h1 className="font-display mt-5 text-5xl font-semibold leading-[1.04] text-emerald-950 sm:text-6xl">
                Olahan lele dari Panembangan, Banyumas.
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
                Kelompok pengolahan dan pemasaran hasil perikanan dengan
                beragam olahan lele.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/produk"
                  className="inline-flex min-h-12 items-center rounded-md bg-emerald-900 px-5 py-3 font-semibold text-white hover:bg-emerald-800 active:bg-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                >
                  Lihat katalog produk
                </Link>
                {contactHref && (
                  <a
                    href={contactHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 items-center rounded-md border border-emerald-900 px-5 py-3 font-semibold text-emerald-950 hover:bg-white/70 active:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                  >
                    Tanya melalui WhatsApp
                  </a>
                )}
              </div>
            </div>
            <figure className="relative mx-auto w-full max-w-2xl">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 right-8 top-5 rounded-2xl border border-amber-500/60 sm:-bottom-4 sm:-left-4 sm:right-12 sm:top-7"
              />
              <img
                src="/img/fullprodak-hero.jpg"
                alt="Foto bersama beberapa kemasan produk Poklahsar Ummi Mandiri"
                width="1600"
                height="1066"
                fetchPriority="high"
                className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-sm"
              />
              <figcaption className="relative mt-3 text-right text-xs font-medium uppercase tracking-[0.14em] text-stone-600">
                Dokumentasi kemasan produk
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="profil"
          aria-labelledby="profil-title"
          className="border-b border-emerald-950/10 bg-white"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                Profil kelompok
              </p>
              <h2
                id="profil-title"
                className="font-display mt-3 text-4xl font-semibold leading-tight sm:text-5xl"
              >
                Bertumbuh bersama dari desa.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-stone-700">
                Poklahsar Ummi Mandiri berlokasi di Dusun II, Desa Panembangan,
                Kecamatan Cilongok, Kabupaten Banyumas. Kelompok ini mengolah
                ikan lele menjadi pilihan produk dengan berat bersih 80 g per
                kemasan, tanpa bahan pengawet.
              </p>
            </div>
            <dl className="grid grid-cols-2 border-y border-emerald-950/15 py-6">
              <div className="border-r border-emerald-950/15 pr-4 sm:pr-8">
                <dt className="text-sm font-medium text-stone-600">
                  Mulai berdiri
                </dt>
                <dd className="font-display mt-2 text-2xl font-semibold text-emerald-950 sm:text-3xl">
                  31 Agustus 2020
                </dd>
              </div>
              <div className="pl-4 sm:pl-8">
                <dt className="text-sm font-medium text-stone-600">
                  Anggota aktif
                </dt>
                <dd className="font-display mt-2 text-2xl font-semibold text-emerald-950 sm:text-3xl">
                  16 orang
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="produk-unggulan"
          aria-labelledby="produk-title"
          className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20"
        >
          <div className="flex flex-col gap-4 border-b border-emerald-950/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                Portofolio produk
              </p>
              <h2
                id="produk-title"
                className="font-display mt-3 text-4xl font-semibold sm:text-5xl"
              >
                Olahan lele Ummi Mandiri
              </h2>
            </div>
            <Link
              to="/produk"
              className="inline-flex min-h-11 items-center font-semibold text-emerald-900 underline decoration-amber-500 underline-offset-4 hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
            >
              Lihat semua produk
            </Link>
          </div>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
            {products.map((product) => (
              <li key={product.slug}>
                <article className="group h-full overflow-hidden rounded-xl border border-emerald-950/10 bg-white transition-colors hover:border-amber-500/70">
                  <div className="bg-amber-100/70 p-3">
                    <img
                      src={product.image}
                      alt={`Kemasan ${product.name}${product.variant ? ` ${product.variant}` : ""}`}
                      width={product.imageWidth}
                      height={product.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full rounded-lg bg-[#F3F4F6] object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex min-h-60 flex-col p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">
                      Berat bersih {product.weightGrams} g
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold">
                      {product.name}
                      {product.variant ? ` ${product.variant}` : ""}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-stone-700">
                      {product.description}
                    </p>
                    <Link
                      to={`/produk/${product.slug}`}
                      className="mt-auto inline-flex min-h-11 items-center pt-4 font-semibold text-emerald-900 underline decoration-amber-500 underline-offset-4 hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                    >
                      Lihat detail
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-stone-600">
            Harga dan ketersediaan dapat berubah. Konfirmasi melalui WhatsApp
            sebelum memesan.
          </p>
        </section>

        <section
          id="galeri"
          aria-labelledby="galeri-title"
          className="bg-emerald-950 py-14 text-white sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
                Galeri kemasan
              </p>
              <h2
                id="galeri-title"
                className="font-display mt-3 text-4xl font-semibold sm:text-5xl"
              >
                Produk dalam foto.
              </h2>
              <p className="mt-4 leading-7 text-emerald-100">
                Foto ditampilkan sesuai tulisan yang terlihat pada kemasan.
              </p>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {photos.map((photo) => (
                <li key={photo.caption}>
                  <figure className="group">
                    <div className="overflow-hidden rounded-xl border border-white/15 bg-white/10 p-2">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                      />
                    </div>
                    <figcaption className="mt-3 text-sm font-medium text-amber-100">
                      {photo.caption}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="kanal-penjualan"
          aria-labelledby="kanal-title"
          className="bg-[#f3eddf]"
        >
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-16 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">
                Kanal penjualan
              </p>
              <h2
                id="kanal-title"
                className="font-display mt-3 text-4xl font-semibold sm:text-5xl"
              >
                Temukan produk Ummi Mandiri.
              </h2>
            </div>
            <div>
              <p className="leading-7 text-stone-700">
                Penjualan dilakukan secara langsung, melalui WhatsApp dan
                Instagram, serta lewat titip jual lokal.
              </p>
              <a
                href={`https://www.instagram.com/${settings.instagramUsername}/`}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-emerald-900 underline decoration-amber-500 underline-offset-4 hover:text-emerald-700 active:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
              >
                Instagram @{settings.instagramUsername}
                <span className="sr-only"> (membuka tab baru)</span>
              </a>
              <div className="mt-6">
                <Link
                  to="/produk"
                  className="inline-flex min-h-12 items-center rounded-md bg-emerald-900 px-5 py-3 font-semibold text-white hover:bg-emerald-800 active:bg-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-900"
                >
                  Buka katalog produk
                </Link>
              </div>
              {!contactHref && (
                <p className="mt-3 text-sm text-stone-600">
                  Tautan WhatsApp belum ditampilkan karena nomor bisnis belum
                  dikonfirmasi.
                </p>
              )}
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}
