"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Award, BookOpen, Download } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function RaporSiswaPage() {
  const [rapor, setRapor] = useState([]);
  const [presensi, setPresensi] = useState({ Sakit: 0, Izin: 0, Alpa: 0 });
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchRapor();
  }, []);

  const fetchRapor = async () => {
    try {
      const res = await api.get('/siswa/rapor');
      setRapor(res.data.data);
      if (res.data.presensi) {
        setPresensi(res.data.presensi);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #rapor-container, #rapor-container * { visibility: visible; }
          #rapor-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            border: none;
            box-shadow: none;
          }
          button { display: none !important; }
        }
      `}</style>
      <div className="flex justify-between items-center mb-8 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Rapor Digital</h1>
          <p className="text-slate-500 text-sm mt-1">Rekapitulasi nilai akhir kamu semester ini</p>
        </div>
        {!loading && rapor.length > 0 && (
          <button 
            onClick={handleDownloadPdf}
            className="bg-blue-900 text-white px-5 py-2.5 rounded-xl flex items-center font-medium hover:bg-blue-800 transition-all shadow-sm"
          >
            <Download className="w-5 h-5 mr-2" />
            Unduh Rapor (.pdf)
          </button>
        )}
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat rapor...</div>
      ) : rapor.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center">
          <Award className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Belum ada nilai rapor yang dipublikasikan.</p>
        </div>
      ) : (
        <div id="rapor-container" className="bg-white rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-blue-800 bg-blue-900 text-white flex justify-between items-center relative overflow-hidden">
             <div className="absolute right-0 top-0 w-64 h-64 bg-blue-800 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
             <div className="relative z-10">
                <h2 className="text-2xl font-bold tracking-tight mb-2">HASIL BELAJAR</h2>
                <div className="text-blue-100 text-sm space-y-1">
                  <p>Nama: <span className="font-semibold text-white">{user?.student?.name}</span></p>
                  <p>NIS: <span className="font-semibold text-white">{user?.student?.nis}</span></p>
                  <p>Tahun Ajaran: <span className="font-semibold text-white">2023/2024 - Genap</span></p>
                </div>
             </div>
             <Award className="w-16 h-16 text-blue-400 opacity-80 relative z-10" />
          </div>
          
          <div className="overflow-x-auto p-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 text-sm uppercase tracking-wider">
                  <th className="py-4 px-6 font-semibold">Mata Pelajaran</th>
                  <th className="py-4 px-6 font-semibold text-center">Tugas (30%)</th>
                  <th className="py-4 px-6 font-semibold text-center">UTS (30%)</th>
                  <th className="py-4 px-6 font-semibold text-center">UAS (40%)</th>
                  <th className="py-4 px-6 font-bold text-center bg-blue-50 text-blue-900 border-l border-slate-200">Nilai Akhir</th>
                </tr>
              </thead>
              <tbody>
                {rapor.map((r, idx) => (
                  <tr key={idx} className="border-b border-slate-100">
                    <td className="py-5 px-6">
                      <div className="flex items-center">
                         <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center mr-3">
                           <BookOpen className="w-4 h-4 text-orange-500" />
                         </div>
                         <span className="font-bold text-slate-800">{r.subject?.name}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6 text-center text-slate-600 font-medium">{r.score_tugas}</td>
                    <td className="py-5 px-6 text-center text-slate-600 font-medium">{r.score_uts}</td>
                    <td className="py-5 px-6 text-center text-slate-600 font-medium">{r.score_uas}</td>
                    <td className="py-5 px-6 text-center border-l border-slate-100">
                      <span className={`px-4 py-1.5 rounded-full font-bold text-sm shadow-sm ${r.score_final >= 75 ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                        {r.score_final}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Tabel Ketidakhadiran */}
          <div className="p-4 px-6 mb-4">
            <h3 className="font-bold text-slate-800 mb-3 uppercase text-sm">Ketidakhadiran</h3>
            <table className="w-1/2 md:w-1/3 text-left border-collapse border border-slate-200">
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="py-2 px-4 border-r border-slate-200 text-slate-600 text-sm">Sakit</td>
                  <td className="py-2 px-4 text-center font-bold text-slate-800 text-sm">{presensi.Sakit} <span className="font-normal text-slate-500 text-xs">hari</span></td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="py-2 px-4 border-r border-slate-200 text-slate-600 text-sm">Izin</td>
                  <td className="py-2 px-4 text-center font-bold text-slate-800 text-sm">{presensi.Izin} <span className="font-normal text-slate-500 text-xs">hari</span></td>
                </tr>
                <tr>
                  <td className="py-2 px-4 border-r border-slate-200 text-slate-600 text-sm">Tanpa Keterangan</td>
                  <td className="py-2 px-4 text-center font-bold text-slate-800 text-sm">{presensi.Alpa} <span className="font-normal text-slate-500 text-xs">hari</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          
          {/* Footer that mostly shows up nicely in PDF */}
          <div className="p-8 border-t border-slate-100 bg-slate-50 flex justify-between items-end mt-4">
            <div className="text-sm text-slate-500">
              <p>* Dokumen ini dicetak secara digital oleh sistem 2Banjaran.LMS.</p>
              <p>* KKM (Kriteria Ketuntasan Minimal) adalah 75.</p>
            </div>
            <div className="text-center text-slate-700 text-sm">
              <p className="mb-8">Wali Kelas,</p>
              <p className="font-bold underline decoration-slate-400 underline-offset-4">
                {user?.student?.class_room?.homeroom_teacher?.name || 'Belum Ditetapkan'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
