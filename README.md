# 🐟 Poklahsar Ummi Mandiri

Prototipe UI/UX e-business statis untuk katalog produk dan pemesanan langsung melalui WhatsApp. Aplikasi dibuat dengan React, Vite, Tailwind CSS, dan React Router.

## 👥 Peran dalam proyek

| Ikon | Pihak | Peran |
| --- | --- | --- |
| 🧑‍💻 | **brielladev** | Pengembang kode website dan perantara pengerjaan proyek. |
| 🤝 | **Kelompok Terang Sore** | Kelompok yang dibantu dalam pembuatan prototipe ini. |
| 🐟 | **Poklahsar Ummi Mandiri** | Mitra usaha yang diprofilkan; informasi produk dan materi usaha disediakan untuk proyek. |

Singkatnya, **brielladev membuat kode**, **Kelompok Terang Sore dibantu melalui pengerjaan ini**, dan **Poklahsar Ummi Mandiri adalah mitra usaha yang ditampilkan**. Peran-peran ini berbeda; brielladev bukan pemilik usaha atau pemilik otomatis atas materi yang digunakan.

## 🗂️ Isi proyek

- Beranda profil Poklahsar Ummi Mandiri.
- Katalog dan detail produk.
- Form pemesanan yang menghitung subtotal dan menyiapkan pesan WhatsApp.
- Tombol untuk menanyakan menu atau varian lain kepada penjual.
- Foto produk dan foto utama disimpan di `public/img/`.

🔗 Route yang tersedia:

| Route | Isi |
| --- | --- |
| `/` | Beranda dan profil kelompok |
| `/produk` | Katalog produk |
| `/produk/:slug` | Detail produk |

Halaman privasi, QR feedback, admin, dan login admin belum tersedia di versi ini.

## 🧰 Persyaratan

- Node.js versi `20.19.x` atau `22.12` ke atas
- npm, disertakan bersama Node.js
- Git hanya diperlukan untuk mengambil atau menerbitkan proyek melalui GitHub

## ▶️ Menjalankan dari awal

### 1️⃣ Ambil kode

Untuk menyalin repository GitHub:

```bash
git clone <URL-REPOSITORY-GITHUB>
cd <NAMA-FOLDER-PROYEK>
```

Jika menerima proyek sebagai ZIP, ekstrak ZIP lalu buka folder proyek di VS Code.

### 2️⃣ Pasang dependency

Buka terminal di folder proyek, lalu jalankan:

```bash
npm ci
```

### 3️⃣ Jalankan untuk pengembangan

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

### 4️⃣ Build dan cek hasil produksi

```bash
npm run build
npm run preview
```

Vite membuat hasil build di folder `dist/`. Perintah preview menampilkan hasil build secara lokal; gunakan alamat yang tercetak di terminal.

## 🖼️ Memperbarui produk dan foto

Data katalog berada di `src/data/products.json`. Untuk setiap produk, perbarui nama, varian, harga, stok, berat, deskripsi, dan path foto berdasarkan informasi yang sudah dikonfirmasi pemilik produk.

Harga dan stok yang saat ini ada di file adalah **data dummy prototipe**, bukan informasi stok atau harga aktual. Sebelum situs dipublikasikan sebagai katalog usaha, ganti dengan data yang sudah disetujui penjual.

Foto produk berada di `public/img/`. Path seperti `/img/catalog-abon-lele.jpg` di `products.json` mengarah ke file `public/img/catalog-abon-lele.jpg`. Foto yang dipakai oleh katalog saat ini:

- `catalog-abon-lele.jpg`
- `catalog-kerupuk-duri.jpg`
- `catalog-stick-duri.jpg`
- `catalog-pastelle.jpg`
- `fullprodak-hero.jpg` untuk foto utama beranda

Saat mengganti foto, pastikan nama file dan nilai `image` cocok. Nilai `imageWidth` dan `imageHeight` di data digunakan sebagai dimensi sumber; tampilan kartu menjaga rasio gambar yang seragam. `AbonLele.jpeg` disimpan sebagai foto sumber, sedangkan katalog memakai versi lebih ringan `catalog-abon-lele.jpg`. Foto utama beranda menggunakan `fullprodak-hero.jpg`.

Varian Abon Lele Pedas belum ditampilkan di katalog karena belum ada foto kemasan khusus yang dikonfirmasi. Pengunjung dapat menanyakan varian atau menu lainnya melalui tombol WhatsApp di katalog.

## 📲 Mengatur WhatsApp

Nomor dan pesan tautan WhatsApp dikelola di `src/data/settings.json`. Nomor saat ini sudah dinormalisasi ke format internasional dari nomor yang diberikan pemilik.

Jika nomor berubah, isi `whatsappNumber` dengan digit saja, termasuk kode negara, tanpa tanda `+`, spasi, atau tanda hubung. Contoh format Indonesia: `6281234567890`.

Nomor WhatsApp adalah informasi publik di aplikasi statis dan dapat terlihat dari kode situs. Jangan masukkan nomor pribadi yang tidak diizinkan untuk dipublikasikan.

🛒 Alur pemesanan:

1. Pengunjung membuka katalog atau detail produk.
2. Tombol beli membuka form pemesanan. Pengunjung mengisi jumlah, nama, dan alamat.
3. Halaman menghitung subtotal dan membentuk pesan pesanan yang sudah di-encode.
4. Form mengarahkan pengunjung ke `wa.me`. Pengunjung meninjau lalu mengirim pesannya di WhatsApp.

Nama, alamat, dan catatan pesanan tidak disimpan oleh situs ini. Data tersebut dimasukkan ke pesan WhatsApp dari browser pengunjung. Situs tidak menerima konfirmasi pesanan.

## 📤 Menerbitkan ke GitHub

1. Buat repository baru di GitHub. Jika repository akan diisi dari folder proyek ini, buat repository kosong agar tidak terjadi konflik commit awal.
2. Dari terminal proyek, periksa apakah remote GitHub sudah terpasang:

   ```bash
   git remote -v
   ```

3. Jika belum ada remote, hubungkan repository. Ganti placeholder dengan URL repository Anda:

   ```bash
   git remote add origin <URL-REPOSITORY-GITHUB>
   ```

4. Commit dan push kode:

   ```bash
   git add .
   git commit -m "Prepare Ummi Mandiri prototype"
   git branch -M main
   git push -u origin main
   ```

Untuk pembaruan berikutnya, jalankan `git add .`, `git commit -m "Pesan perubahan"`, lalu `git push`.

## 🚀 Deploy ke Vercel

1. Masuk ke Vercel dan pilih **Add New Project**.
2. Hubungkan akun GitHub, lalu pilih repository proyek ini.
3. Pastikan root directory adalah root proyek dan pengaturan build berikut digunakan:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Pilih **Deploy**. Vercel akan membangun situs dan memberi URL deployment.
5. Push ke branch yang terhubung untuk memicu deployment berikutnya.

`vercel.json` mengarahkan route React Router kembali ke `index.html`, sehingga route seperti `/produk/abon-lele-original` dapat dibuka langsung atau dimuat ulang.

## ⚠️ Batasan prototipe

- Tidak ada backend, database, akun, atau penyimpanan pesanan.
- Tidak ada keranjang atau checkout internal.
- Tidak ada payment gateway atau pembayaran di dalam situs.
- Stok dan harga tidak diperbarui otomatis.
- Tautan WhatsApp hanya membuka percakapan yang berisi detail pesanan; penjual memeriksa ketersediaan dan ongkir secara manual.

Jangan menyajikan prototipe ini sebagai sistem produksi atau mengklaim fitur backend, pembayaran, autentikasi, dan penyimpanan data sudah berjalan.

## 📄 Atribusi kode dan materi

Kode website ini dibuat oleh **brielladev** sebagai pengembang/perantara untuk membantu **Kelompok Terang Sore**, dengan mengikuti proposal dan materi yang diberikan untuk proyek.

Pernyataan ini menjelaskan peran pengerjaan, bukan pengalihan hak atau pembebasan tanggung jawab hukum. Informasi produk, foto, merek, dan materi proposal berasal dari bahan yang diserahkan untuk proyek; kepemilikan dan izin penggunaannya tetap mengikuti pemilik masing-masing. Kelompok/pemilik materi perlu memeriksa kebenaran informasi serta memastikan izin publikasi foto, merek, dan materi sebelum deployment. brielladev tidak menyatakan telah melakukan audit independen atas seluruh materi tersebut. Jika ada informasi keliru atau keberatan hak cipta, hentikan publikasi bagian terkait dan koordinasikan koreksi dengan pemilik materi atau pemegang hak.
