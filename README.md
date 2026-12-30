# SIMPONI

**SIMPONI** adalah sistem informasi pelaporan dan pelacakan pernikahan
dini di Jawa Barat. Aplikasi ini dikembangkan untuk membantu masyarakat
menyampaikan laporan terkait pernikahan dini serta membantu pihak
pemerintah dalam mengelola, memantau, dan menindaklanjuti laporan secara
lebih terstruktur.

## Tujuan

-   Mempermudah masyarakat dalam menyampaikan laporan terkait pernikahan
    dini.
-   Membantu admin pemerintah mengelola dan memverifikasi laporan.
-   Menyediakan informasi status dan perkembangan penanganan laporan.
-   Menampilkan ringkasan data dan statistik sebagai bahan pemantauan.

## Fitur Utama

<<<<<<< HEAD
The production build uses the deployed SIMPONI backend by default. In the
frontend Vercel project, set `VITE_API_BASE_URL` to
`https://simponi-zeta.vercel.app/api` for Production and
Preview, then redeploy. This value must include `/api`; Vite embeds it during
the build. Local development continues to use the `/api` Vite proxy.
=======
### Masyarakat
>>>>>>> 9693a26 (update readme)

-   Registrasi dan login akun.
-   Mengirim laporan pernikahan dini melalui formulir pelaporan.
-   Mengisi informasi laporan secara bertahap.
-   Melihat informasi atau perkembangan status laporan.

### Admin Pemda

-   Melihat dan mengelola laporan sesuai wilayah kewenangan.
-   Memeriksa serta memperbarui status laporan.
-   Memantau laporan yang perlu ditindaklanjuti.

### Admin Pemprov

-   Mengelola dan memantau data laporan pada tingkat provinsi.
-   Melihat ringkasan serta statistik laporan pernikahan dini.
-   Memantau data laporan dari wilayah di Jawa Barat.

> Catatan: Rincian akses dan fitur setiap peran mengikuti implementasi
> serta hak akses yang diterapkan pada aplikasi.

## Teknologi yang Digunakan

  Bagian     Teknologi
  ---------- -----------
  Frontend   React
  Backend    FastAPI
  Database   MySQL

## Gambaran Sistem

SIMPONI menggunakan arsitektur frontend dan backend yang terpisah.
Frontend React menangani antarmuka dan interaksi pengguna. Backend
FastAPI menyediakan API untuk proses autentikasi, pengelolaan laporan,
dan pengambilan data. MySQL digunakan untuk menyimpan data aplikasi.

Alur umum aplikasi:

1.  Pengguna masuk atau membuat akun.
2.  Pengguna mengakses fitur sesuai perannya.
3.  Masyarakat mengirim laporan melalui formulir.
4.  Admin melakukan pemeriksaan dan memperbarui status laporan.
5.  Data laporan dapat dipantau melalui halaman pengelolaan dan
    statistik.

## Persyaratan

Sebelum menjalankan aplikasi, siapkan:

-   Node.js dan npm
-   Python 3
-   MySQL Server
-   Git

Pastikan versi perangkat lunak sesuai dengan konfigurasi proyek.

## Menjalankan Aplikasi

SIMPONI terdiri dari folder frontend dan backend. Jalankan keduanya pada
terminal yang berbeda.

### 1. Clone repository

``` bash
git clone <URL_REPOSITORY>
cd <NAMA_FOLDER_PROYEK>
```

### 2. Menjalankan Backend

Masuk ke direktori backend:

``` bash
cd backend
```

Buat dan aktifkan virtual environment:

``` bash
python -m venv venv
```

Windows:

``` bash
venv\Scripts\activate
```

Linux/macOS:

``` bash
source venv/bin/activate
```

Pasang dependency:

``` bash
pip install -r requirements.txt
```

Buat database MySQL sesuai konfigurasi proyek, kemudian sesuaikan
variabel koneksi database pada file environment atau konfigurasi
backend.

Jalankan server FastAPI. Perintah berikut merupakan contoh umum;
sesuaikan `main:app` dengan lokasi objek aplikasi pada proyek:

``` bash
uvicorn main:app --reload
```

### 3. Menjalankan Frontend

Buka terminal baru, lalu masuk ke direktori frontend:

``` bash
cd frontend
```

Pasang dependency:

``` bash
npm install
```

Jalankan aplikasi:

``` bash
npm run dev
```

Buka alamat lokal yang ditampilkan oleh terminal.

> **Penting:** Nama folder, file konfigurasi, variabel environment, dan
> perintah menjalankan aplikasi perlu disesuaikan dengan struktur aktual
> repository. Jangan unggah file `.env` atau informasi kredensial ke
> repository publik.

## Konfigurasi Environment

Jika proyek menggunakan file `.env`, buat file tersebut berdasarkan
konfigurasi yang diperlukan oleh frontend dan backend. Contoh variabel
yang mungkin dibutuhkan:

``` env
# Backend - contoh, sesuaikan dengan konfigurasi aplikasi
DATABASE_URL=mysql://<USER>:<PASSWORD>@<HOST>:<PORT>/<DATABASE_NAME>

# Frontend - contoh jika menggunakan Vite
VITE_API_BASE_URL=http://localhost:8000
```

Gunakan nama variabel yang benar-benar dibaca oleh kode proyek. Nilai di
atas hanya contoh dan bukan kredensial siap pakai.

## Struktur Direktori

Struktur berikut merupakan gambaran umum dan perlu disesuaikan dengan
repository:

``` text
simponi/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   └── assets/
│   └── package.json
├── backend/
│   ├── app/
│   └── requirements.txt
└── README.md
```

## Pengujian

Pengujian aplikasi dapat dilakukan pada beberapa aspek berikut:

-   Registrasi dan login pengguna.
-   Hak akses berdasarkan peran pengguna.
-   Pengiriman dan validasi formulir laporan.
-   Pengelolaan serta perubahan status laporan oleh admin.
-   Kesesuaian data pada halaman statistik.
-   Kemudahan penggunaan aplikasi melalui pengujian System Usability
    Scale (SUS) dan evaluasi penerimaan pengguna (TAM), apabila
    pengujian tersebut termasuk dalam ruang lingkup penelitian.

## Tim Pengembang

Proyek ini dikembangkan sebagai proyek akademik secara kolaboratif.
Tambahkan nama anggota tim dan pembagian tugas sesuai kontribusi
masing-masing.

## Kontribusi

Perubahan dan pengembangan dapat dilakukan melalui branch terpisah.
Sebelum mengajukan perubahan, pastikan aplikasi dapat dijalankan dan
fitur yang diubah telah diuji.

## Lisensi

Dokumen lisensi belum ditentukan. Penggunaan dan distribusi kode
mengikuti ketentuan yang disepakati oleh tim pengembang.