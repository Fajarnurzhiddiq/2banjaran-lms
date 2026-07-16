<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Schedule;
use App\Models\Grade;

class SiswaController extends Controller {
    public function getJadwal(Request $request) {
        $classId = $request->user()->student->class_id ?? null;
        if (!$classId) return response()->json(['status'=>'error', 'message'=>'Not a student or not enrolled in a class'], 403);
        $schedules = Schedule::with(['subject', 'teacher'])->where('class_id', $classId)->get();
        return response()->json(['status'=>'success', 'data'=>$schedules]);
    }

    public function getRapor(Request $request) {
        $studentId = $request->user()->student->id ?? null;
        if (!$studentId) return response()->json(['status'=>'error', 'message'=>'Not a student'], 403);
        
        $grades = Grade::with(['subject', 'academicYear'])->where('student_id', $studentId)->get();
        
        // Ambil rekap presensi
        $attendances = \App\Models\Attendance::where('student_id', $studentId)->get();
        $recap = ['Hadir' => 0, 'Sakit' => 0, 'Izin' => 0, 'Alpa' => 0];
        foreach ($attendances as $att) {
            if (isset($recap[$att->status])) $recap[$att->status]++;
        }

        return response()->json([
            'status' => 'success', 
            'data' => $grades,
            'presensi' => $recap
        ]);
    }

    public function getAnnouncements() {
        $announcements = \App\Models\Announcement::where('is_active', true)
                            ->orderBy('created_at', 'desc')->get();
        return response()->json(['status'=>'success', 'data'=>$announcements]);
    }

    public function getMaterials(Request $request) {
        $classId = $request->user()->student->class_id;
        $materials = \App\Models\Material::with(['teacher', 'subject'])
            ->where('class_id', $classId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json(['status' => 'success', 'data' => $materials]);
    }

    public function getExamSchedules(Request $request) {
        $classId = $request->user()->student->class_id;
        $exams = \App\Models\ExamSchedule::with(['teacher', 'subject'])
            ->where('class_id', $classId)
            ->orderBy('exam_date', 'asc')
            ->orderBy('start_time', 'asc')
            ->get();
        return response()->json(['status' => 'success', 'data' => $exams]);
    }

    public function getAssignments(Request $request) {
        $student = $request->user()->student;
        // Ambil assignments berdasarkan class_id siswa
        // dan sertakan submission jika siswa ini sudah mengumpulkan
        $assignments = \App\Models\Assignment::with(['teacher', 'subject', 'submissions' => function($query) use ($student) {
            $query->where('student_id', $student->id);
        }])
        ->where('class_id', $student->class_id)
        ->orderBy('created_at', 'desc')
        ->get();

        return response()->json(['status' => 'success', 'data' => $assignments]);
    }

    public function submitAssignment(Request $request, $id) {
        $request->validate([
            'file' => 'required|file'
        ]);

        $student = $request->user()->student;
        $assignment = \App\Models\Assignment::findOrFail($id);

        if (now() > $assignment->due_date) {
            return response()->json(['status' => 'error', 'message' => 'Deadline sudah terlewat.'], 403);
        }

        // Cek apakah sudah pernah upload
        $submission = \App\Models\AssignmentSubmission::where('assignment_id', $id)
                        ->where('student_id', $student->id)->first();

        if ($submission) {
            // Hapus file lama
            if (\Illuminate\Support\Facades\Storage::disk('public')->exists($submission->file_path)) {
                \Illuminate\Support\Facades\Storage::disk('public')->delete($submission->file_path);
            }
        } else {
            $submission = new \App\Models\AssignmentSubmission();
            $submission->assignment_id = $id;
            $submission->student_id = $student->id;
        }

        $path = $request->file('file')->store('submissions', 'public');
        $submission->file_path = $path;
        $submission->submitted_at = now();
        $submission->save();

        return response()->json(['status' => 'success', 'data' => $submission]);
    }

    public function getMyPresensi(Request $request) {
        $student_id = $request->user()->student->id;
        $attendances = \App\Models\Attendance::where('student_id', $student_id)
            ->orderBy('date', 'desc')
            ->get();
            
        $recap = [
            'Hadir' => 0,
            'Sakit' => 0,
            'Izin' => 0,
            'Alpa' => 0
        ];
        
        foreach ($attendances as $att) {
            if (isset($recap[$att->status])) {
                $recap[$att->status]++;
            }
        }

        return response()->json([
            'status' => 'success', 
            'recap' => $recap,
            'history' => $attendances
        ]);
    }
}
