<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
class Grade extends Model {
    use HasFactory;
    protected $fillable = ['student_id', 'subject_id', 'academic_year_id', 'score_tugas', 'score_uts', 'score_uas', 'score_final'];
    
    public function student() { return $this->belongsTo(Student::class); }
    public function subject() { return $this->belongsTo(Subject::class); }
    public function academicYear() { return $this->belongsTo(AcademicYear::class); }

    protected static function booted()
    {
        static::saving(function ($grade) {
            // Calculate final score automatically
            // e.g., Tugas 30%, UTS 30%, UAS 40%
            $grade->score_final = ($grade->score_tugas * 0.3) + ($grade->score_uts * 0.3) + ($grade->score_uas * 0.4);
        });
    }
}
