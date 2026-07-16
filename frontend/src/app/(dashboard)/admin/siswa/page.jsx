"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';

export default function SiswaPage() {
  const [siswa, setSiswa] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [form, setForm] = useState({ nis: '', name: '', class_id: '' });
  const { showAlert, showConfirm } = useAlert();

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const [sRes, kRes] = await Promise.all([
        api.get('/admin/siswa'),
        api.get('/admin/kelas'),
      ]);
      setSiswa(sRes.data.data);
      setKelas(kRes.data.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const openCreate = () => {
    setEditData(null);
    setForm({ nis: '', name: '', class_id: kelas[0]?.id || '' });
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditData(item);
    setForm({ nis: item.nis, name: item.name, class_id: item.class_id });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editData) {
        await api.put(`/admin/siswa/${editData.id}`, form);
        showAlert('Data siswa berhasil diperbarui!', 'success');
      } else {
        await api.post('/admin/siswa', form);
        showAlert('Siswa baru berhasil ditambahkan!', 'success');
      }
      setShowModal(false);
      fetchAll();
    } catch (err) {
      showAlert('Gagal menyimpan data: ' + (err.response?.data?.message || err.message), 'error');
    }
  };

  const handleDelete = async (item) => {
    const confirmed = await showConfirm(`Apakah Anda yakin ingin menghapus data siswa "${item.name}"? Tindakan ini tidak bisa dibatalkan.`);
    if (!confirmed) return;
    try {
      await api.delete(`/admin/siswa/${item.id}`);
      showAlert('Data siswa berhasil dihapus.', 'success');
      fetchAll();
    } catch (err) {
      showAlert('Gagal menghapus data siswa.', 'error');
    }
  };

  const filtered = siswa.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.nis.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Data Siswa</h1>
          <p className="text-slate-500 text-sm mt-1">Kelola data seluruh siswa SD 02 Banjaran</p>
        </div>
        <button onClick={openCreate} className="bg-blue-900 text-white px-4 py-2.5 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all shadow-sm">
          <Plus className="w-5 h-5 mr-2" />
          Tambah Siswa
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="relative w-64">
            <Search className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau NIS..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-blue-900 focus:ring-1 focus:ring-blue-900 text-sm" />
          </div>
          <span className="text-sm text-slate-400">{filtered.length} siswa ditemukan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-sm">
                <th className="py-4 px-6 font-medium w-12">No</th>
                <th className="py-4 px-6 font-medium">NIS</th>
                <th className="py-4 px-6 font-medium">Nama Lengkap</th>
                <th className="py-4 px-6 font-medium">Kelas</th>
                <th className="py-4 px-6 font-medium text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="py-8 text-center text-slate-400">Memuat data...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan="5" className="py-8 text-center text-slate-400">Tidak ada data siswa</td></tr>
              ) : (
                filtered.map((s, idx) => (
                  <tr key={s.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 text-sm text-slate-400">{idx + 1}</td>
                    <td className="py-4 px-6 text-sm text-slate-600 font-medium">{s.nis}</td>
                    <td className="py-4 px-6 text-slate-800 font-medium">{s.name}</td>
                    <td className="py-4 px-6 text-sm text-slate-600">
                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium text-xs">{s.class_room?.name || 'Belum ada'}</span>
                    </td>
                    <td className="py-4 px-6 flex justify-center space-x-2">
                      <button onClick={() => openEdit(s)} className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg transition-colors" title="Edit"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(s)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Hapus"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md animate-scale-in">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">{editData ? 'Edit Data Siswa' : 'Tambah Data Siswa'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1 hover:bg-slate-100 rounded-lg transition-colors"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">NIS</label>
                <input type="text" value={form.nis} onChange={(e) => setForm({...form, nis: e.target.value})} required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm" placeholder="Contoh: 2024001" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
                <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm" placeholder="Nama lengkap siswa" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Kelas</label>
                <select value={form.class_id} onChange={(e) => setForm({...form, class_id: e.target.value})} required
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm">
                  <option value="">-- Pilih Kelas --</option>
                  {kelas.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                </select>
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2.5 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-medium transition-colors">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-blue-900 text-white rounded-xl hover:bg-blue-800 text-sm font-medium transition-colors shadow-sm">{editData ? 'Simpan Perubahan' : 'Tambah Siswa'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
