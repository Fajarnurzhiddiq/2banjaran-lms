"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  // Splash Screen States
  const [showSplash, setShowSplash] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulasi loading bar dari 0 hingga 100%
    const duration = 2000; // 2 detik
    const interval = 30; // update setiap 30ms
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      // Tunggu sejenak setelah 100% lalu mulai fade out
      setTimeout(() => setFadeOut(true), 400);
      // Hapus splash screen sepenuhnya setelah animasi fade out selesai
      setTimeout(() => setShowSplash(false), 900);
    }
  }, [progress]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await login(email, password);
    if (!res.success) {
      setError(res.message);
      setLoading(false);
    }
  };

  return (
    <>
      {/* LOADING / SPLASH SCREEN */}
      {showSplash && (
        <div
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-500 ease-in-out ${fadeOut ? "opacity-0" : "opacity-100"}`}
        >
          <div className="flex flex-col items-center animate-fade-in-up">
            <Image
              src="/logosd.png"
              alt="2Banjaran.LMS Logo"
              width={128}
              height={128}
              priority
              className="mb-6 object-contain drop-shadow-md animate-pulse"
            />
            <h1 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
              2Banjaran<span className="text-blue-900">.LMS</span>
            </h1>
            <p className="text-slate-500 font-medium mb-10 text-sm tracking-widest uppercase">
              Sistem Informasi Akademik
            </p>

            {/* Loading Bar Container */}
            <div className="w-64 h-2 bg-slate-100 rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-blue-900 rounded-full transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Loading Text */}
            <div className="mt-3 text-slate-400 font-bold text-sm">
              {Math.floor(progress)}%
            </div>
          </div>
        </div>
      )}

      {/* LOGIN PAGE */}
      <div
        className={`min-h-screen flex items-center justify-center bg-slate-50 px-4 transition-opacity duration-700 ${showSplash && !fadeOut ? "opacity-0 hidden" : "opacity-100"}`}
      >
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
          <div className="flex flex-col items-center mb-8">
            <Image
              src="/logosd.png"
              alt="2Banjaran.LMS Logo"
              width={96}
              height={96}
              priority
              className="mb-4 object-contain"
            />
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              2Banjaran.LMS
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Masuk ke sistem akademik
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-500 p-3 rounded-xl text-sm mb-6 text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Username / Email
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition-all text-sm"
                placeholder="Masukkan username atau email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Kata Sandi
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition-all text-sm"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-900 text-white font-medium py-3 rounded-xl hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-900/20 transition-all disabled:opacity-70 mt-2"
            >
              {loading ? "Memproses..." : "Masuk Sekarang"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
