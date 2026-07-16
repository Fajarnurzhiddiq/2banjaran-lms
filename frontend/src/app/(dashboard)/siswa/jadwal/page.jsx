"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { CalendarDays, Clock, User } from 'lucide-react';

export default function JadwalSiswaPage() {
  const [jadwal, setJadwal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterHari, setFilterHari] = useState('');
  
  const hariList = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  useEffect(() => {
    fetchJadwal();
  }, []);

  const fetchJadwal = async () => {
    try {
      const res = await api.get('/siswa/jadwal');
      setJadwal(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredJadwal = filterHari 
    ? jadwal.filter(j => j.day_of_week === filterHari)
    : jadwal;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Jadwal Pelajaran</h1>
        <p className="text-slate-500 text-sm mt-1">Jadwal kelas kamu minggu ini</p>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat jadwal...</div>
      ) : jadwal.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center">
          <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Belum ada jadwal untuk kelas kamu.</p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 inline-block">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">Pilih Hari</label>
            <select 
              value={filterHari} 
              onChange={(e) => setFilterHari(e.target.value)}
              className="px-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none transition-all min-w-[200px]"
            >
              <option value="">Semua Hari</option>
              {hariList.map(h => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </div>
          
          {filteredJadwal.length === 0 ? (
            <div className="text-center py-10 text-slate-400">Tidak ada jadwal untuk hari yang dipilih.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJadwal.map((j, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-orange-50 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                      {j.day_of_week}
                    </span>
                    <span className="text-slate-400 text-sm font-medium flex items-center">
                      <Clock className="w-4 h-4 mr-1.5" />
                      {j.start_time.substring(0,5)} - {j.end_time.substring(0,5)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{j.subject?.name}</h3>
                  <div className="flex items-center text-slate-500 text-sm">
                    <User className="w-4 h-4 mr-2 text-slate-400" />
                    <span>{j.teacher?.name}</span>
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
