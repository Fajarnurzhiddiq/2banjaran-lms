"use client";
import { useAuth } from '@/context/AuthContext';
import { useAlert } from '@/context/AlertContext';
import { LogOut, User } from 'lucide-react';

export default function Topbar() {
  const { user, logout } = useAuth();
  const { showConfirm } = useAlert();

  const handleLogout = async () => {
    const confirmed = await showConfirm(
      'Apakah Anda yakin ingin keluar dari sistem 2Banjaran.LMS?',
      'Konfirmasi Keluar',
      'Ya, Keluar'
    );
    if (confirmed) {
      logout();
    }
  };

  // Menentukan nama yang ditampilkan berdasarkan peran
  const displayName = user?.student?.name 
    || user?.teacher?.name 
    || user?.name 
    || user?.username 
    || 'User';

  return (
    <header className="h-16 bg-white border-b border-slate-200 fixed top-0 right-0 left-64 z-10 flex items-center justify-between px-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Selamat datang, {displayName}! 👋
        </h2>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3 bg-slate-50 px-4 py-1.5 rounded-full border border-slate-100">
          <div className="w-7 h-7 bg-orange-100 rounded-full flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-orange-500" />
          </div>
          <div className="text-sm">
            <p className="font-medium text-slate-700 capitalize pr-2">{user?.role || 'Guest'}</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          title="Keluar"
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
