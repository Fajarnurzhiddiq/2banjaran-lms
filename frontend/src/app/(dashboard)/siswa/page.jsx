"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { CalendarDays, Clock, Bell, Info, User } from 'lucide-react';

export default function SiswaDashboard() {
  const [jadwal, setJadwal] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jadwalRes, annRes] = await Promise.all([
        api.get('/siswa/jadwal'),
        api.get('/siswa/announcement')
      ]);
      setJadwal(jadwalRes.data.data);
      setAnnouncements(annRes.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getTodayString = () => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    return days[new Date().getDay()];
  };

  const todayJadwal = jadwal.filter(j => j.day_of_week === getTodayString());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Siswa</h1>
        <p className="text-slate-500 text-sm mt-1">Ayo semangat belajar hari ini!</p>
      </div>

      {loading ? (
        <div className="text-center py-10 text-slate-400">Memuat dashboard...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* JADWAL HARI INI */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-lg font-bold text-slate-700 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-orange-500" /> Jadwal Pelajaran Hari Ini ({getTodayString()})
            </h2>
            
            {todayJadwal.length === 0 ? (
              <div className="bg-white p-8 rounded-2xl border border-slate-100 text-center shadow-sm">
                <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 font-medium">Yeay! Tidak ada jadwal pelajaran untuk kamu hari ini.</p>
                <p className="text-sm text-slate-400 mt-1">Selamat beristirahat atau belajar mandiri ya!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {todayJadwal.map((j, idx) => (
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
          </div>

          {/* PENGUMUMAN BOARD */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-slate-700 flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" /> Pengumuman Sekolah
            </h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden h-[400px] flex flex-col">
              <div className="p-4 bg-blue-50/50 border-b border-blue-100 flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-600" />
                <p className="text-xs font-medium text-blue-800">Informasi terbaru dari sekolah</p>
              </div>
              <div className="p-0 overflow-y-auto flex-1">
                {announcements.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-sm">Belum ada pengumuman terbaru.</div>
                ) : (
                  <ul className="divide-y divide-slate-50">
                    {announcements.map(ann => (
                      <li key={ann.id} className="p-5 hover:bg-slate-50 transition-colors">
                        <p className="text-xs font-bold text-blue-500 mb-1">{new Date(ann.created_at).toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'})}</p>
                        <h3 className="font-bold text-slate-800 mb-2">{ann.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{ann.content}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
