"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { FileText, Calendar as CalendarIcon, Clock, MapPin, User, BookOpen } from 'lucide-react';

export default function SiswaJadwalUjianPage() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterTipe, setFilterTipe] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get('/siswa/exam-schedules');
      setExams(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const tipeList = Array.from(new Set(exams.map(e => e.exam_type))).filter(Boolean);

  const filteredExams = filterTipe
    ? exams.filter(e => e.exam_type === filterTipe)
    : exams;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Jadwal Ujian</h1>
        <p className="text-slate-500 text-sm mt-1">Lihat jadwal ujian, waktu, dan pengawas untuk kelas Anda</p>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat jadwal ujian...</div>
      ) : exams.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-100 text-center flex flex-col items-center">
          <FileText className="w-16 h-16 text-slate-200 mb-4" />
          <p className="text-slate-500 font-medium text-lg">Belum ada jadwal ujian</p>
          <p className="text-slate-400 text-sm mt-1">Saat ini belum ada jadwal ujian untuk kelas Anda.</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 inline-block">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Pilih Tipe Ujian</label>
            <select 
              value={filterTipe} 
              onChange={(e) => setFilterTipe(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 outline-none transition-all min-w-[250px]"
            >
              <option value="">Semua Tipe Ujian</option>
              {tipeList.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {filteredExams.length === 0 ? (
            <div className="text-center py-10 text-slate-400 w-full">Tidak ada ujian untuk tipe yang dipilih.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
              {filteredExams.map((exam) => (
                <div key={exam.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                  
                  <div className="flex justify-between items-start mb-4 border-b border-slate-100 pb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg mb-2">
                        {exam.exam_type}
                      </span>
                      <h3 className="font-bold text-slate-800 text-lg flex items-center">
                        <BookOpen className="w-4 h-4 mr-2 text-slate-400" />
                        {exam.subject?.name}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-slate-600">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-3 shrink-0">
                        <CalendarIcon className="w-4 h-4 text-slate-400" />
                      </div>
                      <span className="font-medium">
                        {new Date(exam.exam_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-slate-600">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-3 shrink-0">
                        <Clock className="w-4 h-4 text-slate-400" />
                      </div>
                      <span className="font-medium text-orange-600">
                        {exam.start_time.substring(0,5)} - {exam.end_time.substring(0,5)}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-slate-600">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-3 shrink-0">
                        <MapPin className="w-4 h-4 text-slate-400" />
                      </div>
                      <span>
                        Ruang: <span className="font-medium text-slate-800">{exam.room || 'Belum ditentukan'}</span>
                      </span>
                    </div>

                    <div className="flex items-center text-sm text-slate-600 pt-2 border-t border-slate-50 mt-2">
                      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-3 shrink-0">
                        <User className="w-4 h-4 text-slate-400" />
                      </div>
                      <span>
                        Pengawas: <span className="font-medium text-slate-800">{exam.teacher?.name}</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
