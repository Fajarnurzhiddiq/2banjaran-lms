<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
class Student extends Model {
    use HasFactory;
    protected $fillable = ['user_id', 'parent_user_id', 'nis', 'name', 'class_id'];
    public function user() { return $this->belongsTo(User::class, 'user_id'); }
    public function parent() { return $this->belongsTo(User::class, 'parent_user_id'); }
    public function classRoom() { return $this->belongsTo(ClassRoom::class, 'class_id'); }
    public function grades() { return $this->hasMany(Grade::class); }
}
