"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Save, Users } from 'lucide-react';

export default function InputNilaiPage() {
  const [schedules, setSchedules] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingStudents, setFetchingStudents] = useState(false);
  
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  
  // Store form data temporarily indexed by student ID
  const [gradesForm, setGradesForm] = useState({});
  const { showAlert } = useAlert();

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await api.get('/guru/jadwal');
      setSchedules(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const uniqueClasses = Array.from(new Set(schedules.map(s => s.class_id)))
    .map(id => schedules.find(s => s.class_id === id)?.class_room);

  const subjectsForSelectedClass = Array.from(new Set(
    schedules
      .filter(s => s.class_id.toString() === selectedClass)
      .map(s => s.subject_id)
  )).map(id => schedules.find(s => s.subject_id === id)?.subject);

  const handleFetchStudents = async () => {
    if (!selectedClass || !selectedSubject) {
      showAlert('Pilih kelas dan mata pelajaran terlebih dahulu', 'error');
      return;
    }
    setFetchingStudents(true);
    try {
      const res = await api.get(`/guru/siswa/${selectedClass}/${selectedSubject}`);
      const fetchedStudents = res.data.data;
      setStudents(fetchedStudents);
      
      // Initialize forms based on existing data
      const initialForms = {};
      fetchedStudents.forEach(user => {
        const student = user.student;
        const existingGrade = student.grades && student.grades.length > 0 ? student.grades[0] : null;
        initialForms[student.id] = {
          score_tugas: existingGrade?.score_tugas || '',
          score_uts: existingGrade?.score_uts || '',
          score_uas: existingGrade?.score_uas || ''
        };
      });
      setGradesForm(initialForms);
    } catch (err) {
      showAlert('Gagal mengambil data siswa', 'error');
    } finally {
      setFetchingStudents(false);
    }
  };

  const handleGradeChange = (studentId, field, value) => {
    setGradesForm(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value
      }
    }));
  };

  const calculateFinal = (tugas, uts, uas) => {
    const t = Number(tugas) || 0;
    const ut = Number(uts) || 0;
    const ua = Number(uas) || 0;
    if (t === 0 && ut === 0 && ua === 0) return 0;
    return (t * 0.3 + ut * 0.3 + ua * 0.4).toFixed(1);
  };

  const handleSaveGrades = async () => {
    if (students.length === 0) return;
    setLoading(true);
    let successCount = 0;
    
    // Default academic year, in real scenario we fetch the active academic year
    const academic_year_id = schedules[0]?.academic_year_id || 1;

    try {
      for (const user of students) {
        const studentId = user.student.id;
        const g = gradesForm[studentId];
        
        // Skip if all empty
        if (!g.score_tugas && !g.score_uts && !g.score_uas) continue;

        await api.post('/guru/nilai/input', {
          student_id: studentId,
          subject_id: selectedSubject,
          academic_year_id: academic_year_id,
          score_tugas: g.score_tugas || 0,
          score_uts: g.score_uts || 0,
          score_uas: g.score_uas || 0,
        });
        successCount++;
      }
      
      if (successCount > 0) {
        showAlert(`Berhasil menyimpan nilai untuk ${successCount} siswa!`, 'success');
      } else {
        showAlert('Tidak ada nilai yang diinput.', 'success');
      }
    } catch (err) {
      showAlert('Terjadi kesalahan saat menyimpan sebagian/seluruh nilai.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Input Nilai Siswa</h1>
        <p className="text-slate-500 text-sm mt-1">Kelola dan input nilai Tugas, UTS, dan UAS siswa secara efisien</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6 flex flex-wrap gap-4 items-end">
         <div className="flex-1 min-w-[200px]">
           <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Pilih Kelas</label>
           <select 
             value={selectedClass} 
             onChange={e => { setSelectedClass(e.target.value); setSelectedSubject(''); }}
             className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all">
              <option value="">-- Pilih Kelas --</option>
              {uniqueClasses.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
           </select>
         </div>
         <div className="flex-1 min-w-[200px]">
           <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Mata Pelajaran</label>
           <select 
             value={selectedSubject} 
             onChange={e => setSelectedSubject(e.target.value)}
             disabled={!selectedClass}
             className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all disabled:bg-slate-50 disabled:cursor-not-allowed">
              <option value="">-- Pilih Mata Pelajaran --</option>
              {subjectsForSelectedClass.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
           </select>
         </div>
         <button 
           onClick={handleFetchStudents}
           disabled={fetchingStudents}
           className="bg-slate-800 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-slate-700 transition-all shadow-sm whitespace-nowrap disabled:bg-slate-400">
           {fetchingStudents ? 'Memuat...' : 'Tampilkan Data'}
         </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm">
                <th className="py-4 px-6 font-medium">NIS</th>
                <th className="py-4 px-6 font-medium">Nama Siswa</th>
                <th className="py-4 px-6 font-medium text-center">Tugas (30%)</th>
                <th className="py-4 px-6 font-medium text-center">UTS (30%)</th>
                <th className="py-4 px-6 font-medium text-center">UAS (40%)</th>
                <th className="py-4 px-6 font-medium text-center text-blue-900">Nilai Akhir</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-20 text-center text-slate-400">
                    <Users className="w-12 h-12 mx-auto mb-3 text-slate-300" />
                    Silakan pilih kelas dan mata pelajaran untuk memuat data siswa.
                  </td>
                </tr>
              ) : (
                students.map((user) => {
                  const studentId = user.student.id;
                  const forms = gradesForm[studentId] || {};
                  const final = calculateFinal(forms.score_tugas, forms.score_uts, forms.score_uas);
                  const isPass = final >= 75; // KKM dummy

                  return (
                    <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 text-sm text-slate-500 font-medium">{user.student.nis}</td>
                      <td className="py-4 px-6 text-slate-800 font-bold">{user.student.name}</td>
                      <td className="py-3 px-4">
                        <input type="number" min="0" max="100" 
                          value={forms.score_tugas}
                          onChange={(e) => handleGradeChange(studentId, 'score_tugas', e.target.value)}
                          className="w-20 mx-auto block text-center px-2 py-2 rounded-lg border border-slate-200 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all" />
                      </td>
                      <td className="py-3 px-4">
                        <input type="number" min="0" max="100"
                          value={forms.score_uts}
                          onChange={(e) => handleGradeChange(studentId, 'score_uts', e.target.value)} 
                          className="w-20 mx-auto block text-center px-2 py-2 rounded-lg border border-slate-200 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all" />
                      </td>
                      <td className="py-3 px-4">
                        <input type="number" min="0" max="100" 
                          value={forms.score_uas}
                          onChange={(e) => handleGradeChange(studentId, 'score_uas', e.target.value)}
                          className="w-20 mx-auto block text-center px-2 py-2 rounded-lg border border-slate-200 focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 outline-none transition-all" />
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className={`font-bold px-3 py-1 rounded-full text-sm ${final > 0 ? (isPass ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100') : 'text-slate-500 bg-slate-100'}`}>
                          {final > 0 ? final : '-'}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
        
        {students.length > 0 && (
          <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
            <button 
              onClick={handleSaveGrades}
              disabled={loading}
              className="bg-blue-900 text-white px-8 py-3 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all shadow-md hover:shadow-lg hover:shadow-blue-900/20 disabled:bg-blue-400">
              <Save className="w-5 h-5 mr-2" />
              {loading ? 'Menyimpan...' : 'Simpan Nilai'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
