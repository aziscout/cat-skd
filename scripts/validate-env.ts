import fs from 'node:fs';
import path from 'node:path';

interface ValidationResult {
  errors: string[];
  warnings: string[];
}

/**
 * Memuat file .env lokal tanpa menimpa environment variable yang sudah diset (mis. di Vercel).
 */
function loadLocalEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;

    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function validatePostgresUrl(
  varName: 'DATABASE_URL' | 'DIRECT_URL',
  rawUrl: string | undefined,
  result: ValidationResult
) {
  if (!rawUrl || !rawUrl.trim()) {
    result.errors.push(
      `[${varName}] belum diset. Isi ${varName} di .env (lokal) atau Environment Variables Vercel.`
    );
    return;
  }

  const val = rawUrl.trim();

  if (val.startsWith('file:')) {
    result.errors.push(
      `[${varName}] masih menggunakan SQLite ("${val}"). Ganti dengan connection string PostgreSQL dari Supabase (postgresql://...).`
    );
    return;
  }

  if (!val.startsWith('postgresql://') && !val.startsWith('postgres://')) {
    result.errors.push(
      `[${varName}] harus diawali dengan "postgresql://" atau "postgres://".`
    );
    return;
  }

  if (
    val.includes('PROJECT_REF') ||
    val.includes(':PASSWORD@') ||
    val.includes('@HOST:')
  ) {
    result.errors.push(
      `[${varName}] masih berisi teks contoh/placeholder (PROJECT_REF/PASSWORD/HOST). Ganti dengan kredensial asli Supabase Anda.`
    );
    return;
  }

  // Deteksi karakter khusus pada password yang belum di-URL-encode sebelum "@host"
  const afterScheme = val.replace(/^postgres(ql)?:\/\//, '');
  const lastAtIdx = afterScheme.lastIndexOf('@');

  if (lastAtIdx === -1) {
    result.errors.push(
      `[${varName}] format URL tidak valid (tidak ditemukan pemisah "@" antara kredensial dan host).`
    );
    return;
  }

  const userInfo = afterScheme.slice(0, lastAtIdx);
  if (userInfo.includes('@')) {
    result.errors.push(
      `[${varName}] terdeteksi karakter "@" di dalam password yang belum di-URL-encode. Ganti "@" pada password menjadi "%40" atau gunakan password huruf & angka saja.`
    );
    return;
  }

  const colonIdx = userInfo.indexOf(':');
  if (colonIdx === -1 || colonIdx === userInfo.length - 1) {
    result.errors.push(
      `[${varName}] password database kosong atau format "user:password" tidak lengkap.`
    );
    return;
  }

  const rawPassword = userInfo.slice(colonIdx + 1);
  const badChars: { char: string; encoded: string }[] = [
    { char: '#', encoded: '%23' },
    { char: '?', encoded: '%3F' },
    { char: '/', encoded: '%2F' },
    { char: ' ', encoded: '%20' },
  ];

  for (const item of badChars) {
    if (rawPassword.includes(item.char)) {
      result.errors.push(
        `[${varName}] password mengandung karakter "${item.char}" yang belum di-URL-encode. Ganti menjadi "${item.encoded}" atau gunakan password huruf & angka saja.`
      );
      return;
    }
  }

  // Cek "%" yang bukan bagian dari persen-encoding valid (%XX hex)
  if (/%(?![0-9A-Fa-f]{2})/.test(rawPassword)) {
    result.errors.push(
      `[${varName}] password mengandung karakter "%" mentah yang belum di-URL-encode. Ganti "%" menjadi "%25" atau gunakan password huruf & angka saja.`
    );
    return;
  }

  let parsed: URL;
  try {
    parsed = new URL(val);
  } catch {
    result.errors.push(
      `[${varName}] gagal di-parse sebagai URL PostgreSQL. Periksa apakah ada simbol khusus di password (mis. @, #, %, /, ?, $) yang belum di-URL-encode.`
    );
    return;
  }

  const host = parsed.hostname.toLowerCase();
  const port = parsed.port || '5432';

  // Validasi khusus Supabase + Vercel
  if (/^db\.[a-z0-9-]+\.supabase\.co$/i.test(host)) {
    result.errors.push(
      `[${varName}] memakai Direct Connection Supabase ("${host}") yang IPv6-only di free tier dan akan gagal di Vercel. Gunakan Supabase Pooler (*.pooler.supabase.com): port 6543 (?pgbouncer=true) untuk DATABASE_URL dan port 5432 untuk DIRECT_URL.`
    );
    return;
  }

  if (host.endsWith('.pooler.supabase.com')) {
    if (varName === 'DATABASE_URL' && port === '6543') {
      if (parsed.searchParams.get('pgbouncer') !== 'true') {
        result.errors.push(
          `[DATABASE_URL] memakai Supabase Transaction Pooler (port 6543) tetapi belum ada parameter "?pgbouncer=true". Tambahkan "?pgbouncer=true" di ujung URL.`
        );
      }
    }

    if (varName === 'DIRECT_URL' && port === '6543') {
      result.errors.push(
        `[DIRECT_URL] tidak boleh memakai Transaction Pooler (port 6543) karena "prisma db push" membutuhkan Session Pooler. Ganti port DIRECT_URL ke 5432 (tanpa pgbouncer=true).`
      );
    }

    if (varName === 'DATABASE_URL' && port === '5432') {
      result.warnings.push(
        `[DATABASE_URL] memakai Session Pooler (port 5432). Tetap bisa jalan, tetapi untuk Vercel disarankan Transaction Pooler (port 6543 + ?pgbouncer=true) agar lebih hemat koneksi.`
      );
    }
  }
}

function validateJwtSecret(result: ValidationResult) {
  const secret = (process.env.JWT_SECRET || '').trim();
  const isProd = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';

  if (!secret || secret.includes('ganti-dengan') || secret.length < 16) {
    const msg =
      '[JWT_SECRET] belum diset aman (minimal 16–32 karakter acak). Set JWT_SECRET di Environment Variables Vercel agar sesi login/daftar aman.';
    if (isProd) {
      result.errors.push(msg);
    } else {
      result.warnings.push(msg);
    }
  }
}

function main() {
  loadLocalEnv();

  const result: ValidationResult = { errors: [], warnings: [] };

  validatePostgresUrl('DATABASE_URL', process.env.DATABASE_URL, result);
  validatePostgresUrl('DIRECT_URL', process.env.DIRECT_URL, result);
  validateJwtSecret(result);

  console.log('=== VALIDASI KONFIGURASI ENV (VERCEL + SUPABASE) ===');

  if (result.warnings.length > 0) {
    console.log('\n⚠️  Peringatan:');
    for (const w of result.warnings) {
      console.log(`  - ${w}`);
    }
  }

  if (result.errors.length > 0) {
    console.error('\n❌ Validasi GAGAL ditemukan kesalahan berikut:');
    for (const e of result.errors) {
      console.error(`  - ${e}`);
    }
    console.error(
      '\nPerbaiki variabel di atas (lihat panduan di .env.example / README.md), lalu jalankan ulang.'
    );
    process.exit(1);
  }

  console.log('✅ Semua konfigurasi DATABASE_URL, DIRECT_URL, dan JWT_SECRET valid!\n');
}

main();
