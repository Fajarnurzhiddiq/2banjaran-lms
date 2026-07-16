"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Plus, Trash2, Search, X, CalendarDays, Clock, Edit2 } from 'lucide-react';

export default function JadwalPage() {
  const [jadwal, setJadwal] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [mapel, setMapel] = useState([]);
  const [guru, setGuru] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [filterKelas, setFilterKelas] = useState('');
  const [filterHari, setFilterHari] = useState('');

  const hariList = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  const [form, setForm] = useState({
    class_id: '', subject_id: '', teacher_id: '', academic_year_id: 1,
    day_of_week: 'Senin', start_time: '07:00', end_time: '07:35',
  });
  const { showAlert, showConfirm } = useAlert();

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [jRes, kRes, mRes, gRes] = await Promise.all([
        api.get('/admin/jadwal'),
        api.get('/admin/kelas'),
        api.get('/admin/mapel'),
        api.get('/admin/guru'),
      ]);
      setJadwal(jRes.data.data);
      setKelas(kRes.data.data);
      setMapel(mRes.data.data);
      setGuru(gRes.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const openCreate = () => {
    setIsEditing(false);
    setEditId(null);
    setForm({
      class_id: '', subject_id: '', teacher_id: '',
      academic_year_id: 1, day_of_week: '', start_time: '07:00', end_time: '07:35',
    });
    setShowModal(true);
  };

  const openEdit = (item) => {
    setIsEditing(true);
    setEditId(item.id);
    setForm({
      class_id: item.class_id || '',
      subject_id: item.subject_id || '',
      teacher_id: item.teacher_id || '',
      academic_year_id: item.academic_year_id || 1,
      day_of_week: item.day_of_week || '',
      start_time: item.start_time.substring(0, 5) || '07:00',
      end_time: item.end_time.substring(0, 5) || '07:35',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await api.put(`/admin/jadwal/${editId}`, form);
        showAlert('Jadwal pelajaran berhasil diperbarui', 'success');
      } else {
        await api.post('/admin/jadwal', form);
        showAlert('Jadwal pelajaran berhasil ditambahkan', 'success');
      }
      setShowModal(false);
      fetchAll();
    } catch (err) {
      showAlert('Gagal menyimpan jadwal: ' + (err.response?.data?.message || err.message), 'error');
    }
  };

  const handleDelete = async (item) => {
    const confirmed = await showConfirm(`Yakin ingin menghapus jadwal untuk kelas ${item.class_room?.name} ini?`);
    if (!confirmed) return;
    try {
      await api.delete(`/admin/jadwal/${item.id}`);
      showAlert('Jadwal berhasil dihapus', 'success');
      fetchAll();
    } catch (err) {
      showAlert('Gagal menghapus jadwal', 'error');
    }
  };

  const filtered = jadwal.filter(j => {
    const matchKelas = filterKelas ? String(j.class_id) === filterKelas : true;
    const matchHari = filterHari ? j.day_of_week === filterHari : true;
    return matchKelas && matchHari;
  });

  // Kelompokkan jadwal per hari
  const grouped = hariList.reduce((acc, hari) => {
    const items = filtered.filter(j => j.day_of_week === hari);
    if (items.length > 0) acc[hari] = items.sort((a, b) => a.start_time.localeCompare(b.start_time));
    return acc;
  }, {});

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Jadwal Pelajaran</h1>
          <p className="text-slate-500 text-sm mt-1">Atur jadwal pelajaran untuk setiap kelas</p>
        </div>
        <button onClick={openCreate} className="bg-blue-900 text-white px-4 py-2.5 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all shadow-sm">
          <Plus className="w-5 h-5 mr-2" />
          Tambah Jadwal
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 flex flex-wrap gap-4 items-end">
        <div className="min-w-[200px]">
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Filter Kelas</label>
          <select value={filterKelas} onChange={(e) => setFilterKelas(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all">
            <option value="">Semua Kelas</option>
            {kelas.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
          </select>
        </div>
        <div className="min-w-[200px]">
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Filter Hari</label>
          <select value={filterHari} onChange={(e) => setFilterHari(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all">
            <option value="">Semua Hari</option>
            {hariList.map(h => <option key={h} value={h}>{h}</option>)}
          </select>
        </div>
        <span className="text-sm text-slate-400 pb-2">{filtered.length} jadwal ditemukan</span>
      </div>

      {/* Jadwal Cards */}
      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat jadwal...</div>
      ) : Object.keys(grouped).length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center">
          <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Belum ada jadwal yang cocok dengan filter.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([hari, items]) => (
            <div key={hari}>
              <h2 className="text-lg font-bold text-slate-700 mb-3 flex items-center">
                <CalendarDays className="w-5 h-5 mr-2 text-blue-900" />
                {hari}
              </h2>
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="py-3 px-6 font-semibold">Jam</th>
                      <th className="py-3 px-6 font-semibold">Mata Pelajaran</th>
                      <th className="py-3 px-6 font-semibold">Guru Pengampu</th>
                      <th className="py-3 px-6 font-semibold">Kelas</th>
                      <th className="py-3 px-6 font-semibold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((j) => (
                      <tr key={j.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 px-6 text-sm text-slate-600 font-medium flex items-center">
                          <Clock className="w-4 h-4 mr-2 text-slate-400" />
                          {j.start_time.substring(0, 5)} - {j.end_time.substring(0, 5)}
                        </td>
                        <td className="py-4 px-6 text-slate-800 font-medium">{j.subject?.name}</td>
                        <td className="py-4 px-6 text-sm text-slate-600">{j.teacher?.name}</td>
                        <td className="py-4 px-6">
                          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium text-xs">{j.class_room?.name}</span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <button onClick={() => openEdit(j)} className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg transition-colors mr-1" title="Edit">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDelete(j)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Tambah Jadwal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">{isEditing ? 'Edit Jadwal Pelajaran' : 'Tambah Jadwal Pelajaran'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Kelas</label>
                  <select value={form.class_id} onChange={(e) => setForm({...form, class_id: e.target.value})} required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm">
                    <option value="">-- Pilih Kelas --</option>
                    {kelas.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Hari</label>
                  <select value={form.day_of_week} onChange={(e) => setForm({...form, day_of_week: e.target.value})} required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm">
                    <option value="">-- Pilih Hari --</option>
                    {hariList.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Mata Pelajaran</label>
                <select value={form.subject_id} onChange={(e) => setForm({...form, subject_id: e.target.value})} required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm">
                  <option value="">-- Pilih Mata Pelajaran --</option>
                  {mapel.map(m => <option key={m.id} value={m.id}>{m.code} - {m.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Guru Pengampu</label>
                <select value={form.teacher_id} onChange={(e) => setForm({...form, teacher_id: e.target.value})} required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm">
                  <option value="">-- Pilih Guru Pengampu --</option>
                  {guru.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Jam Mulai</label>
                  <input type="time" value={form.start_time} onChange={(e) => setForm({...form, start_time: e.target.value})} required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Jam Selesai</label>
                  <input type="time" value={form.end_time} onChange={(e) => setForm({...form, end_time: e.target.value})} required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm" />
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2.5 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-medium transition-colors">
                  Batal
                </button>
                <button type="submit" className="px-6 py-2.5 bg-blue-900 text-white rounded-xl hover:bg-blue-800 text-sm font-medium transition-colors shadow-sm">
                  {isEditing ? 'Simpan Perubahan' : 'Simpan Jadwal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
