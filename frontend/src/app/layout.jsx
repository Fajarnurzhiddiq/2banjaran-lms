import { Montserrat, Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { AlertProvider } from '@/context/AlertContext';

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  title: '2Banjaran.LMS',
  description: 'Sistem Informasi Pembelajaran SD Terpadu',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${montserrat.variable} ${inter.variable} bg-slate-50 text-slate-800 antialiased`}>
        <AuthProvider>
          <AlertProvider>
            {children}
          </AlertProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
