'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Shield, 
  LogOut, 
  PlayCircle, 
  Clock, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  XCircle, 
  History,
  RotateCcw,
  Sparkles,
  Trophy,
  ArrowRight
} from 'lucide-react';
import type { LeaderboardEntry } from '@/lib/leaderboard';

interface ExamPackage {
  id: string;
  title: string;
  description: string;
  duration: number;
  _count: {
    questions: number;
  };
}

interface Attempt {
  id: string;
  startedAt: string;
  finishedAt: string | null;
  totalScore: number;
  scoreTWK: number;
  scoreTIU: number;
  scoreTKP: number;
  isPassed: boolean;
  status: string;
  package: {
    title: string;
  };
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; name: string; email: string } | null>(null);
  const [packages, setPackages] = useState<ExamPackage[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [topLeaders, setTopLeaders] = useState<LeaderboardEntry[]>([]);
  const [myRank, setMyRank] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [startingId, setStartingId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const authRes = await fetch('/api/auth/me');
      const authData = await authRes.json();
      if (!authData.authenticated) {
        router.push('/login');
        return;
      }
      setUser(authData.user);

      const [pkgRes, lbRes] = await Promise.all([
        fetch('/api/packages'),
        fetch('/api/leaderboard?limit=5'),
      ]);
      const pkgData = await pkgRes.json();
      setPackages(pkgData.packages || []);
      setAttempts(pkgData.attempts || []);

      if (lbRes.ok) {
        const lbData = await lbRes.json();
        setTopLeaders(lbData.leaderboard || []);
        setMyRank(lbData.currentUserRank?.entry?.rank ?? null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/me', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const handleStartExam = async (packageId: string) => {
    setStartingId(packageId);
    try {
      const res = await fetch('/api/exams/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageId }),
      });
      const data = await res.json();
      if (res.ok && data.attemptId) {
        router.push(`/exam/${data.attemptId}`);
      } else {
        alert(data.error || 'Gagal memulai simulasi');
        setStartingId(null);
      }
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan');
      setStartingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Memuat Dashboard CAT CPNS...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-base md:text-lg tracking-tight">
              Portal CAT CPNS
            </span>
          </Link>

          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/leaderboard"
              className="px-3.5 py-2 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-semibold transition flex items-center gap-1.5"
            >
              <Trophy className="w-4 h-4" />
              <span>Leaderboard</span>
              {myRank && (
                <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-black">
                  #{myRank}
                </span>
              )}
            </Link>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-white leading-none">{user?.name}</p>
              <p className="text-xs text-slate-400 mt-1">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
              title="Keluar"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-10">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/20 border border-blue-800/40 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-xs font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" /> Selamat Datang, Calon ASN
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">
              Siap Taklukkan Tes SKD CPNS 2026?
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              Anda bisa mengerjakan soal berkali-kali untuk melatih ketepatan dan kecepatan menjawab sesuai ambang batas (Passing Grade).
            </p>
          </div>
        </div>

        {/* Daftar Paket Ujian */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" /> Paket Simulasi Tersedia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                      KepmenPANRB No. 674/2026
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {pkg.duration} Menit
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{pkg.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {pkg.description}
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs mb-6">
                    <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                      30 TWK (PG: 65)
                    </span>
                    <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                      35 TIU (PG: 80)
                    </span>
                    <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300">
                      45 TKP (PG: 166)
                    </span>
                    <span className="px-2.5 py-1 rounded bg-blue-900/40 text-blue-300 font-semibold">
                      Total 110 Soal
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleStartExam(pkg.id)}
                  disabled={startingId === pkg.id}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition cursor-pointer"
                >
                  {startingId === pkg.id ? (
                    'Menyiapkan Ujian...'
                  ) : (
                    <>
                      <PlayCircle className="w-5 h-5" />
                      Mulai Simulasi CAT
                    </>
                  )}
                </button>
              </div>
            ))}

            {/* Widget Mini Top 5 Leaderboard */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-400" /> Top 5 Leaderboard SKD
                  </h3>
                  {myRank && (
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[11px] font-semibold">
                      Peringkat Anda: #{myRank}
                    </span>
                  )}
                </div>

                {topLeaders.length === 0 ? (
                  <p className="text-xs text-slate-400 py-6 text-center">
                    Belum ada peserta yang menyelesaikan simulasi. Jadilah peringkat pertama!
                  </p>
                ) : (
                  <div className="space-y-2.5 mb-5">
                    {topLeaders.map((item) => (
                      <div
                        key={item.userId}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs ${
                          item.isCurrentUser
                            ? 'bg-blue-600/15 border-blue-500/40'
                            : 'bg-slate-950/60 border-slate-800/90'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-6 h-6 rounded-md flex items-center justify-center font-black text-[11px] shrink-0 ${
                              item.rank === 1
                                ? 'bg-amber-400 text-slate-950'
                                : item.rank === 2
                                ? 'bg-slate-300 text-slate-950'
                                : item.rank === 3
                                ? 'bg-orange-400 text-slate-950'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {item.rank}
                          </span>
                          <span className="font-semibold text-white truncate">{item.name}</span>
                          {item.isCurrentUser && (
                            <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold shrink-0">
                              Anda
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-2">
                          <span className="font-extrabold text-amber-300 text-sm">
                            {item.totalScore}
                          </span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                              item.isPassed
                                ? 'bg-emerald-500/15 text-emerald-400'
                                : 'bg-rose-500/15 text-rose-400'
                            }`}
                          >
                            {item.isPassed ? 'PG' : 'Non-PG'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/leaderboard"
                className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold rounded-xl flex items-center justify-center gap-1.5 text-sm border border-slate-700 transition"
              >
                Lihat Peringkat Lengkap <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Riwayat Pengerjaan */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-400" /> Riwayat Hasil Tes Anda
            </h2>
            <span className="text-xs text-slate-400">Total: {attempts.length} Kali Ujian</span>
          </div>

          {attempts.length === 0 ? (
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 text-center text-slate-400">
              <p className="text-sm">Belum ada riwayat tes. Klik tombol "Mulai Simulasi CAT" di atas untuk mencoba pengerjaan pertama kali!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {attempts.map((att) => {
                const isFinished = att.status === 'COMPLETED';
                const dateStr = new Date(att.startedAt).toLocaleString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <div
                    key={att.id}
                    className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-slate-700 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-semibold text-white text-base">
                          {att.package.title}
                        </span>
                        {isFinished ? (
                          att.isPassed ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> MEMENUHI PG
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" /> BELUM PG
                            </span>
                          )
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold">
                            Sedang Berlangsung
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">{dateStr}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                      {isFinished ? (
                        <div className="flex items-center gap-3 text-xs">
                          <div className="text-center px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
                            <span className="text-slate-400 block">TWK</span>
                            <span className="font-bold text-white">{att.scoreTWK}</span>
                          </div>
                          <div className="text-center px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
                            <span className="text-slate-400 block">TIU</span>
                            <span className="font-bold text-white">{att.scoreTIU}</span>
                          </div>
                          <div className="text-center px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700">
                            <span className="text-slate-400 block">TKP</span>
                            <span className="font-bold text-white">{att.scoreTKP}</span>
                          </div>
                          <div className="text-center px-3 py-1.5 rounded-lg bg-blue-600/20 border border-blue-500/30">
                            <span className="text-blue-300 block">Total</span>
                            <span className="font-bold text-blue-400 text-sm">{att.totalScore}</span>
                          </div>
                        </div>
                      ) : null}

                      <Link
                        href={isFinished ? `/exam/${att.id}/result` : `/exam/${att.id}`}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                          isFinished
                            ? 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                            : 'bg-amber-600 hover:bg-amber-500 text-white'
                        }`}
                      >
                        {isFinished ? 'Lihat Hasil & Pembahasan' : 'Lanjutkan Ujian'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

