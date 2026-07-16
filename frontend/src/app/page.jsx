import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl text-center">
        <Image 
          src="/logosd.png" 
          alt="2Banjaran.LMS Logo" 
          width={128} 
          height={128} 
          priority 
          className="mx-auto mb-8 object-contain" 
        />
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 tracking-tight">
          Selamat Datang di <br/>
          <span className="text-blue-900">2Banjaran.LMS</span>
        </h1>
        <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto">
          Platform pembelajaran digital terpadu untuk mempermudah manajemen administrasi sekolah, 
          proses penilaian guru, dan pantauan rapor siswa.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/login" 
            className="flex items-center justify-center px-8 py-4 bg-blue-900 text-white rounded-2xl font-medium hover:bg-blue-800 transition-all hover:shadow-lg hover:shadow-blue-900/20 w-full sm:w-auto"
          >
            Masuk ke Dashboard
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
