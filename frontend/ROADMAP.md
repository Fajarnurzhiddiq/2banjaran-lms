# ROADMAP PROYEK (LMS SD)

Berikut adalah tahapan pengembangan proyek Learning Management System (LMS) berbasis web untuk Sekolah Dasar, memadukan Next.js 16 (Frontend) dan Laravel 13 (Backend).

## 🛠️ Fase 1: Persiapan & Setup Lingkungan
Fokus pada pembuatan fondasi proyek dan memastikan semua tools berjalan dengan baik.

- [ ] **Setup Database & Server Lokal**: Aktifkan Apache/Nginx dan MySQL menggunakan local environment andalan seperti Laragon.
- [ ] **Inisiasi Backend (Laravel)**:
  - Buat proyek Laravel baru (`laravel new backend-lms --api`).
  - Konfigurasi koneksi database di file `.env`.
  - Buka proyek di code editor dan siapkan struktur folder API.
- [ ] **Inisiasi Frontend (Next.js)**:
  - Buat proyek Next.js baru (`npx create-next-app@latest frontend-lms`).
  - Pilih opsi menggunakan Tailwind CSS dan App Router.

## 🗄️ Fase 2: Struktur Database & Autentikasi Backend
Membangun tulang punggung data di sisi Laravel sebelum menyentuh antarmuka pengguna.

- [ ] **Pembuatan Migrations**: Buat tabel `users`, `academic_years`, `subjects`, `teachers`, `classes`, `students`, `schedules`, dan `grades` sesuai ERD. Pastikan urutan relasi Foreign Key (FK) sudah benar agar tidak error.
- [ ] **Pembuatan Seeders**: Ini sangat krusial. Buat dummy data untuk akun admin, beberapa guru, kelas, mata pelajaran, dan siswa agar nanti frontend mudah diuji tanpa harus input manual satu per satu.
- [ ] **Setup Laravel Sanctum**: Konfigurasi sistem login berbasis token untuk membedakan request dari masing-masing role pengguna.
- [ ] **Pembuatan Middleware RBAC**: Buat proteksi rute di `routes/api.php` agar siswa tidak bisa mengakses endpoint API milik tata usaha atau guru.

## 🔌 Fase 3: Core API & Master Data Backend
Membuat pintu masuk data (API) untuk dikonsumsi oleh Next.js nanti.

- [ ] **API Master Data (Untuk Admin/TU)**: Buat proses CRUD (Create, Read, Update, Delete) untuk entitas Siswa, Guru, Kelas, dan Mata Pelajaran.
- [ ] **API Penjadwalan**: Buat endpoint untuk menetapkan guru, mapel, dan jam pelajaran ke dalam suatu kelas.
- [ ] **API Penilaian**: Buat endpoint khusus guru untuk menyimpan nilai (Tugas, UTS, UAS) dan buat logic di Model/Controller untuk menghitung nilai akhir/rata-rata secara otomatis.

## 🎨 Fase 4: Autentikasi Frontend & Layouting
Beralih penuh ke sisi Next.js untuk membangun antarmuka dan menyambungkannya dengan sistem login.

- [ ] **Integrasi Login**: Buat halaman login dan hubungkan dengan endpoint Sanctum. Simpan token secara aman dan catat role pengguna yang sedang login.
- [ ] **Proteksi Rute Frontend**: Cegah pengguna yang belum login masuk ke halaman dashboard, dan arahkan pengguna sesuai role-nya (Admin ke `/admin`, Siswa ke `/siswa`, dll).
- [ ] **Pembuatan Layout Dashboard**: Rancang Sidebar dan Topbar menggunakan Tailwind CSS. Buat menu navigasi di Sidebar yang bisa berubah secara otomatis mengikuti role yang sedang login.

## 🔗 Fase 5: Integrasi Fitur Berdasarkan Role
Menyambungkan seluruh API yang dibuat di Fase 3 ke dalam halaman Next.js. Ini adalah fase yang krusial.

- [ ] **Modul Admin (TU)**:
  - Buat halaman tabel daftar pengguna, siswa, dan guru.
  - Buat form input untuk menambah kelas dan menyusun jadwal pelajaran.
- [ ] **Modul Guru**:
  - Buat halaman dasbor guru untuk melihat jadwal mengajarnya hari ini.
  - Buat antarmuka tabel nilai (spreadsheet-like) agar guru mudah menginput nilai siswa per kelas.
- [ ] **Modul Siswa (dan Orang Tua)**:
  - Buat halaman untuk melihat jadwal pelajaran per hari.
  - Buat halaman Rapor Digital (tabel yang menampilkan rekap nilai Tugas, UTS, UAS, dan nilai akhir yang bersifat Read-Only).
- [ ] **Modul Kepala Sekolah**:
  - Buat halaman ringkasan data (jumlah siswa aktif, daftar guru, dan rata-rata nilai per kelas).

## 🚀 Fase 6: Finalisasi & Pengujian
Memastikan sistem berjalan lancar sebelum digunakan.

- [ ] **Uji Coba Skenario Nyata (End-to-End)**: Coba jalankan aplikasi dari sudut pandang TU (membuat akun siswa/guru) -> Guru (input nilai siswa) -> Siswa (melihat nilai yang baru diinput).
- [ ] **Validasi Keamanan**: Pastikan siswa benar-benar tidak bisa mengubah nilai di frontend, atau mengakses URL manipulasi API.
- [ ] **Pengecekan Responsivitas**: Gunakan developer tools di browser untuk memastikan tampilan tabel nilai dan jadwal tetap rapi saat diakses dari tablet atau smartphone (penting bagi guru atau orang tua yang mengakses via HP).
