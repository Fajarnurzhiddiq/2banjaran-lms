"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { useAlert } from '@/context/AlertContext';
import { FileText, Download, BookOpen, Clock, Upload, CheckCircle } from 'lucide-react';

export default function SiswaMateriTugasPage() {
  const [activeTab, setActiveTab] = useState('materi');
  const [materials, setMaterials] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterMapel, setFilterMapel] = useState('');
  
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const { showAlert } = useAlert();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [matRes, asgRes] = await Promise.all([
        api.get('/siswa/materials'),
        api.get('/siswa/assignments')
      ]);
      setMaterials(matRes.data.data);
      setAssignments(asgRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadClick = (assignment) => {
    setSelectedAssignment(assignment);
    setUploadFile(null);
    setShowUploadModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      showAlert('Silakan pilih file tugas Anda', 'error');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', uploadFile);

    try {
      await api.post(`/siswa/assignments/${selectedAssignment.id}/submit`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      showAlert('Tugas berhasil dikumpulkan', 'success');
      setShowUploadModal(false);
      fetchData(); // Refresh data to show submitted status
    } catch (err) {
      showAlert(err.response?.data?.message || 'Gagal mengumpulkan tugas', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  // Build mapel list from both materials and assignments
  const allMapel = [];
  [...materials, ...assignments].forEach(item => {
    if (item.subject && !allMapel.find(m => m.id === item.subject.id)) {
      allMapel.push(item.subject);
    }
  });

  const filteredMaterials = filterMapel ? materials.filter(m => m.subject_id.toString() === filterMapel) : materials;
  const filteredAssignments = filterMapel ? assignments.filter(m => m.subject_id.toString() === filterMapel) : assignments;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Materi & Tugas</h1>
        <p className="text-slate-500 text-sm mt-1">Akses materi pelajaran dan kumpulkan tugas dari guru Anda</p>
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
          <div className="flex items-center"><Clock className="w-4 h-4 mr-2"/> Tugas Sekolah</div>
          {activeTab === 'tugas' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 rounded-t-full"></div>}
        </button>
      </div>

      {(materials.length > 0 || assignments.length > 0) && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 inline-block">
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Filter Mapel</label>
          <select value={filterMapel} onChange={(e) => setFilterMapel(e.target.value)}
            className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none">
            <option value="">Semua Mata Pelajaran</option>
            {allMapel.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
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
              <p className="text-slate-500 font-medium text-lg">Belum ada materi</p>
            </div>
          ) : (
            filteredMaterials.map((m) => (
              <div key={m.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">{m.title}</h3>
                    <div className="text-sm text-slate-500">Oleh: {m.teacher?.name}</div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><FileText className="w-5 h-5"/></div>
                </div>
                <div className="mb-4 text-sm text-slate-600 flex-1">{m.description || <span className="italic text-slate-400">Tanpa deskripsi</span>}</div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100">
                  <a href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/storage/${m.file_path}`} target="_blank" rel="noreferrer" 
                     className="flex-1 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 py-2.5 rounded-xl text-sm font-medium transition-colors flex justify-center items-center">
                    <Download className="w-4 h-4 mr-2" /> Unduh Materi
                  </a>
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
              <p className="text-slate-500 font-medium text-lg">Hore! Belum ada tugas</p>
            </div>
          ) : (
            filteredAssignments.map((a) => {
              const isPastDue = new Date() > new Date(a.due_date);
              const isSubmitted = a.submissions && a.submissions.length > 0;
              
              return (
                <div key={a.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-1 h-full ${isSubmitted ? 'bg-green-500' : isPastDue ? 'bg-red-500' : 'bg-orange-500'}`}></div>
                  
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">{a.title}</h3>
                      <div className="text-sm text-slate-500 mb-2">Mapel: {a.subject?.name}</div>
                      {isSubmitted ? (
                        <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold">
                          <CheckCircle className="w-3.5 h-3.5 mr-1"/> Sudah Dikumpulkan
                        </div>
                      ) : isPastDue ? (
                        <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold">
                          Terlambat (Waktu Habis)
                        </div>
                      ) : (
                        <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold">
                          Belum Dikerjakan
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="mb-4 text-sm text-slate-600 flex-1">{a.description || <span className="italic text-slate-400">Tanpa deskripsi</span>}</div>
                  
                  <div className="flex items-center text-sm text-slate-600 bg-slate-50 p-2.5 rounded-lg mb-4">
                    <Clock className={`w-4 h-4 mr-2 ${isPastDue && !isSubmitted ? 'text-red-500' : 'text-slate-400'}`} /> 
                    <span className="font-medium mr-1">Deadline:</span> 
                    <span className={isPastDue && !isSubmitted ? 'text-red-600 font-semibold' : ''}>
                      {new Date(a.due_date).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                  
                  <div className="flex gap-2 mt-auto pt-4 border-t border-slate-100">
                    {a.file_path && (
                      <a href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/storage/${a.file_path}`} target="_blank" rel="noreferrer" 
                         className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 rounded-xl text-sm font-medium transition-colors flex justify-center items-center">
                        <Download className="w-4 h-4 mr-2" /> Soal
                      </a>
                    )}
                    
                    {!isPastDue || isSubmitted ? (
                      <button 
                        onClick={() => handleUploadClick(a)}
                        className={`flex-[2] py-2 rounded-xl text-sm font-medium transition-colors flex justify-center items-center text-white
                          ${isSubmitted ? 'bg-green-600 hover:bg-green-700' : 'bg-orange-600 hover:bg-orange-700'}`}>
                        <Upload className="w-4 h-4 mr-2" /> {isSubmitted ? 'Perbarui Tugas' : 'Kumpulkan'}
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Modal Upload Tugas */}
      {showUploadModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-800">Kumpulkan Tugas</h2>
              <button onClick={() => setShowUploadModal(false)} className="p-1 hover:bg-slate-100 rounded-lg">
                <span className="sr-only">Close</span>
                <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl mb-6">
                <h3 className="font-bold text-orange-800 mb-1">{selectedAssignment.title}</h3>
                <p className="text-sm text-orange-700 mb-2">Batas Waktu: {new Date(selectedAssignment.due_date).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}</p>
                {selectedAssignment.submissions && selectedAssignment.submissions.length > 0 && (
                  <p className="text-xs font-semibold text-green-600 mt-2 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" /> Anda sudah mengumpulkan tugas ini sebelumnya. Mengunggah kembali akan menimpa file lama.
                  </p>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">File Jawaban Anda</label>
                <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center hover:bg-slate-50 transition-colors">
                  <input type="file" required onChange={e => setUploadFile(e.target.files[0])} className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" />
                  <p className="text-xs text-slate-500 mt-3">Format disarankan: PDF, DOCX, JPG, PNG (Max 10MB)</p>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowUploadModal(false)} className="px-4 py-2 text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-medium">Batal</button>
                <button type="submit" disabled={isUploading} className="px-6 py-2 bg-orange-600 text-white rounded-xl hover:bg-orange-700 text-sm font-medium flex items-center">
                  {isUploading ? 'Mengunggah...' : <><Upload className="w-4 h-4 mr-2"/> Kirim Jawaban</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
