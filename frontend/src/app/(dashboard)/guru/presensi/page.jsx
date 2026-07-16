"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { CheckSquare, Calendar as CalendarIcon, Save, Users, AlertCircle } from 'lucide-react';

export default function GuruPresensiPage() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [dataFetched, setDataFetched] = useState(false);

  const { showAlert } = useAlert();

  useEffect(() => {
    // Fetch classes from jadwal
    api.get('/guru/jadwal').then(res => {
      const schedules = res.data.data || [];
      const uniqueClasses = Array.from(new Set(schedules.map(s => s.class_id)))
        .map(id => schedules.find(s => s.class_id === id)?.class_room)
        .filter(Boolean);
      setClasses(uniqueClasses);
    }).catch(err => console.error(err));
  }, []);

  const fetchPresensi = async () => {
    if (!selectedClass) return;
    setLoading(true);
    try {
      const res = await api.get(`/guru/presensi?class_id=${selectedClass}&date=${date}`);
      setStudents(res.data.data);
      setDataFetched(true);
    } catch (err) {
      showAlert('Gagal memuat data siswa', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedClass && date) {
      fetchPresensi();
    }
  }, [selectedClass, date]);

  const handleStatusChange = (studentId, newStatus) => {
    setStudents(prev => prev.map(s => s.student_id === studentId ? { ...s, status: newStatus } : s));
  };

  const handleNotesChange = (studentId, notes) => {
    setStudents(prev => prev.map(s => s.student_id === studentId ? { ...s, notes } : s));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await api.post('/guru/presensi', {
        class_id: selectedClass,
        date,
        attendances: students
      });
      showAlert('Presensi berhasil disimpan!', 'success');
    } catch (err) {
      showAlert('Gagal menyimpan presensi', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // Status Colors
  const statusStyles = {
    'Hadir': 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100',
    'Sakit': 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100',
    'Izin': 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100',
    'Alpa': 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100',
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Kehadiran Siswa</h1>
        <p className="text-slate-500 text-sm mt-1">Kelola absensi harian siswa di kelas Anda</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
              <Users className="w-4 h-4 mr-2 text-slate-400" /> Pilih Kelas
            </label>
            <select 
              value={selectedClass} 
              onChange={e => setSelectedClass(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
            >
              <option value="">-- Pilih Kelas --</option>
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center">
              <CalendarIcon className="w-4 h-4 mr-2 text-slate-400" /> Tanggal Kehadiran
            </label>
            <input 
              type="date" 
              value={date} 
              onChange={e => setDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20"
            />
          </div>
        </div>
      </div>

      {!selectedClass ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
          <CheckSquare className="w-16 h-16 text-slate-200 mb-4" />
          <p className="text-slate-500 font-medium text-lg">Pilih Kelas Terlebih Dahulu</p>
        </div>
      ) : loading ? (
        <div className="text-center py-10 text-slate-400">Memuat data absensi...</div>
      ) : dataFetched && students.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
          <AlertCircle className="w-16 h-16 text-slate-200 mb-4" />
          <p className="text-slate-500 font-medium text-lg">Belum ada data siswa di kelas ini</p>
        </div>
      ) : dataFetched ? (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="font-bold text-slate-700">Daftar Kehadiran ({students.length} Siswa)</h3>
            <button 
              onClick={handleSave} 
              disabled={isSaving}
              className="bg-blue-900 text-white px-5 py-2.5 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all text-sm disabled:bg-blue-300"
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Menyimpan...' : 'Simpan Presensi'}
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white text-slate-500 text-xs uppercase tracking-wider border-b border-slate-100">
                  <th className="p-4 font-semibold w-12 text-center">No</th>
                  <th className="p-4 font-semibold">Nama Siswa</th>
                  <th className="p-4 font-semibold text-center">Status Kehadiran</th>
                  <th className="p-4 font-semibold">Keterangan (Opsional)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {students.map((student, idx) => (
                  <tr key={student.student_id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-center text-slate-400 font-medium">{idx + 1}</td>
                    <td className="p-4">
                      <div className="font-bold text-slate-800">{student.name}</div>
                      <div className="text-xs text-slate-400">NIS: {student.nis}</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        {['Hadir', 'Sakit', 'Izin', 'Alpa'].map(status => (
                          <button
                            key={status}
                            onClick={() => handleStatusChange(student.student_id, status)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${
                              student.status === status 
                                ? statusStyles[status] + ' shadow-sm ring-2 ring-offset-1 ' + (status==='Hadir'?'ring-green-200':status==='Sakit'?'ring-orange-200':status==='Izin'?'ring-blue-200':'ring-red-200')
                                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <input 
                        type="text" 
                        value={student.notes || ''} 
                        onChange={(e) => handleNotesChange(student.student_id, e.target.value)}
                        placeholder="Catatan..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900/20"
                        disabled={student.status === 'Hadir'} // Biasanya hadir tidak perlu catatan
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
            <button 
              onClick={handleSave} 
              disabled={isSaving}
              className="bg-blue-900 text-white px-6 py-3 rounded-xl flex items-center font-bold hover:bg-blue-800 transition-all disabled:bg-blue-300"
            >
              <Save className="w-5 h-5 mr-2" />
              {isSaving ? 'Menyimpan...' : 'Simpan Presensi Hari Ini'}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
