
# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# LAMPUNG MARKET

**Sistem Informasi Pendataan, Verifikasi, dan Pemetaan Spasial UMKM / Pedagang Kaki Lima Berbasis Web di Kota Bandar Lampung**

| Informasi | Keterangan |
| :--- | :--- |
| **Nama Produk** | **LAMPUNG MARKET** |
| **Versi Dokumen** | 2.0 (Final / Terimplementasi) |
| **Status** | Live Production (`https://lampung-market.vercel.app`) |
| **Jenis Produk** | Aplikasi Web Responsif (Single Page Application + REST API) |
| **Kategori** | Smart City / Sistem Informasi Geografis (WebGIS) |
| **Wilayah Penerapan** | Kota Bandar Lampung (20 Kecamatan) |
| **Target Pengguna** | Admin Pemerintah Daerah (Diskop UMKM / Satpol PP), Pedagang UMKM/PKL, dan Masyarakat Umum |

---

## 1. Pendahuluan

### 1.1 Latar Belakang

Usaha Mikro, Kecil, dan Menengah (UMKM) serta Pedagang Kaki Lima (PKL) merupakan tulang punggung kegiatan ekonomi masyarakat perkotaan di Kota Bandar Lampung. Keberadaan UMKM/PKL menyediakan berbagai kebutuhan sehari-hari, kuliner khas, dan jasa, serta menjadi salah satu sumber utama mata pencaharian masyarakat.

Pengelolaan informasi pedagang, legalitas zonasi berjualan, dan persebaran lokasi membutuhkan data spasial yang terstruktur, terverifikasi, dan mudah diperbarui. Apabila pendataan masih dilakukan secara manual atau tersebar di dokumen terpisah, proses pencarian lapak oleh warga, penertiban zonasi oleh petugas lapangan, pemeriksaan berkas oleh dinas terkait, hingga pembuatan laporan kedinasan menjadi lambat dan rawan ketidaksinkronan.

**LAMPUNG MARKET** dirancang sebagai platform sistem informasi berbasis web dan pemetaan spasial (WebGIS) terintegrasi untuk menjembatani tiga aktor utama di Kota Bandar Lampung:
1. **Pedagang UMKM/PKL** untuk mendaftarkan usaha, menentukan koordinat lokasi berjualan dengan deteksi zonasi otomatis, memantau status verifikasi, dan mendapatkan Kartu Identitas Digital (QR Code).
2. **Admin Pemerintah Daerah & Petugas Lapangan** untuk memverifikasi kelayakan berkas dan titik koordinat, mencatat riwayat audit pemeriksaan, mengelola data kecamatan/kategori, serta mencetak laporan resmi berkop dinas.
3. **Masyarakat Umum** untuk mencari produk/lapak UMKM terdekat menggunakan GPS (Algoritma Haversine), menjelajahi katalog, dan melihat peta persebaran resmi.

### 1.2 Tujuan Produk

1. Menyediakan basis data pendataan UMKM/PKL Kota Bandar Lampung secara digital dan terpusat.
2. Memudahkan pedagang mendaftarkan, melengkapi foto usaha, serta memperbarui profil dan titik koordinat lapak secara mandiri.
3. Menyediakan validasi zonasi berjualan secara otomatis berbasis koordinat geografis (**Zona Hijau, Kuning, dan Merah**) menggunakan algoritma *Ray-Casting Point-in-Polygon*.
4. Membantu admin pemerintah daerah memeriksa pengajuan, mencatat jejak audit verifikasi (*audit trail*), dan mengelola publikasi lapak layak tayang.
5. Memudahkan masyarakat menemukan UMKM/PKL terdekat melalui peta digital interaktif, radius jarak GPS (*Haversine Distance*), pencarian kata kunci, dan pratinjau foto lapak layar penuh (*fullscreen lightbox*).
6. Menyediakan identitas lapak berbasis **QR Code Digital ID** yang dapat dipindai petugas lapangan (Satpol PP/Dinas) untuk validasi keabsahan di lokasi.
7. Menghasilkan rekapitulasi laporan resmi berkop Pemerintah Kota Bandar Lampung dalam format cetak PDF maupun ekspor CSV.

### 1.3 Sasaran Produk

- **Pemerintah Kota Bandar Lampung** (Dinas Koperasi & UMKM serta Satuan Polisi Pamong Praja / Satpol PP) yang berwenang melakukan pendataan, pembinaan, dan penataan kawasan PKL.
- **Pelaku UMKM dan Pedagang Kaki Lima** yang beroperasi di 20 kecamatan Kota Bandar Lampung.
- **Masyarakat Umum & Wisatawan** yang membutuhkan informasi lokasi, jam operasional, dan foto produk UMKM/PKL resmi secara cepat melalui desktop maupun smartphone.

---

## 2. Ruang Lingkup Produk

### 2.1 Cakupan Versi Terimplementasi (Scope Utama)

Sistem **LAMPUNG MARKET** mencakup fitur-fitur berikut:

- **Portal Publik & Landing Page:** Tampilan responsif (desktop & mobile) dengan identitas Pemkot Bandar Lampung & Universitas Teknokrat Indonesia.
- **Peta Digital Interaktif (WebGIS Leaflet + OpenStreetMap):** Menampilkan pin marker lapak resmi terverifikasi, layer poligon zonasi Perda, kontrol GPS pengguna, dan ringkasan statistik wilayah.
- **Katalog Pedagang & Pencarian Terdekat:** Pencarian berdasarkan nama usaha/pemilik, filter kategori dagangan, filter 20 kecamatan, serta pengurutan jarak terdekat berbasis HTML5 Geolocation & Algoritma Haversine.
- **Detail Lapak & Fullscreen Lightbox:** Tampilan rincian usaha lengkap dengan foto lapak yang dapat diperbesar layar penuh (*zoom/fullscreen lightbox*) serta pintasan menuju peta digital.
- **Registrasi, Autentikasi & Portal Mandiri Pedagang:** Pendaftaran akun usaha, manajemen profil & foto lapak (unggah file langsung), pemilih titik lokasi peta (*Location Picker*) dengan peringatan zonasi real-time, pelacakan status pengajuan, perbaikan data revisi, dan cetak Kartu QR Code Digital ID.
- **Portal Verifikasi Publik / Satpol PP (`/#/verifikasi/:id`):** Halaman pemindaian QR Code untuk memeriksa keaslian pendaftaran lapak, zonasi hukum, dan tautan navigasi Google Maps langsung dari lapangan.
- **Command Center Admin:** Dashboard statistik analitik, manajemen antrean verifikasi (Setujui / Minta Perbaikan / Tolak dengan catatan & *audit log*), CRUD data pedagang + upload foto, manajemen kategori dagangan, pemantauan kecamatan, peta kendali admin, serta modul laporan kedinasan (Cetak PDF berkop Pemkot + Ekspor CSV).

### 2.2 Di Luar Cakupan Saat Ini (Out of Scope)

Fitur berikut berada di luar ruang lingkup rilis saat ini dan menjadi bahan pengembangan lanjutan:

- Pembayaran retribusi atau pajak daerah secara daring (*payment gateway*).
- Sistem pemesanan makanan, keranjang belanja (*e-commerce checkout*), dan transaksi keuangan antar pengguna.
- Penerbitan dokumen izin usaha hukum secara otomatis (NIB/OSS-RBA).
- Aplikasi mobile native (Android APK / iOS IPA) terpisah.
- Integrasi perangkat IoT/sensor lalu lintas real-time.

---

## 3. Identifikasi Pengguna dan Hak Akses

### 3.1 Admin (Petugas Pemerintah Daerah)

Admin merupakan petugas berwenang dari instansi pengelola (Dinas Koperasi & UMKM) untuk memvalidasi dan mengendalikan data sistem.

**Hak Akses:**
- Masuk ke dashboard melalui peran *Admin Pemkot* (dilindungi oleh `ProtectedRoute` berbasis peran).
- Melihat ringkasan statistik jumlah UMKM/PKL, distribusi kategori, dan antrean verifikasi.
- Memeriksa detail pengajuan pendaftaran termasuk NIK, kontak pemilik, foto usaha, dan lokasi poligon zonasi.
- Mengubah status pengajuan menjadi **Terverifikasi (`terverifikasi`)**, **Perlu Perbaikan (`revisi`)**, atau **Ditolak (`ditolak`)** beserta catatan resmi dan pencatatan *audit log*.
- Menambah, mengubah, menghapus data pedagang (termasuk unggah foto) serta mengatur visibilitas publik (`isPublic`).
- Mengelola daftar kategori dagangan dan memantau cakupan wilayah kecamatan.
- Mengakses peta sebaran seluruh lapak (termasuk yang menunggu/ditolak) beserta layer zonasi Perda.
- Mengunduh data CSV dan mencetak Laporan Rekapitulasi Resmi berkop Dinas.

### 3.2 Pedagang (Pelaku UMKM / PKL)

Pedagang adalah pemilik usaha yang mendaftarkan lapaknya ke dalam basis data resmi.

**Hak Akses:**
- Mendaftar akun baru (`/register`) dan masuk ke portal pedagang (`/login`).
- Mengelola profil pemilik, deskripsi usaha, jam operasional, dan foto lapak/produk.
- Menentukan titik koordinat lokasi lapak pada peta interaktif dengan umpan balik langsung status zonasi (*Zona Hijau, Kuning, Merah, atau Reguler*).
- Memantau progres status verifikasi pengajuan dan membaca catatan revisi dari admin.
- Mengirimkan ulang perbaikan data apabila status pengajuan memerlukan revisi.
- Mencetak/mengunduh **Kartu Identitas Digital & QR Code** resmi apabila lapak sudah berstatus *Terverifikasi*.

### 3.3 Masyarakat & Petugas Lapangan (Publik)

Masyarakat dan petugas lapangan (seperti Satpol PP) dapat mengakses informasi publik tanpa harus membuat akun.

**Hak Akses:**
- Mengakses halaman Beranda, Peta Digital PKL (`/peta`), dan Katalog Pedagang (`/katalog`).
- Mengaktifkan lokasi GPS perangkat untuk mengurutkan pedagang terdekat berdasarkan jarak (*Haversine*).
- Mencari dan memfilter lapak berdasarkan nama usaha, kategori, dan kecamatan.
- Membuka modal detail lapak yang sudah terverifikasi & diizinkan publik, termasuk memperbesar foto produk ke mode layar penuh (*fullscreen*).
- Memindai QR Code lapak untuk membuka Portal Verifikasi Resmi (`/#/verifikasi/:id`).

---

## 4. Kebutuhan Fungsional

### 4.1 Fitur Admin

| ID | Fitur | Deskripsi |
| :--- | :--- | :--- |
| **ADM-01** | Login & Proteksi Rute Admin | Autentikasi peran admin dengan JWT/session token dan proteksi rute `ProtectedRoute`. |
| **ADM-02** | Dashboard Command Center | Menampilkan KPI total pedagang, jumlah terverifikasi, antrean menunggu, dan grafik ringkas. |
| **ADM-03** | Verifikasi & Audit Trail | Memeriksa berkas, menetapkan status (`terverifikasi`, `revisi`, `ditolak`), menyimpan catatan, dan mencatat jejak audit ke tabel `audit_logs`. |
| **ADM-04** | Manajemen Data Pedagang | CRUD data lapak oleh admin, termasuk pengunggahan foto langsung (Base64/file input) dan pengaturan flag `isPublic`. |
| **ADM-05** | Manajemen Kategori Dagangan | Menambah, memperbarui, dan menghapus kategori usaha UMKM/PKL. |
| **ADM-06** | Pemantauan Wilayah Kecamatan | Melihat daftar 20 kecamatan di Kota Bandar Lampung beserta sebaran jumlah pedagang. |
| **ADM-07** | Peta Pengawasan Spasial | Memantau seluruh titik koordinat pedagang lintas status dan meninjau kepatuhan terhadap poligon zonasi Perda. |
| **ADM-08** | Laporan Kedinasan Resmi | Menampilkan preview dokumen resmi berkop Pemerintah Kota Bandar Lampung, tombol Cetak/Simpan PDF (`window.print()`), dan ekspor CSV. |

### 4.2 Fitur Pedagang

| ID | Fitur | Deskripsi |
| :--- | :--- | :--- |
| **PKL-01** | Registrasi Usaha Baru | Pendaftaran akun pedagang sekaligus input data awal lapak dan lokasi awal. |
| **PKL-02** | Login & Ganti Kata Sandi | Masuk menggunakan email/nomor HP dan fitur pembaruan kata sandi pada header portal. |
| **PKL-03** | Dashboard Mandiri Pedagang | Ringkasan status verifikasi, peringatan catatan perbaikan admin, dan akses cepat ke menu profil/lokasi/QR Code. |
| **PKL-04** | Profil, Foto & Info Usaha | Pengelolaan nama usaha, pemilik, kategori, deskripsi, jam operasional, dan foto produk. |
| **PKL-05** | Location Picker + Geofencing | Penentuan titik koordinat klik-pada-peta atau GPS perangkat dengan peringatan langsung Zona Hijau/Kuning/Merah. |
| **PKL-06** | Pelacakan Status & Revisi | Pelacakan tahapan 3 langkah (Pengajuan -> Pemeriksaan -> Publikasi) serta form pengajuan ulang jika berstatus `revisi`. |
| **PKL-07** | Kartu Identitas & QR Code | Pembuatan kartu identitas digital siap cetak berisi QR Code yang terhubung ke halaman `/#/verifikasi/:id`. |

### 4.3 Fitur Masyarakat & Publik

| ID | Fitur | Deskripsi |
| :--- | :--- | :--- |
| **PUB-01** | Beranda & Statistik Ringkas | Halaman utama informatif dengan latar belakang ikon Tugu Gajah Bandar Lampung, cuplikan peta, dan 4 lapak unggulan. |
| **PUB-02** | Peta Digital & Layer Zonasi | Peta interaktif Leaflet dengan toggle poligon Zona Hijau, Kuning, dan Merah serta kontrol fokus kota dan layar penuh. |
| **PUB-03** | Katalog, Pencarian & Filter | Katalog seluruh lapak publik dengan filter kategori, kecamatan, dan pencarian kata kunci. |
| **PUB-04** | Sorting Jarak GPS (Haversine) | Pengurutan otomatis lapak berdasarkan jarak terdekat dari koordinat GPS pengguna beserta label jarak (`m` / `km`). |
| **PUB-05** | Detail Lapak & Lightbox Foto | Modal informasi publik (tanpa membocorkan NIK/kontak pribadi) lengkap dengan fitur klik untuk memperbesar foto layar penuh. |
| **PUB-06** | Portal Verifikasi Satpol PP | Halaman publik `/#/verifikasi/:id` untuk memvalidasi keaslian QR Code lapak dan melihat rute Google Maps. |

---

## 5. Alur Proses Bisnis & Algoritma Spasial

### 5.1 Alur Pendaftaran hingga Publikasi Pedagang

1. Pedagang membuka website **LAMPUNG MARKET** dan memilih **Daftar Usaha Baru** (`/register`).
2. Pedagang mengisi identitas pemilik, informasi usaha, kategori, alamat, dan memilih titik koordinat di peta.
3. Saat titik dipilih, sistem menjalankan **Ray-Casting Algorithm** untuk mengecek poligon zonasi dan menampilkan peringatan jika titik berada di Zona Merah/Kuning/Hijau.
4. Data tersimpan dengan status awal `menunggu` (`isPublic = false`).
5. Admin masuk ke **Antrean Verifikasi** (`/admin/verifikasi`), meninjau kelengkapan berkas, foto, dan kesesuaian zonasi.
6. Admin menetapkan keputusan:
   - **Terverifikasi:** Data ditandai sah, catatan audit direkam, dan jika diizinkan publik (`isPublic = true`), lapak langsung tampil di Peta Digital dan Katalog Masyarakat. Pedagang kini dapat mencetak **QR Code Digital ID**.
   - **Perlu Perbaikan (`revisi`):** Admin menulis catatan alasan perbaikan. Pedagang menerima notifikasi kotak kuning di dashboard untuk memperbaiki data dan mengirim ulang.
   - **Ditolak (`ditolak`):** Admin menolak pengajuan (misalnya karena menempati Zona Merah steril PKL) disertai catatan resmi.

### 5.2 Algoritma Spasial Inti (`src/lib/geo.ts`)

1. **Algoritma Haversine (Pencarian Terdekat):**
   Digunakan untuk menghitung jarak geodesik lingkaran besar antara posisi GPS pengguna $(\phi_1, \lambda_1)$ dengan koordinat lapak $(\phi_2, \lambda_2)$ menggunakan jari-jari bumi $R = 6.371\text{ km}$:
   $$d = 2R \cdot \text{atan2}\left(\sqrt{a}, \sqrt{1-a}\right), \quad a = \sin^2\left(\frac{\Delta\phi}{2}\right) + \cos(\phi_1)\cos(\phi_2)\sin^2\left(\frac{\Delta\lambda}{2}\right)$$
2. **Ray-Casting Algorithm (Point-in-Polygon Geofencing):**
   Menembakkan sinar horizontal dari titik koordinat lapak ke poligon batas zonasi Kota Bandar Lampung. Jumlah perpotongan sisi poligon ganjil menandakan titik berada di dalam zona tersebut:
   - **Zona Merah:** Bundaran Gajah & Protokol Raden Intan (Perda No. 01/2018 — kawasan steril bebas PKL).
   - **Zona Kuning:** Koridor Jl. Cut Nyak Dien & Kaliawi (operasional terbatas 16:30–23:00 WIB).
   - **Zona Hijau:** Sentra Kuliner PKOR Way Halim & Sentra Olahraga Stadion Pahoman (kawasan binaan resmi Pemkot).

---

## 6. Aturan Bisnis

1. Pedagang wajib memiliki akun terdaftar untuk mengajukan dan mengelola data lapaknya sendiri.
2. Setiap pengajuan baru maupun perubahan lokasi krusial wajib diverifikasi oleh admin sebelum dipublikasikan ke masyarakat.
3. Hanya lapak dengan `status === 'terverifikasi'` dan `isPublic === true` yang muncul pada Beranda, Katalog Publik, dan Peta Digital Publik.
4. Informasi sensitif seperti NIK dan nomor telepon pribadi pedagang dirahasiakan dari tampilan publik demi perlindungan data pribadi (UU PDP / kebijakan privasi aplikasi).
5. Setiap perubahan status verifikasi wajib direkam pada `audit_logs` beserta nama petugas, status sebelumnya, status baru, catatan, dan stempel waktu.
6. Kartu QR Code Digital ID hanya diterbitkan untuk lapak dengan status terverifikasi resmi.

---

## 7. Rancangan Data dan Database

Sistem menggunakan **SQLite (`sql.js`)** pada sisi backend Express (`server/db.js`) dengan dukungan sinkronisasi dan fallback *client-side storage* (`localStorage`) pada mode deployment statis/serverless agar aplikasi tetap berjalan lancar dan responsif.

| Nama Tabel | Fungsi & Kolom Utama |
| :--- | :--- |
| **`users`** | Menyimpan data autentikasi (`id`, `name`, `email`, `phone`, `password_hash`, `role` [`admin`/`pedagang`], `vendor_id`, `created_at`, `updated_at`). |
| **`vendors`** | Menyimpan profil pemilik & lapak (`id`, `user_id`, `nik`, `owner_name`, `phone`, `business_name`, `category`, `description`, `operating_hours`, `address`, `district`, `sub_district`, `latitude`, `longitude`, `photo_url`, `status`, `is_public`, `notes`, `submitted_at`, `verified_at`, `verified_by`). |
| **`categories`** | Menyimpan daftar kategori usaha (`id`, `name`, `description`). |
| **`audit_logs`** | Menyimpan jejak audit verifikasi (`id`, `vendor_id`, `action`, `previous_status`, `new_status`, `notes`, `actor_name`, `actor_id`, `created_at`). |
| **Data Referensi Spasial & Wilayah** | Daftar 20 Kecamatan Kota Bandar Lampung (`src/lib/data.ts`) serta data poligon `BANDAR_LAMPUNG_ZONES` (`src/lib/geo.ts`). |

---

## 8. Kebutuhan Nonfungsional

| Aspek | Kebutuhan Terimplementasi |
| :--- | :--- |
| **Keamanan Autentikasi** | Password di-hash menggunakan `bcryptjs`; sesi backend menggunakan JSON Web Token (`jsonwebtoken`); proteksi rute berdasarkan peran (`ProtectedRoute`). |
| **Privasi Data** | Pemisahan tampilan data publik vs admin; kontak & NIK hanya terlihat oleh admin dan pemilik akun. |
| **Desain Responsif** | Antarmuka dibangun dengan Tailwind CSS agar optimal di layar Desktop, Tablet, maupun Smartphone (termasuk mode Desktop Site di browser HP tanpa overflow horizontal). |
| **Keandalan Mode Offline/Serverless** | Lapisan `src/lib/api.ts` dan `src/lib/store.ts` memiliki mekanisme fallback otomatis apabila backend REST API tidak tersedia (misalnya saat diakses pada hosting frontend Vercel). |
| **Kinerja & Aksesibilitas** | Bundle dibangun dengan Vite menghasilkan aset terkompresi gzip; validasi tipe statis menggunakan TypeScript strict (`tsc --noEmit`). |
| **Verifikasi Kualitas** | Tersedia test suite otomatis (`test_business_logic.cjs`) yang memverifikasi integritas aset, aturan publikasi katalog, akurasi formula Haversine, dan algoritma Ray-Casting. |

---

## 9. Teknologi & Arsitektur Sistem

| Lapisan | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 + TypeScript + Vite | Membangun Single Page Application (SPA) yang cepat, modular, dan *type-safe*. |
| **Styling & Ikon** | Tailwind CSS + Lucide React | Desain UI/UX Smart City konsisten, responsif, serta ikonografi modern. |
| **Pemetaan (WebGIS)** | Leaflet.js + OpenStreetMap | Render peta interaktif, custom marker status, poligon zonasi, dan GPS tracking. |
| **Backend API** | Node.js + Express 5 | Layanan REST API (`/api/auth`, `/api/vendors`, `/api/categories`, `/api/health`). |
| **Database & Security** | SQLite (`sql.js`), `bcryptjs`, `jsonwebtoken` | Penyimpanan relasional ringan tanpa ketergantungan server eksternal serta enkripsi kata sandi & token sesi. |
| **Deployment & Versioning** | GitHub + Vercel (`vercel.json`) | Hosting produksi HTTPS berkelanjutan (*Continuous Deployment*) untuk frontend aplikasi. |

---

## 10. Daftar Rute & Halaman Aplikasi

### 10.1 Halaman Publik
- `/` — Beranda Publik (`HomePage`)
- `/#/katalog` — Katalog & Pencarian Terdekat (`KatalogPage`)
- `/#/peta` — Peta Digital PKL & Zonasi (`PublicMapPage`)
- `/#/login` — Login Multi-Peran Pedagang & Admin (`LoginPage`)
- `/#/register` — Pendaftaran Usaha Baru (`RegisterPage`)
- `/#/verifikasi/:id` — Portal Verifikasi QR Code Satpol PP (`PublicVerificationPage`)

### 10.2 Halaman Pedagang (Protected: `pedagang`)
- `/#/pedagang/dashboard` — Dashboard Mandiri Pedagang & QR Code ID (`PedagangDashboard`)
- `/#/pedagang/profil` — Edit Profil, Foto & Data Usaha (`PedagangProfilePage`)
- `/#/pedagang/lokasi` — Pemilih Titik Koordinat & Cek Zonasi (`PedagangLocationPage`)
- `/#/pedagang/status` — Pelacakan Status & Pengajuan Revisi (`PedagangStatusPage`)

### 10.3 Halaman Admin (Protected: `admin`)
- `/#/admin/dashboard` — Dashboard Command Center Admin (`AdminDashboard`)
- `/#/admin/verifikasi` — Pemeriksaan Berkas & Keputusan Verifikasi (`AdminVerificationPage`)
- `/#/admin/pedagang` — Manajemen Data Pedagang (`AdminVendorsPage`)
- `/#/admin/kategori` — Manajemen Kategori Dagangan (`AdminCategoriesPage`)
- `/#/admin/wilayah` — Pemantauan Kecamatan Bandar Lampung (`AdminDistrictsPage`)
- `/#/admin/peta` — Peta Pengawasan Admin (`AdminMapPage`)
- `/#/admin/laporan` — Laporan Resmi Berkop Dinas & Ekspor CSV (`AdminReportPage`)

---

## 11. Kriteria Keberhasilan & Pengujian

Sistem dinyatakan memenuhi standar kelayakan fungsional dan akademis berdasarkan pengujian otomatis (`test_business_logic.cjs`) dengan hasil **15/15 lulus**:
1. Ketersediaan aset resmi Pemerintah Kota Bandar Lampung dan Universitas Teknokrat Indonesia.
2. Hanya pedagang berstatus `terverifikasi` dan `isPublic = true` yang tampil pada katalog dan peta publik.
3. Pencarian nama usaha/pemilik, filter kategori, dan filter kecamatan bekerja akurat.
4. Perhitungan jarak Haversine tervalidasi akurat (contoh uji: jarak Tugu Adipura ke PKOR Way Halim terhitung `4.70 km`).
5. Deteksi *Point-in-Polygon* (Ray-Casting) berhasil mengidentifikasi titik Bundaran Gajah berada di dalam **Zona Merah** dan titik PKOR berada di luar Zona Merah.
6. Kompilasi TypeScript (`tsc --noEmit`) dan build produksi Vite (`vite build`) berjalan bersih tanpa galat.

---

**Akhir Dokumen PRD LAMPUNG MARKET — Versi 2.0**
