import { QuestionSeed } from './types';

export const tkpQuestions: QuestionSeed[] = [
  // ===================== 1. PELAYANAN PUBLIK (No. 66 - 73) =====================
  {
    number: 66,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Menjelang penutupan loket pelayanan administrasi kependudukan, seorang warga lansia dari desa terpencil datang dengan tergesa-gesa untuk mengurus dokumen penting yang dibutuhkan untuk pengobatan keesokan harinya. Sikap Anda adalah...',
    options: [
      { key: 'A', text: 'Menjelaskan bahwa loket sudah akan tutup sehingga ia harus datang kembali besok pagi lebih awal', score: 2 },
      { key: 'B', text: 'Tetap melayani permohonannya dengan ramah, sigap, dan tuntas meskipun waktu pulang Anda bergeser beberapa menit', score: 5 },
      { key: 'C', text: 'Menerima berkasnya saja terlebih dahulu dan memintanya pulang agar diambil minggu depan', score: 3 },
      { key: 'D', text: 'Meminta rekan lain yang masih berada di ruangan untuk memeriksa berkasnya agar Anda bisa segera pulang', score: 4 },
      { key: 'E', text: 'Menegurnya karena tidak memperhatikan pengumuman jam operasional loket', score: 1 },
    ],
    explanation: 'Pelayanan publik menuntut sikap ramah, respons cekatan, dan empati tanpa pamrih khususnya bagi kelompok rentan (lansia/darurat) hingga layanan tuntas.'
  },
  {
    number: 67,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Seorang pemohon layanan menyampaikan keluhan dengan nada tinggi di ruang tunggu karena terjadi kesalahan penulisan nama pada surat keterangan yang diterbitkan kantor Anda. Tindakan Anda adalah...',
    options: [
      { key: 'A', text: 'Membalas dengan nada tegas agar pemohon menghormati petugas di tempat umum', score: 1 },
      { key: 'B', text: 'Menyampaikan bahwa kesalahan itu dibuat oleh petugas shift sebelumnya sehingga ia perlu menunggu petugas tersebut', score: 2 },
      { key: 'C', text: 'Tetap tenang, mendengarkan keluhannya dengan empati, meminta maaf, dan segera memproses perbaikan suratnya secara prioritas', score: 5 },
      { key: 'D', text: 'Mempersilakan pemohon mengisi formulir pengaduan dan memintanya menunggu antrean reguler kembali', score: 3 },
      { key: 'E', text: 'Mengajak pemohon ke ruang konsultasi agar situasi tenang lalu mengarahkannya memperbaiki data', score: 4 },
    ],
    explanation: 'Kualitas pelayanan publik terlihat saat menangani komplain: tetap tenang, empatik, mengakui kekeliruan secara profesional, dan segera memberi solusi cepat.'
  },
  {
    number: 68,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Seorang warga penyandang disabilitas tunanetra datang ke kantor Anda untuk mengurus pendaftaran layanan publik yang biasanya mengharuskan pengisian formulir secara mandiri di layar sentuh. Sikap Anda...',
    options: [
      { key: 'A', text: 'Memintanya datang kembali bersama anggota keluarga agar ada yang membantu mengisi formulir', score: 2 },
      { key: 'B', text: 'Memberikan pengarahan singkat dari balik meja loket tentang letak tombol pada layar', score: 3 },
      { key: 'C', text: 'Menanyakan terlebih dahulu apakah sistem kantor memang wajib melayani pemohon disabilitas tanpa pendamping', score: 1 },
      { key: 'D', text: 'Mendampingi secara aktif dengan sopan, membacakan setiap isian formulir secara jelas, dan memastikan seluruh keperluannya terselesaikan dengan nyaman', score: 5 },
      { key: 'E', text: 'Meminta petugas keamanan membantu menuntunnya menuju kursi tunggu sementara Anda mencari formulir cetak', score: 4 },
    ],
    explanation: 'Pelayanan publik inklusif dan aksesibel merupakan kewajiban aparatur negara agar setiap warga negara memperoleh layanan setara tanpa hambatan.'
  },
  {
    number: 69,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Setelah pelayanan selesai dengan cepat dan lancar, seorang warga merasa sangat terbantu lalu menyelipkan amplop berisi uang terima kasih di meja loket Anda. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menolak amplop tersebut dengan sopan dan menjelaskan bahwa pelayanan yang diberikan merupakan tugas resmi tanpa dipungut biaya', score: 5 },
      { key: 'B', text: 'Menerimanya agar tidak menyinggung perasaan warga lalu memasukkannya ke kotak amal', score: 2 },
      { key: 'C', text: 'Mengembalikan amplop tersebut sambil meminta warga memberikan ulasan bintang lima di media sosial Anda', score: 3 },
      { key: 'D', text: 'Membiarkan amplop di meja dan baru mengambilnya setelah warga meninggalkan gedung', score: 1 },
      { key: 'E', text: 'Menolak sambil mengarahkan warga bahwa jika ingin mengapresiasi cukup mengisi survei kepuasan masyarakat resmi', score: 4 },
    ],
    explanation: 'Pelayanan publik yang berintegritas bersifat tanpa pamrih dan bebas pungutan liar/gratifikasi. Menolak secara santun sembari menegaskan layanan gratis adalah standar tertinggi (poin 5).'
  },
  {
    number: 70,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Berdasarkan hasil survei kepuasan masyarakat triwulan ini, banyak warga mengeluhkan alur pengurusan izin di unit Anda terlalu berbelit dan petunjuk persyaratannya kurang jelas. Sebagai staf pelayanan, langkah yang paling tepat Anda lakukan adalah...',
    options: [
      { key: 'A', text: 'Menganggap keluhan tersebut wajar karena masyarakat memang sering tidak membaca papan pengumuman', score: 1 },
      { key: 'B', text: 'Menunggu rapat evaluasi akhir tahun untuk membahas hasil survei tersebut', score: 2 },
      { key: 'C', text: 'Menyusun usulan penyederhanaan informasi alur layanan beserta infografis persyaratan yang mudah dipahami, lalu mengajukannya kepada pimpinan untuk perbaikan berkelanjutan', score: 5 },
      { key: 'D', text: 'Menjelaskan secara lebih rinci kepada setiap pemohon yang bertanya di loket Anda saja', score: 4 },
      { key: 'E', text: 'Membagikan hasil survei di grup internal tanpa menyampaikan gagasan perbaikan', score: 3 },
    ],
    explanation: 'Indikator Pelayanan Publik mencakup upaya memperbaiki kualitas pelayanan secara berkesinambungan melalui inisiatif konkret yang solutif.'
  },
  {
    number: 71,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Saat antrean loket sangat panjang, seorang kenalan lama Anda menghampiri secara langsung dan meminta berkasnya didahulukan karena ia sedang terburu-buru menghadiri acara lain. Sikap Anda...',
    options: [
      { key: 'A', text: 'Memproses berkasnya lebih dahulu secara diam-diam agar cepat selesai', score: 1 },
      { key: 'B', text: 'Menjelaskan dengan ramah namun tegas bahwa seluruh pemohon dilayani sesuai nomor antrean demi keadilan bersama, lalu mengarahkannya mengambil nomor antrean', score: 5 },
      { key: 'C', text: 'Meminta izin kepada pemohon di urutan depan apakah bersedia mendahulukan kenalan Anda', score: 2 },
      { key: 'D', text: 'Menyuruhnya menunggu di ruang belakang hingga loket agak sepi baru dilayani', score: 3 },
      { key: 'E', text: 'Menolak permintaannya tanpa banyak bicara karena merasa terganggu', score: 4 },
    ],
    explanation: 'Pelayanan publik harus adil, nondiskriminatif, dan tetap disampaikan dengan komunikasi yang ramah serta tegas menolak perlakuan istimewa.'
  },
  {
    number: 72,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Sistem jaringan aplikasi pelayanan di kantor Anda mendadak mengalami gangguan teknis dari pusat sehingga proses penerbitan surat tertunda sekitar 30 menit, sementara ruang tunggu mulai penuh. Langkah Anda...',
    options: [
      { key: 'A', text: 'Tetap diam di balik meja menunggu jaringan pulih agar tidak ditanya-tanya pemohon', score: 1 },
      { key: 'B', text: 'Menyampaikan permohonan maaf dan informasi transparan mengenai kendala serta estimasi waktu pemulihan kepada pemohon, sembari memeriksa kelengkapan berkas secara manual agar langsung siap input begitu sistem pulih', score: 5 },
      { key: 'C', text: 'Meminta seluruh pemohon pulang dan kembali lagi keesokan harinya', score: 2 },
      { key: 'D', text: 'Menginformasikan adanya gangguan sistem di papan pengumuman lalu menunggu di ruang staf', score: 3 },
      { key: 'E', text: 'Melaporkan gangguan kepada tim IT dan memberi tahu pemohon yang menanyakan di loket', score: 4 },
    ],
    explanation: 'Respons cekatan dan transparan saat kendala terjadi menjaga kepercayaan publik, ditambah langkah proaktif verifikasi awal agar waktu tunggu tidak terbuang.'
  },
  {
    number: 73,
    category: 'TKP',
    subCategory: 'Pelayanan Publik',
    text: 'Seorang warga mendatangi loket Anda untuk mengurus suatu izin usaha, tetapi ternyata kewenangan penerbitan izin tersebut berada di dinas lain yang letaknya di gedung berbeda. Sikap Anda...',
    options: [
      { key: 'A', text: 'Mengatakan singkat bahwa ia salah kantor lalu memanggil nomor antrean berikutnya', score: 1 },
      { key: 'B', text: 'Menjelaskan dengan ramah bahwa layanan tersebut berada di dinas lain sambil menyebutkan nama dinasnya', score: 3 },
      { key: 'C', text: 'Menyarankannya mencari sendiri informasi lokasi dinas terkait melalui internet', score: 2 },
      { key: 'D', text: 'Menjelaskan dengan sopan instansi yang berwenang, memberikan informasi lokasi dan persyaratan umumnya jika diketahui, atau mengarahkannya ke meja informasi terpadu', score: 5 },
      { key: 'E', text: 'Menuliskan nama dinas tujuan pada selembar kertas agar tidak lupa', score: 4 },
    ],
    explanation: 'Pelayanan prima tidak membiarkan warga kebingungan meski di luar tupoksi langsung; memberikan panduan jelas dan ramah mencerminkan kepedulian pelayan publik.'
  },

  // ===================== 2. JEJARING KERJA (No. 74 - 80) =====================
  {
    number: 74,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Instansi Anda ditugaskan menyusun program penurunan stunting terpadu yang memerlukan data dan dukungan dari Dinas Kesehatan, Dinas Sosial, serta pemerintah desa. Sebagai ketua tim pelaksana, pendekatan pertama yang Anda lakukan adalah...',
    options: [
      { key: 'A', text: 'Menyusun rencana kerja secara sepihak di unit Anda terlebih dahulu lalu mengirimkannya sebagai keputusan final ke dinas lain', score: 2 },
      { key: 'B', text: 'Menginisiasi forum koordinasi lintas sektor sejak tahap perencanaan untuk menyamakan visi, berbagi data, dan membagi peran aktif masing-masing pihak', score: 5 },
      { key: 'C', text: 'Menjalankan bagian tugas instansi sendiri tanpa menunggu keterlibatan instansi lain', score: 1 },
      { key: 'D', text: 'Mengirim surat permintaan data resmi dan menunggu balasan tertulis dari masing-masing dinas', score: 3 },
      { key: 'E', text: 'Berdiskusi informal dengan rekan yang dikenal di Dinas Kesehatan terlebih dahulu', score: 4 },
    ],
    explanation: 'Jejaring kerja bertujuan membangun kolaborasi internal dan eksternal yang mendorong peran aktif berbagai pihak sejak awal demi tercapainya tujuan bersama.'
  },
  {
    number: 75,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Anda mewakili instansi menghadiri rapat koordinasi nasional bersama perwakilan berbagai kementerian dan pemerintah daerah. Pada sesi jeda istirahat, sikap yang paling tepat untuk memperkuat jejaring kerja adalah...',
    options: [
      { key: 'A', text: 'Duduk menyendiri sambil memainkan ponsel hingga sesi rapat berikutnya dimulai', score: 1 },
      { key: 'B', text: 'Hanya berbincang dengan rekan serombongan dari instansi sendiri', score: 2 },
      { key: 'C', text: 'Menyapa peserta yang duduk di meja sebelah secara singkat jika mereka menyapa lebih dulu', score: 3 },
      { key: 'D', text: 'Aktif memperkenalkan diri, bertukar gagasan mengenai praktik baik layanan, dan menjalin kontak kerja sama dengan perwakilan instansi terkait', score: 5 },
      { key: 'E', text: 'Mengikuti diskusi ringan dengan beberapa peserta dari daerah yang berdekatan', score: 4 },
    ],
    explanation: 'Kemampuan membangun dan memelihara kemitraan strategis secara proaktif dalam forum lintas instansi merupakan inti kompetensi jejaring kerja.'
  },
  {
    number: 76,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Terjadi miskomunikasi antara divisi data dan divisi operasional di kantor Anda sehingga laporan triwulan terhambat. Kedua pihak saling menyalahkan terkait format data yang dikirim. Sikap Anda sebagai anggota tim lintas divisi adalah...',
    options: [
      { key: 'A', text: 'Membela divisi asal Anda karena merasa format dari divisi Anda sudah sesuai kebiasaan lama', score: 1 },
      { key: 'B', text: 'Memilih tidak ikut campur agar tidak menimbulkan ketegangan dengan salah satu divisi', score: 2 },
      { key: 'C', text: 'Memfasilitasi pertemuan singkat perwakilan kedua divisi untuk menyepakati standar format data bersama agar pekerjaan kembali lancar', score: 5 },
      { key: 'D', text: 'Melaporkan perdebatan kedua divisi kepada pimpinan agar pimpinan yang menjatuhkan teguran', score: 3 },
      { key: 'E', text: 'Membantu menyesuaikan ulang sebagian data secara pribadi sambil menyarankan koordinasi lebih baik ke depan', score: 4 },
    ],
    explanation: 'Kolaborasi internal yang sehat menyelesaikan hambatan secara konstruktif lewat dialog penyelarasan standar bersama, bukan saling menyalahkan.'
  },
  {
    number: 77,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Seorang pegawai baru baru saja ditempatkan di subbagian sebelah Anda dan tampak masih canggung serta kesulitan memahami alur koordinasi antarunit. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menyambutnya dengan hangat, mengenalkannya kepada rekan lintas unit, dan bersedia menjadi teman diskusi jika ia membutuhkan informasi alur kerja', score: 5 },
      { key: 'B', text: 'Menyapa saat berpapasan dan membantunya apabila ia datang bertanya langsung', score: 4 },
      { key: 'C', text: 'Membiarkannya belajar mandiri karena setiap pegawai baru memang perlu beradaptasi sendiri', score: 2 },
      { key: 'D', text: 'Memberinya tautan dokumen struktur organisasi agar ia membacanya sendiri', score: 3 },
      { key: 'E', text: 'Tidak terlalu menghiraukannya karena bukan bagian dari subbagian kerja Anda', score: 1 },
    ],
    explanation: 'Membangun hubungan kerja yang suportif sejak awal memperkuat jejaring internal dan mempercepat sinergi seluruh pegawai dalam organisasi.'
  },
  {
    number: 78,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Unit kerja Anda membutuhkan masukan akademis untuk menyempurnakan kebijakan pelayanan publik daerah, sementara anggaran konsultansi sangat terbatas. Langkah kolaboratif yang paling efektif adalah...',
    options: [
      { key: 'A', text: 'Membatalkan penyempurnaan kebijakan sampai tersedia anggaran konsultan swasta tahun depan', score: 1 },
      { key: 'B', text: 'Menyusun kebijakan secara tertutup di internal unit tanpa masukan pihak luar', score: 2 },
      { key: 'C', text: 'Menjajaki kemitraan kerja sama dengan perguruan tinggi setempat dan forum komunitas masyarakat melalui skema pengabdian masyarakat dan diskusi publik', score: 5 },
      { key: 'D', text: 'Mencari referensi artikel daring seadanya tanpa melibatkan pemangku kepentingan lokal', score: 3 },
      { key: 'E', text: 'Meminta pendapat informal dari satu orang dosen yang merupakan kenalan pribadi', score: 4 },
    ],
    explanation: 'Jejaring kerja eksternal (kolaborasi pentahelix dengan akademisi dan masyarakat) mampu menghadirkan solusi berkualitas tinggi meski di tengah keterbatasan anggaran.'
  },
  {
    number: 79,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Rekan dari unit kerja lain meminta bantuan informasi data rekapitulasi kegiatan yang kebetulan Anda kelola untuk mendukung penyusunan laporan kinerja instansi secara keseluruhan. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menolak karena permintaan tersebut dianggap menambah beban kerja di luar target harian Anda', score: 1 },
      { key: 'B', text: 'Menunda pengiriman data hingga seluruh pekerjaan rutin Anda benar-benar selesai meski tenggat laporan instansi sudah dekat', score: 2 },
      { key: 'C', text: 'Menyediakan data yang dibutuhkan secara akurat dan tepat waktu sesuai prosedur akses data guna mendukung kinerja instansi bersama', score: 5 },
      { key: 'D', text: 'Mengirimkan data mentah apa adanya tanpa keterangan agar rekan tersebut mengolah sendiri', score: 3 },
      { key: 'E', text: 'Menyarankan rekan tersebut mengajukan surat resmi berjenjang terlebih dahulu sambil menyiapkan sebagian datanya', score: 4 },
    ],
    explanation: 'Sinergi lintas unit dalam satu instansi menuntut sikap kooperatif berbagi informasi sesuai ketentuan demi pencapaian tujuan organisasi.'
  },
  {
    number: 80,
    category: 'TKP',
    subCategory: 'Jejaring Kerja',
    text: 'Setelah proyek kolaborasi antara instansi Anda dan dinas mitra selesai dilaksanakan dengan sukses, hal yang sebaiknya Anda lakukan untuk menjaga keberlanjutan jejaring kerja adalah...',
    options: [
      { key: 'A', text: 'Mengakhiri seluruh komunikasi karena target proyek telah tercapai', score: 1 },
      { key: 'B', text: 'Hanya menghubungi kembali pihak mitra jika suatu saat membutuhkan bantuan mendadak', score: 2 },
      { key: 'C', text: 'Mengirimkan ucapan terima kasih singkat melalui pesan teks kepada koordinator mitra', score: 4 },
      { key: 'D', text: 'Menyampaikan apresiasi resmi, berbagi hasil evaluasi keberhasilan bersama, dan menjaga komunikasi profesional untuk peluang sinergi ke depan', score: 5 },
      { key: 'E', text: 'Menyimpan nomor kontak mitra sebagai arsip pribadi tanpa tindak lanjut', score: 3 },
    ],
    explanation: 'Memelihara jejaring kerja bukan hanya saat proyek berlangsung, tetapi juga melalui apresiasi, umpan balik hasil, dan komunikasi berkelanjutan.'
  },

  // ===================== 3. SOSIAL BUDAYA (No. 81 - 87) =====================
  {
    number: 81,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Anda ditugaskan memimpin proyek bersama anggota tim yang berasal dari beragam suku, latar belakang budaya, dan gaya komunikasi—sebagian terbiasa menyampaikan pendapat secara langsung dan lugas, sebagian lain lebih halus dan tidak langsung. Sikap Anda...',
    options: [
      { key: 'A', text: 'Meminta seluruh anggota tim mengikuti gaya komunikasi Anda sepenuhnya demi keseragaman', score: 2 },
      { key: 'B', text: 'Menghargai perbedaan gaya komunikasi tersebut, membangun ruang dialog yang inklusif, dan menyepakati tata cara kerja bersama yang saling menghormati', score: 5 },
      { key: 'C', text: 'Mengelompokkan tugas berdasarkan kesamaan latar belakang daerah agar tidak terjadi salah paham', score: 1 },
      { key: 'D', text: 'Fokus pada capaian angka target saja tanpa memedulikan dinamika komunikasi antaranggotanya', score: 3 },
      { key: 'E', text: 'Membiarkan masing-masing bekerja dengan caranya sambil menengahi jika ada keluhan', score: 4 },
    ],
    explanation: 'Kompetensi sosial budaya menuntut kemampuan menghargai keragaman latar belakang dan membangun interaksi harmonis serta terintegrasi dalam tim.'
  },
  {
    number: 82,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Anda baru saja dimutasi ke daerah dengan tradisi lokal, bahasa daerah, dan kebiasaan sosial yang sangat berbeda dari daerah asal Anda. Agar dapat menjalankan tugas pelayanan secara efektif, langkah pertama Anda adalah...',
    options: [
      { key: 'A', text: 'Tetap mempertahankan seluruh kebiasaan lama tanpa perlu menyesuaikan diri dengan lingkungan baru', score: 1 },
      { key: 'B', text: 'Mempelajari adat istiadat dan kearifan lokal setempat, bersikap terbuka, serta menjalin silaturahmi dengan rekan kerja dan tokoh masyarakat', score: 5 },
      { key: 'C', text: 'Membatasi pergaulan hanya pada rekan perantau yang berasal dari daerah yang sama', score: 2 },
      { key: 'D', text: 'Menjalankan tugas kantor secara formal saja dan menghindari kegiatan sosial warga', score: 3 },
      { key: 'E', text: 'Mengamati kebiasaan masyarakat setempat secara perlahan sambil berinteraksi seperlunya', score: 4 },
    ],
    explanation: 'Kepekaan sosial budaya dan keterbukaan mempelajari kearifan lokal mempermudah penerimaan sosial serta meningkatkan efektivitas pelayanan publik.'
  },
  {
    number: 83,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Dalam rapat penyusunan jadwal kegiatan bakti sosial dan pelatihan warga, tanggal yang diusulkan bertepatan dengan hari besar keagamaan yang dirayakan sebagian besar warga setempat. Sikap Anda...',
    options: [
      { key: 'A', text: 'Tetap melaksanakan kegiatan pada tanggal tersebut karena jadwal anggaran sudah disusun di kantor', score: 1 },
      { key: 'B', text: 'Mengusulkan penyesuaian jadwal ke hari lain yang menghormati hari besar keagamaan warga agar partisipasi masyarakat optimal dan suasana tetap harmonis', score: 5 },
      { key: 'C', text: 'Tetap mengadakan acara pada tanggal tersebut dengan peserta terbatas dari kelompok lain saja', score: 2 },
      { key: 'D', text: 'Mengikuti saja keputusan rapat tanpa menyampaikan pertimbangan mengenai hari besar tersebut', score: 3 },
      { key: 'E', text: 'Menanyakan terlebih dahulu kepada pimpinan apakah kegiatan boleh digeser waktunya', score: 4 },
    ],
    explanation: 'Penghargaan terhadap keyakinan dan hari besar keagamaan masyarakat merupakan perwujudan nyata toleransi dan kepekaan sosial budaya.'
  },
  {
    number: 84,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Saat makan siang bersama di kantin kantor, salah seorang rekan melontarkan candaan yang menyinggung stereotip suku tertentu terhadap rekan baru sehingga suasana menjadi canggung. Sikap Anda...',
    options: [
      { key: 'A', text: 'Ikut tertawa agar suasana tidak terlihat kaku', score: 1 },
      { key: 'B', text: 'Mengalihkan pembicaraan ke topik netral lalu mengingatkan secara santun kepada rekan tersebut bahwa candaan berbasis stereotip suku sebaiknya dihindari demi saling menghargai', score: 5 },
      { key: 'C', text: 'Langsung memarahi rekan tersebut dengan keras di depan seluruh pengunjung kantin', score: 3 },
      { key: 'D', text: 'Diam saja karena menganggap itu sekadar candaan biasa di tempat kerja', score: 2 },
      { key: 'E', text: 'Menenangkan rekan baru setelah makan siang sambil memintanya tidak terlalu memikirkan candaan tersebut', score: 4 },
    ],
    explanation: 'Mewujudkan komunitas sosial yang harmonis memerlukan keberanian menghentikan stereotip/diskriminasi dengan cara yang bijak, santun, dan edukatif.'
  },
  {
    number: 85,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Instansi Anda akan melaksanakan program sosialisasi kesehatan di wilayah masyarakat adat yang memiliki tata krama khusus saat menerima tamu luar. Sebagai koordinator lapangan, persiapan terbaik Anda adalah...',
    options: [
      { key: 'A', text: 'Langsung datang pada hari pelaksanaan dan menjalankan susunan acara baku dari pusat', score: 2 },
      { key: 'B', text: 'Berkoordinasi lebih dulu dengan tokoh adat setempat, memahami tata krama lokal, serta menyelaraskan pendekatan sosialisasi agar saling menghormati', score: 5 },
      { key: 'C', text: 'Meminta warga adat menyesuaikan sepenuhnya dengan tata cara resmi pemerintahan', score: 1 },
      { key: 'D', text: 'Menyapa tokoh adat saat rombongan tiba di lokasi acara', score: 4 },
      { key: 'E', text: 'Membagikan brosur sosialisasi saja tanpa mengadakan dialog langsung dengan warga', score: 3 },
    ],
    explanation: 'Menghormati kearifan dan tata krama masyarakat adat melalui koordinasi sejak awal membangun kepercayaan dan harmonisasi program pemerintah.'
  },
  {
    number: 86,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Di lingkungan tempat tinggal Anda yang warganya majemuk dari berbagai agama dan profesi, diadakan kerja bakti membersihkan saluran air menjelang musim hujan pada hari Minggu pagi. Sikap Anda...',
    options: [
      { key: 'A', text: 'Tidak ikut serta dan tidak memberi kabar karena ingin beristirahat penuh di akhir pekan', score: 1 },
      { key: 'B', text: 'Hanya memberikan sumbangan uang tanpa pernah berinteraksi dengan tetangga', score: 3 },
      { key: 'C', text: 'Berpartisipasi aktif dalam kerja bakti bersama warga lain untuk mempererat kerukunan dan kepedulian sosial di lingkungan sekitar', score: 5 },
      { key: 'D', text: 'Datang sebentar hanya untuk absen agar tidak dibicarakan tetangga', score: 2 },
      { key: 'E', text: 'Ikut membantu di sekitar halaman rumah sendiri saja', score: 4 },
    ],
    explanation: 'Berbaur dan bergotong royong dalam lingkungan masyarakat yang majemuk membangun hubungan sosial positif dan integrasi komunitas.'
  },
  {
    number: 87,
    category: 'TKP',
    subCategory: 'Sosial Budaya',
    text: 'Dalam sebuah proyek lintas generasi di kantor, terjadi perbedaan cara pandang antara pegawai senior yang mengutamakan prosedur tertulis rinci dan pegawai muda yang menginginkan alur komunikasi serba cepat. Sikap Anda sebagai bagian dari tim...',
    options: [
      { key: 'A', text: 'Menganggap pendekatan generasi senior sudah usang dan harus ditinggalkan seluruhnya', score: 1 },
      { key: 'B', text: 'Hanya mendengarkan pendapat rekan yang seusia dengan Anda', score: 2 },
      { key: 'C', text: 'Menjembatani kedua perspektif dengan menghargai ketelitian pengalaman senior sekaligus mengadopsi efisiensi komunikasi modern yang disepakati bersama', score: 5 },
      { key: 'D', text: 'Menyerahkan keputusan sepenuhnya kepada pimpinan tanpa ikut berdiskusi', score: 3 },
      { key: 'E', text: 'Mengikuti cara kerja masing-masing selama tidak menimbulkan konflik terbuka', score: 4 },
    ],
    explanation: 'Keberagaman sosial budaya juga mencakup keberagaman generasi; sikap inklusif memadukan kekuatan tiap generasi demi keharmonisan dan kinerja tim.'
  },

  // ===================== 4. ADAPTASI TERHADAP PERKEMBANGAN TIK (No. 88 - 95) =====================
  {
    number: 88,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Instansi Anda mewajibkan seluruh pegawai mengaktifkan Multi-Factor Authentication (MFA/TOTP) seperti yang diterapkan pada sistem kepegawaian nasional. Beberapa rekan mengeluh proses login menjadi sedikit lebih panjang dan berniat membagikan kode OTP satu sama lain agar mudah. Sikap Anda...',
    options: [
      { key: 'A', text: 'Ikut membagikan kode OTP kepada rekan satu meja agar pekerjaan bisa saling menggantikan saat sibuk', score: 1 },
      { key: 'B', text: 'Segera mengaktifkan MFA pada akun pribadi, menjaga kerahasiaan kode OTP, serta mengedukasi rekan mengenai pentingnya keamanan akun dan perlindungan data', score: 5 },
      { key: 'C', text: 'Mengaktifkan MFA untuk diri sendiri saja tanpa peduli kebiasaan rekan lain', score: 4 },
      { key: 'D', text: 'Menunda aktivasi MFA hingga akun benar-benar diblokir sistem', score: 2 },
      { key: 'E', text: 'Meminta admin IT menonaktifkan fitur MFA bagi unit kerja Anda karena dianggap merepotkan', score: 3 },
    ],
    explanation: 'Adaptasi TIK 2026 menekankan penerimaan dan pemanfaatan teknologi secara bijak serta kepatuhan pada prinsip etis dan keamanan informasi (termasuk menjaga kerahasiaan MFA/OTP).'
  },
  {
    number: 89,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Sebagai ASN di era kecerdasan buatan (Artificial Intelligence/AI), Anda melihat perangkat AI generatif sangat membantu meringkas draf surat dan menganalisis referensi. Namun Anda sedang mengerjakan dokumen yang memuat data pribadi warga (NIK dan alamat lengkap). Sikap Anda yang paling bijak dan etis adalah...',
    options: [
      { key: 'A', text: 'Mengunggah langsung seluruh berkas berisi NIK warga ke layanan AI publik agar ringkasan selesai dalam hitungan detik', score: 1 },
      { key: 'B', text: 'Menolak penggunaan AI untuk segala jenis pekerjaan kantor termasuk penyusunan kerangka teks umum', score: 2 },
      { key: 'C', text: 'Memanfaatkan AI secara bijak hanya untuk referensi umum atau draf nonrahasia tanpa pernah memasukkan data pribadi/rahasia negara, serta tetap memverifikasi akurasinya secara manual', score: 5 },
      { key: 'D', text: 'Menggunakan AI publik setelah menghapus sebagian kecil nama warga saja meski NIK masih tercantum', score: 3 },
      { key: 'E', text: 'Menunggu peraturan rinci keluar dulu sambil hanya memakai pengolah kata biasa untuk semua tugas', score: 4 },
    ],
    explanation: 'Pemanfaatan TIK modern seperti AI harus diimbangi kepatuhan pada prinsip etis, perlindungan data pribadi (UU PDP), dan verifikasi akurasi hasil kerja.'
  },
  {
    number: 90,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Kantor Anda baru saja bermigrasi ke aplikasi persuratan dan tanda tangan elektronik (e-Office) baru yang tampilannya cukup berbeda dari sistem lama. Sebagai pegawai yang belum terbiasa dengan sistem baru tersebut, tindakan Anda...',
    options: [
      { key: 'A', text: 'Mengusulkan kembali menggunakan surat kertas manual karena dinilai lebih cepat bagi Anda', score: 1 },
      { key: 'B', text: 'Mempelajari buku panduan resmi, mencoba fitur-fiturnya secara mandiri, dan berdiskusi dengan tim IT/rekan hingga mahir mengoperasikannya', score: 5 },
      { key: 'C', text: 'Meminta staf honorer atau rekan lain selalu menginputkan surat atas nama akun Anda', score: 2 },
      { key: 'D', text: 'Menunggu jadwal pelatihan tatap muka resmi sebelum mau mencoba membuka aplikasi tersebut', score: 3 },
      { key: 'E', text: 'Menggunakan fitur dasarnya saja secukupnya tanpa mempelajari fitur pelacakan disposisi', score: 4 },
    ],
    explanation: 'Proaktif belajar dan menyesuaikan diri terhadap sistem digital baru menunjukkan kemampuan adaptasi TIK yang unggul.'
  },
  {
    number: 91,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Anda menerima pesan berantai di aplikasi percakapan yang mengatasnamakan instansi resmi dan menyertakan tautan pendaftaran program bantuan lengkap dengan permintaan pengisian data rekening dan kata sandi akun kepegawaian. Sikap Anda...',
    options: [
      { key: 'A', text: 'Langsung meneruskan pesan tersebut ke grup keluarga dan grup kantor agar mereka tidak ketinggalan informasi', score: 1 },
      { key: 'B', text: 'Membuka tautan tersebut sekadar untuk melihat tampilannya terlebih dahulu', score: 2 },
      { key: 'C', text: 'Tidak mengeklik tautan mencurigakan, memverifikasi keabsahan informasi melalui kanal resmi instansi, dan mengingatkan rekan kerja agar mewaspadai modus phishing', score: 5 },
      { key: 'D', text: 'Menghapus pesan tersebut di ponsel sendiri tanpa memberi tahu rekan lain', score: 4 },
      { key: 'E', text: 'Bertanya di grup umum apakah ada rekan yang sudah mencoba mengisi tautan tersebut', score: 3 },
    ],
    explanation: 'Literasi keamanan digital (mengenali phishing, tidak menyebar tautan palsu, verifikasi kanal resmi, dan edukasi rekan) adalah bagian penting pemanfaatan TIK secara bijak.'
  },
  {
    number: 92,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Unit kerja Anda masih merekap laporan bulanan dari 12 kecamatan dengan cara mengumpulkan file terpisah lewat pesan singkat sehingga sering terjadi salah salin dan keterlambatan. Inisiatif adaptasi TIK yang paling tepat Anda lakukan adalah...',
    options: [
      { key: 'A', text: 'Membiarkan pola lama berjalan karena sudah menjadi kebiasaan bertahun-tahun', score: 1 },
      { key: 'B', text: 'Merancang formulir atau lembar kerja kolaboratif daring yang terstruktur dan aman (sesuai aturan instansi) lalu mengusulkannya kepada pimpinan untuk mempermudah rekapitulasi', score: 5 },
      { key: 'C', text: 'Mengeluh kepada rekan kerja bahwa cara rekapitulasi saat ini sangat tidak efisien', score: 2 },
      { key: 'D', text: 'Meminta kecamatan mengirim file melalui surat elektronik saja tanpa mengubah format rekapnya', score: 4 },
      { key: 'E', text: 'Menunggu bagian IT pusat membuatkan aplikasi khusus pada tahun anggaran berikutnya', score: 3 },
    ],
    explanation: 'Pemanfaatan TIK yang adaptif mendorong efisiensi dan akurasi penyelesaian tugas melalui solusi digital praktis yang tetap mematuhi regulasi instansi.'
  },
  {
    number: 93,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Saat rapat koordinasi dilaksanakan secara daring (video conference) dengan peserta dari berbagai kabupaten, koneksi internet di ruangan Anda tiba-tiba tidak stabil sehingga suara Anda terputus-putus saat giliran memaparkan laporan. Langkah Anda...',
    options: [
      { key: 'A', text: 'Langsung keluar dari ruang rapat daring tanpa memberi kabar kepada moderator', score: 1 },
      { key: 'B', text: 'Tetap memaksakan berbicara panjang lebar meskipun peserta lain berulang kali mengatakan suara tidak terdengar', score: 2 },
      { key: 'C', text: 'Menonaktifkan kamera sementara untuk menghemat bandwidth, berpindah ke koneksi cadangan jika tersedia, serta mengirim ringkasan poin paparan di kolom chat/moderator agar rapat tetap efektif', score: 5 },
      { key: 'D', text: 'Meminta rapat dihentikan hingga jaringan kantor Anda benar-benar pulih', score: 3 },
      { key: 'E', text: 'Meminta rekan satu tim melanjutkan paparan sementara Anda mencoba menyambungkan ulang jaringan', score: 4 },
    ],
    explanation: 'Kecakapan teknis dan keluwesan menghadapi kendala perangkat daring memastikan komunikasi kerja tetap berjalan lancar tanpa mengganggu forum.'
  },
  {
    number: 94,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Anda menemukan sebuah celah teknis ringan pada portal informasi publik instansi yang menyebabkan salah satu tautan unduhan panduan tidak berfungsi dan menampilkan pesan kesalahan server. Sikap Anda...',
    options: [
      { key: 'A', text: 'Mengambil tangkapan layar lalu mengunggahnya di media sosial pribadi untuk menyindir tim IT', score: 1 },
      { key: 'B', text: 'Mendiamkannya karena pemeliharaan situs web bukan tugas pokok Anda', score: 2 },
      { key: 'C', text: 'Segera mendokumentasikan detail kendala tersebut dan melaporkannya secara konstruktif ke tim pengelola TIK/admin portal agar cepat diperbaiki', score: 5 },
      { key: 'D', text: 'Menyampaikan secara sambil lalu saat kebetulan bertemu staf IT di kantin', score: 4 },
      { key: 'E', text: 'Menunggu apakah ada masyarakat yang melapor melalui layanan pengaduan', score: 3 },
    ],
    explanation: 'Etika TIK dan tanggung jawab bersama terhadap layanan digital instansi ditunjukkan dengan pelaporan kendala secara cepat dan profesional melalui jalur internal.'
  },
  {
    number: 95,
    category: 'TKP',
    subCategory: 'Adaptasi TIK',
    text: 'Seorang rekan kerja senior kesulitan mengoperasikan fitur pemindaian dan kompresi berkas PDF pada sistem pengarsipan elektronik baru sehingga pekerjaannya tertumpuk. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menyindirnya bahwa di zaman sekarang seharusnya semua orang sudah paham komputer', score: 1 },
      { key: 'B', text: 'Mengerjakan seluruh berkas miliknya setiap hari tanpa mengajarinya cara melakukannya', score: 3 },
      { key: 'C', text: 'Meluangkan waktu di sela tugas untuk membimbingnya langkah demi langkah dengan sabar serta membuatkan catatan panduan singkat agar ia dapat mandiri ke depannya', score: 5 },
      { key: 'D', text: 'Menyarankannya mencari tutorial sendiri di internet saat di rumah', score: 2 },
      { key: 'E', text: 'Membantu menyelesaikan sebagian berkasnya yang mendesak lalu mengarahkannya bertanya ke admin IT', score: 4 },
    ],
    explanation: 'Adaptasi TIK di lingkungan organisasi makin optimal bila disertai sikap kolaboratif membantu rekan kerja meningkatkan literasi digital secara mandiri.'
  },

  // ===================== 5. PROFESIONALISME (No. 96 - 103) =====================
  {
    number: 96,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Anda sedang menyelesaikan analisis laporan yang tenggat waktunya dua jam lagi untuk bahan rapat pimpinan, tiba-tiba seorang rekan meminta Anda membantunya merapikan presentasi kegiatan minggu depan. Sikap Anda...',
    options: [
      { key: 'A', text: 'Langsung meninggalkan laporan utama Anda agar rekan tersebut tidak kecewa', score: 2 },
      { key: 'B', text: 'Menyampaikan dengan santun bahwa Anda sedang menuntaskan laporan mendesak dan berjanji membantu atau memberi masukan setelah laporan selesai', score: 5 },
      { key: 'C', text: 'Menolak dengan nada ketus karena merasa fokus kerja Anda diganggu', score: 3 },
      { key: 'D', text: 'Mengabaikan permintaannya dan berpura-pura tidak mendengar', score: 1 },
      { key: 'E', text: 'Menyarankan rekan tersebut meminta bantuan staf lain yang pekerjaannya sedang longgar', score: 4 },
    ],
    explanation: 'Profesionalisme menuntut ketepatan menentukan skala prioritas berdasarkan urgensi dan tenggat waktu, disertai komunikasi asertif dan sopan.'
  },
  {
    number: 97,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Setelah laporan bulanan dikirimkan ke pimpinan, Anda baru menyadari terdapat kesalahan input angka pada salah satu tabel lampiran yang dapat memengaruhi kesimpulan rapat esok pagi. Tindakan Anda...',
    options: [
      { key: 'A', text: 'Membiarkannya saja dan berharap pimpinan tidak memeriksa tabel lampiran secara detail', score: 1 },
      { key: 'B', text: 'Segera mengakui kekeliruan secara jujur kepada pimpinan, mengirimkan versi revisi yang sudah diverifikasi ulang, dan menerapkan daftar periksa agar tidak terulang', score: 5 },
      { key: 'C', text: 'Menunggu hingga rapat dimulai baru meralat angkanya secara lisan jika ditanyakan', score: 3 },
      { key: 'D', text: 'Menyalahkan staf pengumpul data awal sebagai penyebab kekeliruan angka tersebut', score: 2 },
      { key: 'E', text: 'Langsung mengirim ulang file revisi tanpa penjelasan mengenai bagian yang berubah', score: 4 },
    ],
    explanation: 'Akuntabilitas dan integritas profesional berarti berani mengakui kesalahan secara terbuka, memperbaikinya secara tuntas sebelum berdampak luas, serta melakukan pencegahan.'
  },
  {
    number: 98,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Pada hari libur akhir pekan, pimpinan menghubungi Anda karena ada penugasan mendadak dari kementerian pusat untuk menyiapkan data evaluasi prioritas yang wajib dikirim Senin pagi. Sikap Anda...',
    options: [
      { key: 'A', text: 'Tidak membalas pesan pimpinan sama sekali hingga jam masuk kantor hari Senin', score: 1 },
      { key: 'B', text: 'Menyanggupi penugasan tersebut dengan penuh tanggung jawab dan menyelesaikannya secara akurat demi kelancaran kinerja instansi', score: 5 },
      { key: 'C', text: 'Menolak dengan alasan hari libur adalah hak mutlak pegawai tanpa pengecualian', score: 2 },
      { key: 'D', text: 'Menyarankan pimpinan menunjuk rekan lain yang tinggal lebih dekat dengan kantor', score: 3 },
      { key: 'E', text: 'Menyanggupi membantu sebisanya dari rumah selama tidak mengganggu agenda pribadi', score: 4 },
    ],
    explanation: 'Komitmen dalam bekerja dan berkontribusi dalam organisasi terlihat dari kesiapsiagaan dan rasa tanggung jawab menghadapi kebutuhan mendesak instansi.'
  },
  {
    number: 99,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Dalam forum evaluasi kinerja, ide perbaikan alur kerja yang Anda ajukan dikritik cukup tajam oleh rekan kerja lain karena dinilai belum memperhitungkan keterbatasan sumber daya lapangan. Respons Anda...',
    options: [
      { key: 'A', text: 'Tersinggung dan memilih diam tidak mau lagi berkontribusi dalam rapat berikutnya', score: 1 },
      { key: 'B', text: 'Membalas mengkritik kelemahan kinerja unit rekan tersebut agar seimbang', score: 2 },
      { key: 'C', text: 'Menerima kritik tersebut dengan kepala dingin, berterima kasih atas perspektif lapangannya, dan mengajak menyempurnakan rancangan agar lebih realistis', score: 5 },
      { key: 'D', text: 'Mempertahankan seluruh ide awal tanpa perubahan karena merasa sudah menyusunnya dengan susah payah', score: 3 },
      { key: 'E', text: 'Mencatat kritik tersebut untuk dipertimbangkan sendiri setelah rapat selesai', score: 4 },
    ],
    explanation: 'Profesionalisme mencerminkan kedewasaan emosional, objektivitas, dan keterbukaan terhadap masukan konstruktif demi kualitas hasil kerja organisasi.'
  },
  {
    number: 100,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Atasan memercayakan Anda memimpin presentasi capaian program unit di hadapan pejabat eselon tinggi dua hari lagi, padahal Anda belum pernah memaparkan materi di forum setingkat itu sebelumnya. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menolak penugasan tersebut karena takut melakukan kesalahan di hadapan pejabat tinggi', score: 1 },
      { key: 'B', text: 'Mengusulkan rekan lain yang menurut Anda lebih terbiasa berbicara di depan umum', score: 2 },
      { key: 'C', text: 'Menerima kepercayaan tersebut dengan percaya diri, mendalami seluruh data pendukung secara akurat, dan berlatih penyampaian materi semaksimal mungkin', score: 5 },
      { key: 'D', text: 'Menerima tugas dengan cemas dan berharap sesi tanya jawab tidak terlalu mendalam', score: 3 },
      { key: 'E', text: 'Menerima penugasan sambil meminta rekan senior mendampingi untuk menjawab pertanyaan sulit', score: 4 },
    ],
    explanation: 'Menampilkan keahlian, keberanian mengambil tanggung jawab, dan persiapan matang merupakan cerminan profesionalisme dan semangat berprestasi.'
  },
  {
    number: 101,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Anda mengetahui beberapa rekan kerja sering menggunakan printer, kertas, dan kendaraan operasional kantor untuk keperluan pribadi di luar kedinasan. Sikap Anda...',
    options: [
      { key: 'A', text: 'Ikut menggunakannya sesekali karena menganggap hal tersebut sudah lumrah di kantor', score: 1 },
      { key: 'B', text: 'Menggunakannya hanya untuk keperluan pribadi yang bersifat mendesak saja', score: 2 },
      { key: 'C', text: 'Konsisten hanya memakai fasilitas negara untuk kepentingan dinas serta mengingatkan rekan secara santun mengenai tata tertib penggunaan aset negara', score: 5 },
      { key: 'D', text: 'Menjaga diri agar tidak ikut melakukannya tanpa menegur rekan sama sekali', score: 4 },
      { key: 'E', text: 'Menyebarkan sindiran tidak langsung melalui status media sosial', score: 3 },
    ],
    explanation: 'Akuntabilitas dan integritas profesional meliputi disiplin menjaga amanah aset negara dan mendorong kepatuhan etika kerja di lingkungan kantor.'
  },
  {
    number: 102,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Peraturan teknis terbaru terkait bidang jabatan fungsional Anda baru saja diterbitkan dan mengubah beberapa standar penyusunan dokumen kerja. Langkah pertama Anda sebagai ASN profesional adalah...',
    options: [
      { key: 'A', text: 'Tetap menggunakan standar lama sampai ada teguran langsung dari pemeriksa', score: 1 },
      { key: 'B', text: 'Segera mempelajari regulasi terbaru secara menyeluruh, menyesuaikan standar kerja pribadi, dan berbagi ringkasan perubahan dengan rekan satu bidang', score: 5 },
      { key: 'C', text: 'Menunggu jadwal sosialisasi resmi dari pusat sebelum membaca peraturan tersebut', score: 3 },
      { key: 'D', text: 'Membaca sekilas bagian daftar isinya saja jika sewaktu-waktu diperlukan', score: 2 },
      { key: 'E', text: 'Mempelajari bagian yang langsung menyangkut tugas harian Anda saja', score: 4 },
    ],
    explanation: 'Pembaruan kompetensi secara proaktif mengikuti regulasi terbaru menunjukkan keahlian bidang dan komitmen profesional yang tinggi.'
  },
  {
    number: 103,
    category: 'TKP',
    subCategory: 'Profesionalisme',
    text: 'Anda memperoleh penugasan dinas lapangan selama satu minggu di wilayah yang minim fasilitas dibandingkan kantor induk, sementara pekerjaan tersebut krusial bagi ketepatan data nasional. Sikap Anda...',
    options: [
      { key: 'A', text: 'Mencari alasan kesehatan agar penugasan dialihkan kepada pegawai lain', score: 1 },
      { key: 'B', text: 'Menjalani tugas dengan mengeluhkan keterbatasan fasilitas setiap hari di grup kantor', score: 2 },
      { key: 'C', text: 'Menjalankan penugasan secara total, mempersiapkan perlengkapan yang dibutuhkan sejak awal, dan memastikan data lapangan terkumpul lengkap serta akurat', score: 5 },
      { key: 'D', text: 'Menjalankan tugas sesuai standar minimal dan segera kembali lebih cepat begitu sebagian data terkumpul', score: 3 },
      { key: 'E', text: 'Menjalani penugasan dengan baik sambil berharap tidak ditempatkan lagi di lokasi serupa', score: 4 },
    ],
    explanation: 'Profesionalisme menuntut ketangguhan, kesiapan teknis, dan komitmen menuntaskan tugas berkualitas tinggi di berbagai kondisi lapangan.'
  },

  // ===================== 6. ANTI RADIKALISME (No. 104 - 110) =====================
  {
    number: 104,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Anda melihat sebuah grup percakapan informal yang diikuti beberapa pegawai mulai sering membagikan konten provokatif yang merendahkan keyakinan agama lain serta mengajak menolak simbol-simbol negara. Sikap Anda...',
    options: [
      { key: 'A', text: 'Ikut meneruskan konten tersebut ke rekan lain untuk melihat tanggapan mereka', score: 1 },
      { key: 'B', text: 'Membiarkannya saja karena menganggap setiap orang bebas berpendapat apa pun di grup pribadi', score: 2 },
      { key: 'C', text: 'Mengingatkan secara bijak dan tegas tentang etika ASN, nilai Pancasila, serta bahaya konten intoleran, dan melaporkannya melalui saluran pembinaan kepegawaian jika terus berlanjut', score: 5 },
      { key: 'D', text: 'Langsung keluar dari grup tanpa memberikan tanggapan atau laporan apa pun', score: 3 },
      { key: 'E', text: 'Melaporkan tangkapan layar ke bagian kepegawaian tanpa berdebat di dalam grup', score: 4 },
    ],
    explanation: 'Sikap anti radikalisme menuntut keberanian berpikir dan bertindak bijak untuk mencegah penyebaran intoleransi dan narasi anti-Pancasila secara edukatif maupun prosedural.'
  },
  {
    number: 105,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Seorang rekan kerja mengajak Anda mengikuti kajian tertutup di luar kantor yang materinya terang-terangan menyebarkan pemikiran bahwa sistem pemerintahan berdasarkan Pancasila dan UUD 1945 harus diganti dengan paham eksklusif tertentu. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menolak ajakan tersebut secara tegas dan santun, menegaskan komitmen Anda sebagai warga negara dan ASN pada Pancasila, serta berupaya meluruskan pandangannya secara dialogis', score: 5 },
      { key: 'B', text: 'Ikut hadir sekali saja demi menjaga perasaan rekan kerja tersebut', score: 1 },
      { key: 'C', text: 'Menolak dengan alasan sibuk tanpa pernah menjelaskan sikap prinsip Anda', score: 3 },
      { key: 'D', text: 'Menolak secara tegas dan langsung memutus seluruh komunikasi kerja dengannya', score: 4 },
      { key: 'E', text: 'Meminta materi tertulisnya terlebih dahulu untuk dibaca di rumah', score: 2 },
    ],
    explanation: 'Anti radikalisme menolak segala bentuk ideologi yang bertentangan dengan Pancasila dengan sikap teguh, bijak, dan tetap mengedepankan pendekatan dialogis yang konstruktif.'
  },
  {
    number: 106,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Menjelang tahun politik, terjadi perbedaan pilihan politik yang cukup tajam di lingkungan kerja dan seorang rekan mencoba memaksakan pilihannya kepada pegawai lain dengan ancaman pengucilan sosial. Sikap Anda...',
    options: [
      { key: 'A', text: 'Ikut menekan pegawai yang berbeda pilihan agar seluruh ruangan kompak satu suara', score: 1 },
      { key: 'B', text: 'Menolak pemaksaan kehendak tersebut, mengingatkan asas netralitas ASN serta hak pilih pribadi yang dijamin konstitusi, dan menjaga suasana kerja tetap kondusif', score: 5 },
      { key: 'C', text: 'Berpura-pura mendukung pilihannya di depan umum agar tidak dikucilkan', score: 2 },
      { key: 'D', text: 'Menghindari semua diskusi dan bekerja sendiri tanpa menegur perilaku pemaksaan tersebut', score: 3 },
      { key: 'E', text: 'Menyampaikan secara pribadi kepada korban pengucilan agar tetap tenang dan tidak terpengaruh', score: 4 },
    ],
    explanation: 'Anti radikalisme menolak segala bentuk pemaksaan kehendak atas keyakinan pribadi (termasuk pilihan politik) serta menegakkan netralitas dan harmoni ASN.'
  },
  {
    number: 107,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Di lingkungan tempat tinggal Anda, muncul rencana sekelompok warga untuk membubarkan secara paksa kegiatan ibadah umat agama minoritas yang sebenarnya telah memiliki izin resmi dari pemerintah daerah. Sikap Anda sebagai warga negara dan ASN...',
    options: [
      { key: 'A', text: 'Menolak segala bentuk tindakan main hakim sendiri dan kekerasan, mengajak warga mengedepankan dialog damai serta menghormati hukum, dan berkoordinasi dengan pengurus RT/aparat berwenang', score: 5 },
      { key: 'B', text: 'Menutup pintu rumah dan tidak mau tahu urusan lingkungan sekitar', score: 2 },
      { key: 'C', text: 'Mendukung rencana pembubaran demi menuruti suara kelompok mayoritas', score: 1 },
      { key: 'D', text: 'Menyampaikan ketidaksetujuan secara diam-diam hanya kepada anggota keluarga sendiri', score: 3 },
      { key: 'E', text: 'Melaporkan situasi tersebut kepada aparat keamanan setempat agar segera ditangani', score: 4 },
    ],
    explanation: 'Anti radikalisme menolak perilaku kekerasan dan pemaksaan kehendak terhadap kebebasan beragama yang sah, serta mengedepankan supremasi hukum dan dialog damai.'
  },
  {
    number: 108,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Dalam rapat penyusunan program pembinaan generasi muda di instansi Anda, muncul dua usulan: fokus pada penguatan literasi kebangsaan yang inklusif atau pendekatan seragam yang melarang segala diskusi kritis tentang perbedaan pandangan. Sikap Anda...',
    options: [
      { key: 'A', text: 'Mendukung pelarangan seluruh diskusi perbedaan pandangan agar tidak muncul pendapat beragam', score: 1 },
      { key: 'B', text: 'Mendukung program literasi kebangsaan yang inklusif, membuka ruang dialog kritis yang sehat, serta menerima perbedaan pemikiran selama tidak bertentangan dengan ideologi Pancasila', score: 5 },
      { key: 'C', text: 'Tidak memberikan pendapat dan menyerahkan sepenuhnya kepada hasil voting', score: 3 },
      { key: 'D', text: 'Memilih pendekatan seragam karena dianggap lebih mudah diawasi pelaksanaannya', score: 2 },
      { key: 'E', text: 'Mendukung literasi kebangsaan inklusif dengan membatasi pesertanya pada kalangan tertentu saja', score: 4 },
    ],
    explanation: 'Sesuai KepmenPANRB 674/2026, anti radikalisme juga berarti mampu berpikir bijak dan menerima perbedaan ideologi/pemikiran yang tidak bertentangan dengan ideologi bangsa.'
  },
  {
    number: 109,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Anda mendapati seorang teman akrab di media sosial kerap mengomentari unggahan berita dengan ujaran kebencian yang menyerukan kekerasan terhadap kelompok tertentu. Sikap Anda...',
    options: [
      { key: 'A', text: 'Memberi tanda suka (like) sebagai bentuk solidaritas pertemanan', score: 1 },
      { key: 'B', text: 'Membalas komentarnya dengan kata-kata kasar di kolom publik agar ia jera', score: 2 },
      { key: 'C', text: 'Menghubunginya secara pribadi dengan cara bijak untuk mengingatkan bahaya ujaran kebencian serta dampak hukumnya, dan menggunakan fitur lapor platform jika ajakan kekerasan tetap dilakukan', score: 5 },
      { key: 'D', text: 'Membiarkannya karena khawatir merusak hubungan pertemanan lama', score: 3 },
      { key: 'E', text: 'Langsung memblokir akunnya tanpa komunikasi apa pun', score: 4 },
    ],
    explanation: 'Menolak seruan kekerasan secara tegas namun bijak melalui pendekatan personal yang santun sekaligus langkah preventif digital menunjukkan kedewasaan sikap anti radikalisme.'
  },
  {
    number: 110,
    category: 'TKP',
    subCategory: 'Anti Radikalisme',
    text: 'Unit kerja Anda ditugaskan merancang kampanye internal pencegahan ekstremisme dan intoleransi bagi pegawai baru. Pendekatan yang paling efektif dan bijak menurut Anda adalah...',
    options: [
      { key: 'A', text: 'Menyusun daftar kecurigaan terhadap pegawai berdasarkan penampilan fisik atau gaya berpakaian semata', score: 1 },
      { key: 'B', text: 'Mengadakan pembinaan interaktif tentang wawasan kebangsaan, moderasi beragama, literasi digital, dan ruang kolaborasi lintas latar belakang untuk memperkuat rasa persaudaraan', score: 5 },
      { key: 'C', text: 'Cukup membagikan dokumen peraturan tertulis tanpa kegiatan pendampingan atau diskusi', score: 3 },
      { key: 'D', text: 'Membatasi kegiatan kerohanian pegawai di lingkungan kantor secara total', score: 2 },
      { key: 'E', text: 'Mengadakan seminar satu arah tentang bahaya radikalisme sekali dalam setahun', score: 4 },
    ],
    explanation: 'Pencegahan radikalisme yang bijak menghindari prasangka/stereotip dangkal dan berfokus pada edukasi moderasi, wawasan kebangsaan, literasi digital, serta interaksi lintas keberagaman.'
  },
];
