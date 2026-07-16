<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Grade;
use App\Models\Schedule;

class GuruController extends Controller {
    public function getJadwal(Request $request) {
        $teacherId = $request->user()->teacher->id ?? null;
        if (!$teacherId) return response()->json(['status'=>'error', 'message'=>'Not a teacher'], 403);
        $schedules = Schedule::with(['classRoom', 'subject'])->where('teacher_id', $teacherId)->get();
        return response()->json(['status'=>'success', 'data'=>$schedules]);
    }

    public function storeNilai(Request $request) {
        $data = $request->all();
        foreach ($data['grades'] as $gradeData) {
            Grade::updateOrCreate(
                ['student_id' => $gradeData['student_id'], 'subject_id' => $data['subject_id']],
                ['score_tugas' => $gradeData['score_tugas'], 'score_uts' => $gradeData['score_uts'], 'score_uas' => $gradeData['score_uas']]
            );
        }
        return response()->json(['status'=>'success']);
    }

    // Pembelajaran / Materials
    public function getMaterials(Request $request) {
        $teacherId = $request->user()->teacher->id;
        $materials = \App\Models\Material::with(['classRoom', 'subject'])
            ->where('teacher_id', $teacherId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json(['status' => 'success', 'data' => $materials]);
    }

    public function storeMaterial(Request $request) {
        $request->validate([
            'class_id' => 'required',
            'subject_id' => 'required',
            'title' => 'required',
            'file' => 'required|file|mimes:pdf,doc,docx,ppt,pptx|max:10240', // Max 10MB
        ]);

        $teacherId = $request->user()->teacher->id;

        // Store file
        $filePath = $request->file('file')->store('materials', 'public');

        $material = \App\Models\Material::create([
            'teacher_id' => $teacherId,
            'class_id' => $request->class_id,
            'subject_id' => $request->subject_id,
            'title' => $request->title,
            'description' => $request->description,
            'file_path' => $filePath,
        ]);

        return response()->json(['status' => 'success', 'data' => $material->load(['classRoom', 'subject'])]);
    }

    public function deleteMaterial(Request $request, $id) {
        $material = \App\Models\Material::where('teacher_id', $request->user()->teacher->id)->findOrFail($id);
        
        // Delete file from storage
        if (\Illuminate\Support\Facades\Storage::disk('public')->exists($material->file_path)) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($material->file_path);
        }
        
        $material->delete();
        return response()->json(['status' => 'success']);
    }

    public function getExamSchedules(Request $request) {
        $teacherId = $request->user()->teacher->id;
        $exams = \App\Models\ExamSchedule::with(['classRoom', 'subject'])
            ->where('teacher_id', $teacherId)
            ->orderBy('exam_date', 'asc')
            ->orderBy('start_time', 'asc')
            ->get();
        return response()->json(['status' => 'success', 'data' => $exams]);
    }

    public function getAnnouncements() {
        $announcements = \App\Models\Announcement::where('is_active', true)
                            ->orderBy('created_at', 'desc')->get();
        return response()->json(['status' => 'success', 'data' => $announcements]);
    }

    public function getAssignments(Request $request) {
        $teacherId = $request->user()->teacher->id;
        $assignments = \App\Models\Assignment::with(['classRoom', 'subject', 'submissions.student'])
            ->where('teacher_id', $teacherId)
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json(['status' => 'success', 'data' => $assignments]);
    }

    public function storeAssignment(Request $request) {
        $request->validate([
            'class_id' => 'required',
            'subject_id' => 'required',
            'title' => 'required',
            'due_date' => 'required|date',
            'file' => 'nullable|file'
        ]);

        $data = $request->except('file');
        $data['teacher_id'] = $request->user()->teacher->id;

        if ($request->hasFile('file')) {
            $path = $request->file('file')->store('assignments', 'public');
            $data['file_path'] = $path;
        }

        $assignment = \App\Models\Assignment::create($data);
        return response()->json(['status' => 'success', 'data' => $assignment->load(['classRoom', 'subject'])]);
    }

    public function deleteAssignment(Request $request, $id) {
        $assignment = \App\Models\Assignment::where('teacher_id', $request->user()->teacher->id)->findOrFail($id);
        
        if ($assignment->file_path && \Illuminate\Support\Facades\Storage::disk('public')->exists($assignment->file_path)) {
            \Illuminate\Support\Facades\Storage::disk('public')->delete($assignment->file_path);
        }
        
        $assignment->delete();
        return response()->json(['status' => 'success']);
    }

    public function getAssignmentSubmissions(Request $request, $id) {
        $assignment = \App\Models\Assignment::where('teacher_id', $request->user()->teacher->id)->findOrFail($id);
        $submissions = \App\Models\AssignmentSubmission::with('student')
            ->where('assignment_id', $id)
            ->get();
        return response()->json(['status' => 'success', 'data' => $submissions]);
    }

    public function getSiswa(Request $request, $class_id, $subject_id) {
        $students = \App\Models\Student::where('class_id', $class_id)->get();
        $students = $students->map(function ($student) use ($subject_id) {
            $grade = \App\Models\Grade::where('student_id', $student->id)
                ->where('subject_id', $subject_id)
                ->first();
            $student->tugas = $grade ? $grade->tugas : 0;
            $student->uts = $grade ? $grade->uts : 0;
            $student->uas = $grade ? $grade->uas : 0;
            return $student;
        });
        return response()->json(['status' => 'success', 'data' => $students]);
    }

    // Presensi
    public function getPresensi(Request $request) {
        $class_id = $request->query('class_id');
        $date = $request->query('date', date('Y-m-d'));

        if (!$class_id) {
            return response()->json(['status' => 'error', 'message' => 'Class ID required'], 400);
        }

        $students = \App\Models\Student::where('class_id', $class_id)->orderBy('name', 'asc')->get();
        $attendances = \App\Models\Attendance::where('class_id', $class_id)
                        ->whereDate('date', $date)
                        ->get()
                        ->keyBy('student_id');

        $result = $students->map(function($student) use ($attendances, $date) {
            $att = $attendances->get($student->id);
            return [
                'student_id' => $student->id,
                'name' => $student->name,
                'nis' => $student->nis,
                'status' => $att ? $att->status : 'Hadir',
                'notes' => $att ? $att->notes : ''
            ];
        });

        return response()->json(['status' => 'success', 'date' => $date, 'data' => $result]);
    }

    public function savePresensi(Request $request) {
        $request->validate([
            'class_id' => 'required',
            'date' => 'required|date',
            'attendances' => 'required|array'
        ]);

        $class_id = $request->class_id;
        $date = $request->date;

        foreach ($request->attendances as $att) {
            \App\Models\Attendance::updateOrCreate(
                ['student_id' => $att['student_id'], 'date' => $date],
                ['class_id' => $class_id, 'status' => $att['status'], 'notes' => $att['notes'] ?? null]
            );
        }

        return response()->json(['status' => 'success']);
    }
}
