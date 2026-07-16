<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
class Teacher extends Model {
    use HasFactory;
    protected $fillable = ['user_id', 'nip', 'name', 'phone'];
    public function user() { return $this->belongsTo(User::class); }
    public function homeroomClass() { return $this->hasOne(ClassRoom::class, 'homeroom_teacher_id'); }
    public function schedules() { return $this->hasMany(Schedule::class); }
}
