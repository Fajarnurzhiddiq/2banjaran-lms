"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { Plus, Trash2, FileText, Download, X, BookOpen, Clock, Users, Eye } from 'lucide-react';

export default function GuruMateriTugasPage() {
  const [activeTab, setActiveTab] = useState('materi');
  const [materials, setMaterials] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modals
  const [showModalMateri, setShowModalMateri] = useState(false);
  const [showModalTugas, setShowModalTugas] = useState(false);
  const [showModalSubmissions, setShowModalSubmissions] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  
  // Data for selects
  const [kelas, setKelas] = useState([]);
  const [mapel, setMapel] = useState([]);
  const [filterMapel, setFilterMapel] = useState('');

  const [formMateri, setFormMateri] = useState({ class_id: '', subject_id: '', title: '', description: '', file: null });
  const [formTugas, setFormTugas] = useState({ class_id: '', subject_id: '', title: '', description: '', due_date: '', file: null });
  
  const [isUploading, setIsUploading] = useState(false);
  const { showAlert, showConfirm } = useAlert();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matRes, asgRes, jadwalRes] = await Promise.all([
        api.get('/guru/materials'),
        api.get('/guru/assignments'),
        api.get('/guru/jadwal')
      ]);
      setMaterials(matRes.data.data);
      setAssignments(asgRes.data.data);
      
      const schedules = jadwalRes.data.data || [];
      const uniqueClasses = Array.from(new Set(schedules.map(s => s.class_id)))
        .map(id => schedules.find(s => s.class_id === id)?.class_room)
        .filter(Boolean);
        
      const uniqueSubjects = Array.from(new Set(schedules.map(s => s.subject_id)))
        .map(id => schedules.find(s => s.subject_id === id)?.subject)
        .filter(Boolean);
        
      setKelas(uniqueClasses);
      setMapel(uniqueSubjects);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMateriSubmit = async (e) => {
    e.preventDefault();
    if (!formMateri.file) { showAlert('Silakan pilih file terlebih dahulu', 'error'); return; }
    
    setIsUploading(true);
    const formData = new FormData();
    Object.keys(formMateri).forEach(key => formData.append(key, formMateri[key]));

    try {
      await api.post('/guru/materials', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      showAlert('Materi berhasil diunggah', 'success');
      setShowModalMateri(false);
      setFormMateri({ class_id: '', subject_id: '', title: '', description: '', file: null });
      fetchData();
    } catch (err) {
      showAlert('Gagal mengunggah materi', 'error');
    } finally { setIsUploading(false); }
  };

  const handleTugasSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    const formData = new FormData();
    Object.keys(formTugas).forEach(key => {
      if (formTugas[key] !== null) formData.append(key, formTugas[key]);
    });

    try {
      await api.post('/guru/assignments', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      showAlert('Tugas berhasil dibuat', 'success');
      setShowModalTugas(false);
      setFormTugas({ class_id: '', subject_id: '', title: '', description: '', due_date: '', file: null });
      fetchData();
    } catch (err) {
      showAlert('Gagal membuat tugas', 'error');
    } finally { setIsUploading(false); }
  };

  const handleDeleteMateri = async (item) => {
    const confirmed = await showConfirm(`Yakin menghapus materi "${item.title}"?`, 'Hapus Materi?');
    if (confirmed) {
      try {
        await api.delete(`/guru/materials/${item.id}`);
        showAlert('Materi dihapus', 'success'); fetchData();
      } catch (err) { showAlert('Gagal', 'error'); }
    }
  };

  const handleDeleteTugas = async (item) => {
    const confirmed = await showConfirm(`Yakin menghapus tugas "${item.title}"? Semua pengumpulan siswa juga akan terhapus.`, 'Hapus Tugas?');
    if (confirmed) {
      try {
        await api.delete(`/guru/assignments/${item.id}`);
        showAlert('Tugas dihapus', 'success'); fetchData();
      } catch (err) { showAlert('Gagal', 'error'); }
    }
  };

  const filteredMaterials = filterMapel ? materials.filter(m => m.subject_id.toString() === filterMapel) : materials;
  const filteredAssignments = filterMapel ? assignments.filter(m => m.subject_id.toString() === filterMapel) : assignments;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Materi & Tugas</h1>
          <p className="text-slate-500 text-sm mt-1">Kelola materi pelajaran dan tugas terstruktur untuk siswa</p>
        </div>
        
        <div className="flex gap-2">
          {activeTab === 'materi' ? (
            <button onClick={() => setShowModalMateri(true)} className="bg-blue-900 text-white px-5 py-2.5 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all shadow-sm">
              <Plus className="w-5 h-5 mr-2" /> Unggah Materi
            </button>
          ) : (
            <button onClick={() => setShowModalTugas(true)} className="bg-orange-600 text-white px-5 py-2.5 rounded-xl flex items-center font-medium hover:bg-orange-700 transition-all shadow-sm">
              <Plus className="w-5 h-5 mr-2" /> Buat Tugas
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-4 mb-6 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('materi')}
          className={`pb-3 px-2 font-medium text-sm transition-colors relative ${activeTab === 'materi' ? 'text-blue-900' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <div className="flex items-center"><FileText className="w-4 h-4 mr-2"/> Materi Pelajaran</div>
          {activeTab === 'materi' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-900 rounded-t-full"></div>}
        </button>
        <button 
          onClick={() => setActiveTab('tugas')}
          className={`pb-3 px-2 font-medium text-sm transition-colors relative ${activeTab === 'tugas' ? 'text-orange-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <div className="flex items-center"><Clock className="w-4 h-4 mr-2"/> Tugas Siswa</div>
          {activeTab === 'tugas' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 rounded-t-full"></div>}
        </button>
      </div>

      {(materials.length > 0 || assignments.length > 0) && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 inline-block">
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Filter Mapel</label>
          <select value={filterMapel} onChange={(e) => setFilterMapel(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none">
            <option value="">Semua Mata Pelajaran</option>
            {mapel.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
      )}

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat data...</div>
      ) : activeTab === 'materi' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredMaterials.length === 0 ? (
            <div className="col-span-full bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
              <FileText className="w-16 h-16 text-slate-200 mb-4" />
              <p className="text-slate-500 font-medium text-lg">Belum ada materi pembelajaran</p>
            </div>
          ) : (
            filteredMaterials.map((m) => (
              <div key={m.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">{m.title}</h3>
                    <div className="flex items-center text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full w-fit">
                      Kelas {m.class_room?.grade_level} - {m.class_room?.name}
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><FileText className="w-5 h-5"/></div>
                </div>
                <div className="mb-4 text-sm text-slate-600 flex-1">{m.description || <span className="italic text-slate-400">Tanpa deskripsi</span>}</div>
                <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-4 mt-auto">
                  <div className="flex items-center"><BookOpen className="w-3.5 h-3.5 mr-1.5" /> {m.subject?.name}</div>
                  <span>{new Date(m.created_at).toLocaleDateString('id-ID')}</span>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                  <a href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/storage/${m.file_path}`} target="_blank" rel="noreferrer" 
                     className="flex-1 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 py-2 rounded-xl text-sm font-medium transition-colors flex justify-center items-center">
                    <Download className="w-4 h-4 mr-2" /> Unduh
                  </a>
                  <button onClick={() => handleDeleteMateri(m)} className="p-2 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredAssignments.length === 0 ? (
            <div className="col-span-full bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
              <Clock className="w-16 h-16 text-slate-200 mb-4" />
              <p className="text-slate-500 font-medium text-lg">Belum ada tugas</p>
            </div>
          ) : (
            filteredAssignments.map((a) => (
              <div key={a.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">{a.title}</h3>
                    <div className="flex items-center text-xs font-semibold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-full w-fit">
                      Kelas {a.class_room?.grade_level} - {a.class_room?.name}
                    </div>
                  </div>
                </div>
                <div className="mb-4 text-sm text-slate-600 flex-1">{a.description || <span className="italic text-slate-400">Tanpa deskripsi</span>}</div>
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-slate-600">
                    <Clock className="w-4 h-4 mr-2 text-red-500" /> 
                    <span className="font-semibold mr-1">Deadline:</span> 
                    {new Date(a.due_date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                  </div>
                  <div className="flex items-center text-slate-600">
                    <Users className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="font-semibold mr-1">Terkumpul:</span> 
                    {a.submissions?.length || 0} Siswa
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                  <button 
                    onClick={() => { setSelectedAssignment(a); setShowModalSubmissions(true); }}
                    className="flex-1 bg-blue-900 text-white hover:bg-blue-800 py-2 rounded-xl text-sm font-medium transition-colors flex justify-center items-center">
                    <Eye className="w-4 h-4 mr-2" /> Lihat Pengumpulan
                  </button>
                  {a.file_path && (
                    <a href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/storage/${a.file_path}`} target="_blank" rel="noreferrer" 
                       className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl transition-colors">
                      <Download className="w-4 h-4" />
                    </a>
                  )}
                  <button onClick={() => handleDeleteTugas(a)} className="p-2 bg-slate-50 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-xl transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modal Materi */}
      {showModalMateri && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Unggah Materi</h2>
              <button onClick={() => setShowModalMateri(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleMateriSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Kelas</label>
                  <select required value={formMateri.class_id} onChange={e => setFormMateri({...formMateri, class_id: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200">
                    <option value="">-- Pilih --</option>
                    {kelas.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Mapel</label>
                  <select required value={formMateri.subject_id} onChange={e => setFormMateri({...formMateri, subject_id: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200">
                    <option value="">-- Pilih --</option>
                    {mapel.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
              </div>
              <input type="text" required value={formMateri.title} onChange={e => setFormMateri({...formMateri, title: e.target.value})} placeholder="Judul Materi" className="w-full px-4 py-2.5 rounded-xl border border-slate-200" />
              <textarea rows="2" value={formMateri.description} onChange={e => setFormMateri({...formMateri, description: e.target.value})} placeholder="Deskripsi" className="w-full px-4 py-2.5 rounded-xl border border-slate-200" />
              <input type="file" required onChange={e => setFormMateri({...formMateri, file: e.target.files[0]})} className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm" />
              <div className="flex justify-end gap-3 pt-4"><button type="submit" disabled={isUploading} className="px-6 py-2 bg-blue-900 text-white rounded-xl">{isUploading ? 'Loading...' : 'Simpan'}</button></div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tugas */}
      {showModalTugas && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Buat Tugas Baru</h2>
              <button onClick={() => setShowModalTugas(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleTugasSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Kelas</label>
                  <select required value={formTugas.class_id} onChange={e => setFormTugas({...formTugas, class_id: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200">
                    <option value="">-- Pilih --</option>
                    {kelas.map(k => <option key={k.id} value={k.id}>{k.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Mapel</label>
                  <select required value={formTugas.subject_id} onChange={e => setFormTugas({...formTugas, subject_id: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200">
                    <option value="">-- Pilih --</option>
                    {mapel.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Judul Tugas</label>
                <input type="text" required value={formTugas.title} onChange={e => setFormTugas({...formTugas, title: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Batas Waktu (Deadline)</label>
                <input type="datetime-local" required value={formTugas.due_date} onChange={e => setFormTugas({...formTugas, due_date: e.target.value})} className="w-full px-4 py-2.5 rounded-xl border border-slate-200" />
              </div>
              <textarea rows="2" value={formTugas.description} onChange={e => setFormTugas({...formTugas, description: e.target.value})} placeholder="Instruksi Tugas" className="w-full px-4 py-2.5 rounded-xl border border-slate-200" />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">File Soal (Opsional)</label>
                <input type="file" onChange={e => setFormTugas({...formTugas, file: e.target.files[0]})} className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm" />
              </div>
              <div className="flex justify-end gap-3 pt-4"><button type="submit" disabled={isUploading} className="px-6 py-2 bg-orange-600 text-white rounded-xl">{isUploading ? 'Loading...' : 'Simpan Tugas'}</button></div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Submissions */}
      {showModalSubmissions && selectedAssignment && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-slate-100 shrink-0">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Daftar Pengumpulan</h2>
                <p className="text-sm text-slate-500">{selectedAssignment.title}</p>
              </div>
              <button onClick={() => setShowModalSubmissions(false)} className="p-1 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="p-6 overflow-y-auto">
              {selectedAssignment.submissions?.length === 0 ? (
                <div className="text-center py-8 text-slate-500">Belum ada siswa yang mengumpulkan tugas ini.</div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-600 text-sm border-b border-slate-100">
                      <th className="p-3 font-semibold">Nama Siswa</th>
                      <th className="p-3 font-semibold">Waktu Kumpul</th>
                      <th className="p-3 font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedAssignment.submissions.map(sub => (
                      <tr key={sub.id} className="border-b border-slate-50">
                        <td className="p-3 font-medium text-slate-800">{sub.student?.name}</td>
                        <td className="p-3 text-sm text-slate-600">
                          {new Date(sub.submitted_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                        </td>
                        <td className="p-3">
                          <a href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/storage/${sub.file_path}`} target="_blank" rel="noreferrer" 
                             className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center">
                            <Download className="w-4 h-4 mr-1"/> Unduh Jawaban
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
