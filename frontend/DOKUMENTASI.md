# DOKUMENTASI PROYEK 2Banjaran.LMS

## Estimasi Penyelesaian Proyek: 90% (Fase MVP / *Minimum Viable Product*)
Sejauh ini, jika dinilai dari fungsi-fungsi inti sebuah Sistem Informasi Akademik / *Learning Management System* (LMS) tingkat Sekolah Dasar, proyek ini sudah selesai sekitar **90%**. 
Semua fitur kritikal mulai dari pengelolaan data induk, KBM (Kegiatan Belajar Mengajar), pengumpulan tugas, hingga cetak rapor sudah berfungsi penuh. 
Sisa 10% adalah fitur pelengkap jangka panjang seperti Portal Wali Murid dan Halaman Pengaturan Profil.

---

## 📋 REKAPITULASI FITUR BERDASARKAN ROLE

### 1. 🛡️ ADMIN (Tata Usaha)
Admin bertugas sebagai pemegang kendali utama manajemen data sekolah.
- **Dashboard:** Ringkasan statistik total Siswa, Guru, Kelas, dan Mata Pelajaran.
- **Manajemen Pengguna:** 
  - CRUD (Tambah, Edit, Hapus, Lihat) data Guru dan pembuatan akun login guru.
  - CRUD data Siswa (beserta NIS, Kelas) dan pembuatan akun login siswa.
- **Manajemen Akademik:** 
  - CRUD data Kelas (Ruangan & Wali Kelas).
  - CRUD data Mata Pelajaran.
- **Jadwal Pelajaran:** Pembuatan dan pengaturan alokasi jadwal mengajar guru per kelas dan jamnya.
- **Jadwal Ujian:** Mengatur jadwal ujian (Ulangan Harian, UTS, UAS, Try Out) lengkap dengan waktu, ruangan, dan pengawas. Fitur ini dilengkapi filter berdasarkan kelas & tipe ujian.
- **Kalender & Pengumuman:** Mengirimkan pengumuman sekolah yang akan muncul di *dashboard* semua pengguna.
- **Presensi Harian:** Dapat mengedit, menambah, atau melihat kehadiran seluruh siswa di semua kelas (membantu rekap/mengubah status jika ada laporan susulan).

### 2. 👨‍🏫 GURU
Guru memiliki kendali terhadap kelas yang diajarnya dan siswanya.
- **Dashboard:** Ringkasan agenda dan statistik terkait.
- **Jadwal Mengajar:** Melihat jadwal spesifik di mana dan kelas apa mereka harus mengajar hari ini.
- **Jadwal Ujian:** Melihat jadwal spesifik kapan mereka ditugaskan menjadi Pengawas Ujian.
- **Materi Pembelajaran:** Mengunggah bahan ajar (PDF/Dokumen/Video) yang spesifik ditujukan untuk kelas tertentu.
- **Tugas Siswa:** 
  - Membuat tugas terstruktur beserta *deadline* waktu pengumpulan.
  - Memantau dan mengunduh (*download*) file jawaban yang dikumpulkan oleh siswa.
- **Presensi Harian:** Menginput status absensi (Hadir/Sakit/Izin/Alpa) siswa di kelasnya per hari, dilengkapi kolom catatan (misal: keterangan sakit).
- **Input Nilai:** Memasukkan nilai Tugas (30%), UTS (30%), dan UAS (40%) yang akan diakumulasikan otomatis oleh sistem menjadi Nilai Akhir untuk Rapor.

### 3. 👦 SISWA
Siswa bertindak sebagai *end-user* yang mengonsumsi materi dan menerima nilai.
- **Dashboard:** Sambutan, ringkasan pengumuman dari sekolah, dan informasi jadwal terdekat.
- **Jadwal Pelajaran & Ujian:** Memantau jadwal pelajaran sehari-hari dan jadwal ujian mereka.
- **Materi & Tugas:** 
  - Mengunduh dan mempelajari materi dari guru.
  - Melihat detail soal tugas, dan **mengunggah file jawaban** sebelum batas waktu (*deadline*) berakhir. Sistem menolak unggahan jika terlambat.
- **Rekap Kehadiran (Presensi):** Memantau statistik kehadiran diri sendiri (Persentase kehadiran, jumlah hari alpa/sakit) beserta riwayat absen harian.
- **Rapor Digital:** 
  - Melihat hasil nilai akhir semua mata pelajaran (Tugas, UTS, UAS, Final).
  - Melihat rekap ketidakhadiran (Sakit, Izin, Alpa) yang terintegrasi otomatis.
  - **Mencetak/Mengunduh PDF Rapor Digital** langsung dari sistem.

### 4. 👨‍💼 KEPALA SEKOLAH
Akses eksklusif tingkat tinggi untuk memantau performa sekolah secara garis besar.
- **Dashboard Eksekutif:** Akses ke ringkasan total pengguna, guru, kelas, dan pengumuman.
- **Laporan:** (Fitur monitoring) untuk meninjau secara vertikal statistik rapor/nilai siswa di sekolah.

---

## ⚙️ TEKNOLOGI YANG DIGUNAKAN
- **Frontend:** Next.js 16 (App Router), React, Tailwind CSS v4, Lucide Icons.
- **Backend:** Laravel 11/13 API, MySQL.
- **Autentikasi:** Laravel Sanctum (Token-based API Auth).
- **Desain UI/UX:** Tema Edukasi Modern (Putih, Navy, Oranye) - Sistem Konfirmasi Kustom (Tanpa *Native Browser Alert*).
