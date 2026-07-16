# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## 1. Ringkasan Proyek
Proyek ini bertujuan membangun Learning Management System (LMS) berbasis web untuk tingkat Sekolah Dasar. Sistem ini dirancang dengan arsitektur Headless (Next.js di Frontend, Laravel di Backend) untuk mengelola data akademik, penjadwalan, dan rekapitulasi nilai siswa dengan kontrol akses yang ketat.

## 2. Tech Stack
*   **Frontend:** Next.js 16 (React), Tailwind CSS v4.
*   **Backend:** Laravel 13 (sebagai penyedia RESTful API).
*   **Database:** MySQL.

## 3. Role-Based Access Control (RBAC)
Sistem memiliki 5 tingkatan pengguna:

*   **Tata Usaha (Admin):** Akses penuh (CRUD) ke Master Data (Siswa, Guru, Kelas, Mapel, Tahun Ajaran, Jadwal, dan pembuatan akun).
*   **Kepala Sekolah:** Akses Read-Only ke seluruh laporan, statistik sekolah, jadwal keseluruhan, dan rekapitulasi nilai semua kelas.
*   **Guru:** Akses input/edit nilai siswa, input presensi, dan melihat jadwal mengajar untuk kelas yang diampunya.
*   **Siswa:** Akses Read-Only untuk melihat jadwal pelajaran kelasnya dan melihat rekapitulasi nilai (Rapor).
*   **Orang Tua (Saran Tambahan):** Akses Read-Only melihat jadwal, presensi, dan nilai khusus untuk anak yang tertaut dengan akunnya.

## 4. Kebutuhan Fitur (Feature Requirements)
*   **Modul Autentikasi & Otorisasi:** Login, Logout, pemisahan routing dan akses API berdasarkan Role.
*   **Modul Manajemen Master Data (Khusus TU):**
    *   Kelola Data Pengguna (Guru, Siswa, Orang Tua, Kepsek).
    *   Kelola Kelas (6 Kelas) & Alokasi Wali Kelas.
    *   Kelola Mata Pelajaran (10 Mapel).
    *   Kelola Tahun Ajaran & Semester (Ganjil/Genap).
*   **Modul Penjadwalan:** Pembuatan jadwal mingguan (Hari, Jam Mulai, Jam Selesai, Mapel, Guru).
*   **Modul Akademik & Penilaian:**
    *   Input Nilai (Tugas, UTS, UAS).
    *   Kalkulasi otomatis Nilai Rata-rata.
    *   (Tambahan) Input Kehadiran/Presensi harian.
*   **Dashboard & Pelaporan:**
    *   **Tampilan Siswa/Orang Tua:** Jadwal hari ini, grafik/tabel nilai.
    *   **Tampilan Guru:** Jadwal mengajar, rekap nilai kelas yang diampu.
    *   **Tampilan Kepala Sekolah:** Statistik agregat jumlah siswa, rata-rata nilai sekolah.
