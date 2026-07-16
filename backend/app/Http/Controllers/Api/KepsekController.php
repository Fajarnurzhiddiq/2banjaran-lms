<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\ClassRoom;
use App\Models\Grade;
use Illuminate\Support\Facades\DB;

class KepsekController extends Controller {
    public function getDashboard() {
        return response()->json([
            'status' => 'success',
            'data' => [
                'total_siswa' => Student::count(),
                'total_guru' => Teacher::count(),
                'total_kelas' => ClassRoom::count(),
                'agendas' => \App\Models\Agenda::orderBy('event_date', 'asc')->get(),
                'announcements' => \App\Models\Announcement::orderBy('created_at', 'desc')->get(),
            ]
        ]);
    }

    public function getLaporan() {
        // Get all classes with their students and the students' average final scores
        $classes = ClassRoom::with(['homeroomTeacher', 'students' => function($q) {
            $q->with('grades');
        }])->get();

        $laporanData = $classes->map(function($class) {
            $studentsWithGrades = $class->students->map(function($student) {
                $averageScore = $student->grades->avg('score_final');
                return [
                    'id' => $student->id,
                    'name' => $student->name,
                    'nis' => $student->nis,
                    'average_score' => $averageScore ? round($averageScore, 2) : null
                ];
            });

            // Calculate class average
            $classAverage = collect($studentsWithGrades)->avg('average_score');

            return [
                'id' => $class->id,
                'name' => $class->name,
                'grade_level' => $class->grade_level,
                'homeroom_teacher' => $class->homeroomTeacher ? $class->homeroomTeacher->name : 'Belum Ditetapkan',
                'total_students' => $class->students->count(),
                'class_average' => $classAverage ? round($classAverage, 2) : 0,
                'students' => $studentsWithGrades
            ];
        });

        return response()->json(['status'=>'success', 'data'=>$laporanData]);
    }
}
