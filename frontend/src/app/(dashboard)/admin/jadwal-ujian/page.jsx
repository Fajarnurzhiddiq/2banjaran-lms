"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Edit, Trash2, Plus, X, Search, FileText, Calendar as CalendarIcon, Clock, MapPin, User, BookOpen } from 'lucide-react';

export default function AdminJadwalUjianPage() {
  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const [filterTipe, setFilterTipe] = useState('');
  const [filterKelas, setFilterKelas] = useState('');
  
  const [form, setForm] = useState({
    class_id: '',
    subject_id: '',
    teacher_id: '',
    exam_type: 'UTS',
    exam_date: '',
    start_time: '',
    end_time: '',
    room: ''
  });

  const { showAlert, showConfirm } = useAlert();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [examRes, classRes, subRes, teacherRes] = await Promise.all([
        api.get('/admin/exam-schedules'),
        api.get('/admin/kelas'),
        api.get('/admin/mapel'),
        api.get('/admin/guru')
      ]);
      setExams(examRes.data.data);
      setClasses(classRes.data.data);
      setSubjects(subRes.data.data);
      setTeachers(teacherRes.data.data);
    } catch (err) {
      console.error(err);
      showAlert('Gagal memuat data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editItem) {
        await api.put(`/admin/exam-schedules/${editItem.id}`, form);
        showAlert('Jadwal ujian berhasil diperbarui', 'success');
      } else {
        await api.post('/admin/exam-schedules', form);
        showAlert('Jadwal ujian berhasil ditambahkan', 'success');
      }
      setShowModal(false);
      setEditItem(null);
      setForm({ class_id: '', subject_id: '', teacher_id: '', exam_type: 'UTS', exam_date: '', start_time: '', end_time: '', room: '' });
      fetchData();
    } catch (err) {
      showAlert('Gagal menyimpan jadwal ujian', 'error');
    }
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setForm({
      class_id: item.class_id,
      subject_id: item.subject_id,
      teacher_id: item.teacher_id,
      exam_type: item.exam_type,
      exam_date: item.exam_date,
      start_time: item.start_time,
      end_time: item.end_time,
      room: item.room || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const confirmed = await showConfirm(
      'Data jadwal ujian ini akan dihapus secara permanen.',
      'Hapus Jadwal Ujian?'
    );
    if (confirmed) {
      try {
        await api.delete(`/admin/exam-schedules/${id}`);
        showAlert('Jadwal ujian berhasil dihapus', 'success');
        fetchData();
      } catch (err) {
        showAlert('Gagal menghapus jadwal ujian', 'error');
      }
    }
  };

  const tipeList = Array.from(new Set(exams.map(e => e.exam_type))).filter(Boolean);

  const filteredExams = exams.filter(e => {
    const matchTipe = filterTipe ? e.exam_type === filterTipe : true;
    const matchKelas = filterKelas ? e.class_id.toString() === filterKelas : true;
    return matchTipe && matchKelas;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Jadwal Ujian</h1>
          <p className="text-slate-500 text-sm mt-1">Kelola jadwal ujian, ruang, dan pengawas</p>
        </div>
        <button 
          onClick={() => {
            setEditItem(null);
            setForm({ class_id: '', subject_id: '', teacher_id: '', exam_type: 'UTS', exam_date: '', start_time: '', end_time: '', room: '' });
            setShowModal(true);
          }} 
          className="bg-blue-900 text-white px-4 py-2 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Tambah Jadwal
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {exams.length > 0 && (
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex gap-4 w-full md:w-auto">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Filter Tipe Ujian</label>
                <select 
                  value={filterTipe} 
                  onChange={(e) => setFilterTipe(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all min-w-[200px]"
                >
                  <option value="">Semua Tipe Ujian</option>
                  {tipeList.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Filter Kelas</label>
                <select 
                  value={filterKelas} 
                  onChange={(e) => setFilterKelas(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all min-w-[200px]"
                >
                  <option value="">Semua Kelas</option>
                  {classes.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
            {(filterTipe || filterKelas) && (
              <div className="text-sm text-slate-500 font-medium">
                Menampilkan {filteredExams.length} jadwal
              </div>
            )}
          </div>
        )}

        {loading ? (
          <div className="p-8 text-center text-slate-500">Memuat data...</div>
        ) : exams.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
            <FileText className="w-16 h-16 text-slate-200 mb-4" />
            <p className="text-slate-500 font-medium text-lg">Belum ada jadwal ujian</p>
          </div>
        ) : filteredExams.length === 0 ? (
          <div className="p-12 text-center text-slate-500 font-medium text-lg">
            Tidak ada jadwal ujian untuk filter yang dipilih.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 text-sm border-b border-slate-100">
                  <th className="p-4 font-semibold">Tipe Ujian</th>
                  <th className="p-4 font-semibold">Kelas</th>
                  <th className="p-4 font-semibold">Mata Pelajaran</th>
                  <th className="p-4 font-semibold">Tanggal & Waktu</th>
                  <th className="p-4 font-semibold">Ruang</th>
                  <th className="p-4 font-semibold">Pengawas</th>
                  <th className="p-4 font-semibold text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredExams.map((exam) => (
                  <tr key={exam.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                    <td className="p-4 font-bold text-blue-900">{exam.exam_type}</td>
                    <td className="p-4 font-medium text-slate-800">{exam.class_room?.name}</td>
                    <td className="p-4 text-slate-700">{exam.subject?.name}</td>
                    <td className="p-4 text-sm text-slate-600">
                      <div className="flex items-center mb-1">
                        <CalendarIcon className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                        {new Date(exam.exam_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      </div>
                      <div className="flex items-center text-orange-600 font-medium">
                        <Clock className="w-3.5 h-3.5 mr-1.5" />
                        {exam.start_time.substring(0,5)} - {exam.end_time.substring(0,5)}
                      </div>
                    </td>
                    <td className="p-4 text-slate-700">
                      {exam.room ? (
                        <div className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-400"/> {exam.room}</div>
                      ) : '-'}
                    </td>
                    <td className="p-4 text-slate-700">
                      <div className="flex items-center"><User className="w-3.5 h-3.5 mr-1.5 text-slate-400"/> {exam.teacher?.name}</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => handleEdit(exam)} className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(exam.id)} className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 shrink-0">
              <h2 className="text-lg font-bold text-slate-800">{editItem ? 'Edit Jadwal Ujian' : 'Tambah Jadwal Ujian'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tipe Ujian</label>
                  <select required value={form.exam_type} onChange={e => setForm({...form, exam_type: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm">
                    <option value="Ulangan Harian">Ulangan Harian</option>
                    <option value="UTS">Ujian Tengah Semester (UTS)</option>
                    <option value="UAS">Ujian Akhir Semester (UAS)</option>
                    <option value="Try Out">Try Out</option>
                    <option value="Ujian Praktek">Ujian Praktek</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Kelas</label>
                  <select required value={form.class_id} onChange={e => setForm({...form, class_id: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm">
                    <option value="">-- Pilih Kelas --</option>
                    {classes.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Mata Pelajaran</label>
                  <select required value={form.subject_id} onChange={e => setForm({...form, subject_id: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm">
                    <option value="">-- Pilih Mapel --</option>
                    {subjects.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Guru Pengawas</label>
                  <select required value={form.teacher_id} onChange={e => setForm({...form, teacher_id: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm">
                    <option value="">-- Pilih Pengawas --</option>
                    {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tanggal Ujian</label>
                  <input type="date" required value={form.exam_date} onChange={e => setForm({...form, exam_date: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Jam Mulai</label>
                  <input type="time" required value={form.start_time} onChange={e => setForm({...form, start_time: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Jam Selesai</label>
                  <input type="time" required value={form.end_time} onChange={e => setForm({...form, end_time: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Ruangan Ujian (Opsional)</label>
                <input type="text" value={form.room} onChange={e => setForm({...form, room: e.target.value})} placeholder="Contoh: Ruang 01 / Lab Komputer"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 text-sm" />
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100 mt-6">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-medium transition-colors">Batal</button>
                <button type="submit" className="px-6 py-2 bg-blue-900 text-white rounded-xl hover:bg-blue-800 text-sm font-medium transition-colors">
                  Simpan Jadwal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
