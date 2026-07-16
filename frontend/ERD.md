# ENTITY-RELATIONSHIP DIAGRAM (ERD)

Berikut adalah struktur tabel pada MySQL yang menggunakan pendekatan normalisasi untuk mendukung kebutuhan sistem.

## Struktur Tabel

### 1. `users` (Tabel Sentral Autentikasi)
*   `id` (PK)
*   `username` / `email` (Unique)
*   `password`
*   `role` (Enum: 'admin', 'kepsek', 'guru', 'siswa', 'orangtua')
*   `is_active` (Boolean)

### 2. `academic_years` (Manajemen Tahun Ajaran)
*   `id` (PK)
*   `year` (Contoh: '2023/2024')
*   `semester` (Enum: 'ganjil', 'genap')
*   `is_active` (Boolean) - Hanya 1 yang aktif pada satu waktu

### 3. `subjects` (Mata Pelajaran)
*   `id` (PK)
*   `code` (String, Unique)
*   `name` (String - Pendidikan Agama, dll.)

### 4. `teachers` (Profil Guru & Kepala Sekolah)
*   `id` (PK)
*   `user_id` (FK -> `users.id`)
*   `nip` (String, Unique)
*   `name` (String)
*   `phone` (String)

### 5. `classes` (Data Kelas 1 - 6)
*   `id` (PK)
*   `grade_level` (Int: 1-6)
*   `name` (String - Misal: 'Kelas 1A')
*   `homeroom_teacher_id` (FK -> `teachers.id`) - Representasi 1 kelas 1 wali guru

### 6. `students` (Profil Siswa)
*   `id` (PK)
*   `user_id` (FK -> `users.id`)
*   `parent_user_id` (FK -> `users.id`, Nullable) - Tautan akun orang tua
*   `nis` (String, Unique)
*   `name` (String)
*   `class_id` (FK -> `classes.id`) - Kelas saat ini

### 7. `schedules` (Jadwal Pelajaran)
*   `id` (PK)
*   `class_id` (FK -> `classes.id`)
*   `subject_id` (FK -> `subjects.id`)
*   `teacher_id` (FK -> `teachers.id`) - Bisa diisi wali kelas atau guru mapel (misal: guru agama)
*   `academic_year_id` (FK -> `academic_years.id`)
*   `day_of_week` (Enum: 'Senin' - 'Sabtu')
*   `start_time` (Time)
*   `end_time` (Time)

### 8. `grades` (Tabel Nilai)
*   `id` (PK)
*   `student_id` (FK -> `students.id`)
*   `subject_id` (FK -> `subjects.id`)
*   `academic_year_id` (FK -> `academic_years.id`)
*   `score_tugas` (Decimal)
*   `score_uts` (Decimal)
*   `score_uas` (Decimal)
*   `score_final` (Decimal) - Nilai Rata-rata/Akhir (Kalkulasi dari API atau Trigger)

---

## Relasi Utama
*   Satu **Kelas** memiliki banyak **Siswa** (1:N).
*   Satu **Kelas** dimiliki oleh satu **Guru Wali** (1:1).
*   Satu **Jadwal** menghubungkan **Kelas**, **Mapel**, **Guru**, dan **Tahun Ajaran**.
*   Satu rekap **Nilai (Grades)** mengikat **Siswa**, **Mapel**, dan **Tahun Ajaran**.

---

## Visualisasi ERD (Mermaid)

```mermaid
erDiagram
    users {
        int id PK
        string username "Unique"
        string password
        enum role "'admin', 'kepsek', 'guru', 'siswa', 'orangtua'"
        boolean is_active
    }
    academic_years {
        int id PK
        string year "Contoh: '2023/2024'"
        enum semester "'ganjil', 'genap'"
        boolean is_active "Hanya 1 yang aktif"
    }
    subjects {
        int id PK
        string code "Unique"
        string name
    }
    teachers {
        int id PK
        int user_id FK
        string nip "Unique"
        string name
        string phone
    }
    classes {
        int id PK
        int grade_level "1-6"
        string name
        int homeroom_teacher_id FK
    }
    students {
        int id PK
        int user_id FK
        int parent_user_id FK "Nullable"
        string nis "Unique"
        string name
        int class_id FK
    }
    schedules {
        int id PK
        int class_id FK
        int subject_id FK
        int teacher_id FK
        int academic_year_id FK
        enum day_of_week
        time start_time
        time end_time
    }
    grades {
        int id PK
        int student_id FK
        int subject_id FK
        int academic_year_id FK
        decimal score_tugas
        decimal score_uts
        decimal score_uas
        decimal score_final
    }

    users ||--o| teachers : "has profile"
    users ||--o| students : "has profile"
    users ||--o{ students : "is parent of"
    teachers ||--|| classes : "is homeroom_teacher of"
    classes ||--o{ students : "has"
    classes ||--o{ schedules : "has"
    subjects ||--o{ schedules : "has"
    teachers ||--o{ schedules : "teaches"
    academic_years ||--o{ schedules : "in"
    students ||--o{ grades : "gets"
    subjects ||--o{ grades : "for"
    academic_years ||--o{ grades : "in"
```
