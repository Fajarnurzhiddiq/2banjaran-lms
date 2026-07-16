"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  GraduationCap, 
  CalendarDays,
  Settings,
  FileText,
  CheckSquare,
  MapPin
} from 'lucide-react';
import Image from 'next/image';

const roleMenus = {
  admin: [
    { name: 'Dashboard Admin', path: '/admin', icon: LayoutDashboard },
    { name: 'Data Siswa', path: '/admin/siswa', icon: Users },
    { name: 'Data Guru', path: '/admin/guru', icon: GraduationCap },
    { name: 'Data Kelas', path: '/admin/kelas', icon: BookOpen },
    { name: 'Mata Pelajaran', path: '/admin/mapel', icon: BookOpen },
    { name: 'Jadwal', path: '/admin/jadwal', icon: CalendarDays },
    { name: 'Jadwal Ujian', path: '/admin/jadwal-ujian', icon: FileText },
    { name: 'Presensi', path: '/admin/presensi', icon: CheckSquare },
  ],
  guru: [
    { name: 'Dashboard Guru', path: '/guru', icon: LayoutDashboard },
    { name: 'Jadwal Mengajar', path: '/guru/jadwal', icon: CalendarDays },
    { name: 'Jadwal Ujian', path: '/guru/jadwal-ujian', icon: FileText },
    { name: 'Presensi', path: '/guru/presensi', icon: CheckSquare },
    { name: 'Input Nilai', path: '/guru/nilai', icon: BookOpen },
    { name: 'Materi & Tugas', path: '/guru/materi', icon: FileText },
  ],
  siswa: [
    { name: 'Dashboard Siswa', path: '/siswa', icon: LayoutDashboard },
    { name: 'Jadwal Pelajaran', path: '/siswa/jadwal', icon: CalendarDays },
    { name: 'Jadwal Ujian', path: '/siswa/jadwal-ujian', icon: FileText },
    { name: 'Presensi', path: '/siswa/presensi', icon: CheckSquare },
    { name: 'Materi & Tugas', path: '/siswa/materi', icon: FileText },
    { name: 'Rapor Saya', path: '/siswa/rapor', icon: BookOpen },
  ],
  kepsek: [
    { name: 'Dashboard Kepsek', path: '/kepsek', icon: LayoutDashboard },
    { name: 'Laporan Nilai', path: '/kepsek/laporan', icon: BookOpen },
  ]
};

export default function Sidebar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const role = user?.role || 'siswa';
  const menus = roleMenus[role] || [];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen fixed left-0 top-0 flex flex-col z-20">
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <Image src="/logosd.png" alt="2Banjaran.LMS" width={32} height={32} className="mr-3 object-contain" priority />
        <span className="font-bold text-slate-800 text-lg tracking-tight">2Banjaran.LMS</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5">
        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu Utama</p>
        {menus.map((menu, idx) => {
          const Icon = menu.icon;
          const isActive = pathname === menu.path;
          return (
            <Link 
              key={idx} 
              href={menu.path}
              className={`flex items-center px-4 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-blue-50 text-blue-900 font-medium' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-900' : 'text-slate-400'}`} />
              <span className="text-sm">{menu.name}</span>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
