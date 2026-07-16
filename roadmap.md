# Roadmap Pengembangan 2Banjaran.LMS

Dokumen ini berisi daftar fitur yang sudah selesai dikerjakan, sedang berjalan, dan rencana pengembangan di masa mendatang untuk sistem 2Banjaran.LMS.

## ✅ Fase 1: Inti Sistem Akademik (Selesai)
- [x] Autentikasi (Login multi-role: Admin, Kepsek, Guru, Siswa).
- [x] Dashboard dinamis sesuai *role* pengguna.
- [x] Manajemen Data Induk (Kelas, Mapel, Siswa, Guru).
- [x] Agenda & Pengumuman Sekolah.
- [x] Jadwal Pelajaran (Pembuatan oleh Admin, dilihat oleh Guru/Siswa).
- [x] Jadwal Ujian (Filter tipe ujian & filter kelas).
- [x] Manajemen Materi Pembelajaran & File Pendukung.
- [x] Sistem Tugas Terstruktur (Guru unggah soal, Siswa unggah jawaban, dilengkapi tenggat waktu / *deadline*).
- [x] Sistem Presensi Harian (Rekap kehadiran, Sakit, Izin, Alpa).
- [x] Sistem Penilaian & Cetak Rapor Digital (Integrasi dengan data Presensi).
- [x] Peningkatan UI/UX dan konsistensi *branding* (Logo, Nama LMS, Konfirmasi aksi yang ramah pengguna).

## 🚧 Fase 2: Rencana Fitur Lanjutan (Menunggu Eksekusi)

### 1. Halaman Profil Pengguna (Universal Profile)
- **Status:** Direncanakan
- **Deskripsi:** Halaman profil khusus untuk Admin, Kepsek, Guru, dan Siswa.
- **Fungsi Utama:**
  - Ubah Kata Sandi (*Password Reset* mandiri untuk keamanan).
  - Unggah / Ubah Foto Profil (*Avatar* kustom).
  - Tinjauan detail identitas (NIS/NIP, kontak, dll).

### 2. Portal Wali Murid (Orang Tua)
- **Status:** Direncanakan (Prioritas Menengah)
- **Deskripsi:** Hak akses khusus untuk role `orangtua`.
- **Fungsi Utama:**
  - Pemantauan nilai rapor anak.
  - Pemantauan absensi anak secara *real-time*.
  - Tidak bisa ikut campur mengerjakan tugas anak (akses *read-only* data akademis anak).

### 3. Sistem Rekapitulasi Laporan (Khusus Kepala Sekolah)
- **Status:** *Dalam Pertimbangan*
- **Deskripsi:** Peningkatan dasbor Kepsek agar menampilkan grafik kinerja guru, rata-rata kehadiran siswa tingkat sekolah, dll.

---
*Roadmap ini dikelola dan diperbarui seiring berjalannya proses kolaborasi pengembangan.*
