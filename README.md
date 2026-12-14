# CV. Putra Nugraha — Company Profile & B2B E-Catalog

Aplikasi web monolitik berbasis **Laravel + Inertia.js + React** yang berfungsi sebagai **Company Profile Publik** sekaligus sistem **B2B E-Catalog** untuk pengadaan barang dan jasa, lengkap dengan pengelolaan katalog INAPROC, keranjang & checkout, permohonan negosiasi harga (RFQ/SPH), verifikasi klien B2B, pelacakan pesanan, serta penerbitan dan pengarsipan dokumen transaksi.

---

## 1. Ringkasan Platform & 3 Zona Aplikasi

Arsitektur aplikasi dibagi menjadi 3 zona akses utama:

1. **Zona 1 — Publik**
   - Rute utama: `/`, `/katalog`, `/katalog/{product}`, `/tentang-kami`, `/portofolio`, `/testimoni`, `/kontak`, `/kebijakan-privasi`.
   - Menampilkan profil perusahaan, legalitas, rekam jejak proyek, serta etalase E-Catalog publik untuk produk dan layanan aktif.

2. **Zona 2 — Portal Buyer**
   - Rute utama: `/portal` serta seluruh rute di bawah `/buyer/*` (`/buyer/dashboard`, `/buyer/products/{product}`, `/buyer/cart`, `/buyer/checkout`, `/buyer/quotations`, `/buyer/orders`, `/buyer/invoices`, `/buyer/services`, `/buyer/profile`, `/buyer/help`).
   - Menggunakan komponen navigasi `resources/js/Components/Buyer/BuyerSidebar.jsx` dan `resources/js/Components/Buyer/BuyerNavbar.jsx`.
   - Diperuntukkan bagi pengguna Buyer (`is_seller = false` dan `is_active = true`) untuk eksplorasi katalog, pengajuan verifikasi badan usaha, pengajuan RFQ, pemesanan, hingga unduh dokumen faktur.

3. **Zona 3 — Back-Office Seller / Admin**
   - Rute utama: seluruh rute di bawah `/seller/*` (`/seller/dashboard`, `/seller/catalog`, `/seller/negotiations`, `/seller/orders`, `/seller/legality`, `/seller/services`, `/seller/clients`, `/seller/settings`), serta alias `/admin` yang mengarah ke dashboard seller.
   - Menggunakan layout `resources/js/Layouts/SellerLayout.jsx`.
   - Diperuntukkan bagi pengelola internal (`is_seller = true` dan `is_active = true`) untuk manajemen kategori & katalog produk/jasa, respons negosiasi RFQ, pemrosesan pesanan, verifikasi klien B2B, verifikasi pembayaran, dan pengelolaan dokumen legalitas/faktur.

---

## 2. Tech Stack

- **Backend:** Laravel 13 (PHP 8.3+)
- **SPA Bridge:** Inertia.js v2 (`inertiajs/inertia-laravel` & `@inertiajs/react`)
- **Frontend:** React 18, Tailwind CSS, Lucide React
- **Build Tool:** Vite
- **Database:** MySQL (pengembangan lokal & *production*); pengujian otomatis PHPUnit menggunakan **SQLite in-memory** (dikonfigurasi di `phpunit.xml`).

---

## 3. Menjalankan Proyek Secara Lokal

1. **Instal dependensi PHP dan JavaScript:**
   ```bash
   composer install
   npm install --legacy-peer-deps
   ```

2. **Siapkan file environment & application key:**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Sesuaikan konfigurasi database MySQL di `.env` (`DB_CONNECTION=mysql`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).

3. **Jalankan migrasi, seeder, dan storage link:**
   ```bash
   php artisan migrate --seed
   php artisan storage:link
   ```

4. **Jalankan server pengembangan:**
   ```bash
   # Terminal 1: Backend Laravel
   php artisan serve

   # Terminal 2: Vite dev server (HMR)
   npm run dev
   ```
   Atau gunakan `npm run build` jika ingin langsung menyajikan aset hasil kompilasi produksi.

5. **Akses lokal:**
   - **Beranda Publik:** `http://localhost:8000/`
   - **Katalog Publik:** `http://localhost:8000/katalog`
   - **Masuk Akun:** `http://localhost:8000/login`
   - **Portal Buyer:** `http://localhost:8000/portal` dan `http://localhost:8000/buyer/dashboard`
   - **Back-Office Seller/Admin:** `http://localhost:8000/seller/dashboard`

---

## 4. Akses Akun & Seeder (`DatabaseSeeder`)

Perintah `php artisan db:seed` (melalui `database/seeders/DatabaseSeeder.php`) memanggil `AdminUserSeeder`, `MitraCatalogSeeder`, serta menyiapkan akun Buyer QA terverifikasi.

### Kredensial Default Hasil `php artisan db:seed`

| Peran | Email | Password Default | Status & Keterangan |
| :--- | :--- | :--- | :--- |
| **Admin / Seller** | `admin@putranugraha.co.id` | `AdminPutraNugraha2026!` | `is_seller = true`, akun aktif & email terverifikasi (`AdminUserSeeder`) |
| **Buyer QA (Terverifikasi)** | `test@example.com` | `password` | `is_seller = false`, `verification_status = verified` (`PT Contoh Klien B2B`) |

> **Catatan Keamanan Penting:**
> Pada environment *production*, selalu override kredensial admin melalui variabel environment `ADMIN_NAME`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` **sebelum** menjalankan seeding, atau segera ubah kata sandi admin setelah login pertama kali.

### Menambah Akun Admin / Seller Baru

1. Daftarkan akun pengguna baru melalui halaman `/register`.
2. Berikan hak akses seller/admin melalui terminal tepercaya dengan perintah:
   ```bash
   php artisan users:grant-seller email@domain.com
   ```

### Informasi `MitraCatalogSeeder`

- Mengisi **10 kategori aktif** dan **178 item katalog INAPROC**, terdiri atas:
  - **108 item aktif** (`mitra_catalog_active.php`) yang tampil ke katalog publik dan portal buyer.
  - **70 item nonaktif/draft** (`mitra_catalog_drafts.php`) yang hanya terlihat di back-office seller untuk dikurasi lebih lanjut.
- Bersifat **idempotent** menggunakan `firstOrCreate`, sehingga aman dijalankan ulang (`php artisan db:seed` atau `--force`) tanpa menimpa perubahan atau editan manual yang sudah dilakukan admin.

---

## 5. Keamanan Login & Pengiriman Email (Reset Password)

### Progressive Login Lockout

- Setelah **5 kali percobaan masuk gagal berturut-turut** (berdasarkan kombinasi `email + IP`), akses login untuk pasangan tersebut dikunci sementara secara bertahap menyerupai kunci layar ponsel:
  **1 menit → 5 menit → 15 menit → maks. 30 menit**.
- Halaman `/login` menampilkan **hitung mundur langsung** (*live countdown*) beserta tombol/tautan **CTA ke `/forgot-password`**.
- Status lockout otomatis terbuka dan di-reset saat pengguna berhasil login atau berhasil menyelesaikan reset kata sandi.

### Konfigurasi Email Reset Password

- **Lingkungan Lokal:**
  - Gunakan `MAIL_MAILER=log` untuk meninjau isi tautan reset password di `storage/logs/laravel.log`, atau gunakan `MAIL_MAILER=smtp` dengan server SMTP lokal/testing (misalnya Mailpit/Mailtrap).
- **Railway / Cloud (saat port SMTP keluar diblokir):**
  - Gunakan **Brevo HTTP API** agar pengiriman email tetap berjalan melalui HTTPS:
    - `MAIL_MAILER=brevo`
    - `BREVO_API_KEY=<api-key-brevo>`
    - `MAIL_FROM_ADDRESS=<email-terverifikasi-di-brevo>`
    - `MAIL_FROM_NAME="${APP_NAME}"`

---

## 6. Panduan Deploy ke Railway

### Environment Variables Wajib

Atur variabel berikut di dashboard **Variables** layanan aplikasi Railway:

| Variabel | Nilai / Acuan | Keterangan |
| :--- | :--- | :--- |
| `APP_ENV` | `production` | Mode produksi |
| `APP_DEBUG` | `false` | Nonaktifkan tampilan stack trace |
| `APP_KEY` | `base64:...` | Hasil dari `php artisan key:generate --show` |
| `APP_URL` | `https://<domain-railway>` | URL HTTPS publik aplikasi (juga memicu `URL::forceScheme('https')`) |
| `ASSET_URL` | `https://<domain-railway>` | Samakan dengan `APP_URL` |
| `DB_CONNECTION` | `mysql` | Gunakan driver MySQL |
| `DB_HOST` | `${{MySQL.MYSQLHOST}}` | Reference variable service MySQL Railway |
| `DB_PORT` | `${{MySQL.MYSQLPORT}}` | Reference variable service MySQL Railway |
| `DB_DATABASE` | `${{MySQL.MYSQLDATABASE}}` | Reference variable service MySQL Railway |
| `DB_USERNAME` | `${{MySQL.MYSQLUSER}}` | Reference variable service MySQL Railway |
| `DB_PASSWORD` | `${{MySQL.MYSQLPASSWORD}}` | Reference variable service MySQL Railway |
| `PRODUCT_IMAGES_DISK` | `public` | Disk penyimpanan foto katalog produk |
| `MAIL_MAILER` | `brevo` | Pengiriman email via Brevo HTTP API |
| `BREVO_API_KEY` | `<api-key-brevo>` | API Key dari akun Brevo |
| `MAIL_FROM_ADDRESS` | `<email-terverifikasi>` | Alamat pengirim yang terverifikasi di Brevo |
| `MAIL_FROM_NAME` | `${APP_NAME}` | Nama pengirim email |
| `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | *(opsional, disarankan)* | Override akun admin default saat seeding pertama |

> **Penting — `SESSION_DOMAIN`:**
> Pastikan variabel `SESSION_DOMAIN` **tidak diset sebagai string `"null"`** di Railway. Hapus variabel `SESSION_DOMAIN` atau biarkan tidak terdefinisi agar cookie sesi dan CSRF berfungsi normal di domain HTTPS Railway.

### Pre-Deploy Command

Tambahkan perintah berikut pada **Pre-Deploy Command** di pengaturan service Railway:

```bash
php artisan migrate --force && php artisan db:seed --force
```

### Persistent Volume Mount

Pasang **Persistent Volume** Railway dengan mount path:

```text
/app/storage/app
```

Volume ini menjaga agar unggahan foto produk (`storage/app/public`) dan dokumen privat (dokumen verifikasi klien, lampiran RFQ, bukti pembayaran, dan dokumen transaksi di `storage/app/private`) tidak hilang setiap kali container di-*redeploy*.

---

## 7. Menjalankan Test & Build

- **Menjalankan seluruh test PHPUnit (menggunakan SQLite in-memory):**
  ```bash
  php artisan test
  ```

- **Membangun aset frontend untuk produksi:**
  ```bash
  npm run build
  ```
