# UI/UX DESIGN SYSTEM & GUIDELINES (LMS SD)

Dokumen ini berisi panduan desain sistem dan spesifikasi UI/UX untuk memastikan konsistensi antarmuka pengguna pada keseluruhan aplikasi LMS.

---

## 🎨 1. Panduan Desain & Estetika Dasar

### A. Palet Warna (Color System)

Gunakan warna-warna ini di konfigurasi Tailwind CSS untuk menjaga konsistensi:

| Peran          | Warna              | Kode Hex (Saran)       | Penggunaan                                                                                     |
| :------------- | :----------------- | :--------------------- | :--------------------------------------------------------------------------------------------- |
| **Dominan**    | Putih / Off-White  | `#FFFFFF` & `#F8FAFC`  | Latar belakang utama aplikasi dan Card.                                                        |
| **Primer**     | Navy               | `#1E3A8A` (Blue-900)   | Sidebar, Header, Tombol Aksi Utama (Simpan/Login), Teks Heading.                               |
| **Sekunder**   | Orange             | `#F97316` (Orange-500) | Tombol CTA sekunder, Badge notifikasi, Highlight teks penting.                                 |
| **Aksen 1**    | Hijau Muda         | `#4ADE80` (Green-400)  | Indikator nilai bagus, status kehadiran (Hadir), elemen dekoratif.                             |
| **Aksen 2**    | Merah              | `#EF4444` (Red-500)    | Pesan error, tombol Hapus, indikator nilai kurang/absen.                                       |
| **Teks Dasar** | Hitam / Dark Slate | `#1E293B` (Slate-800)  | Hindari hitam murni (`#000000`). Gunakan Dark Slate agar mata tidak cepat lelah membaca tabel. |

### B. Tipografi (Font)

- **Heading (H1 - H6): Montserrat.** Karakter font geometrisnya memberikan kesan modern, tegas, namun tetap ramah.
- **Body Text & Data (Tabel/Form): Inter.** Sangat bersih dan mudah dibaca pada ukuran kecil, ideal untuk deretan angka nilai dan jadwal pelajaran.

### C. Visual Style (Educational Professional)

- **Border Radius:** Gunakan sudut melengkung pada semua komponen. Terapkan `rounded-xl` atau `rounded-2xl` di Tailwind untuk Card, Input Field, dan Button agar terasa aman, ramah, dan ramah anak (_playful_).
- **Shadow:** Gunakan bayangan yang sangat lembut (`shadow-sm` atau `shadow-md`) dengan sedikit tint warna Navy pada Card untuk memberikan kedalaman tanpa terlihat kaku.
- **Micro-interactions:** Berikan efek _hover_ yang responsif (misal: tombol sedikit membesar atau berubah warna) agar antarmuka terasa hidup.

---

## 🖥️ 2. Spesifikasi UI/UX Per Halaman Utama

### 1. Halaman Login

- **Layout:** Terbagi menjadi dua kolom (untuk layar desktop). Kolom kiri berisi ilustrasi anak sekolah/sekolah dasar yang ramah, kolom kanan berisi form login putih bersih.
- **Elemen:** Form input (Username/Email, Password) dengan _border radius_ yang membulat, tombol login besar berwarna Navy.

### 2. Halaman Landing Page / Dashboard Awal

- **Aset Visual:** Pada bagian _hero banner_ atau ucapan selamat datang di dashboard, gunakan aset image (gambar) orisinal atau aset grafis khusus buatan sendiri. Hindari penggunaan sekadar teks mentah. Penggunaan aset gambar grafis akan memperkuat branding dan membuat halaman terasa jauh lebih hidup.

### 3. Dashboard Admin & Guru (Fokus pada Fungsi)

- **Sidebar:** Berwarna putih atau Navy gelap. Ikon menggunakan gaya _bold_ dan _rounded_ (seperti Phosphor Icons atau Heroicons varian solid).
- **Data Table:** Desain tabel nilai dan jadwal harus minimalis (garis pembatas tipis berwarna abu-abu muda). Baris tabel memiliki efek hover warna latar belakang yang sangat redup agar guru tidak salah melihat baris saat menginput nilai.

### 4. Dashboard Siswa & Orang Tua (Fokus pada Visual & Kemudahan)

- **Visualisasi Rapor:** Jangan hanya menampilkan tabel angka. Tambahkan grafik batang (_bar chart_) melengkung yang membandingkan nilai siswa dengan rata-rata kelas menggunakan warna Orange dan Hijau Muda.
- **Jadwal Harian:** Tampilkan jadwal hari ini dalam bentuk Card horizontal yang besar dan jelas.

---

## 💡 3. Rekomendasi Tambahan Sistem & UX

### A. Indikator "Kosong" (Empty States) yang Kreatif

Ketika belum ada tugas, nilai, atau jadwal, jangan biarkan layar kosong putih. Tampilkan ilustrasi lucu (misalnya gambar tas sekolah terbuka atau buku tertutup) dengan pesan ramah menggunakan font Montserrat, seperti: _"Belum ada tugas hari ini. Selamat beristirahat!"_

### B. Responsivitas Mobile (Mobile-First untuk Orang Tua)

Orang tua siswa kemungkinan besar akan mengakses portal ini melalui smartphone. Pastikan tabel nilai bisa di-scroll secara horizontal (_swipeable_) tanpa merusak layout halaman keseluruhan.

---

## ✨ 4. Rekomendasi Desain Ekstra (Premium Aesthetics)

_(Tambahan praktik terbaik modern web UI)_

1.  **Skeleton Loading (Pemuatan Data):** Alih-alih hanya menggunakan _spinner_ berputar biasa, gunakan _Skeleton Loader_ (bayangan elemen yang berkedip pelan) saat tabel jadwal atau rapor sedang dimuat dari API. Ini secara psikologis membuat aplikasi terasa lebih cepat dan modern.
2.  **Animasi Transisi Halaman:** Gunakan animasi yang sangat halus seperti _fade-in_ atau _slide-up_ yang cepat (di bawah 300ms) saat berpindah menu antar Dashboard. Anda bisa menggunakan Framer Motion atau Tailwind `transition` bawaan.
3.  **Glassmorphism (Efek Kaca):** Berikan sentuhan premium dengan efek _glassmorphism_ (`bg-opacity` dipadukan dengan `backdrop-blur`) pada elemen melayang seperti Dropdown profil, Modal konfirmasi Hapus, atau Notifikasi Toast (Pemberitahuan sukses).
4.  **Aksesibilitas Tinggi (A11y):** Berikan _outline ring_ (`focus:ring-2`) yang jelas ketika pengguna menekan tombol `Tab` pada keyboard untuk mengarahkan form. Ini mempermudah staf tata usaha yang terbiasa bekerja dengan _keyboard shortcut_ secara cepat tanpa mouse.
5.  **Dukungan Dark Mode (Opsional):** Jika memungkinkan, sediakan sakelar/tombol _Dark Mode_. Gunakan palet Slate-900 untuk latar belakang utama, membuat antarmuka terasa sangat modern, nyaman di mata (terutama guru yang memeriksa nilai di malam hari), dan terkesan eksklusif.
