<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\GuruController;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\KepsekController;

Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);

    // Admin Routes
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        // Dashboard
        Route::get('/dashboard', [AdminController::class, 'getDashboard']);

        // Siswa
        Route::get('/siswa', [AdminController::class, 'getSiswa']);
        Route::post('/siswa', [AdminController::class, 'storeSiswa']);
        Route::put('/siswa/{id}', [AdminController::class, 'updateSiswa']);
        Route::delete('/siswa/{id}', [AdminController::class, 'deleteSiswa']);
        
        // Guru
        Route::get('/guru', [AdminController::class, 'getGuru']);
        Route::post('/guru', [AdminController::class, 'storeGuru']);
        Route::put('/guru/{id}', [AdminController::class, 'updateGuru']);
        Route::delete('/guru/{id}', [AdminController::class, 'deleteGuru']);

        // Kelas
        Route::get('/kelas', [AdminController::class, 'getKelas']);
        Route::post('/kelas', [AdminController::class, 'storeKelas']);
        Route::put('/kelas/{id}', [AdminController::class, 'updateKelas']);
        Route::delete('/kelas/{id}', [AdminController::class, 'deleteKelas']);

        // Mapel
        Route::get('/mapel', [AdminController::class, 'getMapel']);
        Route::post('/mapel', [AdminController::class, 'storeMapel']);
        Route::put('/mapel/{id}', [AdminController::class, 'updateMapel']);
        Route::delete('/mapel/{id}', [AdminController::class, 'deleteMapel']);

        // Jadwal
        Route::get('/jadwal', [AdminController::class, 'getJadwal']);
        Route::post('/jadwal', [AdminController::class, 'storeJadwal']);
        Route::put('/jadwal/{id}', [AdminController::class, 'updateJadwal']);
        Route::delete('/jadwal/{id}', [AdminController::class, 'deleteJadwal']);

        // Jadwal Ujian
        Route::get('/exam-schedules', [AdminController::class, 'getExamSchedules']);
        Route::post('/exam-schedules', [AdminController::class, 'storeExamSchedule']);
        Route::put('/exam-schedules/{id}', [AdminController::class, 'updateExamSchedule']);
        Route::delete('/exam-schedules/{id}', [AdminController::class, 'deleteExamSchedule']);

        // Agenda
        Route::get('/agenda', [AdminController::class, 'getAgenda']);
        Route::post('/agenda', [AdminController::class, 'storeAgenda']);
        Route::put('/agenda/{id}', [AdminController::class, 'updateAgenda']);
        Route::delete('/agenda/{id}', [AdminController::class, 'deleteAgenda']);

        // Presensi
        Route::get('/presensi', [AdminController::class, 'getPresensi']);
        Route::post('/presensi', [AdminController::class, 'savePresensi']);

        // Announcement
        Route::get('/announcement', [AdminController::class, 'getAnnouncement']);
        Route::post('/announcement', [AdminController::class, 'storeAnnouncement']);
        Route::put('/announcement/{id}', [AdminController::class, 'updateAnnouncement']);
        Route::delete('/announcement/{id}', [AdminController::class, 'deleteAnnouncement']);
    });

    // Guru Routes
    Route::middleware('role:guru')->prefix('guru')->group(function () {
        Route::get('/jadwal', [GuruController::class, 'getJadwal']);
        Route::get('/announcement', [GuruController::class, 'getAnnouncements']);
        Route::get('/siswa/{class_id}/{subject_id}', [GuruController::class, 'getSiswa']);
        Route::post('/nilai/input', [GuruController::class, 'storeNilai']);
        Route::get('/materials', [GuruController::class, 'getMaterials']);
        Route::post('/materials', [GuruController::class, 'storeMaterial']);
        Route::delete('/materials/{id}', [GuruController::class, 'deleteMaterial']);
        Route::get('/exam-schedules', [GuruController::class, 'getExamSchedules']);
        
        Route::get('/assignments', [GuruController::class, 'getAssignments']);
        Route::post('/assignments', [GuruController::class, 'storeAssignment']);
        Route::delete('/assignments/{id}', [GuruController::class, 'deleteAssignment']);
        Route::get('/assignments/{id}/submissions', [GuruController::class, 'getAssignmentSubmissions']);
        
        // Presensi
        Route::get('/presensi', [GuruController::class, 'getPresensi']);
        Route::post('/presensi', [GuruController::class, 'savePresensi']);
    });

    // Siswa Routes
    Route::middleware('role:siswa')->prefix('siswa')->group(function () {
        Route::get('/jadwal', [SiswaController::class, 'getJadwal']);
        Route::get('/rapor', [SiswaController::class, 'getRapor']);
        Route::get('/announcement', [SiswaController::class, 'getAnnouncements']);
        Route::get('/materials', [SiswaController::class, 'getMaterials']);
        Route::get('/exam-schedules', [SiswaController::class, 'getExamSchedules']);
        
        Route::get('/assignments', [SiswaController::class, 'getAssignments']);
        Route::post('/assignments/{id}/submit', [SiswaController::class, 'submitAssignment']);

        // Presensi
        Route::get('/presensi', [SiswaController::class, 'getMyPresensi']);
    });

    // Kepsek Routes
    Route::middleware('role:kepsek')->prefix('kepsek')->group(function () {
        Route::get('/dashboard', [KepsekController::class, 'getDashboard']);
        Route::get('/laporan', [KepsekController::class, 'getLaporan']);
    });
});
