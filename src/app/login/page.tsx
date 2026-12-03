'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { name: 'Ajiz', email: 'ajiz@cpns.id' },
  { name: 'Ridwan', email: 'ridwan@cpns.id' },
  { name: 'Diga', email: 'diga@cpns.id' },
  { name: 'Nabil', email: 'nabil@cpns.id' },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('ajiz@cpns.id');
  const [password, setPassword] = useState('cpns2026');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal masuk akun');
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl shadow-2xl text-white">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-600/30 text-blue-400 mb-3 border border-blue-400/30">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Simulasi CAT CPNS</h1>
          <p className="text-sm text-slate-300 mt-1">
            Masuk ke akun peserta untuk mulai latihan tes SKD
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/20 border border-red-500/40 rounded-lg text-red-200 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Email Peserta
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg bg-slate-800/80 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="••••••••"
            />
          </div>

          <div className="bg-blue-950/60 p-3.5 rounded-xl border border-blue-800/80 text-xs text-blue-200 space-y-2">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-blue-300">💡 Pilih Akun Demo (Password: cpns2026):</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => {
                const isActive = email.toLowerCase() === acc.email;
                return (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword('cpns2026');
                    }}
                    className={`px-2.5 py-2 rounded-lg border text-left transition cursor-pointer ${
                      isActive
                        ? 'bg-blue-600/30 border-blue-400 text-white'
                        : 'bg-slate-900/70 border-slate-700 text-slate-300 hover:border-blue-500/60'
                    }`}
                  >
                    <span className="font-bold block text-xs">{acc.name}</span>
                    <span className="font-mono text-[10px] text-slate-300 block truncate">
                      {acc.email}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 transition cursor-pointer"
          >
            {loading ? (
              'Sedang Memproses...'
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Masuk Ujian CAT
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-300">
          Belum punya akun?{' '}
          <Link
            href="/register"
            className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-1"
          >
            Daftar Sekarang <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

