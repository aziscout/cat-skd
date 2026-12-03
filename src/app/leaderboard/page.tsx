'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Trophy,
  Medal,
  Award,
  Shield,
  ArrowLeft,
  Users,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Search,
  Clock,
  Info,
  Sparkles,
  PlayCircle,
} from 'lucide-react';
import type { LeaderboardEntry } from '@/lib/leaderboard';

interface PackageItem {
  id: string;
  title: string;
  duration: number;
}

interface LeaderboardResponse {
  packages: PackageItem[];
  activePackage: PackageItem | null;
  filter: 'all' | 'passed';
  leaderboard: LeaderboardEntry[];
  totalFiltered: number;
  currentUserRank: {
    entry: LeaderboardEntry;
    pointsToNextRank: number | null;
    pointsToTop3: number | null;
  } | null;
  stats: {
    totalParticipants: number;
    passedCount: number;
    passRate: number;
    averageScore: number;
    highestScore: number;
  };
  authenticated: boolean;
}

function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '-';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, '0')}d`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function LeaderboardPage() {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'passed'>('all');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchLeaderboard();
  }, [filter, selectedPackageId]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('filter', filter);
      params.set('limit', '100');
      if (selectedPackageId) params.set('packageId', selectedPackageId);

      const res = await fetch(`/api/leaderboard?${params.toString()}`);
      if (res.ok) {
        const json: LeaderboardResponse = await res.json();
        setData(json);
        if (!selectedPackageId && json.activePackage?.id) {
          setSelectedPackageId(json.activePackage.id);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredRows = useMemo(() => {
    if (!data) return [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data.leaderboard;
    return data.leaderboard.filter((row) => row.name.toLowerCase().includes(q));
  }, [data, searchQuery]);

  const topThree = useMemo(() => {
    if (!data) return [];
    return data.leaderboard.slice(0, 3);
  }, [data]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/70 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={data?.authenticated ? '/dashboard' : '/'} className="flex items-center gap-2">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-bold text-base md:text-lg tracking-tight">
              Portal CAT CPNS
            </span>
          </Link>

          <div className="flex items-center gap-3">
            {data?.authenticated ? (
              <Link
                href="/dashboard"
                className="px-4 py-2 text-xs md:text-sm font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/"
                  className="px-3 py-2 text-xs md:text-sm text-slate-300 hover:text-white transition"
                >
                  Beranda
                </Link>
                <Link
                  href="/login"
                  className="px-4 py-2 text-xs md:text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition"
                >
                  Masuk / Ikut Tes
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-amber-950/35 via-slate-900 to-blue-950/40 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Trophy className="w-3.5 h-3.5" /> Peringkat Nasional Simulasi SKD 2026
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
              Leaderboard CAT SKD CPNS
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Pemeringkatan skor terbaik setiap peserta berdasarkan standar resmi{' '}
              <span className="text-white font-semibold">PermenPANRB No. 18 Tahun 2026 Pasal 28</span>:
              status lulus Passing Grade terlebih dahulu, kemudian Total Nilai tertinggi, dengan urutan
              tie-breaker <span className="text-amber-300 font-semibold">TKP → TIU → TWK</span>.
            </p>
          </div>

          {data && data.packages.length > 1 && (
            <div className="w-full md:w-auto">
              <label className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                Paket Ujian
              </label>
              <select
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(e.target.value)}
                className="w-full md:w-72 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
              >
                {data.packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </section>

        {/* Statistik Ringkas */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <Users className="w-4 h-4 text-blue-400" /> Total Peserta
            </div>
            <p className="text-2xl font-extrabold text-white">
              {data?.stats.totalParticipants ?? 0}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Peserta menyelesaikan tes</p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Lulus Passing Grade
            </div>
            <p className="text-2xl font-extrabold text-emerald-400">
              {data?.stats.passedCount ?? 0}{' '}
              <span className="text-sm font-semibold text-slate-400">
                ({data?.stats.passRate ?? 0}%)
              </span>
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">TWK ≥ 65 • TIU ≥ 80 • TKP ≥ 166</p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <TrendingUp className="w-4 h-4 text-teal-400" /> Rata-Rata Skor
            </div>
            <p className="text-2xl font-extrabold text-white">
              {data?.stats.averageScore ?? 0}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Dari skor maksimal 550</p>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
              <Award className="w-4 h-4 text-amber-400" /> Skor Tertinggi
            </div>
            <p className="text-2xl font-extrabold text-amber-300">
              {data?.stats.highestScore ?? 0}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">Peringkat #1 saat ini</p>
          </div>
        </section>

        {/* Banner Posisi User Login */}
        {data?.authenticated && data.currentUserRank && (
          <section className="bg-gradient-to-r from-blue-950/70 via-indigo-950/50 to-slate-900 border border-blue-500/40 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex flex-col items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
                <span className="text-[10px] uppercase tracking-wider opacity-80">Rank</span>
                <span className="text-xl font-black leading-none">
                  #{data.currentUserRank.entry.rank}
                </span>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-white text-base">
                    {data.currentUserRank.entry.name}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[11px] font-semibold border border-blue-500/30">
                    Posisi Anda
                  </span>
                  {data.currentUserRank.entry.isPassed ? (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                      LULUS PG
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[11px] font-semibold">
                      BELUM PG
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Skor Terbaik:{' '}
                  <strong className="text-white">{data.currentUserRank.entry.totalScore}</strong>{' '}
                  (TWK {data.currentUserRank.entry.scoreTWK} • TIU{' '}
                  {data.currentUserRank.entry.scoreTIU} • TKP {data.currentUserRank.entry.scoreTKP})
                  • {data.currentUserRank.entry.attemptCount}x percobaan
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              {data.currentUserRank.pointsToNextRank !== null && (
                <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300">
                  Selisih ke Rank #{data.currentUserRank.entry.rank - 1}:{' '}
                  <strong className="text-amber-300">
                    {data.currentUserRank.pointsToNextRank} poin
                  </strong>
                </div>
              )}
              {data.currentUserRank.pointsToTop3 !== null && (
                <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300">
                  Menuju Top 3:{' '}
                  <strong className="text-blue-300">
                    +{data.currentUserRank.pointsToTop3} poin
                  </strong>
                </div>
              )}
              <Link
                href="/dashboard"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition flex items-center gap-1.5"
              >
                <PlayCircle className="w-4 h-4" /> Tingkatkan Skor
              </Link>
            </div>
          </section>
        )}

        {data?.authenticated && !data.currentUserRank && !loading && (
          <section className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-blue-400 shrink-0" />
              <p className="text-sm text-slate-300">
                Anda belum memiliki riwayat ujian selesai pada paket ini. Selesaikan 1 simulasi CAT
                untuk masuk ke papan peringkat!
              </p>
            </div>
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition shrink-0"
            >
              Mulai Simulasi Sekarang
            </Link>
          </section>
        )}

        {/* Podium Top 3 */}
        {!loading && topThree.length > 0 && !searchQuery.trim() && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Medal className="w-5 h-5 text-amber-400" /> Podium 3 Besar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
              {[topThree[1], topThree[0], topThree[2]].map((entry, visualIdx) => {
                if (!entry) return <div key={visualIdx} className="hidden md:block" />;
                const isFirst = entry.rank === 1;
                const isSecond = entry.rank === 2;

                const cardTheme = isFirst
                  ? 'bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-900 border-amber-400/50 md:-mt-4 shadow-xl shadow-amber-500/10'
                  : isSecond
                  ? 'bg-gradient-to-b from-slate-400/15 via-slate-900 to-slate-900 border-slate-500/50'
                  : 'bg-gradient-to-b from-orange-700/20 via-slate-900 to-slate-900 border-orange-500/40';

                const badgeTheme = isFirst
                  ? 'bg-amber-400 text-slate-950'
                  : isSecond
                  ? 'bg-slate-300 text-slate-950'
                  : 'bg-orange-400 text-slate-950';

                return (
                  <div
                    key={entry.userId}
                    className={`rounded-2xl border p-6 text-center relative transition ${cardTheme} ${
                      entry.isCurrentUser ? 'ring-2 ring-blue-400' : ''
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center font-black text-base shadow-md ${badgeTheme}`}
                    >
                      #{entry.rank}
                    </div>

                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <h3 className="font-bold text-white text-base truncate max-w-[200px]">
                        {entry.name}
                      </h3>
                      {entry.isCurrentUser && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold">
                          Anda
                        </span>
                      )}
                    </div>

                    <div className="my-3">
                      <span
                        className={`text-4xl font-black ${
                          isFirst ? 'text-amber-300' : 'text-white'
                        }`}
                      >
                        {entry.totalScore}
                      </span>
                      <span className="text-xs text-slate-400 block mt-0.5">Total Skor SKD</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-xs my-4">
                      <div className="bg-slate-950/70 rounded-lg p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">TWK</span>
                        <span
                          className={`font-bold ${
                            entry.passedTWK ? 'text-blue-300' : 'text-rose-400'
                          }`}
                        >
                          {entry.scoreTWK}
                        </span>
                      </div>
                      <div className="bg-slate-950/70 rounded-lg p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">TIU</span>
                        <span
                          className={`font-bold ${
                            entry.passedTIU ? 'text-teal-300' : 'text-rose-400'
                          }`}
                        >
                          {entry.scoreTIU}
                        </span>
                      </div>
                      <div className="bg-slate-950/70 rounded-lg p-2 border border-slate-800">
                        <span className="text-[10px] text-slate-400 block">TKP</span>
                        <span
                          className={`font-bold ${
                            entry.passedTKP ? 'text-amber-300' : 'text-rose-400'
                          }`}
                        >
                          {entry.scoreTKP}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-slate-800">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {formatDuration(entry.durationSeconds)}
                      </span>
                      {entry.isPassed ? (
                        <span className="text-emerald-400 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Lulus PG
                        </span>
                      ) : (
                        <span className="text-rose-400 font-semibold flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> Belum PG
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Tabel Peringkat Lengkap */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800 w-fit">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filter === 'all'
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Semua Peserta ({data?.stats.totalParticipants ?? 0})
              </button>
              <button
                onClick={() => setFilter('passed')}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  filter === 'passed'
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Hanya Lulus PG ({data?.stats.passedCount ?? 0})
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama peserta..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {loading ? (
            <div className="p-12 flex flex-col items-center gap-3 text-slate-400">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs">Memuat papan peringkat...</p>
            </div>
          ) : filteredRows.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              Belum ada data peserta yang sesuai dengan filter saat ini.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                    <th className="py-3.5 px-4">Rank</th>
                    <th className="py-3.5 px-4">Peserta</th>
                    <th className="py-3.5 px-3 text-center">TWK</th>
                    <th className="py-3.5 px-3 text-center">TIU</th>
                    <th className="py-3.5 px-3 text-center">TKP</th>
                    <th className="py-3.5 px-4 text-center">Total</th>
                    <th className="py-3.5 px-4 text-center">Status PG</th>
                    <th className="py-3.5 px-4 text-right">Durasi</th>
                    <th className="py-3.5 px-4 text-right hidden md:table-cell">Tanggal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-sm">
                  {filteredRows.map((row) => (
                    <tr
                      key={row.userId}
                      className={`transition ${
                        row.isCurrentUser
                          ? 'bg-blue-600/15 hover:bg-blue-600/20'
                          : 'hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-3.5 px-4 font-bold">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-xs font-extrabold ${
                            row.rank === 1
                              ? 'bg-amber-400 text-slate-950'
                              : row.rank === 2
                              ? 'bg-slate-300 text-slate-950'
                              : row.rank === 3
                              ? 'bg-orange-400 text-slate-950'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{row.name}</span>
                          {row.isCurrentUser && (
                            <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold">
                              Anda
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-500">
                          {row.attemptCount}x percobaan
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-xs">
                        <span className={row.passedTWK ? 'text-slate-200' : 'text-rose-400 font-bold'}>
                          {row.scoreTWK}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-xs">
                        <span className={row.passedTIU ? 'text-slate-200' : 'text-rose-400 font-bold'}>
                          {row.scoreTIU}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-xs">
                        <span className={row.passedTKP ? 'text-slate-200' : 'text-rose-400 font-bold'}>
                          {row.scoreTKP}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="font-extrabold text-base text-white">{row.totalScore}</span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {row.isPassed ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[11px] font-semibold">
                            <CheckCircle2 className="w-3 h-3" /> Lulus PG
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/30 text-[11px] font-semibold">
                            <XCircle className="w-3 h-3" /> Belum PG
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-300">
                        {formatDuration(row.durationSeconds)}
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs text-slate-400 hidden md:table-cell">
                        {formatDate(row.finishedAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer Info Tie-Breaker */}
          <div className="p-4 bg-slate-950/60 border-t border-slate-800 flex items-start gap-2.5 text-xs text-slate-400">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-slate-200">Aturan Pemeringkatan (PermenPANRB No. 18 Tahun 2026 Pasal 28):</strong>{' '}
              Peserta yang memenuhi seluruh Nilai Ambang Batas (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166) ditempatkan
              di peringkat teratas. Apabila terdapat total nilai yang sama, penentuan peringkat secara
              berurutan didasarkan pada nilai <strong>TKP tertinggi → TIU tertinggi → TWK tertinggi</strong>,
              lalu durasi pengerjaan tercepat.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
