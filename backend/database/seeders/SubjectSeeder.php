<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class SubjectSeeder extends Seeder
{
    public function run(): void
    {
        $now = Carbon::now();
        $subjects = [
            ['code' => 'PAI', 'name' => 'Pendidikan Agama Islam'],
            ['code' => 'PKN', 'name' => 'Pendidikan Kewarganegaraan'],
            ['code' => 'B-IND', 'name' => 'Bahasa Indonesia'],
            ['code' => 'MTK', 'name' => 'Matematika'],
            ['code' => 'IPA', 'name' => 'Ilmu Pengetahuan Alam'],
            ['code' => 'IPS', 'name' => 'Ilmu Pengetahuan Sosial'],
            ['code' => 'SBK', 'name' => 'Seni Budaya dan Keterampilan'],
            ['code' => 'PJOK', 'name' => 'Pendidikan Jasmani, Olahraga dan Kesehatan'],
            ['code' => 'B-ING', 'name' => 'Bahasa Inggris'],
            ['code' => 'MULOK', 'name' => 'Muatan Lokal'],
        ];

        foreach ($subjects as $subject) {
            DB::table('subjects')->insert([
                'code' => $subject['code'],
                'name' => $subject['name'],
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }
    }
}
