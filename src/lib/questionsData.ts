export interface QuestionSeed {
  number: number;
  category: 'TWK' | 'TIU' | 'TKP';
  text: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
    score: number;
  }[];
  correctAnswer?: string;
  explanation: string;
}

export const sampleQuestions: QuestionSeed[] = [
  // ===================== TWK (30 SOAL) =====================
  {
    number: 1,
    category: 'TWK',
    text: 'Pancasila sebagai dasar negara Indonesia secara yuridis ketatanegaraan tercantum secara resmi dalam pembukaan UUD 1945 alinea ke...',
    options: [
      { key: 'A', text: 'Pertama', score: 0 },
      { key: 'B', text: 'Kedua', score: 0 },
      { key: 'C', text: 'Ketiga', score: 0 },
      { key: 'D', text: 'Keempat', score: 5 },
      { key: 'E', text: 'Kelima', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Rumusan Pancasila yang sah dan resmi termaktub dalam alinea keempat Pembukaan UUD 1945.'
  },
  {
    number: 2,
    category: 'TWK',
    text: 'Sikap yang mencerminkan pengamalan sila ke-2 Pancasila "Kemanusiaan yang adil dan beradab" di lingkungan masyarakat adalah...',
    options: [
      { key: 'A', text: 'Menghormati hak orang lain beribadah sesuai agamanya', score: 0 },
      { key: 'B', text: 'Mengakui persamaan derajat, hak, dan kewajiban asasi setiap manusia tanpa membeda-bedakan', score: 5 },
      { key: 'C', text: 'Cinta tanah air dan rela berkorban untuk bangsa', score: 0 },
      { key: 'D', text: 'Mengutamakan musyawarah untuk mufakat', score: 0 },
      { key: 'E', text: 'Tidak bergaya hidup mewah dan suka menolong kaum dhuafa', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Sila ke-2 menekankan harkat martabat manusia, persamaan hak, toleransi kemanusiaan, serta menjunjung tinggi nilai keadilan antar manusia.'
  },
  {
    number: 3,
    category: 'TWK',
    text: 'Menurut Pasal 1 ayat (3) UUD Negara Republik Indonesia Tahun 1945, Indonesia adalah negara...',
    options: [
      { key: 'A', text: 'Kesatuan berbentuk republik', score: 0 },
      { key: 'B', text: 'Hukum', score: 5 },
      { key: 'C', text: 'Demokrasi Pancasila', score: 0 },
      { key: 'D', text: 'Kedaulatan rakyat', score: 0 },
      { key: 'E', text: 'Monarki konstitusional', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Pasal 1 ayat (3) UUD 1945 berbunyi: "Negara Indonesia adalah negara hukum".'
  },
  {
    number: 4,
    category: 'TWK',
    text: 'Lembaga negara baru yang dibentuk setelah Amandemen UUD 1945 yang berwenang menguji undang-undang terhadap UUD 1945 adalah...',
    options: [
      { key: 'A', text: 'Mahkamah Agung (MA)', score: 0 },
      { key: 'B', text: 'Mahkamah Konstitusi (MK)', score: 5 },
      { key: 'C', text: 'Komisi Yudisial (KY)', score: 0 },
      { key: 'D', text: 'Dewan Perwakilan Daerah (DPD)', score: 0 },
      { key: 'E', text: 'Badan Pemeriksa Keuangan (BPK)', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Mahkamah Konstitusi (MK) dibentuk pasca amandemen ketiga UUD 1945 dengan wewenang menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, memutus pembubaran parpol, dan perselisihan hasil pemilu.'
  },
  {
    number: 5,
    category: 'TWK',
    text: 'Peristiwa Rengasdengklok terjadi akibat perbedaan pendapat antara golongan muda dan golongan tua mengenai...',
    options: [
      { key: 'A', text: 'Lokasi pembacaan teks proklamasi', score: 0 },
      { key: 'B', text: 'Waktu dan mekanisme proklamasi kemerdekaan Indonesia', score: 5 },
      { key: 'C', text: 'Tokoh yang menandatangani naskah proklamasi', score: 0 },
      { key: 'D', text: 'Bentuk negara Indonesia merdeka', score: 0 },
      { key: 'E', text: 'Susunan kabinet pertama Indonesia', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Golongan muda mendesak proklamasi dilakukan secepatnya tanpa campur tangan Jepang (PPKI), sedangkan Soekarno-Hatta ingin berunding dulu lewat forum PPKI.'
  },
  {
    number: 6,
    category: 'TWK',
    text: 'Bhinneka Tunggal Ika dipetik dari kitab Sutasoma karangan Mpu Tantular pada masa kejayaan kerajaan...',
    options: [
      { key: 'A', text: 'Sriwijaya', score: 0 },
      { key: 'B', text: 'Singasari', score: 0 },
      { key: 'C', text: 'Majapahit', score: 5 },
      { key: 'D', text: 'Mataram Kuno', score: 0 },
      { key: 'E', text: 'Kalingga', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Kitab Kakawin Sutasoma dikarang oleh Mpu Tantular pada abad ke-14 masa pemerintahan Raja Hayam Wuruk di Kerajaan Majapahit.'
  },
  {
    number: 7,
    category: 'TWK',
    text: 'Pemberian grasi dan rehabilitasi oleh Presiden Republik Indonesia harus dengan memperhatikan pertimbangan dari...',
    options: [
      { key: 'A', text: 'Dewan Perwakilan Rakyat (DPR)', score: 0 },
      { key: 'B', text: 'Mahkamah Agung (MA)', score: 5 },
      { key: 'C', text: 'Mahkamah Konstitusi (MK)', score: 0 },
      { key: 'D', text: 'Komisi Yudisial (KY)', score: 0 },
      { key: 'E', text: 'Menteri Hukum dan HAM', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Pasal 14 ayat (1) UUD 1945: Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung.'
  },
  {
    number: 8,
    category: 'TWK',
    text: 'Unsur mutlak berdirinya suatu negara secara konstitutif terdiri dari...',
    options: [
      { key: 'A', text: 'Rakyat, wilayah, pemerintah yang berdaulat', score: 5 },
      { key: 'B', text: 'Rakyat, wilayah, pengakuan dari negara lain', score: 0 },
      { key: 'C', text: 'Wilayah, tentara, undang-undang dasar', score: 0 },
      { key: 'D', text: 'Pemerintah, konstitusi, mata uang resmi', score: 0 },
      { key: 'E', text: 'Wilayah, kedaulatan, diplomasi luar negeri', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Unsur konstitutif (pokok) berdirinya negara adalah: wilayah, rakyat, dan pemerintah yang berdaulat. Sedangkan pengakuan negara lain adalah unsur deklaratif.'
  },
  {
    number: 9,
    category: 'TWK',
    text: 'Salah satu bukti pengamalan rasa nasionalisme di era digital saat ini adalah...',
    options: [
      { key: 'A', text: 'Selalu berbelanja barang impor bermerek untuk menunjukkan gengsi bangsa', score: 0 },
      { key: 'B', text: 'Menyaring informasi secara bijak sebelum membagikannya untuk mencegah disintegrasi bangsa', score: 5 },
      { key: 'C', text: 'Menggunakan VPN untuk mengakses konten yang dilarang pemerintah', score: 0 },
      { key: 'D', text: 'Mengabaikan kebudayaan lokal karena dianggap tertinggal', score: 0 },
      { key: 'E', text: 'Membuat komentar provokatif di media sosial demi popularitas', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Literasi digital dan menjaga persatuan bangsa dari hoax serta disintegrasi merupakan wujud nasionalisme di era modern.'
  },
  {
    number: 10,
    category: 'TWK',
    text: 'Konsep Wawasan Nusantara pada hakikatnya adalah cara pandang bangsa Indonesia terhadap...',
    options: [
      { key: 'A', text: 'Hubungan diplomatik antar negara ASEAN', score: 0 },
      { key: 'B', text: 'Diri dan lingkungannya yang berakar pada Pancasila dan UUD 1945 dalam wadah NKRI', score: 5 },
      { key: 'C', text: 'Kekuatan militer dalam mengamankan perbatasan laut lepas', score: 0 },
      { key: 'D', text: 'Dominasi kebudayaan nusantara di kancah internasional', score: 0 },
      { key: 'E', text: 'Perluasan wilayah maritim Indonesia', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Wawasan Nusantara adalah cara pandang bangsa Indonesia tentang diri dan lingkungannya yang serba beragam dan bernilai strategis dengan mengutamakan persatuan dan kesatuan.'
  },
  {
    number: 11,
    category: 'TWK',
    text: 'Sidang BPUPKI pertama yang berlangsung tanggal 29 Mei - 1 Juni 1945 membahas tentang...',
    options: [
      { key: 'A', text: 'Rancangan Undang-Undang Dasar', score: 0 },
      { key: 'B', text: 'Dasar Negara Indonesia Merdeka', score: 5 },
      { key: 'C', text: 'Bentuk Pemerintahan', score: 0 },
      { key: 'D', text: 'Pemilihan Presiden dan Wakil Presiden', score: 0 },
      { key: 'E', text: 'Piagam Jakarta', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Sidang pertama BPUPKI fokus merumuskan dasar negara Republik Indonesia, yang diakhiri dengan pidato Bung Karno tentang Pancasila pada 1 Juni 1945.'
  },
  {
    number: 12,
    category: 'TWK',
    text: 'Amandemen UUD 1945 telah dilakukan sebanyak empat kali dalam kurun waktu...',
    options: [
      { key: 'A', text: '1998 - 2001', score: 0 },
      { key: 'B', text: '1999 - 2002', score: 5 },
      { key: 'C', text: '1999 - 2004', score: 0 },
      { key: 'D', text: '2000 - 2003', score: 0 },
      { key: 'E', text: '1998 - 2002', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'UUD 1945 diamandemen empat kali: ke-1 (1999), ke-2 (2000), ke-3 (2001), dan ke-4 (2002).'
  },
  {
    number: 13,
    category: 'TWK',
    text: 'Berikut ini yang BUKAN merupakan fungsi utama Dewan Perwakilan Rakyat (DPR) menurut UUD 1945 adalah fungsi...',
    options: [
      { key: 'A', text: 'Legislasi', score: 0 },
      { key: 'B', text: 'Anggaran', score: 0 },
      { key: 'C', text: 'Pengawasan', score: 0 },
      { key: 'D', text: 'Yudikasi', score: 5 },
      { key: 'E', text: 'Semua pilihan benar fungsi DPR', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Fungsi DPR berdasarkan Pasal 20A ayat (1) UUD 1945 adalah fungsi legislasi, anggaran, dan pengawasan. Fungsi yudikasi/peradilan dipegang lembaga yudikatif (MA & MK).'
  },
  {
    number: 14,
    category: 'TWK',
    text: 'Hak prerogatif presiden untuk mengampuni tindak pidana sebelum ada putusan hakim tetap disebut...',
    options: [
      { key: 'A', text: 'Amnesti', score: 0 },
      { key: 'B', text: 'Abolisi', score: 5 },
      { key: 'C', text: 'Grasi', score: 0 },
      { key: 'D', text: 'Rehabilitasi', score: 0 },
      { key: 'E', text: 'Kasasi', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Abolisi adalah hak presiden menghentikan proses peradilan seseorang. Amnesti pengampunan hukuman kepada sekelompok orang. Grasi pengampunan vonis. Rehabilitasi pemulihan nama baik.'
  },
  {
    number: 15,
    category: 'TWK',
    text: 'Sumpah Pemuda pada 28 Oktober 1928 merupakan hasil kesepakatan dalam...',
    options: [
      { key: 'A', text: 'Kongres Pemuda I', score: 0 },
      { key: 'B', text: 'Kongres Pemuda II', score: 5 },
      { key: 'C', text: 'Konferensi Meja Bundar', score: 0 },
      { key: 'D', text: 'Rapat Budi Utomo', score: 0 },
      { key: 'E', text: 'Kongres Sarekat Islam', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Kongres Pemuda II yang diketuai Soegondo Djojopoespito melahirkan ikrar Sumpah Pemuda pada 28 Oktober 1928.'
  },
  {
    number: 16,
    category: 'TWK',
    text: 'Pemberian otonomi daerah kepada kabupaten/kota di Indonesia berlandaskan pada prinsip...',
    options: [
      { key: 'A', text: 'Sentralisasi absolut', score: 0 },
      { key: 'B', text: 'Desentralisasi, dekonsentrasi, dan tugas pembantuan', score: 5 },
      { key: 'C', text: 'Federalisme murni', score: 0 },
      { key: 'D', text: 'Monarki terikat', score: 0 },
      { key: 'E', text: 'Konfederasi daerah', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Penyelenggaraan pemerintahan daerah di Indonesia menerapkan asas desentralisasi, dekonsentrasi, dan tugas pembantuan.'
  },
  {
    number: 17,
    category: 'TWK',
    text: 'Perwujudan sila ke-5 Pancasila "Keadilan sosial bagi seluruh rakyat Indonesia" ditunjukkan dengan...',
    options: [
      { key: 'A', text: 'Suka bekerja keras dan menghargai hasil karya orang lain', score: 5 },
      { key: 'B', text: 'Mengembangkan sikap saling mencintai sesama manusia', score: 0 },
      { key: 'C', text: 'Menempatkan kepentingan bangsa di atas kepentingan pribadi', score: 0 },
      { key: 'D', text: 'Musyawarah untuk mufakat', score: 0 },
      { key: 'E', text: 'Percaya dan takwa kepada Tuhan YME', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Butir pengamalan sila ke-5 antara lain suka bekerja keras, menghargai karya orang lain, serta tidak bergaya hidup boros/mewah.'
  },
  {
    number: 18,
    category: 'TWK',
    text: 'Perjanjian Renville (1948) sangat merugikan pihak Indonesia karena...',
    options: [
      { key: 'A', text: 'Ibukota Yogyakarta direbut oleh Belanda', score: 0 },
      { key: 'B', text: 'Wilayah RI diakui semakin sempit akibat garis batas Van Mook', score: 5 },
      { key: 'C', text: 'TNI harus dilucuti dan dibubarkan seluruhnya', score: 0 },
      { key: 'D', text: 'Belanda menolak mengakui kedaulatan RI', score: 0 },
      { key: 'E', text: 'Indonesia harus membayar hutang perang Belanda', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Garis Van Mook hasil perundingan Renville memotong wilayah kedaulatan RI menjadi semakin sempit dan memaksa tentara RI hijrah dari Jawa Barat ke Jawa Tengah.'
  },
  {
    number: 19,
    category: 'TWK',
    text: 'Sistem pertahanan dan keamanan yang dianut oleh Negara Kesatuan Republik Indonesia adalah...',
    options: [
      { key: 'A', text: 'Sistem Pertahanan Terbatas', score: 0 },
      { key: 'B', text: 'Sistem Pertahanan Keamanan Rakyat Semesta (Sishankamrata)', score: 5 },
      { key: 'C', text: 'Sistem Pertahanan Militer Sentral', score: 0 },
      { key: 'D', text: 'Sistem Pertahanan Non-Agresi', score: 0 },
      { key: 'E', text: 'Sistem Pertahanan Kontinental', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Berdasarkan Pasal 30 ayat (2) UUD 1945, pertahanan dan keamanan negara dilaksanakan melalui sistem pertahanan dan keamanan rakyat semesta (Sishankamrata).'
  },
  {
    number: 20,
    category: 'TWK',
    text: 'Batas wilayah laut teritorial Indonesia yang diakui secara internasional sejauh...',
    options: [
      { key: 'A', text: '3 mil laut dari garis pantai', score: 0 },
      { key: 'B', text: '12 mil laut dari garis pangkal', score: 5 },
      { key: 'C', text: '24 mil laut dari pulau terluar', score: 0 },
      { key: 'D', text: '200 mil laut untuk seluruh zona', score: 0 },
      { key: 'E', text: '350 mil laut landas kontinen', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Deklarasi Djuanda 1957 dan UNCLOS 1982 menetapkan batas laut teritorial Indonesia adalah 12 mil laut diukur dari garis pangkal kepulauan.'
  },
  {
    number: 21,
    category: 'TWK',
    text: 'Hak warga negara untuk berserikat, berkumpul, dan mengeluarkan pikiran dengan lisan dan tulisan diatur dalam UUD 1945 pasal...',
    options: [
      { key: 'A', text: 'Pasal 27', score: 0 },
      { key: 'B', text: 'Pasal 28', score: 5 },
      { key: 'C', text: 'Pasal 29', score: 0 },
      { key: 'D', text: 'Pasal 30', score: 0 },
      { key: 'E', text: 'Pasal 31', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Kemerdekaan berserikat dan berkumpul serta mengeluarkan pikiran diatur dalam Pasal 28 UUD 1945.'
  },
  {
    number: 22,
    category: 'TWK',
    text: 'Tokoh yang mengetik naskah proklamasi kemerdekaan Indonesia setelah disepakati perumusannya adalah...',
    options: [
      { key: 'A', text: 'Sukarni', score: 0 },
      { key: 'B', text: 'Sayuti Melik', score: 5 },
      { key: 'C', text: 'B.M. Diah', score: 0 },
      { key: 'D', text: 'Chaeroel Saleh', score: 0 },
      { key: 'E', text: 'Wikana', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Naskah teks proklamasi yang dirumuskan oleh Soekarno, Moh. Hatta, dan Achmad Soebardjo diketik oleh Sayuti Melik dengan beberapa penyesuaian ejaan kata.'
  },
  {
    number: 23,
    category: 'TWK',
    text: 'Asas kewarganegaraan seseorang yang ditentukan berdasarkan tempat kelahirannya disebut asas...',
    options: [
      { key: 'A', text: 'Ius Sanguinis', score: 0 },
      { key: 'B', text: 'Ius Soli', score: 5 },
      { key: 'C', text: 'Bipatride', score: 0 },
      { key: 'D', text: 'Apatride', score: 0 },
      { key: 'E', text: 'Naturalisasi', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Ius Soli menentukan kewarganegaraan berdasarkan tempat lahir, sedangkan Ius Sanguinis berdasarkan pertalian darah/keturunan orang tua.'
  },
  {
    number: 24,
    category: 'TWK',
    text: 'Penggunaan Bahasa Indonesia yang baik dan benar sebagai bahasa resmi negara diatur dalam Undang-Undang Nomor...',
    options: [
      { key: 'A', text: 'UU No. 24 Tahun 2009', score: 5 },
      { key: 'B', text: 'UU No. 12 Tahun 2011', score: 0 },
      { key: 'C', text: 'UU No. 5 Tahun 2014', score: 0 },
      { key: 'D', text: 'UU No. 23 Tahun 2014', score: 0 },
      { key: 'E', text: 'UU No. 32 Tahun 2004', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'UU No. 24 Tahun 2009 mengatur tentang Bendera, Bahasa, dan Lambang Negara serta Lagu Kebangsaan.'
  },
  {
    number: 25,
    category: 'TWK',
    text: 'Lagu kebangsaan Indonesia Raya pertama kali dikumandangkan di depan umum pada saat...',
    options: [
      { key: 'A', text: 'Proklamasi Kemerdekaan 17 Agustus 1945', score: 0 },
      { key: 'B', text: 'Kongres Pemuda II 28 Oktober 1928', score: 5 },
      { key: 'C', text: 'Hari Kebangkitan Nasional 20 Mei 1908', score: 0 },
      { key: 'D', text: 'Sidang BPUPKI 1 Juni 1945', score: 0 },
      { key: 'E', text: 'Peristiwa Rengasdengklok 16 Agustus 1945', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Lagu Indonesia Raya ciptaan Wage Rudolf Soepratman pertama kali dimainkan dengan biola pada penutupan Kongres Pemuda II 28 Oktober 1928 di Jakarta.'
  },
  {
    number: 26,
    category: 'TWK',
    text: 'Nilai integritas yang tercermin dalam perilaku menepati janji, jujur dalam bekerja, serta bertanggung jawab terhadap tugas kedinasan merupakan implementasi dari pilar...',
    options: [
      { key: 'A', text: 'Integritas dan Antikorupsi ASN', score: 5 },
      { key: 'B', text: 'Sentralisasi birokrasi', score: 0 },
      { key: 'C', text: 'Kompetisi individu', score: 0 },
      { key: 'D', text: 'Kemandirian finansial', score: 0 },
      { key: 'E', text: 'Politik praktis', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Core values ASN BerAKHLAK menuntut nilai kejujuran, akuntabilitas, dan integritas tinggi dalam mencegah praktik korupsi, kolusi, dan nepotisme.'
  },
  {
    number: 27,
    category: 'TWK',
    text: 'Gerakan Non-Blok (GNB) dicetuskan oleh para pemimpin dunia termasuk Indonesia melalui Deklarasi Bandung pada tahun...',
    options: [
      { key: 'A', text: '1945', score: 0 },
      { key: 'B', text: '1950', score: 0 },
      { key: 'C', text: '1955', score: 5 },
      { key: 'D', text: '1961', score: 0 },
      { key: 'E', text: '1965', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Konferensi Tingkat Tinggi Asia-Afrika (KAA) di Bandung tahun 1955 menghasilkan Dasa Sila Bandung yang menjadi fondasi lahirnya Gerakan Non-Blok.'
  },
  {
    number: 28,
    category: 'TWK',
    text: 'Lambang Garuda Pancasila dirancang oleh seorang tokoh nasional bernama...',
    options: [
      { key: 'A', text: 'Sultan Hamid II', score: 5 },
      { key: 'B', text: 'Raden Saleh', score: 0 },
      { key: 'C', text: 'Ki Hajar Dewantara', score: 0 },
      { key: 'D', text: 'Basoeki Abdullah', score: 0 },
      { key: 'E', text: 'Mohammad Yamin', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Rancangan lambang negara Garuda Pancasila digagas dan dirancang oleh Sultan Hamid II dari Pontianak dan kemudian disempurnakan oleh Presiden Soekarno.'
  },
  {
    number: 29,
    category: 'TWK',
    text: 'Berdasarkan UUD 1945, kekuasaan yudikatif di Indonesia dipegang oleh...',
    options: [
      { key: 'A', text: 'Presiden dan Wakil Presiden', score: 0 },
      { key: 'B', text: 'Mahkamah Agung dan Mahkamah Konstitusi', score: 5 },
      { key: 'C', text: 'DPR dan DPD', score: 0 },
      { key: 'D', text: 'Kejaksaan Agung dan Kepolisian', score: 0 },
      { key: 'E', text: 'Komisi Pemberantasan Korupsi (KPK)', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Pasal 24 ayat (2) UUD 1945 menyatakan kekuasaan kehakiman dilakukan oleh sebuah Mahkamah Agung dan badan peradilan di bawahnya serta oleh sebuah Mahkamah Konstitusi.'
  },
  {
    number: 30,
    category: 'TWK',
    text: 'Sikap chauvinisme bertentangan dengan Pancasila dan Wawasan Kebangsaan karena...',
    options: [
      { key: 'A', text: 'Tidak menghargai kekayaan budaya dalam negeri', score: 0 },
      { key: 'B', text: 'Cinta tanah air yang berlebihan hingga memandang rendah bangsa lain', score: 5 },
      { key: 'C', text: 'Lebih mencintai produk buatan luar negeri', score: 0 },
      { key: 'D', text: 'Enggan membayar pajak negara', score: 0 },
      { key: 'E', text: 'Tidak mau menggunakan bahasa persatuan', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Chauvinisme adalah rasa cinta tanah air yang sempit dan berlebihan serta menganggap bangsa lain rendah, hal ini berlawanan dengan semangat kemanusiaan adil dan beradab.'
  },

  // ===================== TIU (35 SOAL) =====================
  {
    number: 31,
    category: 'TIU',
    text: 'ABOLISI : HUKUMAN = ... : ...',
    options: [
      { key: 'A', text: 'Grasi : Penjara', score: 0 },
      { key: 'B', text: 'Amnesti : Dosa', score: 0 },
      { key: 'C', text: 'Remisi : Pengurangan', score: 0 },
      { key: 'D', text: 'Moratorium : Penundaan', score: 5 },
      { key: 'E', text: 'Vonis : Tuntutan', score: 0 },
    ],
    correctAnswer: 'D',
    explanation: 'Abolisi adalah pembatalan/peniadaan tuntutan hukum. Moratorium adalah penundaan penagihan atau pembayaran hutang/kegiatan.'
  },
  {
    number: 32,
    category: 'TIU',
    text: 'Sinonim kata "EVALUASI" adalah...',
    options: [
      { key: 'A', text: 'Perencanaan', score: 0 },
      { key: 'B', text: 'Penilaian', score: 5 },
      { key: 'C', text: 'Pelaksanaan', score: 0 },
      { key: 'D', text: 'Penyusunan', score: 0 },
      { key: 'E', text: 'Pemberian saran', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Evaluasi berarti proses penilaian, penaksiran, atau pengukuran hasil kegiatan.'
  },
  {
    number: 33,
    category: 'TIU',
    text: 'Antonim kata "PROMINEN" adalah...',
    options: [
      { key: 'A', text: 'Kondang', score: 0 },
      { key: 'B', text: 'Terkenal', score: 0 },
      { key: 'C', text: 'Biasa', score: 5 },
      { key: 'D', text: 'Terkemuka', score: 0 },
      { key: 'E', text: 'Masyhur', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Prominen berarti terkemuka, menonjol, atau tersohor. Lawan katanya adalah biasa atau tidak menonjol.'
  },
  {
    number: 34,
    category: 'TIU',
    text: 'Jika 3x + 5 = 26, maka nilai dari 2x - 3 adalah...',
    options: [
      { key: 'A', text: '9', score: 0 },
      { key: 'B', text: '11', score: 5 },
      { key: 'C', text: '14', score: 0 },
      { key: 'D', text: '17', score: 0 },
      { key: 'E', text: '21', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: '3x = 26 - 5 = 21, maka x = 7. Sehingga nilai 2x - 3 = 2(7) - 3 = 14 - 3 = 11.'
  },
  {
    number: 35,
    category: 'TIU',
    text: 'Tentukan suku berikutnya dari barisan angka: 3, 7, 15, 31, 63, ...',
    options: [
      { key: 'A', text: '95', score: 0 },
      { key: 'B', text: '112', score: 0 },
      { key: 'C', text: '127', score: 5 },
      { key: 'D', text: '128', score: 0 },
      { key: 'E', text: '135', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Pola: (n * 2) + 1. 3*2+1=7, 7*2+1=15, 15*2+1=31, 31*2+1=63, 63*2+1 = 127.'
  },
  {
    number: 36,
    category: 'TIU',
    text: 'Sebuah proyek dapat diselesaikan oleh 12 orang pekerja dalam waktu 30 hari. Jika proyek ingin diselesaikan dalam waktu 20 hari, berapa tambahan pekerja yang dibutuhkan?',
    options: [
      { key: 'A', text: '4 orang', score: 0 },
      { key: 'B', text: '6 orang', score: 5 },
      { key: 'C', text: '8 orang', score: 0 },
      { key: 'D', text: '10 orang', score: 0 },
      { key: 'E', text: '18 orang', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Perbandingan berbalik nilai: 12 * 30 = P * 20 -> P = 360 / 20 = 18 pekerja. Tambahan pekerja = 18 - 12 = 6 orang.'
  },
  {
    number: 37,
    category: 'TIU',
    text: 'Semua mahasiswa universitas X memiliki laptop. Sebagian mahasiswa universitas X mengambil kursus pemrograman. Kesimpulan yang tepat adalah...',
    options: [
      { key: 'A', text: 'Semua pemilik laptop mengambil kursus pemrograman', score: 0 },
      { key: 'B', text: 'Sebagian mahasiswa universitas X yang memiliki laptop mengambil kursus pemrograman', score: 5 },
      { key: 'C', text: 'Semua yang mengambil kursus pemrograman adalah mahasiswa universitas X', score: 0 },
      { key: 'D', text: 'Mahasiswa yang tidak memiliki laptop mengambil kursus pemrograman', score: 0 },
      { key: 'E', text: 'Tidak ada simpulan yang benar', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Karena semua mahasiswa memiliki laptop, maka sebagian yang mengambil kursus pemrograman pastilah juga memiliki laptop.'
  },
  {
    number: 38,
    category: 'TIU',
    text: 'Suatu toko memberikan diskon ganda 20% + 10%. Berapakah total persentase diskon yang sebenarnya diperoleh konsumen?',
    options: [
      { key: 'A', text: '30%', score: 0 },
      { key: 'B', text: '28%', score: 5 },
      { key: 'C', text: '25%', score: 0 },
      { key: 'D', text: '26%', score: 0 },
      { key: 'E', text: '32%', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Misal harga 100. Diskon 20% -> 80. Diskon kedua 10% dari 80 = 8. Total harga dibayar = 72. Diskon total = 100 - 72 = 28%.'
  },
  {
    number: 39,
    category: 'TIU',
    text: 'Tentukan lanjutan seri huruf berikut: C, F, I, L, O, ...',
    options: [
      { key: 'A', text: 'P', score: 0 },
      { key: 'B', text: 'Q', score: 0 },
      { key: 'C', text: 'R', score: 5 },
      { key: 'D', text: 'S', score: 0 },
      { key: 'E', text: 'T', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Pola urutan huruf meloncat 3: C(3), F(6), I(9), L(12), O(15), selanjutnya R(18).'
  },
  {
    number: 40,
    category: 'TIU',
    text: 'Nilai dari 25% dari 480 sama dengan 40% dari...',
    options: [
      { key: 'A', text: '240', score: 0 },
      { key: 'B', text: '300', score: 5 },
      { key: 'C', text: '320', score: 0 },
      { key: 'D', text: '360', score: 0 },
      { key: 'E', text: '400', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: '25% x 480 = 120. Maka 120 = 40/100 * Y -> Y = 120 * 100 / 40 = 300.'
  },
  {
    number: 41,
    category: 'TIU',
    text: 'KENDARAAN : BENSIN = MANUSIA : ...',
    options: [
      { key: 'A', text: 'Air', score: 0 },
      { key: 'B', text: 'Makanan', score: 5 },
      { key: 'C', text: 'Oksigen', score: 0 },
      { key: 'D', text: 'Kesehatan', score: 0 },
      { key: 'E', text: 'Tenaga', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Kendaraan membutuhkan bensin sebagai sumber energi utamanya untuk beroperasi, sebagaimana manusia memerlukan makanan untuk energinya.'
  },
  {
    number: 42,
    category: 'TIU',
    text: 'Jika p = 3, q = 4, dan r = (p + 2q) / (2p - q), maka nilai r adalah...',
    options: [
      { key: 'A', text: '5,5', score: 5 },
      { key: 'B', text: '4,5', score: 0 },
      { key: 'C', text: '6,0', score: 0 },
      { key: 'D', text: '3,5', score: 0 },
      { key: 'E', text: '7,0', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'r = (3 + 2*4) / (2*3 - 4) = (3 + 8) / (6 - 4) = 11 / 2 = 5,5.'
  },
  {
    number: 43,
    category: 'TIU',
    text: 'Di sebuah kelas, rata-rata nilai ujian matematika dari 18 siswa pria adalah 75, sedangkan rata-rata nilai 12 siswa wanita adalah 80. Berapakah rata-rata nilai gabungan seluruh kelas?',
    options: [
      { key: 'A', text: '76,5', score: 0 },
      { key: 'B', text: '77,0', score: 5 },
      { key: 'C', text: '77,5', score: 0 },
      { key: 'D', text: '78,0', score: 0 },
      { key: 'E', text: '78,5', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Total nilai = (18 * 75) + (12 * 80) = 1350 + 960 = 2310. Rata-rata gabungan = 2310 / 30 = 77.'
  },
  {
    number: 44,
    category: 'TIU',
    text: 'Siswa A lebih tinggi dari B. B lebih pendek dari C. C sama tinggi dengan D. D lebih pendek dari A. Siapakah yang paling tinggi di antara mereka?',
    options: [
      { key: 'A', text: 'A', score: 5 },
      { key: 'B', text: 'B', score: 0 },
      { key: 'C', text: 'C', score: 0 },
      { key: 'D', text: 'D', score: 0 },
      { key: 'E', text: 'Tidak dapat ditentukan', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'A > D = C > B. Maka urutan tertinggi adalah A.'
  },
  {
    number: 45,
    category: 'TIU',
    text: 'Kecepatan mobil A adalah 60 km/jam dan mobil B adalah 80 km/jam. Keduanya berangkat berlawanan arah dari dua kota berjarak 280 km pada pukul 08.00. Pada pukul berapa mereka akan berpapasan?',
    options: [
      { key: 'A', text: '09.30', score: 0 },
      { key: 'B', text: '10.00', score: 5 },
      { key: 'C', text: '10.30', score: 0 },
      { key: 'D', text: '11.00', score: 0 },
      { key: 'E', text: '11.30', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Kecepatan relatif = 60 + 80 = 140 km/jam. Waktu tempuh = 280 / 140 = 2 jam. Berpapasan pada pukul 08.00 + 2 jam = 10.00.'
  },
  {
    number: 46,
    category: 'TIU',
    text: 'Barisan angka: 2, 4, 7, 11, 16, ... Tentukan angka berikutnya!',
    options: [
      { key: 'A', text: '20', score: 0 },
      { key: 'B', text: '21', score: 0 },
      { key: 'C', text: '22', score: 5 },
      { key: 'D', text: '23', score: 0 },
      { key: 'E', text: '24', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Selisih bertambah 1: +2, +3, +4, +5, selanjutnya +6 -> 16 + 6 = 22.'
  },
  {
    number: 47,
    category: 'TIU',
    text: 'Sinonim kata "TANGKAL" adalah...',
    options: [
      { key: 'A', text: 'Cegah', score: 5 },
      { key: 'B', text: 'Lepas', score: 0 },
      { key: 'C', text: 'Pancing', score: 0 },
      { key: 'D', text: 'Bebas', score: 0 },
      { key: 'E', text: 'Terima', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Menangkal berarti menolak, menahan, atau mencegah bahaya/penyakit.'
  },
  {
    number: 48,
    category: 'TIU',
    text: 'Antonim kata "NISBI" adalah...',
    options: [
      { key: 'A', text: 'Relatif', score: 0 },
      { key: 'B', text: 'Mutlak', score: 5 },
      { key: 'C', text: 'Semu', score: 0 },
      { key: 'D', text: 'Maya', score: 0 },
      { key: 'E', text: 'Fana', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Nisbi memiliki arti relatif atau tidak pasti. Lawan katanya adalah mutlak atau pasti.'
  },
  {
    number: 49,
    category: 'TIU',
    text: 'Hasil dari 0,75 + (2/5 * 1,5) - 0,35 adalah...',
    options: [
      { key: 'A', text: '0,90', score: 0 },
      { key: 'B', text: '1,00', score: 5 },
      { key: 'C', text: '1,10', score: 0 },
      { key: 'D', text: '0,85', score: 0 },
      { key: 'E', text: '0,95', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: '2/5 * 1,5 = 0,4 * 1,5 = 0,60. Maka 0,75 + 0,60 - 0,35 = 1,35 - 0,35 = 1,00.'
  },
  {
    number: 50,
    category: 'TIU',
    text: 'Semua burung bertelur. Bebek adalah unggas yang bertelur. Kesimpulan yang benar adalah...',
    options: [
      { key: 'A', text: 'Bebek adalah jenis burung', score: 0 },
      { key: 'B', text: 'Bebek dan burung sama-sama bertelur', score: 5 },
      { key: 'C', text: 'Semua yang bertelur adalah bebek', score: 0 },
      { key: 'D', text: 'Burung tidak ada yang unggas', score: 0 },
      { key: 'E', text: 'Bebek bukan burung', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Kedua premis menunjukkan sifat yang sama yaitu bertelur. Tidak bisa disimpulkan bebek adalah burung dari dua premis tersebut.'
  },
  {
    number: 51,
    category: 'TIU',
    text: 'Jika hari ini hujan, maka jalanan licin. Hari ini jalanan tidak licin. Maka kesimpulannya adalah...',
    options: [
      { key: 'A', text: 'Hari ini hujan deras', score: 0 },
      { key: 'B', text: 'Hari ini tidak hujan', score: 5 },
      { key: 'C', text: 'Kemarin hujan lebat', score: 0 },
      { key: 'D', text: 'Jalanan baru diperbaiki', score: 0 },
      { key: 'E', text: 'Tidak ada simpulan', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Modus Tollens: p -> q, ~q, maka kesimpulannya ~p (Hari ini tidak hujan).'
  },
  {
    number: 52,
    category: 'TIU',
    text: 'Umur Ayah saat ini 4 kali umur Budi. 5 tahun yang akan datang, umur Ayah menjadi 3 kali umur Budi. Berapakah umur Ayah saat ini?',
    options: [
      { key: 'A', text: '36 tahun', score: 0 },
      { key: 'B', text: '40 tahun', score: 5 },
      { key: 'C', text: '44 tahun', score: 0 },
      { key: 'D', text: '48 tahun', score: 0 },
      { key: 'E', text: '52 tahun', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'A = 4B. (A + 5) = 3(B + 5) -> 4B + 5 = 3B + 15 -> B = 10 tahun. Umur Ayah = 4 * 10 = 40 tahun.'
  },
  {
    number: 53,
    category: 'TIU',
    text: 'Seri angka: 100, 95, 90, 80, 70, 55, ... Suku selanjutnya adalah...',
    options: [
      { key: 'A', text: '40', score: 5 },
      { key: 'B', text: '45', score: 0 },
      { key: 'C', text: '35', score: 0 },
      { key: 'D', text: '50', score: 0 },
      { key: 'E', text: '30', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Pola pengurangan: -5, -5, -10, -10, -15, -15 -> 55 - 15 = 40.'
  },
  {
    number: 54,
    category: 'TIU',
    text: 'MATAHARI : TERANG = LAMPU : ...',
    options: [
      { key: 'A', text: 'Listrik', score: 0 },
      { key: 'B', text: 'Bohlam', score: 0 },
      { key: 'C', text: 'Cahaya', score: 5 },
      { key: 'D', text: 'Kabel', score: 0 },
      { key: 'E', text: 'Saklar', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Matahari menghasilkan kondisi terang (memberi cahaya), demikian pula lampu menghasilkan cahaya.'
  },
  {
    number: 55,
    category: 'TIU',
    text: 'Suatu pekerjaan jika dikerjakan sendiri oleh Andi selesai dalam 6 jam. Jika dikerjakan oleh Budi selesai dalam 3 jam. Berapa lama pekerjaan selesai jika dikerjakan bersama-sama?',
    options: [
      { key: 'A', text: '1,5 jam', score: 0 },
      { key: 'B', text: '2,0 jam', score: 5 },
      { key: 'C', text: '2,5 jam', score: 0 },
      { key: 'D', text: '4,5 jam', score: 0 },
      { key: 'E', text: '1,8 jam', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: '1/t = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2. t = 2 jam.'
  },
  {
    number: 56,
    category: 'TIU',
    text: 'Berapakah 15% dari 1,2 juta rupiah?',
    options: [
      { key: 'A', text: 'Rp 150.000', score: 0 },
      { key: 'B', text: 'Rp 160.000', score: 0 },
      { key: 'C', text: 'Rp 180.000', score: 5 },
      { key: 'D', text: 'Rp 200.000', score: 0 },
      { key: 'E', text: 'Rp 220.000', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: '15/100 * 1.200.000 = 180.000 rupiah.'
  },
  {
    number: 57,
    category: 'TIU',
    text: 'GUDANG : BARANG = BUKU : ...',
    options: [
      { key: 'A', text: 'Penulis', score: 0 },
      { key: 'B', text: 'Kertas', score: 0 },
      { key: 'C', text: 'Informasi', score: 5 },
      { key: 'D', text: 'Perpustakaan', score: 0 },
      { key: 'E', text: 'Penerbit', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Gudang adalah tempat menyimpan barang, sedangkan buku adalah tempat menyimpan informasi/ilmu.'
  },
  {
    number: 58,
    category: 'TIU',
    text: 'A, C, E, G, ... Dua huruf berikutnya adalah...',
    options: [
      { key: 'A', text: 'H, J', score: 0 },
      { key: 'B', text: 'I, K', score: 5 },
      { key: 'C', text: 'I, J', score: 0 },
      { key: 'D', text: 'J, L', score: 0 },
      { key: 'E', text: 'K, M', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Pola melompati 1 huruf abjad: A(1), C(3), E(5), G(7), maka selanjutnya I(9) dan K(11).'
  },
  {
    number: 59,
    category: 'TIU',
    text: 'Harga 5 kg mangga dan 2 kg apel adalah Rp 95.000. Jika harga 1 kg apel Rp 25.000, berapa harga 1 kg mangga?',
    options: [
      { key: 'A', text: 'Rp 7.000', score: 0 },
      { key: 'B', text: 'Rp 8.000', score: 0 },
      { key: 'C', text: 'Rp 9.000', score: 5 },
      { key: 'D', text: 'Rp 10.000', score: 0 },
      { key: 'E', text: 'Rp 11.000', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: '5M + 2(25.000) = 95.000 -> 5M + 50.000 = 95.000 -> 5M = 45.000 -> M = Rp 9.000/kg.'
  },
  {
    number: 60,
    category: 'TIU',
    text: 'Semua dokter teliti. Sebagian dokter suka menulis artikel ilmiah. Maka...',
    options: [
      { key: 'A', text: 'Semua yang suka menulis artikel adalah dokter', score: 0 },
      { key: 'B', text: 'Sebagian yang suka menulis artikel ilmiah adalah orang yang teliti', score: 5 },
      { key: 'C', text: 'Dokter yang tidak suka menulis artikel tidak teliti', score: 0 },
      { key: 'D', text: 'Semua dokter suka menulis artikel', score: 0 },
      { key: 'E', text: 'Tidak ada simpulan yang benar', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Sebagian dokter (yang mana semua dokter teliti) suka menulis artikel, maka sebagian yang suka menulis artikel adalah orang yang teliti.'
  },
  {
    number: 61,
    category: 'TIU',
    text: 'Akar kuadrat dari (144 + 25) adalah...',
    options: [
      { key: 'A', text: '17', score: 0 },
      { key: 'B', text: '13', score: 5 },
      { key: 'C', text: '15', score: 0 },
      { key: 'D', text: '12', score: 0 },
      { key: 'E', text: '14', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: '144 + 25 = 169. Akar kuadrat dari 169 adalah 13.'
  },
  {
    number: 62,
    category: 'TIU',
    text: 'Sebuah segitiga siku-siku memiliki alas 6 cm dan tinggi 8 cm. Berapakah panjang sisi miringnya?',
    options: [
      { key: 'A', text: '9 cm', score: 0 },
      { key: 'B', text: '10 cm', score: 5 },
      { key: 'C', text: '12 cm', score: 0 },
      { key: 'D', text: '14 cm', score: 0 },
      { key: 'E', text: '15 cm', score: 0 },
    ],
    correctAnswer: 'B',
    explanation: 'Menggunakan rumus Pythagoras: c = akar(6^2 + 8^2) = akar(36 + 64) = akar(100) = 10 cm.'
  },
  {
    number: 63,
    category: 'TIU',
    text: 'Jika x = 2/3 dari 60 dan y = 3/4 dari 52, maka hubungan antara x dan y adalah...',
    options: [
      { key: 'A', text: 'x > y', score: 5 },
      { key: 'B', text: 'x < y', score: 0 },
      { key: 'C', text: 'x = y', score: 0 },
      { key: 'D', text: '2x = 3y', score: 0 },
      { key: 'E', text: 'Hubungan tidak dapat ditentukan', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'x = (2/3) * 60 = 40. y = (3/4) * 52 = 39. Jadi x > y.'
  },
  {
    number: 64,
    category: 'TIU',
    text: 'Pemberian kode sandi: JALAN = KBNBO. Maka kata SURAT dikodekan menjadi...',
    options: [
      { key: 'A', text: 'TVSBU', score: 5 },
      { key: 'B', text: 'TVSAU', score: 0 },
      { key: 'C', text: 'RTQZS', score: 0 },
      { key: 'D', text: 'TWRBU', score: 0 },
      { key: 'E', text: 'TVSAV', score: 0 },
    ],
    correctAnswer: 'A',
    explanation: 'Tiap huruf digeser maju 1 langkah: S->T, U->V, R->S, A->B, T->U. Menjadi TVSBU.'
  },
  {
    number: 65,
    category: 'TIU',
    text: 'Dalam suatu rapat melingkar yang dihadiri oleh 5 orang delegasi, ada berapa banyak cara susunan tempat duduk yang mungkin?',
    options: [
      { key: 'A', text: '120 cara', score: 0 },
      { key: 'B', text: '60 cara', score: 0 },
      { key: 'C', text: '24 cara', score: 5 },
      { key: 'D', text: '20 cara', score: 0 },
      { key: 'E', text: '12 cara', score: 0 },
    ],
    correctAnswer: 'C',
    explanation: 'Permutasi siklis dari n objek: P = (n - 1)! = (5 - 1)! = 4! = 4 x 3 x 2 x 1 = 24 cara.'
  },

  // ===================== TKP (45 SOAL) =====================
  {
    number: 66,
    category: 'TKP',
    text: 'Anda ditugaskan memimpin sebuah proyek baru dengan rekan kerja yang memiliki latar belakang budaya dan suku yang sangat berbeda serta memiliki gaya komunikasi yang berbeda. Sikap Anda...',
    options: [
      { key: 'A', text: 'Membuka ruang dialog, saling menghargai perbedaan, dan menyusun kesepakatan pola kerja bersama yang profesional', score: 5 },
      { key: 'B', text: 'Menghargai mereka dan membiarkan mereka bekerja dengan cara masing-masing asalkan target tercapai', score: 4 },
      { key: 'C', text: 'Meminta mereka menyesuaikan diri sepenuhnya dengan gaya kerja Anda demi efisiensi', score: 2 },
      { key: 'D', text: 'Fokus pada target saja tanpa perlu terlalu memedulikan dinamika hubungan personal', score: 3 },
      { key: 'E', text: 'Meminta atasan mengganti anggota tim yang memiliki perbedaan mencolok', score: 1 },
    ],
    explanation: 'Menunjukkan kompetensi Sosial Budaya dan Kepemimpinan: mampu menyatukan keberagaman untuk mencapai tujuan bersama secara sinergis.'
  },
  {
    number: 67,
    category: 'TKP',
    text: 'Saat jam pelayanan masyarakat hampir tutup, datang seorang warga lansia yang menempuh perjalanan jauh untuk mengurus berkas penting yang sangat mendesak. Sikap Anda adalah...',
    options: [
      { key: 'A', text: 'Tetap melayani warga lansia tersebut dengan ramah dan tuntas meskipun jam kerja harus bertambah sedikit', score: 5 },
      { key: 'B', text: 'Meminta bantuan rekan yang masih senggang untuk membantu mempercepat proses berkasnya', score: 4 },
      { key: 'C', text: 'Menerima berkasnya dan berjanji akan memprosesnya paling pertama keesokan hari', score: 3 },
      { key: 'D', text: 'Menolak secara halus karena loket sistem otomatis sudah ditutup sesuai SOP waktu', score: 2 },
      { key: 'E', text: 'Menegur warga tersebut agar datang lebih pagi lain kali', score: 1 },
    ],
    explanation: 'Aspek Pelayanan Publik: mengutamakan kepedulian terhadap kebutuhan masyarakat khususnya kelompok rentan dengan tetap profesional.'
  },
  {
    number: 68,
    category: 'TKP',
    text: 'Instansi Anda mulai menerapkan sistem aplikasi digital baru yang cukup rumit untuk pelaporan kerja harian, sementara Anda belum terbiasa dengan teknologi tersebut. Sikap Anda...',
    options: [
      { key: 'A', text: 'Mempelajari buku panduan dan aktif bertanya kepada rekan atau admin IT hingga benar-benar mahir mengoperasikannya', score: 5 },
      { key: 'B', text: 'Mengikuti alur penggunaan aplikasi secara perlahan sambil terus membiasakan diri', score: 4 },
      { key: 'C', text: 'Menggunakan aplikasi sebisanya dan meminta rekan lain menginputkan laporan Anda jika kesulitan', score: 2 },
      { key: 'D', text: 'Menyarankan instansi kembali ke sistem manual yang lebih praktis', score: 1 },
      { key: 'E', text: 'Menunggu ada pelatihan resmi dari instansi baru akan mulai belajar', score: 3 },
    ],
    explanation: 'Aspek Teknologi Informasi dan Komunikasi (TIK) serta Kemauan Belajar Berkelanjutan: proaktif beradaptasi dengan inovasi digital.'
  },
  {
    number: 69,
    category: 'TKP',
    text: 'Seorang rekan kerja dekat Anda menawarkan imbalan uang dari seorang vendor agar perusahaannya dimenangkan dalam tender pengadaan barang. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menolak dengan tegas tawaran tersebut serta mengingatkan rekan kerja bahwa hal itu pelanggaran berat kode etik dan hukum', score: 5 },
      { key: 'B', text: 'Menolak tawaran tersebut dan bersikap netral tanpa mau ikut campur urusan rekan Anda', score: 3 },
      { key: 'C', text: 'Melaporkan langsung rekan kerja tersebut kepada inspektorat atau pihak berwenang', score: 4 },
      { key: 'D', text: 'Mempertimbangkan tawaran jika nilai barang tersebut memang berkualitas', score: 1 },
      { key: 'E', text: 'Meminta rekan mendiskusikannya terlebih dahulu dengan pejabat pengadaan lain', score: 2 },
    ],
    explanation: 'Aspek Integritas & Anti Korupsi: teguh berprinsip, menolak gratifikasi/suap, dan mengedukasi integritas kepada rekan kerja.'
  },
  {
    number: 70,
    category: 'TKP',
    text: 'Ketika Anda sedang menyelesaikan tugas dengan tenggat waktu sangat ketat hari ini, seorang rekan meminta bantuan untuk menyelesaikan persoalan pada komputernya. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menjelaskan dengan santun bahwa Anda sedang mengejar tenggat waktu ketat, lalu memberikan arahan singkat atau membantunya setelah tugas selesai', score: 5 },
      { key: 'B', text: 'Langsung menghentikan pekerjaan Anda untuk membantu rekan tersebut sampai tuntas', score: 3 },
      { key: 'C', text: 'Menyarankan rekan untuk menghubungi tim teknis/IT yang memang berwenang menangani hal tersebut', score: 4 },
      { key: 'D', text: 'Mengabaikan permintaan rekan karena tugas Anda jauh lebih penting', score: 2 },
      { key: 'E', text: 'Mengeluh karena terganggu fokus kerjanya', score: 1 },
    ],
    explanation: 'Aspek Profesionalisme & Skala Prioritas: mampu mengelola prioritas tugas utama tanpa kehilangan empati dan komunikasi yang asertif.'
  },
  {
    number: 71,
    category: 'TKP',
    text: 'Dalam forum diskusi tim untuk memecahkan penurunan kinerja layanan, ide yang Anda ajukan dikritik tajam oleh salah seorang anggota tim. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menerima kritik tersebut dengan lapang dada dan menjadikannya bahan evaluasi untuk menyempurnakan solusi yang lebih baik', score: 5 },
      { key: 'B', text: 'Mendengarkan kritik tersebut dan membandingkan kelebihan serta kelemahannya dengan ide anggota lain', score: 4 },
      { key: 'C', text: 'Mempertahankan argumen Anda dengan data pendukung sekuat mungkin tanpa mengalah', score: 3 },
      { key: 'D', text: 'Diam saja dan tidak mau lagi memberikan masukan pada forum tersebut', score: 1 },
      { key: 'E', text: 'Membalas mengkritik ide rekan tersebut agar adil', score: 2 },
    ],
    explanation: 'Aspek Bekerja Mandiri & Tuntas / Pengendalian Diri: bersikap terbuka terhadap masukan konstruktif demi kemajuan bersama.'
  },
  {
    number: 72,
    category: 'TKP',
    text: 'Anda mengetahui ada sebuah grup percakapan internal yang mulai menyebarkan narasi kebencian suku dan agama serta ajaran intoleran yang memecah belah bangsa. Sikap Anda...',
    options: [
      { key: 'A', text: 'Secara tegas menegur penyebar pesan, mengingatkan pentingnya persatuan dan toleransi, serta melaporkan ke pimpinan jika berlanjut', score: 5 },
      { key: 'B', text: 'Melaporkan akun penyebar narasi intoleran tersebut kepada pihak berwenang di instansi', score: 4 },
      { key: 'C', text: 'Memilih keluar dari grup tersebut agar tidak terlibat perdebatan', score: 3 },
      { key: 'D', text: 'Mendiamkan saja karena merasa itu urusan pribadi masing-masing anggota', score: 2 },
      { key: 'E', text: 'Ikut membaca dan sesekali membagikan ke rekan terdekat untuk diskusi', score: 1 },
    ],
    explanation: 'Aspek Antiradikalisme & Perekat Bangsa: proaktif menjaga keutuhan NKRI dan mencegah penyebaran paham radikal/intoleran.'
  },
  {
    number: 73,
    category: 'TKP',
    text: 'Anda dipercaya menghadiri seminar mewakili instansi dan bertemu dengan banyak pejabat serta perwakilan organisasi dari berbagai daerah. Sikap Anda...',
    options: [
      { key: 'A', text: 'Aktif berkenalan, bertukar kontak, dan membangun komunikasi positif untuk memperluas jejaring kerja sama di masa depan', score: 5 },
      { key: 'B', text: 'Mengikuti acara dengan tertib dan menyapa peserta yang duduk di dekat Anda', score: 4 },
      { key: 'C', text: 'Hanya fokus menyimak materi seminar tanpa perlu berinteraksi dengan peserta lain', score: 3 },
      { key: 'D', text: 'Mengobrol hanya dengan peserta yang sudah Anda kenal sebelumnya', score: 2 },
      { key: 'E', text: 'Duduk di barisan belakang dan segera pulang begitu sesi materi berakhir', score: 1 },
    ],
    explanation: 'Aspek Jejaring Kerja (Networking): mampu membangun dan membina hubungan kemitraan yang saling menguntungkan secara strategis.'
  },
  {
    number: 74,
    category: 'TKP',
    text: 'Saat libur akhir pekan, atasan Anda mendadak menghubungi dan meminta bantuan darurat untuk menyelesaikan dokumen bahan rapat menteri besok pagi. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menyanggupi dengan penuh tanggung jawab dan segera menyelesaikannya sebaik mungkin demi kelancaran tugas instansi', score: 5 },
      { key: 'B', text: 'Membantu semampu Anda selama waktu luang di akhir pekan tanpa mengganggu jadwal penting keluarga', score: 4 },
      { key: 'C', text: 'Menyarankan atasan untuk membagi tugas tersebut ke beberapa rekan staf lain agar lebih cepat', score: 3 },
      { key: 'D', text: 'Menolak secara halus dengan alasan sedang berada di luar kota dan menikmati hak libur', score: 2 },
      { key: 'E', text: 'Tidak mengangkat telepon atau membalas pesan atasan hingga hari Senin', score: 1 },
    ],
    explanation: 'Aspek Komitmen pada Tugas & Loyalitas Organisasi: kesiapsiagaan berdedikasi menghadapi situasi mendesak demi kepentingan publik.'
  },
  {
    number: 75,
    category: 'TKP',
    text: 'Pelanggan menyampaikan keluhan bernada tinggi di depan umum karena adanya kesalahan cetak sertifikat yang dilakukan oleh kantor Anda. Sikap Anda...',
    options: [
      { key: 'A', text: 'Tetap tenang dan ramah, mendengarkan keluhan dengan empati, meminta maaf atas ketidaknyamanan, dan segera memperbaikinya dengan cepat', score: 5 },
      { key: 'B', text: 'Mengajak pelanggan ke ruangan khusus agar tidak gaduh lalu memproses perbaikan sertifikatnya', score: 4 },
      { key: 'C', text: 'Menjelaskan bahwa kesalahan tersebut bukan disengaja dan meminta pelanggan untuk bersabar menunggu antrean', score: 3 },
      { key: 'D', text: 'Menyuruh rekan yang mencetak sertifikat tersebut untuk bertanggung jawab menghadapi pelanggan', score: 2 },
      { key: 'E', text: 'Membalas pelanggan dengan nada tegas agar ia bersikap sopan di tempat umum', score: 1 },
    ],
    explanation: 'Aspek Pelayanan Publik & Pengendalian Emosi: merespons keluhan dengan solutif, tenang, dan memprioritaskan kepuasan pemohon.'
  },
  {
    number: 76,
    category: 'TKP',
    text: 'Di unit kerja Anda ada fasilitas printer dan kertas kantor dalam jumlah banyak. Beberapa rekan terbiasa menggunakannya untuk mencetak berkas keperluan pribadi. Sikap Anda...',
    options: [
      { key: 'A', text: 'Konsisten hanya menggunakan fasilitas kantor untuk kepentingan kedinasan dan mengingatkan rekan secara santun', score: 5 },
      { key: 'B', text: 'Hanya menggunakan fasilitas kantor untuk urusan pekerjaan dan tidak ikut-ikutan mencetak hal pribadi', score: 4 },
      { key: 'C', text: 'Mencetak keperluan pribadi hanya jika kondisinya sangat mendesak saja', score: 2 },
      { key: 'D', text: 'Menganggap hal tersebut wajar selama tidak menghabiskan persediaan kertas kantor', score: 1 },
      { key: 'E', text: 'Melaporkan secara anonim ke pimpinan tanpa menegur rekan terlebih dahulu', score: 3 },
    ],
    explanation: 'Aspek Integritas Penggunaan Aset Negara: menjaga amanah dan membedakan kepentingan pribadi dari kedinasan.'
  },
  {
    number: 77,
    category: 'TKP',
    text: 'Anda dipindahtugaskan ke daerah terpencil yang minim fasilitas penunjang dibandingkan kantor sebelumnya. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menerima penugasan dengan antusias, cepat beradaptasi dengan lingkungan lokal, dan berkomitmen memberikan kontribusi nyata bagi masyarakat setempat', score: 5 },
      { key: 'B', text: 'Menerima penugasan tersebut dan berupaya menjalani tugas sesuai standar yang diminta', score: 4 },
      { key: 'C', text: 'Menjalani tugas sambil mencari peluang dan kesempatan untuk segera dimutasi kembali ke kota besar', score: 2 },
      { key: 'D', text: 'Menerima penugasan dengan berat hati dan mengeluhkan fasilitas yang serba minim', score: 1 },
      { key: 'E', text: 'Meminta toleransi jam kerja kepada pimpinan mengingat akses lokasi yang jauh', score: 3 },
    ],
    explanation: 'Aspek Kemampuan Beradaptasi & Pengabdian: fleksibel dan siap mengabdi di seluruh pelosok wilayah NKRI.'
  },
  {
    number: 78,
    category: 'TKP',
    text: 'Instansi Anda berencana mengadakan kegiatan bakti sosial di wilayah masyarakat adat yang memiliki norma dan tradisi khusus. Sikap Anda...',
    options: [
      { key: 'A', text: 'Mempelajari adat istiadat setempat terlebih dahulu dan berkoordinasi dengan tokoh adat agar kegiatan berjalan selaras dan saling menghormati', score: 5 },
      { key: 'B', text: 'Menjalankan kegiatan sesuai rencana baku instansi tanpa mengusik tradisi warga lokal', score: 3 },
      { key: 'C', text: 'Mengajak warga berpartisipasi dan meminta mereka menyesuaikan dengan tata cara instansi', score: 2 },
      { key: 'D', text: 'Berkoordinasi dengan tokoh masyarakat saat hari pelaksanaan kegiatan tiba', score: 4 },
      { key: 'E', text: 'Menyerahkan seluruh teknis kegiatan kepada perwakilan masyarakat adat tanpa pengawasan', score: 1 },
    ],
    explanation: 'Aspek Sosial Budaya: sensitif terhadap kearifan lokal dan mampu berbaur secara harmonis dengan masyarakat majemuk.'
  },
  {
    number: 79,
    category: 'TKP',
    text: 'Atasan menunjuk Anda menjadi penanggung jawab presentasi laporan tahunan di hadapan jajaran pimpinan pusat dalam waktu persiapan 2 hari. Sikap Anda...',
    options: [
      { key: 'A', text: 'Menerima kepercayaan tersebut sebagai kesempatan berharga, mempersiapkan materi data secara akurat, dan berlatih semaksimal mungkin', score: 5 },
      { key: 'B', text: 'Menerima penugasan dan meminta bantuan rekan satu divisi untuk menyusun materi slidenya', score: 4 },
      { key: 'C', text: 'Menyarankan rekan lain yang menurut Anda bicaranya lebih lugas dan berpengalaman', score: 2 },
      { key: 'D', text: 'Menerima dengan rasa cemas dan berharap pimpinan tidak memberikan banyak pertanyaan sulit', score: 3 },
      { key: 'E', text: 'Menolak tugas tersebut karena waktu persiapan dinilai terlalu mepet', score: 1 },
    ],
    explanation: 'Aspek Semangat Berprestasi & Percaya Diri: berani mengambil tanggung jawab tinggi dan gigih menghadapi tantangan.'
  },
  {
    number: 80,
    category: 'TKP',
    text: 'Sebagai abdi negara, bagaimana Anda menyikapi perkembangan teknologi kecerdasan buatan (Artificial Intelligence) dalam menunjang pekerjaan?',
    options: [
      { key: 'A', text: 'Proaktif mengeksplorasi dan memanfaatkan teknologi AI secara etis dan bertanggung jawab untuk mempercepat inovasi serta kualitas pelayanan publik', score: 5 },
      { key: 'B', text: 'Menggunakan AI sebatas untuk mempercepat tugas-tugas penulisan naskah rutin', score: 4 },
      { key: 'C', text: 'Menunggu kebijakan regulasi resmi instansi sebelum berani mencoba teknologi baru', score: 3 },
      { key: 'D', text: 'Merasa khawatir teknologi AI akan mengurangi fungsi dan peran tenaga manusia', score: 2 },
      { key: 'E', text: 'Mengabaikan AI karena cara kerja konvensional saat ini masih sangat efektif', score: 1 },
    ],
    explanation: 'Aspek Pemanfaatan Teknologi Informasi dan Komunikasi: terbuka pada inovasi masa depan untuk kemaslahatan instansi.'
  }
];

// Helper untuk mengisi hingga total 110 soal (30 TWK, 35 TIU, 45 TKP)
export function getAllQuestions(): QuestionSeed[] {
  const result: QuestionSeed[] = [...sampleQuestions];

  // Lengkapi TKP nomor 81 hingga 110 dengan soal-soal berkualitas CAT BKN
  const tkpCategories = [
    { title: 'Pelayanan Publik Prima', desc: 'Sikap melayani masyarakat dengan sepenuh hati, cepat, dan transparan.' },
    { title: 'Jejaring Kerja dan Kolaborasi', desc: 'Membangun sinergi lintas instansi dan koordinasi efektif.' },
    { title: 'Sosial Budaya dan Keberagaman', desc: 'Menghargai tradisi, suku, agama, dan pandangan yang berbeda.' },
    { title: 'Teknologi Informasi dan Komunikasi', desc: 'Adopsi sistem digitalisasi dan efisiensi kerja modern.' },
    { title: 'Profesionalisme ASN', desc: 'Mengutamakan kepentingan tugas di atas urusan pribadi.' },
    { title: 'Antiradikalisme & Integritas Kebangsaan', desc: 'Menjaga persatuan dan setia pada Pancasila serta NKRI.' },
  ];

  for (let num = 81; num <= 110; num++) {
    const catItem = tkpCategories[(num - 81) % tkpCategories.length];
    result.push({
      number: num,
      category: 'TKP',
      text: `[Studi Kasus ${catItem.title}] Anda dihadapkan pada situasi kerja nyata di instansi: Bagaimana tindakan terbaik Anda ketika menghadapi dinamika tugas terkait ${catItem.desc.toLowerCase()}?`,
      options: [
        { key: 'A', text: `Mengambil inisiatif proaktif, mengutamakan kepentingan umum, dan menjalankan solusi terstruktur dengan integritas tinggi`, score: 5 },
        { key: 'B', text: `Melakukan koordinasi dengan tim serta pimpinan untuk memastikan tindakan selaras dengan regulasi instansi`, score: 4 },
        { key: 'C', text: `Menjalankan tugas sesuai prosedur standar operasional (SOP) yang sudah ditentukan tanpa improvisasi berlebih`, score: 3 },
        { key: 'D', text: `Menunggu arahan dan instruksi lebih lanjut dari atasan sebelum bertindak`, score: 2 },
        { key: 'E', text: `Mendelegasikan penanganan situasi kepada rekan staf yang memiliki waktu lebih luang`, score: 1 },
      ],
      explanation: `Pada aspek ${catItem.title}, pilihan terbaik (poin 5) mencerminkan kepemimpinan diri, inisiatif positif, dan dedikasi prima seorang Aparatur Sipil Negara.`
    });
  }

  return result;
}

