"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Edit2, Search, X, School, Users } from 'lucide-react';

export default function KelasPage() {
  const [kelas, setKelas] = useState([]);
  const [guru, setGuru] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  
  const [form, setForm] = useState({
    grade_level: '', name: '', homeroom_teacher_id: ''
  });
  
  const { showAlert } = useAlert();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [kRes, gRes] = await Promise.all([
        api.get('/admin/kelas'),
        api.get('/admin/guru')
      ]);
      setKelas(kRes.data.data);
      setGuru(gRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openEdit = (item) => {
    setEditId(item.id);
    setForm({
      grade_level: item.grade_level || '',
      name: item.name || '',
      homeroom_teacher_id: item.homeroom_teacher_id || ''
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/admin/kelas/${editId}`, form);
        showAlert('Data kelas berhasil diperbarui', 'success');
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      showAlert('Gagal menyimpan kelas: ' + (err.response?.data?.message || err.message), 'error');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Data Kelas & Wali Kelas</h1>
          <p className="text-slate-500 text-sm mt-1">Kelola pembagian kelas dan penetapan wali kelas</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="text-center py-10 text-slate-400">Memuat data kelas...</div>
        ) : kelas.length === 0 ? (
          <div className="text-center py-10 text-slate-400 flex flex-col items-center">
            <School className="w-12 h-12 mb-3 text-slate-300" />
            <p>Belum ada data kelas.</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm uppercase tracking-wider">
                <th className="py-4 px-6 font-semibold">Tingkat</th>
                <th className="py-4 px-6 font-semibold">Nama Kelas</th>
                <th className="py-4 px-6 font-semibold">Wali Kelas</th>
                <th className="py-4 px-6 font-semibold text-center">Jumlah Siswa</th>
                <th className="py-4 px-6 font-semibold text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {kelas.map((k) => (
                <tr key={k.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-6">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold text-xs">
                      Kelas {k.grade_level}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-800 font-bold">{k.name}</td>
                  <td className="py-4 px-6">
                    {k.homeroom_teacher ? (
                      <span className="text-slate-700 font-medium">{k.homeroom_teacher.name}</span>
                    ) : (
                      <span className="text-orange-500 text-sm font-medium italic">Belum Ditetapkan</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center text-slate-500">
                      <Users className="w-4 h-4 mr-1.5" />
                      <span className="font-semibold">{k.students?.length || 0}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button onClick={() => openEdit(k)} className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg transition-colors" title="Edit/Tetapkan Wali Kelas">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal Edit */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Edit Wali Kelas</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Kelas</label>
                <input type="text" value={form.name} readOnly
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-500 text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Pilih Wali Kelas</label>
                <select 
                  value={form.homeroom_teacher_id} 
                  onChange={(e) => setForm({...form, homeroom_teacher_id: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm"
                >
                  <option value="">-- Kosongkan (Belum Ditetapkan) --</option>
                  {guru.map(g => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
                <p className="text-xs text-slate-500 mt-2">Nama guru yang dipilih akan tercetak sebagai Wali Kelas di rapor siswa.</p>
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-medium transition-colors">
                  Batal
                </button>
                <button type="submit" className="px-6 py-2 bg-blue-900 text-white rounded-xl hover:bg-blue-800 text-sm font-medium transition-colors shadow-sm">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
