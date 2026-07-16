<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\ClassRoom;
use App\Models\Subject;
use App\Models\Schedule;

class AdminController extends Controller {
    // Dashboard Summary
    public function getDashboard() {
        return response()->json([
            'status' => 'success',
            'data' => [
                'total_siswa' => Student::count(),
                'total_guru' => Teacher::count(),
                'total_kelas' => ClassRoom::count(),
                'total_mapel' => Subject::count(),
                'total_jadwal' => Schedule::count(),
            ]
        ]);
    }

    // Siswa
    public function getSiswa() { return response()->json(['status'=>'success', 'data'=>Student::with('user', 'classRoom')->get()]); }
    public function storeSiswa(Request $request) { 
        $student = Student::create($request->all());
        return response()->json(['status'=>'success', 'data'=>$student]);
    }
    public function updateSiswa(Request $request, $id) { 
        $student = Student::findOrFail($id); $student->update($request->all());
        return response()->json(['status'=>'success', 'data'=>$student]);
    }
    public function deleteSiswa($id) { 
        Student::destroy($id); return response()->json(['status'=>'success']);
    }

    // Guru
    public function getGuru() { return response()->json(['status'=>'success', 'data'=>Teacher::with('user')->get()]); }
    public function storeGuru(Request $request) { 
        $teacher = Teacher::create($request->all()); return response()->json(['status'=>'success', 'data'=>$teacher]);
    }
    public function updateGuru(Request $request, $id) { 
        $teacher = Teacher::findOrFail($id); $teacher->update($request->all()); return response()->json(['status'=>'success', 'data'=>$teacher]);
    }
    public function deleteGuru($id) { Teacher::destroy($id); return response()->json(['status'=>'success']); }

    // Kelas
    public function getKelas() { return response()->json(['status'=>'success', 'data'=>ClassRoom::with('homeroomTeacher', 'students')->get()]); }
    public function storeKelas(Request $request) { 
        $class = ClassRoom::create($request->all()); return response()->json(['status'=>'success', 'data'=>$class]);
    }
    public function updateKelas(Request $request, $id) { 
        $class = ClassRoom::findOrFail($id); $class->update($request->all()); return response()->json(['status'=>'success', 'data'=>$class]);
    }
    public function deleteKelas($id) { ClassRoom::destroy($id); return response()->json(['status'=>'success']); }

    // Mapel
    public function getMapel() { return response()->json(['status'=>'success', 'data'=>Subject::all()]); }
    public function storeMapel(Request $request) { 
        $subject = Subject::create($request->all()); return response()->json(['status'=>'success', 'data'=>$subject]);
    }
    public function updateMapel(Request $request, $id) { 
        $subject = Subject::findOrFail($id); $subject->update($request->all()); return response()->json(['status'=>'success', 'data'=>$subject]);
    }
    public function deleteMapel($id) { Subject::destroy($id); return response()->json(['status'=>'success']); }

    // Jadwal
    public function getJadwal() { return response()->json(['status'=>'success', 'data'=>Schedule::with(['classRoom', 'subject', 'teacher', 'academicYear'])->get()]); }
    public function storeJadwal(Request $request) { 
        $schedule = Schedule::create($request->all()); 
        return response()->json(['status'=>'success', 'data'=>$schedule->load(['classRoom', 'subject', 'teacher', 'academicYear'])]);
    }
    public function updateJadwal(Request $request, $id) { 
        $schedule = Schedule::findOrFail($id); $schedule->update($request->all()); 
        return response()->json(['status'=>'success', 'data'=>$schedule->load(['classRoom', 'subject', 'teacher', 'academicYear'])]);
    }
    public function deleteJadwal($id) {
        \App\Models\Schedule::findOrFail($id)->delete();
        return response()->json(['status' => 'success']);
    }

    // Jadwal Ujian
    public function getExamSchedules() {
        $exams = \App\Models\ExamSchedule::with(['classRoom', 'subject', 'teacher'])->orderBy('exam_date', 'asc')->orderBy('start_time', 'asc')->get();
        return response()->json(['status' => 'success', 'data' => $exams]);
    }

    public function storeExamSchedule(Request $request) {
        $exam = \App\Models\ExamSchedule::create($request->all());
        return response()->json(['status' => 'success', 'data' => $exam]);
    }

    public function updateExamSchedule(Request $request, $id) {
        $exam = \App\Models\ExamSchedule::findOrFail($id);
        $exam->update($request->all());
        return response()->json(['status' => 'success', 'data' => $exam]);
    }

    public function deleteExamSchedule($id) {
        \App\Models\ExamSchedule::findOrFail($id)->delete();
        return response()->json(['status' => 'success']);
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
                'status' => $att ? $att->status : 'Hadir', // Default Hadir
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

    // Agenda
    public function getAgenda() { return response()->json(['status'=>'success', 'data'=>\App\Models\Agenda::orderBy('event_date', 'asc')->get()]); }
    public function storeAgenda(Request $request) { 
        $agenda = \App\Models\Agenda::create($request->all()); return response()->json(['status'=>'success', 'data'=>$agenda]);
    }
    public function updateAgenda(Request $request, $id) { 
        $agenda = \App\Models\Agenda::findOrFail($id); $agenda->update($request->all()); return response()->json(['status'=>'success', 'data'=>$agenda]);
    }
    public function deleteAgenda($id) { \App\Models\Agenda::destroy($id); return response()->json(['status'=>'success']); }

    // Announcement
    public function getAnnouncement() { return response()->json(['status'=>'success', 'data'=>\App\Models\Announcement::orderBy('created_at', 'desc')->get()]); }
    public function storeAnnouncement(Request $request) { 
        $announcement = \App\Models\Announcement::create($request->all()); return response()->json(['status'=>'success', 'data'=>$announcement]);
    }
    public function updateAnnouncement(Request $request, $id) { 
        $announcement = \App\Models\Announcement::findOrFail($id); $announcement->update($request->all()); return response()->json(['status'=>'success', 'data'=>$announcement]);
    }
    public function deleteAnnouncement($id) { \App\Models\Announcement::destroy($id); return response()->json(['status'=>'success']); }
}
