"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { CheckSquare, Calendar as CalendarIcon, CheckCircle2, XCircle, AlertCircle, Clock } from 'lucide-react';

export default function SiswaPresensiPage() {
  const [recap, setRecap] = useState({ Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 });
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/siswa/presensi').then(res => {
      setRecap(res.data.recap);
      setHistory(res.data.history);
    }).catch(err => {
      console.error(err);
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  const totalDays = recap.Hadir + recap.Sakit + recap.Izin + recap.Alpa;
  const attendanceRate = totalDays === 0 ? 0 : Math.round((recap.Hadir / totalDays) * 100);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Hadir': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'Sakit': return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'Izin': return <Clock className="w-5 h-5 text-blue-500" />;
      case 'Alpa': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return null;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Hadir': return <span className="px-3 py-1 bg-green-50 text-green-700 font-bold text-xs rounded-full">Hadir</span>;
      case 'Sakit': return <span className="px-3 py-1 bg-orange-50 text-orange-700 font-bold text-xs rounded-full">Sakit</span>;
      case 'Izin': return <span className="px-3 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full">Izin</span>;
      case 'Alpa': return <span className="px-3 py-1 bg-red-50 text-red-700 font-bold text-xs rounded-full">Alpa</span>;
      default: return null;
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Rekap Kehadiran</h1>
        <p className="text-slate-500 text-sm mt-1">Pantau persentase dan riwayat kehadiran Anda di sekolah</p>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat data presensi...</div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center col-span-2 md:col-span-1">
              <p className="text-slate-500 text-sm font-medium mb-1">Persentase</p>
              <div className="flex items-end">
                <span className="text-4xl font-black text-blue-900">{attendanceRate}</span>
                <span className="text-xl font-bold text-blue-900 mb-1">%</span>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-2xl border border-green-100 flex flex-col justify-center relative overflow-hidden">
              <CheckCircle2 className="absolute -right-4 -bottom-4 w-24 h-24 text-green-100 opacity-50" />
              <p className="text-green-700 text-sm font-bold mb-1 relative z-10">Hadir</p>
              <span className="text-3xl font-black text-green-800 relative z-10">{recap.Hadir} <span className="text-lg font-medium text-green-600">Hari</span></span>
            </div>

            <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 flex flex-col justify-center relative overflow-hidden">
              <AlertCircle className="absolute -right-4 -bottom-4 w-24 h-24 text-orange-100 opacity-50" />
              <p className="text-orange-700 text-sm font-bold mb-1 relative z-10">Sakit</p>
              <span className="text-3xl font-black text-orange-800 relative z-10">{recap.Sakit} <span className="text-lg font-medium text-orange-600">Hari</span></span>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex flex-col justify-center relative overflow-hidden">
              <Clock className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-100 opacity-50" />
              <p className="text-blue-700 text-sm font-bold mb-1 relative z-10">Izin</p>
              <span className="text-3xl font-black text-blue-800 relative z-10">{recap.Izin} <span className="text-lg font-medium text-blue-600">Hari</span></span>
            </div>

            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex flex-col justify-center relative overflow-hidden">
              <XCircle className="absolute -right-4 -bottom-4 w-24 h-24 text-red-100 opacity-50" />
              <p className="text-red-700 text-sm font-bold mb-1 relative z-10">Alpa</p>
              <span className="text-3xl font-black text-red-800 relative z-10">{recap.Alpa} <span className="text-lg font-medium text-red-600">Hari</span></span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100 bg-slate-50/50">
              <h3 className="font-bold text-slate-700 flex items-center">
                <CalendarIcon className="w-5 h-5 mr-2 text-blue-900" /> Riwayat Kehadiran Terakhir
              </h3>
            </div>
            
            {history.length === 0 ? (
              <div className="p-10 text-center text-slate-500">
                Belum ada catatan kehadiran.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {history.map(att => (
                  <div key={att.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mr-4">
                        {getStatusIcon(att.status)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">
                          {new Date(att.date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </div>
                        {att.notes && (
                          <div className="text-sm text-slate-500 mt-0.5">Catatan: {att.notes}</div>
                        )}
                      </div>
                    </div>
                    <div>
                      {getStatusBadge(att.status)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
