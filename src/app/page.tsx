import Link from 'next/link';
import { getSession } from '@/lib/auth';
import { 
  Award, 
  Clock, 
  BookOpen, 
  Shield, 
  ArrowRight,
  Sparkles,
  Trophy
} from 'lucide-react';

export default async function HomePage() {
  const session = await getSession();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              CAT CPNS Indonesia
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/leaderboard"
              className="px-3.5 py-2 text-sm font-semibold rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4" /> Leaderboard
            </Link>
            {session ? (
              <Link
                href="/dashboard"
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition flex items-center gap-1.5 shadow-md shadow-blue-500/20"
              >
                Ke Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition shadow-md shadow-blue-500/20"
                >
                  Daftar Akun
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 pt-16 pb-24">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4" /> Standar Resmi CAT BKN 2026
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight md:leading-tight mb-6">
            Simulasi Tes SKD CPNS Realistis & Komprehensif
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed">
            Latih kesiapan mental dan kemampuan Anda dengan sistem ujian CAT persis seperti aslinya. Dilengkapi countdown waktu 100 menit, penilaian otomatis, kalkulasi passing grade, dan pembahasan lengkap.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={session ? "/dashboard" : "/login"}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 text-base transition"
            >
              Mulai Ujian Sekarang <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-semibold rounded-xl flex items-center justify-center gap-2 text-base transition"
            >
              Coba Akun Demo
            </Link>
          </div>
        </div>

        {/* Info Grid Standar CAT */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 border border-blue-500/20">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Simulasi Waktu Nyata</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Disediakan timer 100 menit untuk 110 butir soal, melatih manajemen waktu Anda agar tidak kehabisan detik berharga saat tes riil.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/20">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Passing Grade Otomatis</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Langsung evaluasi kelulusan per sub-tes: TWK (min. 65), TIU (min. 80), dan TKP (min. 166) dengan sistem pembobotan resmi BKN.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4 border border-purple-500/20">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Bebas Tes Berulang Kali</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Anda bebas mengulang simulasi tes tanpa batas untuk melihat perkembangan skor dari waktu ke waktu disertai pembahasan mendalam.
            </p>
          </div>
        </div>

        {/* Detail Pembagian Soal */}
        <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-900/40 border border-slate-800 rounded-3xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">Komposisi Soal SKD Resmi 2026</h2>
            <p className="text-slate-400 text-sm mt-1">Total 110 Soal Sesuai KepmenPANRB No. 674 Tahun 2026 &amp; PermenPANRB No. 18 Tahun 2026</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-blue-400">TWK</span>
                <span className="text-xs px-2.5 py-1 rounded bg-blue-500/10 text-blue-300">30 Soal</span>
              </div>
              <h4 className="font-semibold text-white text-base">Tes Wawasan Kebangsaan</h4>
              <p className="text-xs text-slate-400 mt-2">
                Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika), dan Bahasa Indonesia. Benar = 5, Salah = 0.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs text-slate-300">
                <span>Passing Grade:</span>
                <span className="font-bold text-emerald-400">65 Poin</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-teal-400">TIU</span>
                <span className="text-xs px-2.5 py-1 rounded bg-teal-500/10 text-teal-300">35 Soal</span>
              </div>
              <h4 className="font-semibold text-white text-base">Tes Intelegensia Umum</h4>
              <p className="text-xs text-slate-400 mt-2">
                Verbal (Silogisme, Penalaran Induktif, Analitis), Numerik (Berhitung, Deret Angka, Perbandingan Kuantitatif, Soal Cerita), dan Figural (Serial, Analogi, Penalaran Matriks). Benar = 5, Salah = 0.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs text-slate-300">
                <span>Passing Grade:</span>
                <span className="font-bold text-emerald-400">80 Poin</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-amber-400">TKP</span>
                <span className="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-300">45 Soal</span>
              </div>
              <h4 className="font-semibold text-white text-base">Tes Karakteristik Pribadi</h4>
              <p className="text-xs text-slate-400 mt-2">
                Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi TIK, Profesionalisme, dan Anti Radikalisme. Bobot nilai 1 s/d 5 (tidak menjawab = 0).
              </p>
              <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between text-xs text-slate-300">
                <span>Passing Grade:</span>
                <span className="font-bold text-emerald-400">166 Poin</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
        <p>© 2026 Platform Simulasi Mandiri CAT CPNS SKD. Dibuat untuk persiapan calon aparatur sipil negara.</p>
      </footer>
    </div>
  );
}
