"use client";
import { useState, useEffect } from 'react';
import api from '@/services/api';
import { Users, GraduationCap, School, BookOpen, Megaphone, Calendar } from 'lucide-react';

export default function KepsekDashboard() {
  const [stats, setStats] = useState({
    total_siswa: 0,
    total_guru: 0,
    total_kelas: 0,
    agendas: [],
    announcements: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/kepsek/dashboard');
      setStats(res.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard stats', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-10 text-slate-400">Memuat dashboard...</div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Kepala Sekolah</h1>
        <p className="text-slate-500 text-sm mt-1">Statistik dan performa akademik SD 02 Banjaran</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center text-slate-500 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mr-3">
              <Users className="w-5 h-5 text-blue-600" /> 
            </div>
            <span className="font-semibold text-sm uppercase tracking-wider">Siswa Aktif</span>
          </div>
          <p className="text-4xl font-black text-slate-800">{stats.total_siswa}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center text-slate-500 mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mr-3">
              <GraduationCap className="w-5 h-5 text-orange-500" />
            </div>
            <span className="font-semibold text-sm uppercase tracking-wider">Staf Guru</span>
          </div>
          <p className="text-4xl font-black text-slate-800">{stats.total_guru}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center text-slate-500 mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center mr-3">
              <School className="w-5 h-5 text-green-500" />
            </div>
            <span className="font-semibold text-sm uppercase tracking-wider">Total Kelas</span>
          </div>
          <p className="text-4xl font-black text-slate-800">{stats.total_kelas}</p>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
        <h2 className="text-lg font-bold text-slate-800 mb-6">Pintasan Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/kepsek/laporan" className="flex items-center p-6 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors border border-slate-100 hover:border-blue-100 group">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mr-4 group-hover:bg-blue-600 transition-colors">
              <BookOpen className="w-6 h-6 text-slate-400 group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 group-hover:text-blue-900">Laporan Nilai Siswa</h3>
              <p className="text-sm text-slate-500">Pantau perkembangan akademik tiap kelas</p>
            </div>
          </a>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        {/* Pengumuman Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-96">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center">
              <Megaphone className="w-5 h-5 mr-2 text-blue-600" /> Pengumuman Sekolah
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {stats.announcements?.length > 0 ? (
              stats.announcements.map((ann) => (
                <div key={ann.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-blue-50 transition-colors">
                  <h3 className="font-bold text-slate-800 mb-1">{ann.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{ann.content}</p>
                  <p className="text-xs text-slate-400 mt-3 font-medium">
                    Dipublikasikan: {new Date(ann.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Megaphone className="w-10 h-10 mb-2 text-slate-200" />
                <p className="text-sm">Belum ada pengumuman</p>
              </div>
            )}
          </div>
        </div>

        {/* Agenda Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-96">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-orange-500" /> Agenda Mendatang
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {stats.agendas?.length > 0 ? (
              stats.agendas.map((agenda) => {
                const date = new Date(agenda.event_date);
                const isPast = date < new Date();
                return (
                  <div key={agenda.id} className={`flex items-start p-4 rounded-xl border ${isPast ? 'bg-slate-50 border-slate-100' : 'bg-orange-50/30 border-orange-100'}`}>
                    <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center shrink-0 mr-4 ${isPast ? 'bg-slate-200 text-slate-500' : 'bg-orange-500 text-white shadow-sm'}`}>
                      <span className="text-xs font-medium uppercase tracking-wider">{date.toLocaleDateString('id-ID', { month: 'short' })}</span>
                      <span className="text-xl font-black">{date.getDate()}</span>
                    </div>
                    <div>
                      <h3 className={`font-bold mb-1 ${isPast ? 'text-slate-500' : 'text-slate-800'}`}>{agenda.title}</h3>
                      <p className={`text-sm leading-relaxed ${isPast ? 'text-slate-400' : 'text-slate-600'}`}>{agenda.description}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <Calendar className="w-10 h-10 mb-2 text-slate-200" />
                <p className="text-sm">Belum ada agenda</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
