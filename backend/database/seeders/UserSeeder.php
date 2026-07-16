<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();
        $password = Hash::make('password');

        // ============================================================
        // 1. ADMIN (Tata Usaha)
        // ============================================================
        DB::table('users')->insert([
            'username' => 'admin',
            'email' => 'admin@lms.sd',
            'password' => $password,
            'role' => 'admin',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // ============================================================
        // 2. KEPALA SEKOLAH
        // ============================================================
        $kepsekUserId = DB::table('users')->insertGetId([
            'username' => 'kepsek',
            'email' => 'kepsek@lms.sd',
            'password' => $password,
            'role' => 'kepsek',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
        // Kepsek juga punya profil di tabel teachers (sesuai ERD: "Profil Guru & Kepala Sekolah")
        DB::table('teachers')->insert([
            'user_id' => $kepsekUserId,
            'nip' => '196505151990031005',
            'name' => 'Drs. Ahmad Subarjo, M.Pd',
            'phone' => '081200001111',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // ============================================================
        // 3. GURU WALI KELAS (6 orang untuk Kelas 1A - 6A)
        // ============================================================
        $waliKelasData = [
            ['username' => 'budi_guru', 'email' => 'budi@lms.sd', 'nip' => '198001012005011001', 'name' => 'Budi Santoso, S.Pd', 'phone' => '081234567890'],
            ['username' => 'siti_guru', 'email' => 'siti@lms.sd', 'nip' => '198202022006022002', 'name' => 'Siti Aminah, S.Pd', 'phone' => '081298765432'],
            ['username' => 'dewi_guru', 'email' => 'dewi@lms.sd', 'nip' => '198503032007031003', 'name' => 'Dewi Lestari, S.Pd', 'phone' => '081311112222'],
            ['username' => 'agus_guru', 'email' => 'agus@lms.sd', 'nip' => '198704042008041004', 'name' => 'Agus Prasetyo, S.Pd', 'phone' => '081344445555'],
            ['username' => 'rina_guru', 'email' => 'rina@lms.sd', 'nip' => '199005052010051005', 'name' => 'Rina Wulandari, S.Pd', 'phone' => '081366667777'],
            ['username' => 'hendra_guru', 'email' => 'hendra@lms.sd', 'nip' => '199106062011061006', 'name' => 'Hendra Kurniawan, S.Pd', 'phone' => '081388889999'],
        ];

        $waliKelasTeacherIds = [];
        foreach ($waliKelasData as $guru) {
            $userId = DB::table('users')->insertGetId([
                'username' => $guru['username'],
                'email' => $guru['email'],
                'password' => $password,
                'role' => 'guru',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $teacherId = DB::table('teachers')->insertGetId([
                'user_id' => $userId,
                'nip' => $guru['nip'],
                'name' => $guru['name'],
                'phone' => $guru['phone'],
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $waliKelasTeacherIds[] = $teacherId;
        }

        // ============================================================
        // 4. GURU MAPEL KHUSUS (PAI & PJOK)
        // ============================================================
        $guruMapelData = [
            ['username' => 'ustad_guru', 'email' => 'ustad@lms.sd', 'nip' => '198807072012071007', 'name' => 'Ustadz Mulyadi, S.Ag', 'phone' => '081399990000'],
            ['username' => 'rudi_guru', 'email' => 'rudi@lms.sd', 'nip' => '199208082013081008', 'name' => 'Rudi Hermawan, S.Pd', 'phone' => '081300001234'],
        ];

        foreach ($guruMapelData as $guru) {
            $userId = DB::table('users')->insertGetId([
                'username' => $guru['username'],
                'email' => $guru['email'],
                'password' => $password,
                'role' => 'guru',
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            DB::table('teachers')->insert([
                'user_id' => $userId,
                'nip' => $guru['nip'],
                'name' => $guru['name'],
                'phone' => $guru['phone'],
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        // ============================================================
        // 5. KELAS 1A - 6A (6 kelas, masing-masing 1 wali kelas)
        // ============================================================
        $kelasNames = ['Kelas 1A', 'Kelas 2A', 'Kelas 3A', 'Kelas 4A', 'Kelas 5A', 'Kelas 6A'];
        $kelasIds = [];

        for ($i = 0; $i < 6; $i++) {
            $kelasId = DB::table('classes')->insertGetId([
                'grade_level' => $i + 1,
                'name' => $kelasNames[$i],
                'homeroom_teacher_id' => $waliKelasTeacherIds[$i],
                'created_at' => $now,
                'updated_at' => $now,
            ]);
            $kelasIds[] = $kelasId;
        }

        // ============================================================
        // 6. SISWA (5 siswa per kelas × 6 kelas = 30 siswa)
        // ============================================================
        $siswaData = [
            // Kelas 1A
            ['nis' => '2024001', 'name' => 'Alya Putri Rahma'],
            ['nis' => '2024002', 'name' => 'Bima Arya Pratama'],
            ['nis' => '2024003', 'name' => 'Citra Dewi Anggraeni'],
            ['nis' => '2024004', 'name' => 'Daffa Rizky Aditya'],
            ['nis' => '2024005', 'name' => 'Esa Nuraini'],
            // Kelas 2A
            ['nis' => '2024006', 'name' => 'Fajar Ramadhan'],
            ['nis' => '2024007', 'name' => 'Gina Salsabila'],
            ['nis' => '2024008', 'name' => 'Hasan Maulana'],
            ['nis' => '2024009', 'name' => 'Indah Permata Sari'],
            ['nis' => '2024010', 'name' => 'Joko Sulistyo'],
            // Kelas 3A
            ['nis' => '2024011', 'name' => 'Karina Amelia'],
            ['nis' => '2024012', 'name' => 'Lutfi Hakim'],
            ['nis' => '2024013', 'name' => 'Maya Sari Dewi'],
            ['nis' => '2024014', 'name' => 'Naufal Azzam'],
            ['nis' => '2024015', 'name' => 'Oktavia Rahmawati'],
            // Kelas 4A
            ['nis' => '2024016', 'name' => 'Putra Aditya Nugraha'],
            ['nis' => '2024017', 'name' => 'Qonita Zahra'],
            ['nis' => '2024018', 'name' => 'Raka Mahardika'],
            ['nis' => '2024019', 'name' => 'Sinta Bella Maharani'],
            ['nis' => '2024020', 'name' => 'Taufik Hidayat'],
            // Kelas 5A
            ['nis' => '2024021', 'name' => 'Ulfa Nurhayati'],
            ['nis' => '2024022', 'name' => 'Vino Ardiansyah'],
            ['nis' => '2024023', 'name' => 'Wulan Dari'],
            ['nis' => '2024024', 'name' => 'Xavier Putra'],
            ['nis' => '2024025', 'name' => 'Yuni Kartika'],
            // Kelas 6A
            ['nis' => '2024026', 'name' => 'Zahra Aulia Putri'],
            ['nis' => '2024027', 'name' => 'Adi Firmansyah'],
            ['nis' => '2024028', 'name' => 'Bella Safitri'],
            ['nis' => '2024029', 'name' => 'Cahyo Wibowo'],
            ['nis' => '2024030', 'name' => 'Dina Rahmawati'],
        ];

        foreach ($siswaData as $index => $siswa) {
            // Tentukan kelas (5 siswa per kelas)
            $kelasIndex = intdiv($index, 5);
            $classId = $kelasIds[$kelasIndex];

            // Buat akun user siswa
            $userId = DB::table('users')->insertGetId([
                'username' => 'siswa_' . $siswa['nis'],
                'email' => 'siswa' . $siswa['nis'] . '@lms.sd',
                'password' => $password,
                'role' => 'siswa',
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            // Buat profil siswa
            DB::table('students')->insert([
                'user_id' => $userId,
                'parent_user_id' => null,
                'nis' => $siswa['nis'],
                'name' => $siswa['name'],
                'class_id' => $classId,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        // ============================================================
        // 7. TAHUN AJARAN AKTIF
        // ============================================================
        DB::table('academic_years')->insert([
            'year' => '2024/2025',
            'semester' => 'genap',
            'is_active' => true,
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }
}
