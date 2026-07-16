"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { BookOpen, Users, Award, FileText } from 'lucide-react';

export default function LaporanNilaiKepsekPage() {
  const [laporan, setLaporan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLaporan();
  }, []);

  const fetchLaporan = async () => {
    try {
      const res = await api.get('/kepsek/laporan');
      setLaporan(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #laporan-container, #laporan-container * { visibility: visible; }
          #laporan-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .print-hide { display: none !important; }
        }
      `}</style>

      <div className="flex justify-between items-center mb-8 print-hide">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Laporan Nilai Akademik</h1>
          <p className="text-slate-500 text-sm mt-1">Pemantauan nilai akhir siswa per kelas</p>
        </div>
        {!loading && laporan.length > 0 && (
          <button 
            onClick={handlePrint}
            className="bg-blue-900 text-white px-5 py-2.5 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all shadow-sm"
          >
            <FileText className="w-5 h-5 mr-2" />
            Cetak Rekap
          </button>
        )}
      </div>

      <div id="laporan-container">
        {loading ? (
          <div className="text-center py-10 text-slate-400">Memuat data laporan...</div>
        ) : laporan.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">Belum ada data nilai atau kelas yang tersedia.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {laporan.map((kelas) => (
              <div key={kelas.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden break-inside-avoid">
                <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 flex items-center">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg text-sm mr-3">Kelas {kelas.grade_level}</span>
                      {kelas.name}
                    </h2>
                    <p className="text-sm text-slate-500 mt-2 flex items-center">
                      <Users className="w-4 h-4 mr-1.5" /> {kelas.total_students} Siswa | Wali Kelas: <span className="font-medium text-slate-700 ml-1">{kelas.homeroom_teacher}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 mb-1">Rata-Rata Kelas</p>
                    <p className="text-2xl font-black text-blue-900">{kelas.class_average}</p>
                  </div>
                </div>
                
                {kelas.students.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 text-sm">Tidak ada siswa di kelas ini.</div>
                ) : (
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-white border-b border-slate-100 text-slate-500 text-sm">
                        <th className="py-3 px-6 font-semibold">NIS</th>
                        <th className="py-3 px-6 font-semibold">Nama Siswa</th>
                        <th className="py-3 px-6 font-semibold text-center">Nilai Rata-Rata Akhir</th>
                      </tr>
                    </thead>
                    <tbody>
                      {kelas.students.map((siswa, idx) => (
                        <tr key={siswa.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                          <td className="py-3 px-6 text-slate-500 text-sm">{siswa.nis}</td>
                          <td className="py-3 px-6 font-medium text-slate-800">{siswa.name}</td>
                          <td className="py-3 px-6 text-center">
                            {siswa.average_score === null ? (
                              <span className="text-slate-400 italic text-sm">Belum ada nilai</span>
                            ) : (
                              <span className={`px-3 py-1 rounded-full font-bold text-xs ${siswa.average_score >= 75 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {siswa.average_score}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
