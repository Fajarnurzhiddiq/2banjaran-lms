<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
class AcademicYear extends Model {
    use HasFactory;
    protected $fillable = ['year', 'semester', 'is_active'];
    public function schedules() { return $this->hasMany(Schedule::class); }
    public function grades() { return $this->hasMany(Grade::class); }
}
