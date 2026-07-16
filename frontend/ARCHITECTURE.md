# ARSITEKTUR & STRUKTUR PROYEK (LMS SD)

Proyek ini menggunakan arsitektur **Headless**, memisahkan sepenuhnya antara antarmuka pengguna (Frontend) dengan pengolah data dan logika bisnis (Backend).

- **Frontend:** Dibangun menggunakan Next.js 16 (React) dan Tailwind CSS v4. Berfokus pada routing antarmuka, state management, dan tampilan (UI).
- **Backend:** Dibangun menggunakan Laravel 13 (PHP) dan MySQL. Berfokus sebagai penyedia RESTful API, pengolah logika database, dan autentikasi.

Berikut adalah detail struktur dari keseluruhan proyek.

---

## 1. Struktur Direktori Utama

```text
lms-sd-project/
├── frontend/ ⚡ (Next.js 16, React, Tailwind v4)
└── backend/  🐘 (Laravel 13 API, MySQL)
```

### A. Frontend (Next.js 16)

Struktur ini menerapkan Next.js 16 App Router dengan pemisahan komponen, halaman, context, dan servis API yang modular.

```text
frontend/
├── public/                     # Aset statis yang bisa diakses langsung (gambar, logo sekolah, icon)
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/                    # 📁 Next.js App Router (Routing Berdasarkan Folder)
│   │   ├── (auth)/             # Route Group untuk Autentikasi (tanpa memengaruhi URL)
│   │   │   ├── login/
│   │   │   │   └── page.jsx    # Halaman Login
│   │   │   └── layout.jsx      # Layout khusus halaman auth (tanpa navbar lms)
│   │   │
│   │   ├── (dashboard)/        # Route Group untuk LMS Dashboard Berdasarkan Role (RBAC)
│   │   │   ├── admin/          # Dashboard Tata Usaha (Kelola data siswa, guru, kelas, jadwal)
│   │   │   │   ├── siswa/page.jsx
│   │   │   │   ├── guru/page.jsx
│   │   │   │   └── page.jsx
│   │   │   ├── guru/           # Dashboard Guru (Input nilai, presensi, jadwal mengajar)
│   │   │   │   ├── nilai/page.jsx
│   │   │   │   └── page.jsx
│   │   │   ├── siswa/          # Dashboard Siswa (Lihat jadwal, rapor nilai)
│   │   │   │   └── page.jsx
│   │   │   ├── ortu/           # Dashboard Orang Tua (Pantau nilai anak)
│   │   │   │   └── page.jsx
│   │   │   ├── kepsek/         # Dashboard Kepala Sekolah (Lihat laporan statistik grafik)
│   │   │   │   └── page.jsx
│   │   │   └── layout.jsx      # Layout Dashboard Utama (Sidebar & Topbar universal)
│   │   │
│   │   ├── error.jsx           # Halaman penanganan error global
│   │   ├── globals.css         # File CSS Utama (Tempat inisialisasi Tailwind v4.0 & @theme)
│   │   ├── layout.jsx          # Root Layout Aplikasi (Provider global dimasukkan di sini)
│   │   └── page.jsx            # Landing Page utama web LMS (opsional)
│   │
│   ├── components/             # 📁 Komponen UI Reusable (Komponen yang dipakai berulang)
│   │   ├── ui/                 # Komponen dasar (Atom)
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   └── Table.jsx
│   │   ├── layout/             # Komponen Struktur Halaman
│   │   │   ├── Sidebar.jsx     # Navigasi samping yang berubah otomatis sesuai Role
│   │   │   ├── Topbar.jsx      # Bar atas berisi profil pengguna dan notifikasi
│   │   │   └── Footer.jsx
│   │   └── forms/              # Form spesifik untuk input data
│   │       ├── FormNilai.jsx
│   │       └── FormSiswa.jsx
│   │
│   ├── context/                # 📁 State Management Global
│   │   └── AuthContext.jsx     # Menyimpan data user login, token API, dan fungsi proteksi RBAC
│   │
│   ├── hooks/                  # 📁 Custom React Hooks
│   │   ├── useAuth.js          # Mempermudah pemanggilan fungsi login/logout/cek role
│   │   └── useFetch.js         # Abstraksi untuk hit ke API Laravel dengan loading & error state
│   │
│   ├── services/               # 📁 Integrasi API (Komunikasi dengan Backend)
│   │   ├── api.js              # Konfigurasi Axios / Fetch (Base URL Laravel, Interceptor Token)
│   │   ├── authService.js      # Endpoint login/logout
│   │   └── lmsService.js       # Endpoint ambil data siswa, nilai, jadwal, dll.
│   │
│   └── utils/                  # 📁 Fungsi Pembantu (Helpers)
│       ├── formatDate.js       # Format tanggal Indonesia
│       └── formatGrades.js     # Menghitung otomatis rata-rata nilai di sisi klien
│
├── .env.local                  # Menyimpan variabel lingkungan (Contoh: NEXT_PUBLIC_API_URL=http://localhost:8000/api)
├── jsconfig.json               # Konfigurasi path alias (agar bisa import memakai @/components/...)
├── next.config.js              # Konfigurasi bawaan Next.js
├── package.json
└── postcss.config.js
```

### B. Backend (Laravel)

Struktur backend difokuskan pada pengelolaan API, proteksi middleware, pemodelan database, dan penyediaan response berformat JSON.

```text
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/            # Semua Controller diletakkan di dalam folder API
│   │   │       ├── AuthController.php       # Mengurus Login/Logout memakai Laravel Sanctum
│   │   │       ├── AdminController.php      # CRUD Master Data (Siswa, Guru, Mapel, Kelas oleh TU)
│   │   │       ├── GuruController.php       # Input/edit nilai tugas, UTS, UAS, dan presensi
│   │   │       ├── SiswaController.php      # Ambil data jadwal kelas sendiri & nilai rapor
│   │   │       └── KepsekController.php     # Ambil agregat data & statistik sekolah
│   │   │
│   │   └── Middleware/         # 📁 Proteksi Keamanan Keamanan Rute API
│   │       └── RoleMiddleware.php           # Memastikan user yang request memiliki role yang sesuai
│   │
│   ├── Models/                 # 📁 Struktur Representasi Tabel Database (Sesuai ERD)
│   │   ├── User.php
│   │   ├── Teacher.php
│   │   ├── Student.php
│   │   ├── AcademicYear.php
│   │   ├── Subject.php
│   │   ├── ClassRoom.php
│   │   ├── Schedule.php
│   │   └── Grade.php           # Di sini logic rumus nilai rata-rata otomatis ditaruh (Mutator/Attribute)
│   │
│   └── Providers/
├── bootstrap/
│   ├── app.php                 # ⚙️ Pusat pengaturan Middleware & Exception penanganan di Laravel terbaru
│   └── providers.php
├── config/                     # Konfigurasi sistem (database.php, cors.php, sanctum.php)
├── database/
│   ├── migrations/             # 📁 Pembuatan struktur tabel MySQL (Urutan harus benar agar tidak error FK)
│   │   ├── 2026_01_01_000001_create_users_table.php
│   │   ├── 2026_01_01_000002_create_academic_years_table.php
│   │   ├── 2026_01_01_000003_create_subjects_table.php
│   │   ├── 2026_01_01_000004_create_teachers_table.php
│   │   ├── 2026_01_01_000005_create_classes_table.php
│   │   ├── 2026_01_01_000006_create_students_table.php
│   │   ├── 2026_01_01_000007_create_schedules_table.php
│   │   └── 2026_01_01_000008_create_grades_table.php
│   └── seeders/                # 📁 Mengisi data awal otomatis (Sangat membantu saat development)
│       ├── DatabaseSeeder.php  # Pemanggil semua seeder
│       ├── UserSeeder.php      # Akun TU, Kepsek, Guru default
│       └── SubjectSeeder.php   # Mengisi otomatis 10 mata pelajaran dasar SD
│
├── routes/
│   ├── api.php                 # 🗺️ Semua Endpoint API didefinisikan di sini (Diproteksi Sanctum & Role)
│   └── console.php
├── storage/                    # Tempat menyimpan file log atau foto profil user jika ada
├── .env                        # Konfigurasi database MySQL (DB_DATABASE=lms_sd, DB_USERNAME, dll.)
├── artisan
├── composer.json
└── package.json
```

---

## 2. Pengelolaan Rute & API (Routing Strategy)

Komunikasi antara Frontend dan Backend diamankan menggunakan **Laravel Sanctum**. Setiap permintaan (request) API yang masuk harus memiliki _Bearer Token_. Selain itu, ditambahkan **Role Middleware** kustom untuk memastikan otorisasi antar _role_ berbeda (Admin, Guru, dll.).

Contoh penerapan di **Backend (`routes/api.php`)**:

```php
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\GuruController;
use Illuminate\Support\Facades\Route;

// Rute dikelompokkan menggunakan middleware token (auth:sanctum)
// dan middleware kustom role yang kita buat:
Route::middleware(['auth:sanctum'])->group(function () {

    // Endpoint umum (bisa diakses semua user yang sudah login)
    Route::get('/profile', [AuthController::class, 'profile']);

    // Endpoint Khusus Tata Usaha (Admin)
    Route::middleware(['role:admin'])->prefix('admin')->group(function () {
        Route::apiResource('siswa', AdminController::class);
    });

    // Endpoint Khusus Guru
    Route::middleware(['role:guru'])->prefix('guru')->group(function () {
        Route::post('/nilai/input', [GuruController::class, 'storeNilai']);
    });

    // ...Endpoint untuk Role lainnya (Siswa, Kepsek, Ortu)...
});
```
