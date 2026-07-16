"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/services/api';
import { Users, GraduationCap, School, BookOpen, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [agendas, setAgendas] = useState([]);
  const [loading, setLoading] = useState(true);

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    fetchDashboard();
    fetchAgendas();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/admin/dashboard');
      setStats(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAgendas = async () => {
    try {
      const res = await api.get('/admin/agenda');
      setAgendas(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const cards = [
    { label: 'Total Siswa', value: stats?.total_siswa, icon: Users, color: 'blue', bg: 'bg-blue-50', text: 'text-blue-900', iconColor: 'text-blue-600' },
    { label: 'Total Guru', value: stats?.total_guru, icon: GraduationCap, color: 'orange', bg: 'bg-orange-50', text: 'text-orange-500', iconColor: 'text-orange-500' },
    { label: 'Total Kelas', value: stats?.total_kelas, icon: School, color: 'green', bg: 'bg-green-50', text: 'text-green-600', iconColor: 'text-green-500' },
    { label: 'Mata Pelajaran', value: stats?.total_mapel, icon: BookOpen, color: 'purple', bg: 'bg-purple-50', text: 'text-purple-600', iconColor: 'text-purple-500' },
    { label: 'Total Jadwal', value: stats?.total_jadwal, icon: CalendarDays, color: 'red', bg: 'bg-red-50', text: 'text-red-500', iconColor: 'text-red-500' },
  ];

  // Calendar Logic
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

  const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Get agendas for current month
  const currentMonthAgendas = agendas.filter(a => {
    const d = new Date(a.event_date);
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const getAgendaColorStyles = (color) => {
    switch(color) {
      case 'orange': return 'bg-orange-100 text-orange-700 border-orange-200 indicator-orange-500';
      case 'red': return 'bg-red-100 text-red-700 border-red-200 indicator-red-500';
      case 'green': return 'bg-green-100 text-green-700 border-green-200 indicator-green-500';
      default: return 'bg-blue-100 text-blue-700 border-blue-200 indicator-blue-500';
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard Admin</h1>
        <p className="text-slate-500 text-sm mt-1">Ringkasan data 2Banjaran.LMS</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-24 mb-4"></div>
              <div className="h-8 bg-slate-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-500 text-sm font-medium">{card.label}</h3>
                    <div className={`w-10 h-10 ${card.bg} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-5 h-5 ${card.iconColor}`} />
                    </div>
                  </div>
                  <p className={`text-3xl font-bold ${card.text}`}>{card.value ?? 0}</p>
                </div>
              );
            })}
          </div>

          {/* ACADEMIC CALENDAR */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-xl">
                  <button onClick={handlePrevMonth} className="p-1.5 hover:bg-white rounded-lg transition-colors"><ChevronLeft className="w-5 h-5 text-slate-500" /></button>
                  <span className="text-sm font-bold text-slate-700 w-32 text-center">{monthNames[month]} {year}</span>
                  <button onClick={handleNextMonth} className="p-1.5 hover:bg-white rounded-lg transition-colors"><ChevronRight className="w-5 h-5 text-slate-500" /></button>
                </div>
              </div>
              <Link href="/admin/kalender" className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors">
                Kelola Kalender & Pengumuman
              </Link>
            </div>
            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400 uppercase">
                  <div>Min</div><div>Sen</div><div>Sel</div><div>Rab</div><div>Kam</div><div>Jum</div><div>Sab</div>
                </div>
                <div className="grid grid-cols-7 gap-2 text-center text-sm">
                  {/* Padding empty days */}
                  {[...Array(firstDay)].map((_, i) => (
                    <div key={`empty-${i}`} className="p-2 text-slate-200"></div>
                  ))}
                  
                  {/* Days of Month */}
                  {[...Array(daysInMonth)].map((_, i) => {
                    const day = i + 1;
                    const dateStr = `${year}-${String(month+1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    const todayDate = new Date();
                    const isToday = day === todayDate.getDate() && month === todayDate.getMonth() && year === todayDate.getFullYear();
                    const dayOfWeek = new Date(year, month, day).getDay();
                    const isSunday = dayOfWeek === 0;
                    
                    // Find if there is an agenda for this day
                    const dayAgenda = agendas.find(a => a.event_date === dateStr);
                    
                    let bgClass = "hover:bg-slate-50 text-slate-700 cursor-pointer";
                    let indicatorColor = "";

                    if (isToday) bgClass = "bg-blue-900 text-white font-bold shadow-md hover:bg-blue-800";
                    else if (dayAgenda) {
                      const styles = getAgendaColorStyles(dayAgenda.color);
                      bgClass = `${styles.split(' indicator-')[0]} font-bold border`;
                      indicatorColor = styles.split(' indicator-')[1].replace('bg-', ''); // extract e.g. orange-500
                    }
                    else if (isSunday) bgClass = "text-red-500 hover:bg-red-50 font-medium";

                    return (
                      <div key={day} className={`p-2 rounded-xl transition-all ${bgClass} relative flex justify-center`} title={dayAgenda?.title}>
                        {day}
                        {dayAgenda && !isToday && <div className={`absolute bottom-1 w-1 h-1 rounded-full bg-${indicatorColor}`}></div>}
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 h-[350px] overflow-y-auto">
                <h3 className="font-bold text-slate-700 mb-4 sticky top-0 bg-slate-50 pb-2">Agenda Bulan Ini</h3>
                <div className="space-y-4">
                  {currentMonthAgendas.length === 0 ? (
                    <p className="text-sm text-slate-400">Tidak ada agenda di bulan ini.</p>
                  ) : (
                    currentMonthAgendas.map((agenda, i) => {
                      const dotColor = getAgendaColorStyles(agenda.color).split(' indicator-')[1].replace('bg-', '');
                      return (
                        <div key={i} className="flex items-start gap-3">
                          <div className={`w-2 h-2 rounded-full bg-${dotColor} mt-1.5 shrink-0`}></div>
                          <div>
                            <p className="text-sm font-bold text-slate-700">{new Date(agenda.event_date).getDate()} {monthNames[month]} {year}</p>
                            <p className="text-xs font-bold text-slate-800 mt-0.5">{agenda.title}</p>
                            {agenda.description && <p className="text-xs text-slate-500 mt-0.5">{agenda.description}</p>}
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
