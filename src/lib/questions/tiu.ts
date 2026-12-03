import { QuestionSeed } from './types';

export const tiuQuestions: QuestionSeed[] = [
  // ===================== 1. VERBAL - SILOGISME (No. 31 - 34) =====================
  {
    number: 31,
    category: 'TIU',
    subCategory: 'Verbal - Silogisme',
    text: 'Semua pelamar yang lulus seleksi administrasi berhak mencetak kartu peserta ujian CAT. Sebagian peserta yang hadir di ruang simulasi hari ini tidak berhak mencetak kartu peserta ujian CAT. Kesimpulan yang PASTI BENAR berdasarkan kedua premis tersebut adalah...',
    options: [
      { key: 'A', text: 'Semua peserta yang hadir di ruang simulasi hari ini tidak lulus seleksi administrasi', score: 0 },
      { key: 'B', text: 'Sebagian peserta yang hadir di ruang simulasi hari ini tidak lulus seleksi administrasi', score: 5 },
      { key: 'C', text: 'Sebagian pelamar yang lulus seleksi administrasi hadir di ruang simulasi hari ini', score: 0 },
      { key: 'D', text: 'Tidak ada peserta ruang simulasi hari ini yang lulus seleksi administrasi', score: 0 },
      { key: 'E', text: 'Semua pelamar yang berhak mencetak kartu ujian pasti lulus tahap akhir', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Premis 1: Lulus Administrasi (P) → Berhak Cetak Kartu (Q), kontraposisinya ~Q → ~P. Premis 2: Sebagian peserta simulasi tidak Q (~Q). Maka sebagian peserta simulasi tersebut pasti tidak P (tidak lulus seleksi administrasi).'
  },
  {
    number: 32,
    category: 'TIU',
    subCategory: 'Verbal - Silogisme',
    text: 'Jika seorang pelamar CPNS memenuhi nilai ambang batas SKD dan masuk peringkat 3 kali formasi, maka ia berhak mengikuti SKB. Pada pengumuman hasil SKD, Budi tidak berhak mengikuti SKB. Kesimpulan logis yang pasti benar adalah...',
    options: [
      { key: 'A', text: 'Budi tidak memenuhi nilai ambang batas SKD dan tidak masuk peringkat 3 kali formasi', score: 0 },
      { key: 'B', text: 'Budi memenuhi nilai ambang batas SKD tetapi mengundurkan diri dari seleksi', score: 0 },
      { key: 'C', text: 'Budi tidak memenuhi nilai ambang batas SKD atau tidak masuk peringkat 3 kali formasi', score: 5 },
      { key: 'D', text: 'Budi pasti memperoleh nilai di bawah ambang batas pada subtes TIU', score: 0 },
      { key: 'E', text: 'Semua pelamar pada formasi Budi tidak memenuhi nilai ambang batas SKD', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Bentuk logika: (P ∧ Q) → R. Fakta: ~R. Dengan Modus Tollens diperoleh ~(P ∧ Q). Menurut Hukum De Morgan, ~(P ∧ Q) ≡ ~P ∨ ~Q ("tidak memenuhi ambang batas ATAU tidak masuk peringkat 3 kali formasi").'
  },
  {
    number: 33,
    category: 'TIU',
    subCategory: 'Verbal - Silogisme',
    text: 'Setiap pegawai di Biro Perencanaan wajib mengaktifkan autentikasi multifaktor (MFA). Beberapa pegawai di Biro Perencanaan adalah anggota tim audit internal. Kesimpulan yang paling tepat adalah...',
    options: [
      { key: 'A', text: 'Semua anggota tim audit internal adalah pegawai Biro Perencanaan', score: 0 },
      { key: 'B', text: 'Sebagian anggota tim audit internal tidak wajib mengaktifkan MFA', score: 0 },
      { key: 'C', text: 'Semua yang mengaktifkan MFA adalah anggota tim audit internal', score: 0 },
      { key: 'D', text: 'Sebagian anggota tim audit internal wajib mengaktifkan autentikasi multifaktor (MFA)', score: 5 },
      { key: 'E', text: 'Pegawai Biro Perencanaan yang bukan tim audit tidak perlu mengaktifkan MFA', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Karena beberapa pegawai Biro Perencanaan adalah anggota tim audit internal, dan seluruh pegawai Biro Perencanaan wajib mengaktifkan MFA, maka irisan keduanya pasti wajib mengaktifkan MFA.'
  },
  {
    number: 34,
    category: 'TIU',
    subCategory: 'Verbal - Silogisme',
    text: 'Semua dokumen yang menggunakan e-Meterai diverifikasi secara otomatis oleh sistem. Tidak ada dokumen yang diverifikasi otomatis oleh sistem yang memerlukan pemeriksaan stempel fisik. Kesimpulan yang sahih adalah...',
    options: [
      { key: 'A', text: 'Tidak ada dokumen yang menggunakan e-Meterai yang memerlukan pemeriksaan stempel fisik', score: 5 },
      { key: 'B', text: 'Sebagian dokumen yang menggunakan e-Meterai tetap memerlukan pemeriksaan stempel fisik', score: 0 },
      { key: 'C', text: 'Semua dokumen yang tidak memerlukan stempel fisik pasti menggunakan e-Meterai', score: 0 },
      { key: 'D', text: 'Dokumen bermeterai tempel tidak dapat diterima oleh panitia seleksi', score: 0 },
      { key: 'E', text: 'Sebagian dokumen yang diverifikasi otomatis oleh sistem bukan e-Meterai', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Silogisme kategoris bentuk Celarent: Semua A adalah B; Tidak ada B yang C; maka Tidak ada A yang C (Tidak ada dokumen e-Meterai yang memerlukan pemeriksaan stempel fisik).'
  },

  // ===================== 2. VERBAL - PENALARAN INDUKTIF (No. 35 - 38) =====================
  {
    number: 35,
    category: 'TIU',
    subCategory: 'Verbal - Penalaran Induktif',
    text: 'Dalam lima tahun terakhir, empat daerah yang menerapkan sistem perizinan berusaha satu pintu berbasis digital secara penuh mengalami kenaikan investasi daerah rata-rata 18% per tahun dan penurunan waktu pengurusan izin dari 14 hari menjadi 2 hari. Sementara itu, tiga daerah pembanding dengan potensi ekonomi serupa yang masih mengandalkan proses manual hanya mencatat pertumbuhan investasi 3% per tahun. Generalisasi induktif yang PALING BERPELUANG BENAR dari data tersebut adalah...',
    options: [
      { key: 'A', text: 'Digitalisasi layanan perizinan satu pintu berkontribusi kuat dalam mempercepat layanan dan meningkatkan daya tarik investasi daerah', score: 5 },
      { key: 'B', text: 'Setiap daerah yang membangun aplikasi digital pasti langsung menjadi wilayah terkaya di Indonesia dalam satu tahun', score: 0 },
      { key: 'C', text: 'Potensi ekonomi daerah tidak memiliki pengaruh apa pun terhadap pertumbuhan investasi', score: 0 },
      { key: 'D', text: 'Daerah yang menggunakan proses manual tidak mungkin mengalami pertumbuhan investasi positif', score: 0 },
      { key: 'E', text: 'Investasi daerah hanya ditentukan oleh banyaknya jumlah pegawai di dinas perizinan', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Penalaran induktif mencari pola umum yang paling didukung bukti empiris tanpa overgeneralization. Perbandingan dua kelompok daerah dengan potensi serupa menunjukkan korelasi kuat antara digitalisasi perizinan satu pintu dengan percepatan layanan dan pertumbuhan investasi.'
  },
  {
    number: 36,
    category: 'TIU',
    subCategory: 'Verbal - Penalaran Induktif',
    text: 'Hasil evaluasi di sebuah pusat layanan publik mencatat fakta berikut:\n(1) Pada hari Senin dan Selasa pukul 09.00–11.00, rata-rata antrean mencapai 85 orang dengan waktu tunggu 45 menit.\n(2) Pada hari Rabu dan Kamis di jam yang sama, rata-rata antrean 40 orang dengan waktu tunggu 15 menit.\n(3) Sebanyak 70% pengunjung hari Senin–Selasa datang tanpa reservasi daring, sedangkan 80% pengunjung Rabu–Kamis telah mendaftar melalui aplikasi antrean.\nPenjelasan yang PALING LOGIS untuk pola data tersebut adalah...',
    options: [
      { key: 'A', text: 'Petugas loket bekerja lebih lambat secara sengaja setiap hari Senin dan Selasa', score: 0 },
      { key: 'B', text: 'Lonjakan waktu tunggu pada Senin–Selasa sangat berkaitan dengan tingginya proporsi pengunjung datang langsung tanpa reservasi daring', score: 5 },
      { key: 'C', text: 'Masyarakat pada hari Rabu dan Kamis memiliki keperluan berkas yang lebih sederhana', score: 0 },
      { key: 'D', text: 'Aplikasi antrean daring selalu mengalami gangguan teknis pada hari Senin dan Selasa', score: 0 },
      { key: 'E', text: 'Pusat layanan publik sebaiknya menutup loket pelayanan pada hari Senin dan Selasa', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Dari tiga rangkaian fakta yang terpisah, tampak pola hubungan jelas antara rendahnya penggunaan reservasi daring (70% walk-in) pada Senin–Selasa dengan penumpukan antrean dan waktu tunggu tiga kali lipat lebih lama.'
  },
  {
    number: 37,
    category: 'TIU',
    subCategory: 'Verbal - Penalaran Induktif',
    text: 'Data pemantauan kualitas udara pada sebuah kota menunjukkan pola berulang selama tiga tahun: indeks polusi partikulat (PM2.5) meningkat tajam setiap Juli–September saat curah hujan di bawah 40 mm/bulan dan volume kendaraan bermotor tetap tinggi, lalu menurun drastis pada November–Januari saat curah hujan di atas 200 mm/bulan meskipun volume kendaraan tidak berkurang. Perkiraan yang PALING BERPELUANG BENAR apabila prakiraan cuaca menunjukkan kemarau panjang hingga Oktober tahun ini adalah...',
    options: [
      { key: 'A', text: 'Volume kendaraan bermotor di kota tersebut akan turun drastis secara otomatis pada bulan Oktober', score: 0 },
      { key: 'B', text: 'Kualitas udara pada bulan Oktober akan membaik tajam meskipun tidak turun hujan', score: 0 },
      { key: 'C', text: 'Indeks polusi partikulat (PM2.5) berpeluang tetap tinggi hingga bulan Oktober apabila tidak ada intervensi pengendalian emisi', score: 5 },
      { key: 'D', text: 'Polusi partikulat hanya berasal dari faktor cuaca dan tidak terkait sama sekali dengan kendaraan bermotor', score: 0 },
      { key: 'E', text: 'Curah hujan di atas 200 mm/bulan merupakan penyebab utama meningkatnya polusi udara', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Pola induktif dari 3 tahun data memperlihatkan bahwa rendahnya curah hujan disertai volume kendaraan tinggi memicu tingginya PM2.5. Jika kemarau berlanjut hingga Oktober, sangat berpeluang indeks PM2.5 tetap tinggi kecuali ada intervensi emisi.'
  },
  {
    number: 38,
    category: 'TIU',
    subCategory: 'Verbal - Penalaran Induktif',
    text: 'Sebuah lembaga pelatihan ASN mengamati empat angkatan peserta diklat:\n- Angkatan I (metode ceramah penuh): tingkat kelulusan praktik 64%.\n- Angkatan II (ceramah + studi kasus): tingkat kelulusan praktik 78%.\n- Angkatan III (studi kasus + simulasi interaktif): tingkat kelulusan praktik 89%.\n- Angkatan IV (studi kasus + simulasi interaktif + umpan balik mentor): tingkat kelulusan praktik 95%.\nPrinsip umum yang paling tepat dirumuskan dari tren tersebut adalah...',
    options: [
      { key: 'A', text: 'Metode ceramah penuh lebih efektif daripada pembelajaran berbasis simulasi', score: 0 },
      { key: 'B', text: 'Jumlah peserta yang lulus semata-mata bergantung pada urutan nomor angkatan', score: 0 },
      { key: 'C', text: 'Penghapusan peran mentor akan membuat tingkat kelulusan mencapai 100%', score: 0 },
      { key: 'D', text: 'Semakin aktif dan terapan metode pembelajaran yang disertai umpan balik, semakin tinggi capaian kompetensi praktik peserta', score: 5 },
      { key: 'E', text: 'Seluruh peserta Angkatan I dipastikan tidak mampu menyelesaikan tugas kantornya', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Tren kenaikan bertahap (64% → 78% → 89% → 95%) sejalan dengan penambahan unsur pembelajaran aktif (studi kasus, simulasi interaktif, dan umpan balik mentor). Ini membentuk prinsip umum induktif yang kuat.'
  },

  // ===================== 3. VERBAL - ANALITIS (No. 39 - 42) =====================
  {
    number: 39,
    category: 'TIU',
    subCategory: 'Verbal - Analitis',
    text: 'Lima finalis inovasi pelayanan publik—Andi, Bima, Citra, Dika, dan Eka—akan tampil presentasi secara bergiliran pada urutan ke-1 sampai ke-5 dengan ketentuan berikut:\n1) Bima tampil tepat sebelum Dika.\n2) Citra tidak tampil pada urutan ke-1 maupun ke-5.\n3) Eka tampil tepat setelah Andi.\n4) Dika tidak tampil pada urutan ke-5.\nBerdasarkan ketentuan tersebut, siapakah yang tampil pada urutan ke-3?',
    options: [
      { key: 'A', text: 'Andi', score: 0 },
      { key: 'B', text: 'Bima', score: 0 },
      { key: 'C', text: 'Citra', score: 5 },
      { key: 'D', text: 'Dika', score: 0 },
      { key: 'E', text: 'Eka', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Terdapat 3 blok: [Bima-Dika], [Andi-Eka], dan [Citra]. Karena Citra tidak boleh di urutan 1 atau 5, maka Citra wajib berada di tengah (urutan ke-3) di antara dua blok berpasangan. Karena Dika tidak boleh di urutan ke-5, maka [Bima-Dika] harus di urutan 1–2 dan [Andi-Eka] di urutan 4–5. Susunan unik: 1. Bima, 2. Dika, 3. Citra, 4. Andi, 5. Eka.'
  },
  {
    number: 40,
    category: 'TIU',
    subCategory: 'Verbal - Analitis',
    text: 'Lima pegawai—Fajar, Gita, Hadi, Intan, dan Joko—mendapat jadwal piket layanan masing-masing satu hari dari Senin sampai Jumat dengan aturan:\n1) Fajar piket tepat 2 hari sebelum Hadi.\n2) Joko piket pada hari Kamis.\n3) Gita piket tepat sehari setelah Intan.\nSiapakah yang mendapat jadwal piket pada hari Rabu?',
    options: [
      { key: 'A', text: 'Fajar', score: 5 },
      { key: 'B', text: 'Gita', score: 0 },
      { key: 'C', text: 'Hadi', score: 0 },
      { key: 'D', text: 'Intan', score: 0 },
      { key: 'E', text: 'Joko', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Kamis (hari ke-4) = Joko. Pasangan berurutan [Intan-Gita] hanya mungkin di (Senin, Selasa) atau (Selasa, Rabu). Jika di (Selasa, Rabu), tersisa Senin (1) dan Jumat (5) yang selisihnya 4 hari (tidak memenuhi aturan Fajar–Hadi selisih 2 hari). Maka [Intan-Gita] = (Senin, Selasa), sehingga tersisa Rabu (3) = Fajar dan Jumat (5) = Hadi. Jadi hari Rabu adalah Fajar.'
  },
  {
    number: 41,
    category: 'TIU',
    subCategory: 'Verbal - Analitis',
    text: 'Sebuah unit kerja akan membentuk tim verifikasi beranggotakan tepat 3 orang dari lima kandidat: Kirana, Lukman, Mira, Nanda, dan Omar, dengan syarat:\n1) Jika Kirana dipilih, maka Lukman harus dipilih.\n2) Mira dan Nanda tidak boleh dipilih secara bersamaan.\n3) Omar wajib dipilih sebagai koordinator tim.\nApabila Nanda terpilih masuk tim, siapakah dua anggota tim lainnya?',
    options: [
      { key: 'A', text: 'Kirana dan Omar', score: 0 },
      { key: 'B', text: 'Lukman dan Omar', score: 5 },
      { key: 'C', text: 'Mira dan Omar', score: 0 },
      { key: 'D', text: 'Kirana dan Lukman', score: 0 },
      { key: 'E', text: 'Lukman dan Mira', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Omar wajib dipilih (1) dan Nanda dipilih (2), sehingga tersisa tepat 1 kursi dari {Kirana, Lukman, Mira}. Mira gugur karena tidak boleh bersama Nanda. Kirana juga tidak bisa dipilih karena mewajibkan Lukman ikut (jumlah tim akan menjadi 4). Maka satu-satunya yang bisa mengisi kursi ketiga adalah Lukman. Tim: Lukman, Nanda, Omar.'
  },
  {
    number: 42,
    category: 'TIU',
    subCategory: 'Verbal - Analitis',
    text: 'Hasil simulasi SKD lima peserta (Putri, Qori, Reza, Sinta, dan Taufik) tidak ada yang bernilai sama dengan informasi:\n1) Nilai Putri lebih tinggi dari Qori, tetapi lebih rendah dari Reza.\n2) Nilai Sinta lebih tinggi dari Taufik.\n3) Nilai Taufik lebih tinggi dari Reza.\nPeserta yang menempati peringkat kedua tertinggi dan peringkat terendah secara berturut-turut adalah...',
    options: [
      { key: 'A', text: 'Reza dan Qori', score: 0 },
      { key: 'B', text: 'Sinta dan Putri', score: 0 },
      { key: 'C', text: 'Taufik dan Putri', score: 0 },
      { key: 'D', text: 'Taufik dan Qori', score: 5 },
      { key: 'E', text: 'Reza dan Putri', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Dari syarat (1): Reza > Putri > Qori. Dari syarat (2) dan (3): Sinta > Taufik > Reza. Gabungan urutan dari tertinggi ke terendah: Sinta > Taufik > Reza > Putri > Qori. Peringkat kedua tertinggi adalah Taufik dan terendah adalah Qori.'
  },

  // ===================== 4. NUMERIK - BERHITUNG (No. 43 - 45) =====================
  {
    number: 43,
    category: 'TIU',
    subCategory: 'Numerik - Berhitung',
    text: 'Hasil dari (3/4 × 2,4) + (15% × 40) − 1,8 adalah...',
    options: [
      { key: 'A', text: '4,2', score: 0 },
      { key: 'B', text: '5,4', score: 0 },
      { key: 'C', text: '6,0', score: 5 },
      { key: 'D', text: '6,8', score: 0 },
      { key: 'E', text: '7,2', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Hitung per suku: (3/4 × 2,4) = 1,8; (15% × 40) = 6,0. Maka 1,8 + 6,0 − 1,8 = 6,0.'
  },
  {
    number: 44,
    category: 'TIU',
    subCategory: 'Numerik - Berhitung',
    text: 'Nilai dari √(12² + 5²) × (36 ÷ 9) − 22 adalah...',
    options: [
      { key: 'A', text: '26', score: 0 },
      { key: 'B', text: '30', score: 5 },
      { key: 'C', text: '34', score: 0 },
      { key: 'D', text: '38', score: 0 },
      { key: 'E', text: '42', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: '12² + 5² = 144 + 25 = 169, sehingga √169 = 13. Kemudian 36 ÷ 9 = 4. Maka 13 × 4 − 22 = 52 − 22 = 30.'
  },
  {
    number: 45,
    category: 'TIU',
    subCategory: 'Numerik - Berhitung',
    text: 'Jika 5a − 7 = 28 dan 3b + 4 = 19, maka nilai dari 2a + b² adalah...',
    options: [
      { key: 'A', text: '31', score: 0 },
      { key: 'B', text: '35', score: 0 },
      { key: 'C', text: '37', score: 0 },
      { key: 'D', text: '39', score: 5 },
      { key: 'E', text: '43', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: '5a = 28 + 7 = 35 → a = 7. Lalu 3b = 19 − 4 = 15 → b = 5. Maka 2a + b² = 2(7) + 5² = 14 + 25 = 39.'
  },

  // ===================== 5. NUMERIK - DERET ANGKA (No. 46 - 49) =====================
  {
    number: 46,
    category: 'TIU',
    subCategory: 'Numerik - Deret Angka',
    text: 'Tentukan angka selanjutnya pada barisan berikut:\n4, 7, 13, 22, 34, 49, ...',
    options: [
      { key: 'A', text: '61', score: 0 },
      { key: 'B', text: '64', score: 0 },
      { key: 'C', text: '67', score: 5 },
      { key: 'D', text: '70', score: 0 },
      { key: 'E', text: '72', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Pola selisih bertingkat kelipatan 3: +3, +6, +9, +12, +15. Maka langkah berikutnya +18: 49 + 18 = 67.'
  },
  {
    number: 47,
    category: 'TIU',
    subCategory: 'Numerik - Deret Angka',
    text: 'Tentukan dua angka berikutnya pada deret angka berikut:\n5, 40, 10, 36, 15, 32, 20, ..., ...',
    options: [
      { key: 'A', text: '28 dan 25', score: 5 },
      { key: 'B', text: '28 dan 24', score: 0 },
      { key: 'C', text: '26 dan 25', score: 0 },
      { key: 'D', text: '25 dan 28', score: 0 },
      { key: 'E', text: '30 dan 25', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Deret terdiri dari 2 larik berselang-seling: Larik ganjil (5, 10, 15, 20, ...) bertambah +5 sehingga berikutnya 25; Larik genap (40, 36, 32, ...) berkurang −4 sehingga berikutnya 28. Urutan dua suku selanjutnya adalah 28 dan 25.'
  },
  {
    number: 48,
    category: 'TIU',
    subCategory: 'Numerik - Deret Angka',
    text: 'Tentukan suku selanjutnya dari barisan angka:\n3, 5, 9, 17, 33, 65, ...',
    options: [
      { key: 'A', text: '97', score: 0 },
      { key: 'B', text: '121', score: 0 },
      { key: 'C', text: '127', score: 0 },
      { key: 'D', text: '128', score: 0 },
      { key: 'E', text: '129', score: 5 },
    ],
    correctAnswer: 'E',
    explanation: 'Pola operasi: (suku × 2) − 1, atau selisih berlipat dua (+2, +4, +8, +16, +32, +64). Maka 65 + 64 = 129.'
  },
  {
    number: 49,
    category: 'TIU',
    subCategory: 'Numerik - Deret Angka',
    text: 'Lanjutan pola barisan angka berikut adalah:\n2, 6, 12, 20, 30, 42, ...',
    options: [
      { key: 'A', text: '52', score: 0 },
      { key: 'B', text: '54', score: 0 },
      { key: 'C', text: '56', score: 5 },
      { key: 'D', text: '58', score: 0 },
      { key: 'E', text: '60', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Pola perkalian dua bilangan berurutan n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42, berikutnya 7×8 = 56 (atau selisih +4, +6, +8, +10, +12, +14).'
  },

  // ===================== 6. NUMERIK - PERBANDINGAN KUANTITATIF (No. 50 - 52) =====================
  {
    number: 50,
    category: 'TIU',
    subCategory: 'Numerik - Perbandingan Kuantitatif',
    text: 'Diketahui dua nilai kuantitatif berikut:\nX = 35% dari 240\nY = (4/7) dari 147\nHubungan yang tepat antara X dan Y adalah...',
    options: [
      { key: 'A', text: 'X > Y', score: 0 },
      { key: 'B', text: 'X < Y', score: 0 },
      { key: 'C', text: 'X = Y', score: 5 },
      { key: 'D', text: 'X = 2Y', score: 0 },
      { key: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'X = 0,35 × 240 = 84. Y = (4/7) × 147 = 4 × 21 = 84. Karena keduanya bernilai 84, maka X = Y.'
  },
  {
    number: 51,
    category: 'TIU',
    subCategory: 'Numerik - Perbandingan Kuantitatif',
    text: 'Diketahui tiga besaran kuantitatif:\nP = (2/3) × 72\nQ = 0,6 × 85\nR = 25% × 180\nUrutan dari nilai yang TERKECIL ke TERBESAR adalah...',
    options: [
      { key: 'A', text: 'P < Q < R', score: 0 },
      { key: 'B', text: 'R < P < Q', score: 5 },
      { key: 'C', text: 'R < Q < P', score: 0 },
      { key: 'D', text: 'P < R < Q', score: 0 },
      { key: 'E', text: 'Q < P < R', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Hitung masing-masing: P = (2/3) × 72 = 48; Q = 0,6 × 85 = 51; R = 0,25 × 180 = 45. Urutan dari terkecil ke terbesar adalah 45 < 48 < 51, yaitu R < P < Q.'
  },
  {
    number: 52,
    category: 'TIU',
    subCategory: 'Numerik - Perbandingan Kuantitatif',
    text: 'Suatu pekerjaan pengarsipan dapat diselesaikan oleh 8 orang pegawai dalam waktu 15 hari. Misalkan:\nX = jumlah hari yang dibutuhkan jika pekerjaan tersebut dikerjakan oleh 12 orang dengan kecepatan kerja sama.\nY = nilai dari 4 × 3.\nBerdasarkan informasi tersebut, hubungan antara X dan Y yang tepat adalah...',
    options: [
      { key: 'A', text: 'X > Y', score: 0 },
      { key: 'B', text: 'X < Y', score: 5 },
      { key: 'C', text: 'X = Y', score: 0 },
      { key: 'D', text: '2X = Y', score: 0 },
      { key: 'E', text: 'Hubungan X dan Y tidak dapat ditentukan', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Perbandingan berbalik nilai: X = (8 × 15) / 12 = 120 / 12 = 10. Sedangkan Y = 4 × 3 = 12. Karena 10 < 12, maka X < Y.'
  },

  // ===================== 7. NUMERIK - SOAL CERITA (No. 53 - 56) =====================
  {
    number: 53,
    category: 'TIU',
    subCategory: 'Numerik - Soal Cerita',
    text: 'Renovasi ruang pelayanan terpadu ditargetkan selesai dalam 24 hari oleh 15 pekerja. Setelah dikerjakan selama 6 hari, pekerjaan terpaksa terhenti selama 3 hari karena kendala pasokan material. Agar renovasi tetap selesai tepat waktu sesuai target awal, berapa tambahan pekerja yang diperlukan?',
    options: [
      { key: 'A', text: '2 orang', score: 0 },
      { key: 'B', text: '3 orang', score: 5 },
      { key: 'C', text: '4 orang', score: 0 },
      { key: 'D', text: '5 orang', score: 0 },
      { key: 'E', text: '6 orang', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Sisa beban kerja = 15 pekerja × (24 − 6) hari = 15 × 18 = 270 orang-hari. Sisa waktu tersedia = 24 − 6 − 3 = 15 hari. Total pekerja dibutuhkan = 270 / 15 = 18 orang. Tambahan pekerja = 18 − 15 = 3 orang.'
  },
  {
    number: 54,
    category: 'TIU',
    subCategory: 'Numerik - Soal Cerita',
    text: 'Mobil dinas A berangkat dari Kota P menuju Kota Q yang berjarak 310 km pada pukul 07.00 WIB dengan kecepatan rata-rata 60 km/jam. Pada pukul 07.30 WIB, mobil dinas B berangkat dari Kota Q menuju Kota P melalui jalur yang sama dengan kecepatan rata-rata 80 km/jam. Pada pukul berapa kedua mobil tersebut akan berpapasan?',
    options: [
      { key: 'A', text: '09.00 WIB', score: 0 },
      { key: 'B', text: '09.15 WIB', score: 0 },
      { key: 'C', text: '09.30 WIB', score: 5 },
      { key: 'D', text: '09.45 WIB', score: 0 },
      { key: 'E', text: '10.00 WIB', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Selama 0,5 jam (07.00–07.30), Mobil A telah menempuh 60 × 0,5 = 30 km. Sisa jarak pada pukul 07.30 = 310 − 30 = 280 km. Kecepatan relatif berlawanan arah = 60 + 80 = 140 km/jam. Waktu berpapasan = 280 / 140 = 2 jam sejak 07.30, yaitu pukul 09.30 WIB.'
  },
  {
    number: 55,
    category: 'TIU',
    subCategory: 'Numerik - Soal Cerita',
    text: 'Pada suatu sesi tryout CAT SKD, rata-rata nilai total dari 24 peserta ruang A adalah 410, sedangkan rata-rata nilai total dari 16 peserta ruang B adalah 435. Berapakah rata-rata gabungan seluruh 40 peserta tersebut?',
    options: [
      { key: 'A', text: '418', score: 0 },
      { key: 'B', text: '420', score: 5 },
      { key: 'C', text: '422,5', score: 0 },
      { key: 'D', text: '424', score: 0 },
      { key: 'E', text: '425', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Jumlah nilai ruang A = 24 × 410 = 9.840. Jumlah nilai ruang B = 16 × 435 = 6.960. Total nilai gabungan = 16.800. Rata-rata gabungan = 16.800 / (24 + 16) = 16.800 / 40 = 420.'
  },
  {
    number: 56,
    category: 'TIU',
    subCategory: 'Numerik - Soal Cerita',
    text: 'Koperasi pegawai membeli 40 paket alat tulis dengan total harga Rp6.000.000. Sebanyak 30 paket berhasil dijual dengan keuntungan 20% per paket, sedangkan 10 paket sisanya dijual dengan potongan harga (rugi) 10% dari harga beli karena kemasan sedikit rusak. Berapakah persentase keuntungan bersih keseluruhan yang diperoleh koperasi?',
    options: [
      { key: 'A', text: '10,0%', score: 0 },
      { key: 'B', text: '11,5%', score: 0 },
      { key: 'C', text: '12,0%', score: 0 },
      { key: 'D', text: '12,5%', score: 5 },
      { key: 'E', text: '15,0%', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Harga beli per paket = Rp6.000.000 / 40 = Rp150.000. Keuntungan 30 paket = 30 × (20% × Rp150.000) = +Rp900.000. Kerugian 10 paket = 10 × (10% × Rp150.000) = −Rp150.000. Laba bersih = Rp750.000. Persentase laba = (750.000 / 6.000.000) × 100% = 12,5%.'
  },

  // ===================== 8. FIGURAL - SERIAL (No. 57 - 59) =====================
  {
    number: 57,
    category: 'TIU',
    subCategory: 'Figural - Serial',
    text: 'Perhatikan pola perubahan arah panah dan warna lingkaran pusat pada deret gambar berikut. Gambar manakah yang paling tepat untuk melengkapi tanda tanya (?)?',
    figureData: {
      kind: 'serial',
      panels: [
        {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 0, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 45, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'none', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 90, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 135, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'none', color: 'accent' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Panah mengarah ke bawah (180°), pusat lingkaran kosong',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 180, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'none', color: 'accent' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Panah mengarah ke bawah (180°), pusat lingkaran terisi penuh',
        score: 5,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 180, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Panah mengarah ke kiri-bawah (225°), pusat lingkaran terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 225, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Panah mengarah ke kiri (270°), pusat lingkaran terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 270, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Panah mengarah ke atas (0°), pusat lingkaran terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 50, size: 36, rotation: 0, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
      },
    ],
    correctAnswer: 'B',
    explanation: 'Terdapat 2 pola konsisten: (1) Panah berputar searah jarum jam sebesar 45° setiap langkah (0° → 45° → 90° → 135° → 180° mengarah lurus ke bawah). (2) Lingkaran pusat berselang-seling antara terisi penuh dan kosong (penuh → kosong → penuh → kosong → penuh). Jadi jawaban tepat adalah B.'
  },
  {
    number: 58,
    category: 'TIU',
    subCategory: 'Figural - Serial',
    text: 'Amati perpindahan posisi lingkaran terisi pada empat kuadran kotak dan arah segitiga di tengah pada deret gambar berikut. Pilih gambar ke-5 yang tepat!',
    figureData: {
      kind: 'serial',
      panels: [
        {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 25, y: 25, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 0, fill: 'none', color: 'light' },
          ],
        },
        {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 75, y: 25, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 90, fill: 'none', color: 'light' },
          ],
        },
        {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 75, y: 75, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 180, fill: 'none', color: 'light' },
          ],
        },
        {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 25, y: 75, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 270, fill: 'none', color: 'light' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Lingkaran di kanan-atas, segitiga menghadap atas',
        score: 0,
        figure: {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 75, y: 25, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 0, fill: 'none', color: 'light' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Lingkaran di kiri-atas, segitiga menghadap bawah',
        score: 0,
        figure: {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 25, y: 25, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 180, fill: 'none', color: 'light' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Lingkaran di kiri-atas, segitiga menghadap atas',
        score: 5,
        figure: {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 25, y: 25, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 0, fill: 'none', color: 'light' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Lingkaran di kanan-bawah, segitiga menghadap kanan',
        score: 0,
        figure: {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 75, y: 75, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 90, fill: 'none', color: 'light' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Lingkaran di kiri-bawah, segitiga menghadap kiri',
        score: 0,
        figure: {
          grid: '2x2',
          shapes: [
            { type: 'circle', x: 25, y: 75, size: 11, fill: 'solid', color: 'amber' },
            { type: 'triangle', x: 50, y: 50, size: 16, rotation: 270, fill: 'none', color: 'light' },
          ],
        },
      },
    ],
    correctAnswer: 'C',
    explanation: 'Lingkaran berpindah 1 kuadran searah jarum jam setiap langkah (kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali ke kiri-atas). Segitiga di pusat juga berputar 90° searah jarum jam setiap langkah (0° → 90° → 180° → 270° → kembali ke 0° menghadap atas). Jawaban tepat: C.'
  },
  {
    number: 59,
    category: 'TIU',
    subCategory: 'Figural - Serial',
    text: 'Perhatikan pola jumlah, bentuk, dan isi elemen pada rangkaian gambar di bawah ini. Tentukan gambar selanjutnya untuk mengisi tanda tanya (?)!',
    figureData: {
      kind: 'serial',
      panels: [
        {
          shapes: [
            { type: 'circle', x: 50, y: 50, size: 11, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'square', x: 34, y: 50, size: 11, fill: 'none', color: 'light' },
            { type: 'square', x: 66, y: 50, size: 11, fill: 'none', color: 'light' },
          ],
        },
        {
          shapes: [
            { type: 'circle', x: 50, y: 28, size: 10, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 30, y: 68, size: 10, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 70, y: 68, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'square', x: 30, y: 30, size: 10, fill: 'none', color: 'light' },
            { type: 'square', x: 70, y: 30, size: 10, fill: 'none', color: 'light' },
            { type: 'square', x: 30, y: 70, size: 10, fill: 'none', color: 'light' },
            { type: 'square', x: 70, y: 70, size: 10, fill: 'none', color: 'light' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: '5 persegi kosong',
        score: 0,
        figure: {
          shapes: [
            { type: 'square', x: 26, y: 26, size: 9, fill: 'none', color: 'light' },
            { type: 'square', x: 74, y: 26, size: 9, fill: 'none', color: 'light' },
            { type: 'square', x: 50, y: 50, size: 9, fill: 'none', color: 'light' },
            { type: 'square', x: 26, y: 74, size: 9, fill: 'none', color: 'light' },
            { type: 'square', x: 74, y: 74, size: 9, fill: 'none', color: 'light' },
          ],
        },
      },
      {
        key: 'B',
        text: '4 lingkaran terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 30, y: 30, size: 10, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 70, y: 30, size: 10, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 30, y: 70, size: 10, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 70, y: 70, size: 10, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'C',
        text: '5 lingkaran kosong',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 26, y: 26, size: 9, fill: 'none', color: 'accent' },
            { type: 'circle', x: 74, y: 26, size: 9, fill: 'none', color: 'accent' },
            { type: 'circle', x: 50, y: 50, size: 9, fill: 'none', color: 'accent' },
            { type: 'circle', x: 26, y: 74, size: 9, fill: 'none', color: 'accent' },
            { type: 'circle', x: 74, y: 74, size: 9, fill: 'none', color: 'accent' },
          ],
        },
      },
      {
        key: 'D',
        text: '5 lingkaran terisi penuh',
        score: 5,
        figure: {
          shapes: [
            { type: 'circle', x: 26, y: 26, size: 9, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 74, y: 26, size: 9, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 50, y: 50, size: 9, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 26, y: 74, size: 9, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 74, y: 74, size: 9, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'E',
        text: '6 lingkaran terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 26, y: 30, size: 8, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 50, y: 30, size: 8, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 74, y: 30, size: 8, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 26, y: 70, size: 8, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 50, y: 70, size: 8, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 74, y: 70, size: 8, fill: 'solid', color: 'accent' },
          ],
        },
      },
    ],
    correctAnswer: 'D',
    explanation: 'Jumlah elemen bertambah 1 pada tiap panel (1 → 2 → 3 → 4 → 5). Bentuk dan isinya berselang-seling: panel ganjil berisi lingkaran terisi penuh, panel genap berisi persegi kosong. Maka panel ke-5 adalah 5 lingkaran terisi penuh (D).'
  },

  // ===================== 9. FIGURAL - ANALOGI (No. 60 - 62) =====================
  {
    number: 60,
    category: 'TIU',
    subCategory: 'Figural - Analogi',
    text: 'Perhatikan hubungan perubahan dari Gambar 1 ke Gambar 2. Terapkan pola hubungan yang sama dari Gambar 3 untuk menentukan gambar pengganti tanda tanya (?)!',
    figureData: {
      kind: 'analogy',
      panels: [
        {
          shapes: [
            { type: 'square', x: 50, y: 50, size: 36, fill: 'none', color: 'light' },
            { type: 'triangle', x: 50, y: 54, size: 15, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'triangle', x: 50, y: 50, size: 38, fill: 'none', color: 'light' },
            { type: 'square', x: 50, y: 58, size: 12, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'circle', x: 50, y: 50, size: 36, fill: 'none', color: 'light' },
            { type: 'diamond', x: 50, y: 50, size: 15, fill: 'solid', color: 'accent' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Belah ketupat besar kosong di luar, lingkaran kecil terisi di dalam',
        score: 5,
        figure: {
          shapes: [
            { type: 'diamond', x: 50, y: 50, size: 38, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 13, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Belah ketupat besar terisi di luar, lingkaran kecil kosong di dalam',
        score: 0,
        figure: {
          shapes: [
            { type: 'diamond', x: 50, y: 50, size: 38, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 50, y: 50, size: 13, fill: 'none', color: 'light' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Lingkaran besar kosong di luar, persegi kecil terisi di dalam',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 50, y: 50, size: 36, fill: 'none', color: 'light' },
            { type: 'square', x: 50, y: 50, size: 14, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Persegi besar kosong di luar, belah ketupat kecil terisi di dalam',
        score: 0,
        figure: {
          shapes: [
            { type: 'square', x: 50, y: 50, size: 36, fill: 'none', color: 'light' },
            { type: 'diamond', x: 50, y: 50, size: 14, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Belah ketupat besar kosong di luar, belah ketupat kecil terisi di dalam',
        score: 0,
        figure: {
          shapes: [
            { type: 'diamond', x: 50, y: 50, size: 38, fill: 'none', color: 'light' },
            { type: 'diamond', x: 50, y: 50, size: 14, fill: 'solid', color: 'accent' },
          ],
        },
      },
    ],
    correctAnswer: 'A',
    explanation: 'Pola analogi (1 → 2): bangun luar dan bangun dalam bertukar posisi serta ukuran, namun bangun luar tetap kosong dan bangun dalam tetap terisi. Maka (3 → ?): lingkaran luar + belah ketupat dalam berubah menjadi belah ketupat besar kosong di luar + lingkaran kecil terisi di dalam (A).'
  },
  {
    number: 61,
    category: 'TIU',
    subCategory: 'Figural - Analogi',
    text: 'Amati transformasi bentuk, arah, warna isi, dan jumlah titik dari Gambar 1 ke Gambar 2. Gambar manakah yang memiliki hubungan analogis serupa terhadap Gambar 3?',
    figureData: {
      kind: 'analogy',
      panels: [
        {
          shapes: [
            { type: 'triangle', x: 50, y: 40, size: 22, rotation: 0, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 78, size: 6, fill: 'solid', color: 'amber' },
          ],
        },
        {
          shapes: [
            { type: 'triangle', x: 50, y: 60, size: 22, rotation: 180, fill: 'solid', color: 'light' },
            { type: 'circle', x: 38, y: 22, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 62, y: 22, size: 6, fill: 'none', color: 'amber' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 60, y: 50, size: 24, rotation: 90, fill: 'none', color: 'light' },
            { type: 'circle', x: 22, y: 38, size: 6, fill: 'solid', color: 'amber' },
            { type: 'circle', x: 22, y: 62, size: 6, fill: 'solid', color: 'amber' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Panah kiri kosong dengan 3 titik terisi di kanan',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 40, y: 50, size: 24, rotation: 270, fill: 'none', color: 'light' },
            { type: 'circle', x: 78, y: 28, size: 6, fill: 'solid', color: 'amber' },
            { type: 'circle', x: 78, y: 50, size: 6, fill: 'solid', color: 'amber' },
            { type: 'circle', x: 78, y: 72, size: 6, fill: 'solid', color: 'amber' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Panah kiri terisi dengan 2 titik kosong di kanan',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 40, y: 50, size: 24, rotation: 270, fill: 'solid', color: 'light' },
            { type: 'circle', x: 78, y: 38, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 78, y: 62, size: 6, fill: 'none', color: 'amber' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Panah kanan terisi dengan 3 titik kosong di kanan',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 40, y: 50, size: 24, rotation: 90, fill: 'solid', color: 'light' },
            { type: 'circle', x: 78, y: 28, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 78, y: 50, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 78, y: 72, size: 6, fill: 'none', color: 'amber' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Panah kiri terisi dengan 3 titik kosong di kiri',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 60, y: 50, size: 24, rotation: 270, fill: 'solid', color: 'light' },
            { type: 'circle', x: 22, y: 28, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 22, y: 50, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 22, y: 72, size: 6, fill: 'none', color: 'amber' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Panah kiri terisi dengan 3 titik kosong di kanan',
        score: 5,
        figure: {
          shapes: [
            { type: 'arrow', x: 40, y: 50, size: 24, rotation: 270, fill: 'solid', color: 'light' },
            { type: 'circle', x: 78, y: 28, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 78, y: 50, size: 6, fill: 'none', color: 'amber' },
            { type: 'circle', x: 78, y: 72, size: 6, fill: 'none', color: 'amber' },
          ],
        },
      },
    ],
    correctAnswer: 'E',
    explanation: 'Transformasi (1 → 2): seluruh gambar berotasi 180°, warna isi bangun utama & titik dibalik (kosong ↔ terisi), dan jumlah titik bertambah 1 (1 → 2). Diterapkan pada (3 → ?): panah kanan kosong menjadi panah kiri terisi, sedangkan 2 titik terisi di kiri menjadi 3 titik kosong di kanan (E).'
  },
  {
    number: 62,
    category: 'TIU',
    subCategory: 'Figural - Analogi',
    text: 'Tentukan gambar yang melengkapi pasangan analogi berikut berdasarkan pola hubungan Gambar 1 terhadap Gambar 2!',
    figureData: {
      kind: 'analogy',
      panels: [
        {
          shapes: [
            { type: 'square', x: 50, y: 50, size: 32, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'square', x: 30, y: 50, size: 15, fill: 'none', color: 'accent' },
            { type: 'square', x: 70, y: 50, size: 15, fill: 'none', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'circle', x: 50, y: 50, size: 32, fill: 'none', color: 'accent' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Dua lingkaran kecil kosong berdampingan',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 30, y: 50, size: 15, fill: 'none', color: 'accent' },
            { type: 'circle', x: 70, y: 50, size: 15, fill: 'none', color: 'accent' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Satu lingkaran besar terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 50, y: 50, size: 32, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Dua lingkaran kecil terisi penuh berdampingan',
        score: 5,
        figure: {
          shapes: [
            { type: 'circle', x: 30, y: 50, size: 15, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 70, y: 50, size: 15, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Tiga lingkaran kecil terisi penuh',
        score: 0,
        figure: {
          shapes: [
            { type: 'circle', x: 24, y: 50, size: 11, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 50, y: 50, size: 11, fill: 'solid', color: 'accent' },
            { type: 'circle', x: 76, y: 50, size: 11, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Dua persegi kecil terisi penuh berdampingan',
        score: 0,
        figure: {
          shapes: [
            { type: 'square', x: 30, y: 50, size: 15, fill: 'solid', color: 'accent' },
            { type: 'square', x: 70, y: 50, size: 15, fill: 'solid', color: 'accent' },
          ],
        },
      },
    ],
    correctAnswer: 'C',
    explanation: 'Pola analogi (1 → 2): 1 bangun besar dipecah menjadi 2 bangun kecil sejenis yang berdampingan horizontal dengan warna isi dibalik (terisi → kosong). Diterapkan ke (3 → ?): 1 lingkaran besar kosong menjadi 2 lingkaran kecil terisi penuh berdampingan (C).'
  },

  // ===================== 10. FIGURAL - PENALARAN MATRIKS (No. 63 - 65) =====================
  {
    number: 63,
    category: 'TIU',
    subCategory: 'Figural - Penalaran Matriks',
    text: 'Perhatikan pola distribusi bentuk bangun dan corak isi pada setiap baris dan kolom matriks 3×3 berikut. Gambar manakah yang tepat untuk mengisi kotak kosong bertanda (?)?',
    figureData: {
      kind: 'matrix',
      panels: [
        // Row 1
        { shapes: [{ type: 'circle', x: 50, y: 50, size: 28, fill: 'none', color: 'light' }] },
        { shapes: [{ type: 'square', x: 50, y: 50, size: 28, fill: 'striped', color: 'accent' }] },
        { shapes: [{ type: 'triangle', x: 50, y: 52, size: 28, fill: 'solid', color: 'amber' }] },
        // Row 2
        { shapes: [{ type: 'square', x: 50, y: 50, size: 28, fill: 'solid', color: 'amber' }] },
        { shapes: [{ type: 'triangle', x: 50, y: 52, size: 28, fill: 'none', color: 'light' }] },
        { shapes: [{ type: 'circle', x: 50, y: 50, size: 28, fill: 'striped', color: 'accent' }] },
        // Row 3
        { shapes: [{ type: 'triangle', x: 50, y: 52, size: 28, fill: 'striped', color: 'accent' }] },
        { shapes: [{ type: 'circle', x: 50, y: 50, size: 28, fill: 'solid', color: 'amber' }] },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Persegi terisi penuh',
        score: 0,
        figure: { shapes: [{ type: 'square', x: 50, y: 50, size: 28, fill: 'solid', color: 'amber' }] },
      },
      {
        key: 'B',
        text: 'Persegi berarsir',
        score: 0,
        figure: { shapes: [{ type: 'square', x: 50, y: 50, size: 28, fill: 'striped', color: 'accent' }] },
      },
      {
        key: 'C',
        text: 'Lingkaran kosong',
        score: 0,
        figure: { shapes: [{ type: 'circle', x: 50, y: 50, size: 28, fill: 'none', color: 'light' }] },
      },
      {
        key: 'D',
        text: 'Persegi kosong',
        score: 5,
        figure: { shapes: [{ type: 'square', x: 50, y: 50, size: 28, fill: 'none', color: 'light' }] },
      },
      {
        key: 'E',
        text: 'Segitiga kosong',
        score: 0,
        figure: { shapes: [{ type: 'triangle', x: 50, y: 52, size: 28, fill: 'none', color: 'light' }] },
      },
    ],
    correctAnswer: 'D',
    explanation: 'Pada setiap baris dan kolom matriks, terdapat tepat satu Lingkaran, satu Persegi, dan satu Segitiga; serta tepat satu corak Kosong, satu Berarsir, dan satu Terisi Penuh. Pada baris ke-3 (dan kolom ke-3), bangun yang belum muncul adalah Persegi dan corak yang belum muncul adalah Kosong → Persegi kosong (D).'
  },
  {
    number: 64,
    category: 'TIU',
    subCategory: 'Figural - Penalaran Matriks',
    text: 'Amati hubungan antara kotak kiri, kotak tengah, dan kotak kanan pada setiap baris matriks 3×3 berikut. Gambar manakah yang tepat untuk melengkapi tanda tanya (?)?',
    figureData: {
      kind: 'matrix',
      panels: [
        // Row 1: horizontal line + vertical line = cross
        { shapes: [{ type: 'line', x: 50, y: 50, size: 32, rotation: 0, color: 'light' }] },
        { shapes: [{ type: 'line', x: 50, y: 50, size: 32, rotation: 90, color: 'light' }] },
        {
          shapes: [
            { type: 'line', x: 50, y: 50, size: 32, rotation: 0, color: 'light' },
            { type: 'line', x: 50, y: 50, size: 32, rotation: 90, color: 'light' },
          ],
        },
        // Row 2: outer square + inner solid circle = combined
        { shapes: [{ type: 'square', x: 50, y: 50, size: 34, fill: 'none', color: 'light' }] },
        { shapes: [{ type: 'circle', x: 50, y: 50, size: 13, fill: 'solid', color: 'accent' }] },
        {
          shapes: [
            { type: 'square', x: 50, y: 50, size: 34, fill: 'none', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 13, fill: 'solid', color: 'accent' },
          ],
        },
        // Row 3: outer diamond + inner cross = ?
        { shapes: [{ type: 'diamond', x: 50, y: 50, size: 36, fill: 'none', color: 'light' }] },
        { shapes: [{ type: 'cross', x: 50, y: 50, size: 15, color: 'amber' }] },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Belah ketupat kosong dengan tanda plus di dalamnya',
        score: 5,
        figure: {
          shapes: [
            { type: 'diamond', x: 50, y: 50, size: 36, fill: 'none', color: 'light' },
            { type: 'cross', x: 50, y: 50, size: 15, color: 'amber' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Belah ketupat terisi dengan lingkaran di dalamnya',
        score: 0,
        figure: {
          shapes: [
            { type: 'diamond', x: 50, y: 50, size: 36, fill: 'muted', color: 'light' },
            { type: 'circle', x: 50, y: 50, size: 13, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Persegi kosong dengan tanda plus di dalamnya',
        score: 0,
        figure: {
          shapes: [
            { type: 'square', x: 50, y: 50, size: 34, fill: 'none', color: 'light' },
            { type: 'cross', x: 50, y: 50, size: 15, color: 'amber' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Belah ketupat kosong dengan tanda silang miring (X) di dalamnya',
        score: 0,
        figure: {
          shapes: [
            { type: 'diamond', x: 50, y: 50, size: 36, fill: 'none', color: 'light' },
            { type: 'cross', x: 50, y: 50, size: 15, rotation: 45, color: 'amber' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Hanya tanda plus besar di tengah',
        score: 0,
        figure: {
          shapes: [
            { type: 'cross', x: 50, y: 50, size: 28, color: 'amber' },
          ],
        },
      },
    ],
    correctAnswer: 'A',
    explanation: 'Pola superposisi per baris: kotak kolom ke-3 merupakan gabungan (tumpukan) langsung dari elemen kolom ke-1 dan kolom ke-2. Pada baris ke-3, gabungan belah ketupat kosong dan tanda plus menghasilkan belah ketupat kosong berisi tanda plus di tengah (A).'
  },
  {
    number: 65,
    category: 'TIU',
    subCategory: 'Figural - Penalaran Matriks',
    text: 'Analisis pola rotasi panah dan jumlah titik kecil dari perspektif baris maupun kolom pada matriks 3×3 berikut. Gambar manakah yang seharusnya menempati tanda tanya (?)?',
    figureData: {
      kind: 'matrix',
      panels: [
        // Row 1 (1 dot)
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 0, fill: 'none', color: 'light' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 90, fill: 'none', color: 'light' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 180, fill: 'none', color: 'light' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        // Row 2 (2 dots)
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 90, fill: 'none', color: 'light' },
            { type: 'dot', x: 38, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 62, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 180, fill: 'none', color: 'light' },
            { type: 'dot', x: 38, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 62, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 270, fill: 'none', color: 'light' },
            { type: 'dot', x: 38, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 62, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        // Row 3 (3 dots)
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 180, fill: 'none', color: 'light' },
            { type: 'dot', x: 28, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 72, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
        {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 270, fill: 'none', color: 'light' },
            { type: 'dot', x: 28, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 72, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
      ],
    },
    options: [
      {
        key: 'A',
        text: 'Panah ke kanan (90°) dengan 3 titik',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 90, fill: 'none', color: 'light' },
            { type: 'dot', x: 28, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 72, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'B',
        text: 'Panah ke atas (0°) dengan 2 titik',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 0, fill: 'none', color: 'light' },
            { type: 'dot', x: 38, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 62, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'C',
        text: 'Panah ke bawah (180°) dengan 3 titik',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 180, fill: 'none', color: 'light' },
            { type: 'dot', x: 28, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 72, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'D',
        text: 'Panah ke atas (0°) dengan 3 titik',
        score: 5,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 0, fill: 'none', color: 'light' },
            { type: 'dot', x: 28, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 72, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
      },
      {
        key: 'E',
        text: 'Panah ke kiri (270°) dengan 3 titik',
        score: 0,
        figure: {
          shapes: [
            { type: 'arrow', x: 50, y: 40, size: 24, rotation: 270, fill: 'none', color: 'light' },
            { type: 'dot', x: 28, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 50, y: 80, size: 5, fill: 'solid', color: 'accent' },
            { type: 'dot', x: 72, y: 80, size: 5, fill: 'solid', color: 'accent' },
          ],
        },
      },
    ],
    correctAnswer: 'D',
    explanation: 'Baik bergerak ke kanan (per baris) maupun ke bawah (per kolom), panah selalu berputar +90° searah jarum jam: pada baris ke-3 polanya 180° → 270° → 0° (menghadap atas), dan pada kolom ke-3 polanya 180° → 270° → 0° (konsisten). Jumlah titik mengikuti nomor baris: Baris 1 = 1 titik, Baris 2 = 2 titik, Baris 3 = 3 titik. Jadi jawaban tepat adalah panah ke atas dengan 3 titik (D).'
  },
];
