# Panduan Deploy CAT SKD CPNS 2026 ke Vercel (Hobby) + Supabase (Free)

Panduan langkah demi langkah untuk men-deploy aplikasi **CAT SKD CPNS 2026 + Leaderboard** agar bisa dimainkan bersama (**Ajiz, Ridwan, Diga, Nabil** dan teman lainnya) secara online dan gratis.

---

## Ringkasan Arsitektur
- **Hosting Aplikasi**: Vercel (Hobby / Gratis)
- **Database**: Supabase PostgreSQL (Free Tier)
- **Otomatisasi Build**: Script `vercel-build` di `package.json` akan otomatis menjalankan:
  1. Validasi format `.env` & URL Supabase (`scripts/validate-env.ts`)
  2. `prisma generate`
  3. `prisma db push` (membuat semua tabel & index di Supabase)
  4. `tsx prisma/seed.ts` (mengisi 110 soal SKD 2026 & 4 akun demo: Ajiz, Ridwan, Diga, Nabil)
  5. `next build`

---

## Tahap 1 — Buat Database PostgreSQL di Supabase

1. Buka [https://supabase.com](https://supabase.com) lalu login (bisa pakai akun GitHub).
2. Klik **New Project**:
   - **Name**: `cat-skd-2026` (bebas)
   - **Database Password**: buat password **huruf & angka saja** (contoh: `CatSkd2026Aman99`).  
     > **Penting:** Hindari simbol seperti `@`, `#`, `%`, `/`, `?` agar tidak perlu URL-encoding di connection string. Simpan password ini!
   - **Region**: pilih **Southeast Asia (Singapore)** agar cepat diakses dari Indonesia.
3. Klik **Create new project** dan tunggu ±1–2 menit sampai status proyek aktif.
4. Setelah aktif, klik tombol **Connect** di bagian atas dashboard Supabase, lalu pilih tab **Connection String** / **ORMs (Prisma)** dan salin **2 URL Pooler** berikut:

   > **PERINGATAN:** JANGAN pakai *Direct connection* (`db.<project>.supabase.co:5432`) karena IPv6-only di Supabase Free Tier dan akan gagal diakses dari Vercel.

   - **URL 1 — Transaction Pooler (Port `6543`)** → untuk `DATABASE_URL`  
     Ganti `[YOUR-PASSWORD]` dengan password database Anda, lalu **tambahkan `?pgbouncer=true`** di ujungnya:
     ```text
     postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true
     ```
   - **URL 2 — Session Pooler (Port `5432`)** → untuk `DIRECT_URL`  
     Ganti `[YOUR-PASSWORD]` dengan password database Anda (tanpa `?pgbouncer=true`):
     ```text
     postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
     ```

---

## Tahap 2 — Cek Format ENV Lokal (Opsional, Direkomendasikan)

Jika ingin memastikan URL Supabase Anda sudah 100% benar sebelum deploy:

1. Buka file `.env` di proyek lokal, lalu isi dengan format seperti `.env.example`:
   ```env
   DATABASE_URL="postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://postgres.<PROJECT_REF>:<PASSWORD>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres"
   JWT_SECRET="cat-skd-2026-secret-acak-minimal-32-karakter-aman"
   ```
2. Jalankan perintah validasi di terminal:
   ```powershell
   npm run env:check
   ```
   Pastikan muncul pesan:
   ```text
   ✅ Semua konfigurasi DATABASE_URL, DIRECT_URL, dan JWT_SECRET valid!
   ```

---

## Tahap 3 — Bersihkan File SQLite Lama & Push ke GitHub

Agar file database lokal (`prisma/dev.db`) tidak ikut terunggah ke GitHub, jalankan perintah berikut di PowerShell (di folder `c:\laragon\www\cat-skd`):

```powershell
# 1. Hapus pelacakan file SQLite lama dari git (file lokal tetap aman)
git rm --cached prisma/dev.db

# 2. Cek file yang berubah (pastikan .env TIDAK masuk daftar)
git status

# 3. Commit semua perubahan
git add .
git commit -m "Update 110 soal SKD 2026, leaderboard, 4 akun demo, dan konfigurasi Vercel + Supabase"

# 4. Push ke GitHub (branch saat ini: rafli)
git push origin rafli
```

> **Catatan Branch:** Jika di Vercel Anda ingin men-deploy branch `main`, merge dulu `rafli` ke `main` di GitHub (melalui Pull Request) atau langsung pilih branch `rafli` saat setup proyek di Vercel.

---

## Tahap 4 — Deploy di Vercel (Hobby / Gratis)

1. Buka [https://vercel.com/new](https://vercel.com/new) dan login menggunakan akun **GitHub**.
2. Cari repository **`aziscout/cat-skd`** lalu klik **Import**.
3. Pada bagian **Configure Project**:
   - **Framework Preset**: `Next.js` (otomatis terdeteksi)
   - **Root Directory**: `./` (biarkan default)
   - **Build Command**: biarkan default (Vercel otomatis menjalankan script `vercel-build` dari `package.json`).
   - *(Jika kode ada di branch `rafli` dan bukan `main`)*: setelah proyek dibuat, Anda bisa atur Production Branch ke `rafli` di **Settings → Git → Production Branch**, lalu klik **Redeploy**.
4. Buka bagian **Environment Variables**, lalu tambahkan 3 variabel berikut (centang **Production**, **Preview**, dan **Development**):

| Name | Value | Keterangan |
|---|---|---|
| `DATABASE_URL` | `postgresql://postgres.<REF>:<PASS>@aws-0-....pooler.supabase.com:6543/postgres?pgbouncer=true` | Supabase **Transaction Pooler** (port `6543` + `?pgbouncer=true`) |
| `DIRECT_URL` | `postgresql://postgres.<REF>:<PASS>@aws-0-....pooler.supabase.com:5432/postgres` | Supabase **Session Pooler** (port `5432`) |
| `JWT_SECRET` | *(isi string acak minimal 32 karakter)* | Rahasia sesi login/register |

> **Cara cepat membuat `JWT_SECRET` acak di PowerShell:**
> ```powershell
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

5. Klik tombol **Deploy** dan tunggu ±2–3 menit.
6. Pantau **Build Logs** — pastikan urutan berikut berjalan hijau:
   - `✅ Semua konfigurasi DATABASE_URL, DIRECT_URL, dan JWT_SECRET valid!`
   - `✔ Generated Prisma Client`
   - `Your database is now in sync with your Prisma schema.`
   - `Akun demo siap: Ajiz, Ridwan, Diga, Nabil` + `Menyimpan 110 soal ke database...`
   - `✓ Compiled successfully`

---

## Tahap 5 — Uji Coba Live & Mulai Main Bareng!

Setelah deploy selesai, Vercel akan memberikan URL live (misalnya `https://cat-skd.vercel.app`).

### Akun Demo Siap Pakai (1-Klik di Halaman `/login`)
| Nama | Email | Password |
|---|---|---|
| **Ajiz** | `ajiz@cpns.id` | `cpns2026` |
| **Ridwan** | `ridwan@cpns.id` | `cpns2026` |
| **Diga** | `diga@cpns.id` | `cpns2026` |
| **Nabil** | `nabil@cpns.id` | `cpns2026` |

*(Teman lain juga bisa membuat akun sendiri lewat tombol **Daftar Akun** di `/register`.)*

### Checklist Uji Cepat Setelah Live
- [ ] Buka URL Vercel di HP dan laptop.
- [ ] Login sebagai salah satu akun di `/login`, pastikan masuk ke `/dashboard` dan tetap login saat halaman di-refresh (`F5`).
- [ ] Klik **Mulai Simulasi CAT**, pastikan soal TIU Figural (No. 57–65) menampilkan gambar SVG dengan jelas.
- [ ] Selesaikan simulasi, pastikan skor TWK/TIU/TKP & Passing Grade muncul cepat (< 2 detik).
- [ ] Buka `/leaderboard`, pastikan nama dan peringkat muncul sesuai aturan **PermenPANRB No. 18 Tahun 2026** (`Lulus PG → Total → TKP → TIU → TWK`).

---

## Troubleshooting (Solusi Cepat Jika Terjadi Error)

| Masalah / Error | Penyebab | Solusi |
|---|---|---|
| `terdeteksi karakter "@" / "#" / "/" di dalam password` | Password DB Supabase mengandung simbol yang belum di-URL-encode | Reset password DB Supabase menjadi huruf & angka saja, atau ganti simbol: `@` → `%40`, `#` → `%23`, `/` → `%2F`, `%` → `%25`, `?` → `%3F`. |
| `Can't reach database server at db.xxx.supabase.co:5432` | Memakai Direct Connection (IPv6-only) | Ganti ke **Pooler** (`*.pooler.supabase.com`): port `6543?pgbouncer=true` untuk `DATABASE_URL` dan port `5432` untuk `DIRECT_URL`. |
| `prepared statement "s0" already exists` | `DATABASE_URL` memakai port `6543` tanpa `?pgbouncer=true` | Tambahkan `?pgbouncer=true` di ujung `DATABASE_URL` pada Environment Variables Vercel lalu **Redeploy**. |
| `prisma db push` gagal/timeout saat build | `DIRECT_URL` salah memakai port `6543` | Pastikan `DIRECT_URL` memakai **Session Pooler port `5432`** (tanpa `pgbouncer=true`). |
| Database tidak bisa diakses setelah 1 minggu tidak dibuka | **Supabase Free Tier Auto-Pause** setelah 7 hari tanpa aktivitas | Masuk ke dashboard Supabase → pilih proyek Anda → klik **Restore project** (data tetap aman). |
