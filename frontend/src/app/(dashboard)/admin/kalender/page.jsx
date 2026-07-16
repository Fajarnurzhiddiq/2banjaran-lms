"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Plus, Edit2, Trash2, Calendar, Bell, X } from 'lucide-react';

export default function KalenderAgendaPage() {
  const [agendas, setAgendas] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showAlert, showConfirm } = useAlert();
  
  // Modals state
  const [showAgendaModal, setShowAgendaModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  
  // Edit data
  const [editAgenda, setEditAgenda] = useState(null);
  const [editAnnouncement, setEditAnnouncement] = useState(null);

  // Forms
  const [agendaForm, setAgendaForm] = useState({ title: '', description: '', event_date: '', type: 'event', color: 'blue' });
  const [announcementForm, setAnnouncementForm] = useState({ title: '', content: '', is_active: true });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [agendaRes, annRes] = await Promise.all([
        api.get('/admin/agenda'),
        api.get('/admin/announcement')
      ]);
      setAgendas(agendaRes.data.data);
      setAnnouncements(annRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // --- AGENDA HANDLERS ---
  const openAgendaCreate = () => {
    setEditAgenda(null);
    setAgendaForm({ title: '', description: '', event_date: '', type: 'event', color: 'blue' });
    setShowAgendaModal(true);
  };

  const openAgendaEdit = (item) => {
    setEditAgenda(item);
    setAgendaForm({ title: item.title, description: item.description || '', event_date: item.event_date, type: item.type, color: item.color });
    setShowAgendaModal(true);
  };

  const handleAgendaSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editAgenda) {
        await api.put(`/admin/agenda/${editAgenda.id}`, agendaForm);
        showAlert('Agenda berhasil diperbarui', 'success');
      } else {
        await api.post('/admin/agenda', agendaForm);
        showAlert('Agenda berhasil ditambahkan', 'success');
      }
      setShowAgendaModal(false);
      fetchData();
    } catch (err) {
      showAlert('Gagal menyimpan agenda', 'error');
    }
  };

  const handleAgendaDelete = async (item) => {
    const confirmed = await showConfirm(`Yakin ingin menghapus agenda "${item.title}"?`);
    if (!confirmed) return;
    try {
      await api.delete(`/admin/agenda/${item.id}`);
      showAlert('Agenda berhasil dihapus', 'success');
      fetchData();
    } catch (err) {
      showAlert('Gagal menghapus agenda', 'error');
    }
  };

  // --- ANNOUNCEMENT HANDLERS ---
  const openAnnouncementCreate = () => {
    setEditAnnouncement(null);
    setAnnouncementForm({ title: '', content: '', is_active: true });
    setShowAnnouncementModal(true);
  };

  const openAnnouncementEdit = (item) => {
    setEditAnnouncement(item);
    setAnnouncementForm({ title: item.title, content: item.content, is_active: item.is_active });
    setShowAnnouncementModal(true);
  };

  const handleAnnouncementSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editAnnouncement) {
        await api.put(`/admin/announcement/${editAnnouncement.id}`, announcementForm);
        showAlert('Pengumuman berhasil diperbarui', 'success');
      } else {
        await api.post('/admin/announcement', announcementForm);
        showAlert('Pengumuman berhasil ditambahkan', 'success');
      }
      setShowAnnouncementModal(false);
      fetchData();
    } catch (err) {
      showAlert('Gagal menyimpan pengumuman', 'error');
    }
  };

  const handleAnnouncementDelete = async (item) => {
    const confirmed = await showConfirm(`Yakin ingin menghapus pengumuman "${item.title}"?`);
    if (!confirmed) return;
    try {
      await api.delete(`/admin/announcement/${item.id}`);
      showAlert('Pengumuman berhasil dihapus', 'success');
      fetchData();
    } catch (err) {
      showAlert('Gagal menghapus pengumuman', 'error');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Memuat data...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Kelola Kalender & Pengumuman</h1>
        <p className="text-slate-500 text-sm mt-1">Atur agenda akademik dan berikan informasi penting untuk siswa dan guru.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* AGENDA SECTION */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-slate-700">Agenda Kalender</h2>
            </div>
            <button onClick={openAgendaCreate} className="bg-blue-900 text-white p-2 rounded-lg hover:bg-blue-800 transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="p-0">
            {agendas.length === 0 ? (
              <div className="p-8 text-center text-slate-400">Belum ada agenda terdaftar.</div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {agendas.map(agenda => {
                  let dotBg = 'bg-blue-500';
                  if (agenda.color === 'orange') dotBg = 'bg-orange-500';
                  else if (agenda.color === 'red') dotBg = 'bg-red-500';
                  else if (agenda.color === 'green') dotBg = 'bg-green-500';
                  
                  return (
                    <li key={agenda.id} className="p-4 hover:bg-slate-50 flex justify-between items-start transition-colors">
                      <div className="flex gap-4">
                        <div className={`w-2 h-2 mt-2 rounded-full ${dotBg} shrink-0`}></div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{agenda.title}</p>
                          <p className="text-xs font-medium text-slate-500 mt-0.5">{new Date(agenda.event_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
                          {agenda.description && <p className="text-sm text-slate-600 mt-1">{agenda.description}</p>}
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0 ml-4">
                        <button onClick={() => openAgendaEdit(agenda)} className="text-orange-500 hover:bg-orange-50 p-2 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleAgendaDelete(agenda)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>

        {/* ANNOUNCEMENT SECTION */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                <Bell className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-slate-700">Pengumuman Sekolah</h2>
            </div>
            <button onClick={openAnnouncementCreate} className="bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 transition-colors">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="p-0">
            {announcements.length === 0 ? (
              <div className="p-8 text-center text-slate-400">Belum ada pengumuman.</div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {announcements.map(ann => (
                  <li key={ann.id} className="p-4 hover:bg-slate-50 flex justify-between items-start transition-colors">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-bold text-slate-800 text-sm">{ann.title}</p>
                        {ann.is_active ? (
                          <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Aktif</span>
                        ) : (
                          <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">Nonaktif</span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 line-clamp-2">{ann.content}</p>
                      <p className="text-xs text-slate-400 mt-2">{new Date(ann.created_at).toLocaleDateString('id-ID')}</p>
                    </div>
                    <div className="flex gap-2 shrink-0 ml-4">
                      <button onClick={() => openAnnouncementEdit(ann)} className="text-orange-500 hover:bg-orange-50 p-2 rounded-lg"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleAnnouncementDelete(ann)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

      </div>

      {/* AGENDA MODAL */}
      {showAgendaModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md animate-scale-in">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">{editAgenda ? 'Edit Agenda' : 'Tambah Agenda'}</h2>
              <button onClick={() => setShowAgendaModal(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAgendaSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Judul Agenda</label>
                <input type="text" value={agendaForm.title} onChange={e => setAgendaForm({...agendaForm, title: e.target.value})} required className="w-full px-4 py-2 border rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Tanggal</label>
                <input type="date" value={agendaForm.event_date} onChange={e => setAgendaForm({...agendaForm, event_date: e.target.value})} required className="w-full px-4 py-2 border rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Deskripsi</label>
                <textarea value={agendaForm.description} onChange={e => setAgendaForm({...agendaForm, description: e.target.value})} className="w-full px-4 py-2 border rounded-xl h-20"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tipe</label>
                  <select value={agendaForm.type} onChange={e => setAgendaForm({...agendaForm, type: e.target.value})} className="w-full px-4 py-2 border rounded-xl">
                    <option value="event">Event Umum</option>
                    <option value="exam">Ujian</option>
                    <option value="holiday">Hari Libur</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Warna</label>
                  <select value={agendaForm.color} onChange={e => setAgendaForm({...agendaForm, color: e.target.value})} className="w-full px-4 py-2 border rounded-xl">
                    <option value="blue">Biru (Umum)</option>
                    <option value="orange">Oranye (Penting)</option>
                    <option value="red">Merah (Libur)</option>
                    <option value="green">Hijau (Spesial)</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setShowAgendaModal(false)} className="px-4 py-2 text-slate-600 border rounded-xl hover:bg-slate-50">Batal</button>
                <button type="submit" className="px-6 py-2 bg-blue-900 text-white rounded-xl hover:bg-blue-800">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ANNOUNCEMENT MODAL */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md animate-scale-in">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">{editAnnouncement ? 'Edit Pengumuman' : 'Tambah Pengumuman'}</h2>
              <button onClick={() => setShowAnnouncementModal(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAnnouncementSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Judul Pengumuman</label>
                <input type="text" value={announcementForm.title} onChange={e => setAnnouncementForm({...announcementForm, title: e.target.value})} required className="w-full px-4 py-2 border rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Isi Pengumuman</label>
                <textarea value={announcementForm.content} onChange={e => setAnnouncementForm({...announcementForm, content: e.target.value})} required className="w-full px-4 py-2 border rounded-xl h-32"></textarea>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="isActive" checked={announcementForm.is_active} onChange={e => setAnnouncementForm({...announcementForm, is_active: e.target.checked})} className="rounded text-blue-900 focus:ring-blue-900 w-4 h-4" />
                <label htmlFor="isActive" className="text-sm font-medium text-slate-700">Tampilkan Pengumuman (Aktif)</label>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setShowAnnouncementModal(false)} className="px-4 py-2 text-slate-600 border rounded-xl hover:bg-slate-50">Batal</button>
                <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
