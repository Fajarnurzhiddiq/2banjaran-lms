"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { CalendarDays, Clock } from 'lucide-react';

export default function JadwalGuruPage() {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJadwal();
  }, []);

  const fetchJadwal = async () => {
    try {
      const res = await api.get('/guru/jadwal');
      setJadwal(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Jadwal Mengajar</h1>
        <p className="text-slate-500 text-sm mt-1">Jadwal tatap muka Anda di kelas</p>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat jadwal...</div>
      ) : jadwal.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center">
          <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Belum ada jadwal mengajar yang ditetapkan untuk Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jadwal.map((j, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-900"></div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-50 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                  {j.day_of_week}
                </span>
                <span className="text-slate-400 text-sm font-medium flex items-center">
                  <Clock className="w-4 h-4 mr-1.5" />
                  {j.start_time.substring(0,5)} - {j.end_time.substring(0,5)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">{j.subject?.name}</h3>
              <p className="text-slate-500 text-sm">Kelas: <span className="font-semibold text-slate-700">{j.class_room?.name}</span></p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
