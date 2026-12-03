# Simulasi CAT SKD CPNS 2026 + Leaderboard

Aplikasi simulasi Computer Assisted Test (CAT) Seleksi Kompetensi Dasar (SKD) CPNS berbasis Next.js, Prisma, dan PostgreSQL sesuai **PermenPANRB No. 18 Tahun 2026** dan **KepmenPANRB No. 674 Tahun 2026**.

## Fitur Utama
- **110 Soal SKD 2026**: 30 TWK, 35 TIU (termasuk Penalaran Induktif & 9 soal Figural SVG: Serial, Analogi, Penalaran Matriks), dan 45 TKP studi kasus unik.
- **Timer 100 Menit & Passing Grade Otomatis**: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.
- **Leaderboard Peringkat Nasional (`/leaderboard`)**: Urutan & tie-breaker resmi `Lulus PG → Total → TKP → TIU → TWK → Durasi tercepat`.

## Cara Deploy ke Vercel + PostgreSQL Gratis (Main Bareng Teman)

### 1. Siapkan Database PostgreSQL di Supabase (Gratis)
1. Buat project baru di [Supabase](https://supabase.com) (disarankan password DB hanya huruf & angka agar tidak perlu URL-encoding).
2. Klik tombol **Connect** di bagian atas dashboard Supabase, lalu ambil **2 URL Pooler** berikut *(jangan gunakan Direct Connection karena IPv6-only di free tier)*:
   - **Transaction Pooler (port `6543`)** → untuk `DATABASE_URL`, tambahkan `?pgbouncer=true` di akhir URL.
   - **Session Pooler (port `5432`)** → untuk `DIRECT_URL` (dipakai `prisma db push`).

### 2. Push Proyek ke GitHub & Import ke Vercel
1. Push repository ini ke GitHub.
2. Buka [Vercel](https://vercel.com/new) → pilih repository Anda.
3. Tambahkan **Environment Variables** berikut di pengaturan proyek Vercel:
   - `DATABASE_URL` = URL **Transaction Pooler** Supabase (`...:6543/postgres?pgbouncer=true`)
   - `DIRECT_URL` = URL **Session Pooler** Supabase (`...:5432/postgres`)
   - `JWT_SECRET` = string acak panjang (misalnya 32+ karakter)
   - `SEED_DEMO_LEADERBOARD` = `false` *(agar leaderboard produksi murni berisi Anda dan teman-teman; hapus/set `true` jika ingin 10 peserta demo ikut tampil)*
4. Klik **Deploy**.

Script `vercel-build` di `package.json` otomatis menjalankan:
```bash
prisma generate && prisma db push && tsx prisma/seed.ts && next build
```
Sehingga tabel PostgreSQL dan seluruh 110 soal SKD 2026 otomatis terbuat saat deploy pertama kali!

### 3. Main Bareng Teman
- Bagikan URL Vercel Anda ke teman-teman.
- Masing-masing klik **Daftar Akun**, kerjakan simulasi CAT SKD, lalu bandingkan peringkat secara langsung di halaman **`/leaderboard`**.

## Menjalankan Secara Lokal
1. Salin `.env.example` menjadi `.env` dan isi `DATABASE_URL` PostgreSQL Anda.
2. Jalankan:
   ```bash
   npm install
   npm run db:setup
   npm run dev
   ```
