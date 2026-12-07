/**
 * Bank Soal Lengkap PSAS Informatika Kelas XII (Fase F)
 * SMA Negeri 1 Madiun — Tahun Pelajaran 2026/2027 (Kurikulum Merdeka)
 * Mencakup 18 Pilihan Ganda, 8 Pilihan Ganda Kompleks, dan 6 Paket Menjodohkan.
 */
(function () {
  'use strict';

  window.PSAS = window.PSAS || {};

  window.PSAS.quizData = {
    meta: {
      title: 'Bank Soal Latihan PSAS Informatika XII',
      school: 'SMA Negeri 1 Madiun',
      academicYear: '2026/2027',
      curriculum: 'Kurikulum Merdeka (Fase F)'
    },

    /* =====================================================================
       BAGIAN 1: PILIHAN GANDA (18 SOAL — MENCAKUP SELURUH 13 TOPIK KISI-KISI)
       ===================================================================== */
    pg: [
      /* ----------------------- BAB A (5 SOAL) ----------------------- */
      {
        id: 'pg-01',
        bab: 'A',
        topic: 'A.1 Dasar Literasi Digital',
        level: 'Memahami',
        question:
          'Seorang siswa Kelas XII tidak hanya mahir mengoperasikan aplikasi pengolah data, tetapi juga selalu menghargai keberagaman budaya lokal di media sosial, menjaga sopan santun saat berdiskusi daring, dan rutin mengaktifkan autentikasi dua faktor. Sikap "menghargai nilai Pancasila dan keberagaman budaya saat berinteraksi di ruang siber" termasuk ke dalam pilar literasi digital...',
        options: [
          'Digital Skills (Kecakapan Digital)',
          'Digital Culture (Budaya Digital)',
          'Digital Ethics (Etika Digital)',
          'Digital Safety (Keamanan Digital)',
          'Digital Economy (Ekonomi Digital)'
        ],
        answerIndex: 1,
        explanation:
          'Empat pilar literasi digital Kominfo/Kemendikbud terdiri dari: (1) Digital Skills — kemampuan teknis mengoperasikan perangkat/aplikasi, (2) Digital Culture — kemampuan membaca, menguraikan, membiasakan, dan membangun wawasan kebangsaan, nilai Pancasila, serta Bhinneka Tunggal Ika di ruang digital, (3) Digital Ethics — tata krama/netiket dan tanggung jawab moral saat berkomunikasi, (4) Digital Safety — perlindungan data pribadi dan keamanan akun. Maka menghargai nilai Pancasila & keberagaman budaya adalah Digital Culture.',
        quickTrick:
          'Hafalkan 4 Pilar SCES: Skills = Bisa pakai alat, Culture = Cinta Pancasila & budaya, Ethics = Sopan/netiket, Safety = Aman data & akun.'
      },
      {
        id: 'pg-02',
        bab: 'A',
        topic: 'A.2 Kecakapan Digital',
        level: 'Menerapkan',
        question:
          'Di grup WhatsApp keluarga beredar pesan berantai berjudul "DARURAT!! MINUM AIR GARAM HANGAT SEMBUHKAN SEMUA VIRUS DALAM 10 MENIT! SEBARKAN SEBELUM DIHAPUS!" tanpa mencantumkan nama dokter, lembaga resmi, maupun tautan referensi. Langkah verifikasi informasi paling tepat berdasarkan prinsip kecakapan digital adalah...',
        options: [
          'Langsung meneruskan pesan ke grup kelas agar teman-teman segera terlindungi.',
          'Mempercayainya karena pesan tersebut sudah diteruskan berkali-kali (forwarded many times).',
          'Melakukan pemeriksaan silang (lateral reading) ke situs resmi Kemenkes/WHO atau kanal cek fakta seperti TurnBackHoax sebelum mengambil kesimpulan.',
          'Mengubah judul pesan agar terlihat lebih sopan lalu membagikannya ulang di status pribadi.',
          'Menanyakan kebenarannya hanya kepada pengirim pesan pertama di grup tersebut.'
        ],
        answerIndex: 2,
        explanation:
          'Judul provokatif dengan huruf kapital penuh, ajakan mendesak untuk menyebarkan ("sebarkan sebelum dihapus"), dan ketiadaan sumber kredibel adalah ciri kuat hoaks. Metode terbaik adalah lateral reading / SIFT: membuka tab baru untuk mengecek kebenaran informasi pada sumber otoritatif (Kemenkes, WHO, Mafindo/TurnBackHoax). Meneruskan tanpa verifikasi justru memperluas misinformasi.',
        quickTrick:
          'Rumus SIFT Cek Fakta: Stop (jangan langsung share) → Investigate source → Find better coverage → Trace original context.'
      },
      {
        id: 'pg-03',
        bab: 'A',
        topic: 'A.2 Kecakapan Digital',
        level: 'Menerapkan',
        question:
          'Tim riset siswa menyusun laporan akhir menggunakan Google Docs. Ketua tim ingin mengundang guru pembimbing agar dapat memberikan masukan dan catatan revisi di samping paragraf tanpa mengubah langsung isi teks utama dokumen secara tidak sengaja. Hak akses kolaborasi (permission) yang paling tepat diberikan kepada guru pembimbing adalah...',
        options: [
          'Viewer (Pelihat)',
          'Commenter (Pemberi Komentar)',
          'Editor (Pengedit)',
          'Owner (Pemilik)',
          'Public Anonymous Link'
        ],
        answerIndex: 1,
        explanation:
          'Pada layanan kolaborasi cloud (Google Docs/Drive): Viewer hanya dapat membaca/melihat tanpa memberi komentar; Commenter dapat membaca sekaligus menambahkan komentar dan saran (Suggesting) tanpa memodifikasi teks inti secara langsung sampai disetujui Editor; Editor memiliki kuasa penuh mengubah/menghapus isi; Owner berhak menghapus file dan mengatur kepemilikan.',
        quickTrick:
          'V-C-E Kolaborasi Cloud: Viewer = Baca saja, Commenter = Baca + Saran/Komentar aman, Editor = Ubah langsung isi dokumen.'
      },
      {
        id: 'pg-04',
        bab: 'A',
        topic: 'A.3 Budaya dan Etika Digital',
        level: 'Menganalisis',
        question:
          'Raka mengunduh infografis edukasi berlisensi Creative Commons "CC BY-NC-SA" dari situs sains untuk tugas presentasi sekolah. Ia mencantumkan nama pembuat aslinya, sedikit memodifikasi tata letak, lalu menjual file hasil modifikasinya tersebut di marketplace template berbayar dengan lisensi hak cipta penuh miliknya. Pelanggaran etika dan HAKI yang dilakukan Raka adalah...',
        options: [
          'Melanggar syarat BY karena tidak boleh mencantumkan nama pencipta asli.',
          'Melanggar syarat NC (Non-Commercial) karena mengomersialkan karya dan SA (ShareAlike) karena mengubah lisensi turunan menjadi tertutup.',
          'Melanggar aturan jejak digital pasif karena mengunduh file dari internet.',
          'Melakukan tindakan doxing terhadap pembuat infografis.',
          'Tidak ada pelanggaran karena semua karya Creative Commons bebas dijual ulang.'
        ],
        answerIndex: 1,
        explanation:
          'Kode lisensi Creative Commons CC BY-NC-SA berarti: BY (Attribution) = wajib sebut pencipta asli; NC (Non-Commercial) = dilarang digunakan untuk tujuan komersial/mencari keuntungan; SA (ShareAlike) = karya turunan wajib dibagikan dengan lisensi yang sama. Menjualnya melanggar NC dan mengubahnya jadi hak cipta tertutup melanggar SA. Adapun doxing adalah menyebarkan data pribadi seseorang tanpa izin.',
        quickTrick:
          'Kode Lisensi CC: BY = Sebut Nama, NC = No Cuan (Non-Komersial), ND = No Diubah (NoDerivs), SA = Sama Aturannya (ShareAlike).'
      },
      {
        id: 'pg-05',
        bab: 'A',
        topic: 'A.4 Keamanan Digital',
        level: 'Menerapkan',
        question:
          'Seorang pengguna menerima email yang mengaku dari pihak bank dengan alamat pengirim "cs@bank-nasional-verifikasi.xyz". Email itu mengancam rekening akan diblokir dalam 2 jam jika tidak segera mengklik tautan dan mengisi PIN serta kode OTP. Jenis serangan siber tersebut dan langkah pertahanan paling tepat adalah...',
        options: [
          'Ransomware — segera mematikan router Wi-Fi dan memformat ponsel.',
          'Spyware — mengganti wallpaper perangkat agar tidak dilacak.',
          'Phishing — tidak mengklik tautan, memeriksa domain resmi bank, tidak pernah memberikan OTP, serta mengaktifkan 2FA.',
          'DDoS — membuka tautan tersebut di mode Incognito browser.',
          'Brute Force — membagikan tangkapan layar kode OTP ke email balasan.'
        ],
        answerIndex: 2,
        explanation:
          'Phishing adalah rekayasa sosial (social engineering) yang menyamar sebagai pihak resmi dengan pesan mendesak/mengancam agar korban menyerahkan kredensial (password, PIN, OTP) di situs palsu. Ransomware mengenkripsi file dan meminta tebusan; Spyware memata-matai aktivitas secara diam-diam. Pertahanan terbaik: cek alamat domain resmi, pastikan protokol HTTPS asli, jangan bagikan OTP, dan aktifkan 2FA.',
        quickTrick:
          'Bedakan 3 Ancaman Utama: Phishing = Pancing data (link/OTP palsu), Ransomware = Sandera/enkripsi file minta tebusan, Spyware = Mata-mata diam-diam.'
      },

      /* ----------------------- BAB B (6 SOAL) ----------------------- */
      {
        id: 'pg-06',
        bab: 'B',
        topic: 'B.1 Revolusi Industri 4.0',
        level: 'Memahami',
        question:
          'Sebuah pabrik manufaktur modern membuat replika virtual real-time dari mesin produksi fisiknya di layar komputer sehingga insinyur dapat mensimulasikan beban kerja dan memprediksi kerusakan sebelum terjadi gangguan nyata. Konsep utama Revolusi Industri 4.0 yang ditunjukkan oleh integrasi dunia fisik dan model virtual tersebut adalah...',
        options: [
          'Mekanisasi tenaga uap dan lini perakitan manual',
          'Cyber-Physical Systems (CPS) dan Digital Twin',
          'Sentralisasi pencatatan berbasis arsip kertas',
          'Otomasi mekanis tanpa konektivitas jaringan',
          'Komputasi batch luring (offline processing)'
        ],
        answerIndex: 1,
        explanation:
          'Revolusi Industri 4.0 ditandai oleh integrasi sistem fisik dan komputasi jaringan melalui Cyber-Physical Systems (CPS), interoperabilitas antar mesin, virtualisasi berupa Digital Twin (kembaran digital real-time dari objek fisik), serta pengambilan keputusan terdesentralisasi secara real-time. Tenaga uap adalah Industri 1.0, lini perakitan massal listrik Industri 2.0, dan otomasi komputer dasar Industri 3.0.',
        quickTrick:
          '4 Tahap Industri: 1.0 Uap → 2.0 Listrik/Massal → 3.0 Komputer/PLC → 4.0 Cyber-Physical, IoT, AI & Digital Twin.'
      },
      {
        id: 'pg-07',
        bab: 'B',
        topic: 'B.2 Internet of Things (IoT)',
        level: 'Menerapkan',
        question:
          'Pada sistem Smart Greenhouse sekolah, sensor kelembapan tanah mengirim data ke mikrokontroler ESP32, lalu data diteruskan ke server Cloud sehingga siswa bisa melihat grafik kelembapan di ponsel. Ketika kelembapan turun di bawah 40%, sistem otomatis mengaktifkan relay pompa air. Alur kerja IoT serta jenis kemampuan sistem tersebut adalah...',
        options: [
          'Aktuator → Cloud → Sensor; hanya berupa monitoring.',
          'Sensor → ESP32 → Cloud/Logika → Aktuator (pompa); mencakup monitoring sekaligus control otomatis.',
          'Cloud → Sensor → Aktuator → Pengguna; hanya berupa control manual.',
          'Pengguna → Sensor → Aktuator tanpa jaringan; bukan sistem IoT.',
          'ESP32 → Aktuator → Sensor; hanya berupa penyimpanan lokal.'
        ],
        answerIndex: 1,
        explanation:
          'Arsitektur dasar IoT bekerja dalam 3 tahap: (1) Sensing/Input melalui sensor yang membaca kondisi lingkungan dan diproses mikrokontroler (ESP32), (2) Konektivitas & Pemrosesan Cloud untuk transmisi/analisis data, dan (3) Aksi/Output berupa dashboard monitoring (memantau grafik di ponsel) serta control/aktuasi (menggerakkan relay pompa air sebagai aktuator secara otomatis).',
        quickTrick:
          'Alur IoT S-M-C-A: Sensor (baca) → Mikrokontroler (olah) → Cloud/Net (kirim) → Aktuator/App (pantau=Monitoring, gerak=Control).'
      },
      {
        id: 'pg-08',
        bab: 'B',
        topic: 'B.3 Kecerdasan Buatan & Big Data',
        level: 'Memahami',
        question:
          'Sebuah platform e-commerce memproses jutaan transaksi setiap menit, dengan data yang sangat beragam mulai dari teks ulasan, foto produk, video pendek, hingga log klik pengguna. Sebelum data dipakai melatih AI rekomendasi, tim data membersihkan duplikasi dan ulasan bot palsu agar hasil analisis akurat. Aspek 5V Big Data yang secara berurutan merujuk pada "kecepatan aliran data per menit", "keragaman format", dan "kebenaran/keakuratan data" adalah...',
        options: [
          'Volume, Value, dan Veracity',
          'Velocity, Variety, dan Veracity',
          'Variety, Velocity, dan Value',
          'Veracity, Volume, dan Velocity',
          'Velocity, Volume, dan Value'
        ],
        answerIndex: 1,
        explanation:
          '5V Big Data terdiri dari: Volume (ukuran/jumlah data masif), Velocity (kecepatan data masuk dan diproses secara real-time), Variety (keragaman tipe data: terstruktur, teks, gambar, video), Veracity (tingkat kebenaran, kebersihan, dan keandalan data dari noise/bot), dan Value (nilai guna/manfaat bisnis dari hasil analisis). Jadi urutan yang tepat adalah Velocity, Variety, dan Veracity.',
        quickTrick:
          '5V Big Data: Volume=Besar, Velocity=Cepat, Variety=Beragam, Veracity=Valid/Benar, Value=Bernilai guna.'
      },
      {
        id: 'pg-09',
        bab: 'B',
        topic: 'B.3 Kecerdasan Buatan & Big Data',
        level: 'Menganalisis',
        question:
          'Rumah sakit memanfaatkan model Kecerdasan Buatan (Computer Vision) yang dilatih dari ratusan ribu citra rontgen paru-paru untuk menandai area mencurigakan secara cepat sebelum diverifikasi oleh dokter spesialis radiologi. Manfaat utama kombinasi AI dan analisis Big Data dalam pengambilan keputusan pada kasus tersebut adalah...',
        options: [
          'Menggantikan sepenuhnya peran dokter sehingga pemeriksaan tidak perlu validasi manusia.',
          'Mempercepat deteksi pola kompleks dan meningkatkan akurasi dukungan keputusan klinis (decision support) secara objektif.',
          'Menghapus kebutuhan akan penyimpanan rekam medis digital di rumah sakit.',
          'Menjamin hasil diagnosis 100% bebas kesalahan tanpa perlu pembaruan data latih.',
          'Mengubah seluruh citra rontgen menjadi data acak agar tidak terbaca manusia.'
        ],
        answerIndex: 1,
        explanation:
          'Dalam kesehatan, bisnis, maupun smart city, AI + Big Data berfungsi sebagai sistem pendukung keputusan (Decision Support System): AI mampu mengenali pola visual/statistik dari jutaan data jauh lebih cepat daripada manusia, membantu dokter/pengambil keputusan memprioritaskan kasus kritis secara lebih akurat. Validasi manusia (human-in-the-loop) tetap esensial karena model AI bisa bias atau keliru pada kasus langka.',
        quickTrick:
          'Prinsip AI Pengambilan Keputusan: AI = Asisten cerdas pendeteksi pola & prediksi cepat (Decision Support), BUKAN pengganti tanggung jawab etis manusia.'
      },
      {
        id: 'pg-10',
        bab: 'B',
        topic: 'B.4 Komputasi Awan (Cloud Computing)',
        level: 'Menerapkan',
        question:
          'Tim pengembang startup ingin segera mendeploy aplikasi web Python mereka tanpa repot mengurus instalasi sistem operasi server, patching keamanan OS, ataupun konfigurasi perangkat keras fisik — mereka cukup mengunggah kode aplikasi dan mengelola basis data aplikasinya. Model layanan komputasi awan yang paling sesuai adalah...',
        options: [
          'SaaS (Software as a Service) seperti Google Docs atau Canva',
          'PaaS (Platform as a Service) seperti Google App Engine, Heroku, atau Render',
          'IaaS (Infrastructure as a Service) seperti sewa Virtual Machine mentah',
          'On-Premise Local Storage menggunakan flashdisk',
          'Peer-to-Peer Bluetooth File Sharing'
        ],
        answerIndex: 1,
        explanation:
          'Perbedaan 3 model Cloud: (1) IaaS menyewakan infrastruktur mentah (VM, jaringan, storage) — pengguna tetap mengatur OS dan runtime; (2) PaaS menyediakan platform runtime siap pakai sehingga developer fokus menulis & deploy kode aplikasi saja; (3) SaaS menyediakan aplikasi jadi siap pakai oleh pengguna akhir lewat browser (Gmail, Google Workspace, Canva).',
        quickTrick:
          'Analogi Pizza Cloud: IaaS = Sewa dapur & oven (atur OS sendiri), PaaS = Adonan & platform siap panggang (fokus kode), SaaS = Pizza matang siap makan (pengguna akhir).'
      },
      {
        id: 'pg-11',
        bab: 'B',
        topic: 'B.5 Blockchain (Materi Tambahan)',
        level: 'Memahami',
        question:
          'Sebuah universitas mulai menerbitkan ijazah digital yang sidik jari kriptografinya (hash) dicatat ke dalam jaringan Blockchain. Jika ada pihak tidak bertanggung jawab mencoba memalsukan nilai IPK pada salah satu blok transaksi lama, mengapa upaya manipulasi tersebut langsung terdeteksi dan ditolak jaringan?',
        options: [
          'Karena Blockchain menyimpan data di satu komputer admin pusat yang terkunci kata sandi.',
          'Karena setiap blok terhubung melalui nilai hash kriptografi blok sebelumnya dan salinannya tersebar terdesentralisasi (immutability), sehingga perubahan sekecil apa pun mematahkan rantai hash.',
          'Karena file ijazah secara otomatis terhapus setelah 24 jam dibuka.',
          'Karena Blockchain hanya bisa dibuka menggunakan sistem operasi Linux.',
          'Karena data di Blockchain tidak menggunakan koneksi internet sama sekali.'
        ],
        answerIndex: 1,
        explanation:
          'Kekuatan Blockchain untuk verifikasi data (seperti ijazah, sertifikat tanah, rantai pasok) bertumpu pada: (1) Cryptographic Hash Chain — tiap blok memuat hash blok sebelumnya, sehingga mengubah 1 huruf saja mengubah hash dan merusak tautan ke blok-blok berikutnya; (2) Desentralisasi — buku besar (ledger) disalin di banyak node sehingga mayoritas node langsung menolak blok yang tidak cocok; sifat ini disebut Immutability (tidak dapat diubah sepihak).',
        quickTrick:
          '3 Kunci Blockchain: Desentralisasi (banyak node, tanpa bos tunggal) + Hash Chain (rantai sidik jari) = Immutability (anti-ubah/anti-palsu).'
      },

      /* ----------------------- BAB C (7 SOAL) ----------------------- */
      {
        id: 'pg-12',
        bab: 'C',
        topic: 'C.1 SBC vs Single Board Controller',
        level: 'Menerapkan',
        question:
          'Kelompok siswa memiliki dua proyek berbeda: Proyek 1 adalah sistem penyiram tanaman otomatis bertenaga baterai yang hanya membaca sensor kelembapan dan menyalakan pompa secara real-time. Proyek 2 adalah kamera pintar pendeteksi masker berbasis OpenCV/Python dengan tampilan antarmuka monitor HDMI. Pemilihan papan yang paling tepat dan efisien adalah...',
        options: [
          'Proyek 1 menggunakan Raspberry Pi (SBC), Proyek 2 menggunakan Arduino Uno (Controller).',
          'Kedua proyek wajib menggunakan Arduino Uno agar hemat listrik.',
          'Proyek 1 menggunakan Single Board Controller (Arduino/ESP32), Proyek 2 menggunakan Single Board Computer (Raspberry Pi).',
          'Proyek 1 menggunakan komputer desktop penuh, Proyek 2 menggunakan breadboard tanpa mikrokontroler.',
          'Kedua proyek tidak bisa menggunakan papan tunggal karena tidak memiliki pin GPIO.'
        ],
        answerIndex: 2,
        explanation:
          'Single Board Controller (Arduino Uno, ESP32) tidak menjalankan OS penuh, langsung mengeksekusi satu program berulang secara real-time, sangat hemat daya, dan ideal untuk membaca sensor & mengendalikan aktuator sederhana (Proyek 1). Single Board Computer (Raspberry Pi) adalah komputer mini dengan prosesor multi-core, RAM besar, HDMI, dan OS Linux — cocok untuk pemrosesan citra/AI OpenCV, multitasking, dan antarmuka grafis (Proyek 2).',
        quickTrick:
          'Controller (Arduino/ESP32) = Tanpa OS, hemat daya, 1 tugas sensor/aktuator real-time. SBC (Raspberry Pi) = Punya OS Linux, berat/AI/kamera/HDMI.'
      },
      {
        id: 'pg-13',
        bab: 'C',
        topic: 'C.2 Arduino dan Komponen Penunjang',
        level: 'Mengingat',
        question:
          'Pada papan Arduino Uno berbasis mikrokontroler ATmega328P, siswa ingin membaca sinyal tegangan kontinu dari sensor potensiometer (rentang nilai 0–1023) sekaligus mengatur tingkat kecerahan LED secara halus menggunakan sinyal PWM (analogWrite 0–255). Pasangan pin yang tepat digunakan berturut-turut adalah...',
        options: [
          'Pin Digital 0–1 untuk potensiometer, dan pin GND untuk kecerahan LED.',
          'Pin Analog A0–A5 untuk potensiometer, dan salah satu pin Digital bertanda tilde (~) yaitu 3, 5, 6, 9, 10, atau 11 untuk LED PWM.',
          'Pin 5V untuk potensiometer, dan pin Digital 2 atau 4 untuk LED PWM.',
          'Pin VIN untuk potensiometer, dan pin RESET untuk LED PWM.',
          'Pin Analog A0 untuk LED PWM, dan pin Digital 13 untuk membaca nilai 0–1023.'
        ],
        answerIndex: 1,
        explanation:
          'Arduino Uno (ATmega328P) memiliki: 14 pin Digital I/O (0–13), dimana 6 di antaranya bertanda gelombang/tilde (~) yaitu pin 3, 5, 6, 9, 10, dan 11 yang mendukung output PWM 8-bit (0–255 via analogWrite). Untuk membaca input tegangan analog (sensor cahaya LDR, potensiometer, suhu LM35), tersedia 6 pin Analog Input (A0–A5) dengan ADC 10-bit yang menghasilkan rentang angka 0 hingga 1023.',
        quickTrick:
          'Hafalan Pin Arduino Uno: Otak=ATmega328P | Digital=0–13 | PWM(~)=3,5,6,9,10,11 (0–255) | Analog=A0–A5 (0–1023).'
      },
      {
        id: 'pg-14',
        bab: 'C',
        topic: 'C.2 Arduino dan Komponen Penunjang',
        level: 'Memahami',
        question:
          'Saat merangkai LED 5mm ke pin digital 5V Arduino Uno, guru selalu mewajibkan pemasangan resistor 220Ω atau 330Ω secara seri dengan kaki LED serta memperhatikan panjang kaki LED. Alasan teknis utama pemasangan resistor dan identifikasi polaritas LED yang benar adalah...',
        options: [
          'Resistor meningkatkan tegangan menjadi 12V; kaki panjang LED adalah Katoda (-).',
          'Resistor membatasi arus listrik (current limiter) agar LED dan pin Arduino tidak terbakar; kaki panjang LED adalah Anoda (+) sedangkan kaki pendek/sisi datar adalah Katoda (-).',
          'Resistor menyimpan daya listrik seperti baterai; polaritas LED boleh dipasang terbalik tanpa pengaruh.',
          'Resistor hanya berfungsi sebagai penyangga fisik di breadboard; kedua kaki LED sama-sama positif.',
          'Resistor membalik arus DC menjadi AC; kaki pendek LED adalah Anoda (+).'
        ],
        answerIndex: 1,
        explanation:
          'LED adalah komponen semikonduktor berpolaritas (dioda pemancar cahaya): arus hanya mengalir dari Anoda (+, kaki lebih panjang) menuju Katoda (-, kaki lebih pendek & terdapat bagian datar pada pinggir bodi plastik). Karena LED memiliki resistansi internal sangat kecil, menghubungkannya langsung ke 5V tanpa resistor pembatas arus (220Ω–330Ω) menyebabkan arus berlebih yang dapat merusak LED maupun pin mikrokontroler.',
        quickTrick:
          'Polaritas LED: Anoda = Atas/Positif (+) kaki PANJANG; Katoda = Kurang/Negatif (-) kaki PENDEK & bodi DATAR. Resistor = Rem arus agar LED tidak gosong!'
      },
      {
        id: 'pg-15',
        bab: 'C',
        topic: 'C.3 Breadboard dan Rangkaian',
        level: 'Memahami',
        question:
          'Pada papan rangkaian sementara (breadboard) standar, terdapat jalur catu daya (Power Rail bertanda merah + dan biru -) di sisi atas/bawah serta area tengah (Terminal Strip berlabel baris a–e dan f–j) yang dipisahkan oleh parit tengah (Center Groove). Pernyataan yang tepat mengenai jalur koneksi logam internal breadboard adalah...',
        options: [
          'Power Rail terhubung secara vertikal, sedangkan Terminal Strip terhubung secara horizontal penuh.',
          'Power Rail terhubung memanjang secara horizontal sepanjang rel, Terminal Strip terhubung secara vertikal per 5 lubang (a–e terpisah dari f–j oleh Center Groove).',
          'Seluruh lubang pada baris a–j dalam satu kolom terhubung langsung melintasi Center Groove.',
          'Tidak ada lubang yang terhubung di dalam breadboard sehingga semua komponen harus disolder.',
          'Jalur merah (+) dan biru (-) pada Power Rail saling terhubung di dalam papan.'
        ],
        answerIndex: 1,
        explanation:
          'Di dalam breadboard: (1) Power Rail (+ dan -) memiliki pelat logam horizontal memanjang untuk mendistribusikan 5V dan GND; (2) Terminal Strip memiliki klip logam vertikal berisi 5 lubang (a–e pada sisi atas, f–j pada sisi bawah) per nomor kolom; (3) Center Groove (parit tengah) berfungsi sebagai pemisah isolator sehingga sisi a–e TIDAK terhubung dengan f–j — sangat berguna untuk memasang IC atau tombol 4 kaki.',
        quickTrick:
          'Ingat Huruf H-V Breadboard: Power Rail = Horizontal (pinggir +/-), Terminal Strip = Vertikal (tengah 5 lubang), Parit Tengah = Pemutus/Isolator.'
      },
      {
        id: 'pg-16',
        bab: 'C',
        topic: 'C.3 Breadboard dan Rangkaian',
        level: 'Menganalisis',
        question:
          'Dina merangkai LED pada breadboard: kabel dari pin 9 Arduino masuk ke lubang a10, resistor menghubungkan b10 ke b15, lalu kaki Anoda LED ditancapkan di c15 dan kaki Katoda LED ditancapkan di e15, serta kabel GND ditancapkan di d15. Ketika program menyalakan pin 9 (HIGH), LED sama sekali tidak menyala. Diagnosis kesalahan rangkaian Dina adalah...',
        options: [
          'Pin 9 tidak dapat mengeluarkan tegangan digital HIGH.',
          'Terjadi hubung singkat (short circuit) pada LED karena Anoda (c15), Katoda (e15), ujung resistor (b15), dan GND (d15) semuanya berada pada satu kolom vertikal (kolom 15) yang terhubung langsung di dalam breadboard.',
          'Resistor 220Ω tidak boleh dipasang di sisi Anoda LED.',
          'Kabel GND seharusnya dihubungkan ke pin 5V agar rangkaian tertutup.',
          'Lubang a10 dan b10 terpisah oleh Center Groove sehingga arus tidak sampai ke resistor.'
        ],
        answerIndex: 1,
        explanation:
          'Pada Terminal Strip breadboard, lubang a15–b15–c15–d15–e15 terhubung menjadi satu simpul konduktor vertikal yang sama! Meletakkan kedua kaki LED (Anoda c15 dan Katoda e15) serta GND (d15) pada kolom 15 membuat arus langsung mengalir dari resistor (b15) ke GND (d15) melewati rel logam tanpa melalui LED (short circuit / beda potensial pada LED = 0V). Solusi: pindahkan Katoda LED dan kabel GND ke kolom berbeda (mis. kolom 18).',
        quickTrick:
          'Aturan Emas Breadboard: Jangan pernah menancapkan DUA kaki komponen yang sama (LED/resistor) di SATU kolom vertikal yang sama → pasti short/tidak menyala!'
      },
      {
        id: 'pg-17',
        bab: 'C',
        topic: 'C.4 Dasar Pemrograman Arduino',
        level: 'Memahami',
        question:
          'Perhatikan potongan program Arduino di bawah ini. Jika LED terpasang secara Active High pada pin 13, bagaimana perilaku LED dan fungsi masing-masing blok pada sketch tersebut?',
        code:
          'void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(500);\n}',
        options: [
          'setup() dijalankan terus-menerus, sedangkan loop() hanya dijalankan sekali saat Arduino dinyalakan.',
          'setup() dijalankan sekali untuk mengatur pin 13 sebagai OUTPUT; lalu loop() berjalan berulang membuat LED menyala 1 detik dan padam 0,5 detik terus-menerus.',
          'LED menyala selama 1000 detik lalu padam permanen karena tidak ada perintah restart.',
          'LED menyala 0,5 detik lalu padam 1 detik karena delay() memakai satuan mikrodetik.',
          'Program error karena pin 13 hanya bisa diatur sebagai INPUT.'
        ],
        answerIndex: 1,
        explanation:
          'Dalam struktur program Arduino: void setup() dieksekusi TEPAT SATU KALI saat papan dinyalakan atau di-reset (biasanya untuk konfigurasi pinMode atau Serial.begin). void loop() dieksekusi BERULANG-ULANG tanpa henti selama daya tersambung. Fungsi delay(ms) menjeda program dalam satuan milidetik (1000 ms = 1 detik; 500 ms = 0,5 detik). Jadi LED berkedip: nyala 1 detik, mati 0,5 detik.',
        quickTrick:
          'setup() = 1x di awal (persiapan pinMode), loop() = selamanya berputar, delay(1000) = 1 detik (bagi 1000 untuk dapat detik).'
      },
      {
        id: 'pg-18',
        bab: 'C',
        topic: 'C.4 Dasar Pemrograman Arduino',
        level: 'Menganalisis',
        question:
          'Sebuah rangkaian LED dirakit dengan konfigurasi ACTIVE LOW: kaki Anoda (+) LED dihubungkan melalui resistor 220Ω ke sumber 5V, sedangkan kaki Katoda (-) LED dihubungkan ke pin digital 8 Arduino. Jika kode berikut dijalankan, kondisi LED yang benar adalah...',
        code:
          'void setup() {\n  pinMode(8, OUTPUT);\n  digitalWrite(8, HIGH);\n}\n\nvoid loop() {\n  digitalWrite(8, LOW);\n  delay(2000);\n  digitalWrite(8, HIGH);\n  delay(1000);\n}',
        options: [
          'LED menyala saat digitalWrite(8, HIGH) selama 1 detik dan padam saat LOW selama 2 detik.',
          'Saat awal setup() LED langsung PADAM, lalu di loop() LED MENYALA selama 2 detik (saat pin 8 = LOW) dan PADAM selama 1 detik (saat pin 8 = HIGH).',
          'LED tidak akan pernah menyala karena kaki Katoda tidak terhubung langsung ke pin GND papan.',
          'LED menyala terus-menerus tanpa berkedip karena kedua sisi mendapat 5V.',
          'Arduino mengalami korsleting saat pin 8 diberi logika LOW.'
        ],
        answerIndex: 1,
        explanation:
          'Pada konfigurasi Active Low (sinking current): Anoda LED mendapat 5V tetap, sedangkan Katoda terhubung ke pin 8. Arus hanya mengalir jika ada beda potensial! Saat pin 8 = HIGH (5V), beda potensial antara Anoda (5V) dan Katoda (5V) adalah 0V → LED PADAM. Saat pin 8 = LOW (0V), beda potensial 5V − 0V = 5V → arus mengalir dari 5V ke pin 8 → LED MENYALA! Jadi di setup() LED padam, lalu di loop() menyala 2 detik (LOW) dan padam 1 detik (HIGH).',
        quickTrick:
          'Hafalan Sakti Active High vs Active Low:\n• Active HIGH (Pin → Anoda, Katoda → GND): HIGH = NYALA, LOW = MATI.\n• Active LOW (5V → Anoda, Katoda → Pin): LOW = NYALA, HIGH = MATI (terbalik!).'
      }
    ],

    /* =====================================================================
       BAGIAN 2: PILIHAN GANDA KOMPLEKS (8 SOAL — PILIH SEMUA JAWABAN BENAR)
       ===================================================================== */
    pgk: [
      /* ----------------------- BAB A (2 SOAL) ----------------------- */
      {
        id: 'pgk-01',
        bab: 'A',
        topic: 'A.1–A.2 Literasi & Kecakapan Digital',
        level: 'Menganalisis',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Dalam menilai keandalan informasi dan berkolaborasi menggunakan dokumen awan (cloud), manakah pernyataan berikut yang BENAR?',
        options: [
          {
            text: 'Informasi yang menggunakan judul sensasional, tanpa tanggal publikasi jelas, dan meminta segera disebarkan patut dicurigai sebagai hoaks.',
            isCorrect: true,
            note: 'Benar — ini indikator klasik disinformasi/hoaks yang wajib diverifikasi sebelum dibagikan.'
          },
          {
            text: 'Fitur Version History pada Google Docs memungkinkan tim melihat riwayat perubahan dan memulihkan versi dokumen sebelum terjadi kesalahan hapus.',
            isCorrect: true,
            note: 'Benar — Version History menjaga integritas kerja kolaboratif dan transparansi kontribusi.'
          },
          {
            text: 'Pesan yang sudah dibagikan oleh ribuan orang di media sosial otomatis terbukti valid dan tidak perlu dicek ulang.',
            isCorrect: false,
            note: 'Salah — popularitas atau viralitas tidak menjamin kebenaran (argumentum ad populum).'
          },
          {
            text: 'Memberikan hak akses "Viewer" tepat dilakukan ketika dokumen final hanya boleh dibaca tanpa risiko diubah atau dikomentari pihak luar.',
            isCorrect: true,
            note: 'Benar — Viewer bersifat read-only sehingga aman untuk distribusi dokumen final.'
          },
          {
            text: 'Untuk mencegah kebocoran data tugas kelompok, tautan dokumen rahasia sebaiknya diatur menjadi "Anyone with the link can Edit".',
            isCorrect: false,
            note: 'Salah — pengaturan publik dengan hak Edit sangat berbahaya karena siapa saja dapat mengubah atau menghapus isi dokumen.'
          }
        ],
        explanation:
          'Kecakapan digital menggabungkan literasi informasi (kritis terhadap ciri hoaks, verifikasi silang, tidak terpancing viralitas) dan kolaborasi cloud yang aman (memanfaatkan Version History serta prinsip hak akses minimal: Viewer untuk baca saja, Commenter untuk masukan, Editor hanya untuk anggota tim inti).',
        quickTrick:
          'Cek 2 hal di soal Bab A.2: Viral ≠ Valid; Hak akses cloud selalu pakai prinsip paling minimal yang dibutuhkan (Least Privilege).'
      },
      {
        id: 'pgk-02',
        bab: 'A',
        topic: 'A.3–A.4 Budaya, Etika & Keamanan Digital',
        level: 'Menerapkan',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Manakah tindakan berikut yang mencerminkan perilaku etis di ruang digital sekaligus langkah perlindungan keamanan data pribadi yang tepat?',
        options: [
          {
            text: 'Mengaktifkan autentikasi dua faktor (2FA) berbasis aplikasi autentikator atau kunci keamanan pada akun email dan media sosial.',
            isCorrect: true,
            note: 'Benar — 2FA menambah lapisan verifikasi kedua selain kata sandi sehingga akun tetap aman meski password bocor.'
          },
          {
            text: 'Menyebarkan foto KTP, alamat rumah, dan nomor telepon seseorang yang sedang berselisih di kolom komentar publik sebagai bentuk sanksi sosial.',
            isCorrect: false,
            note: 'Salah — tindakan tersebut adalah doxing yang melanggar privasi, etika digital, dan UU PDP/ITE.'
          },
          {
            text: 'Menggunakan kata sandi unik dan panjang yang berbeda untuk setiap layanan penting serta rutin melakukan backup data untuk antisipasi ransomware.',
            isCorrect: true,
            note: 'Benar — password unik mencegah credential stuffing, dan backup luring/cloud menyelamatkan file dari ransomware.'
          },
          {
            text: 'Menyertakan kredit/sumber asli saat membagikan karya foto atau kutipan artikel orang lain di blog sekolah.',
            isCorrect: true,
            note: 'Benar — mencantumkan atribusi menghormati HAKI dan etika digital.'
          },
          {
            text: 'Memasukkan username dan password akun perbankan pada halaman login yang menggunakan protokol HTTP tanpa enkripsi di jaringan Wi-Fi publik.',
            isCorrect: false,
            note: 'Salah — HTTP mengirim data secara plaintext (terbuka) dan rentan disadap (Man-in-the-Middle) di Wi-Fi publik; wajib HTTPS.'
          }
        ],
        explanation:
          'Keamanan & etika digital berjalan beriringan: lindungi akun dengan password unik, 2FA, koneksi HTTPS, dan backup rutin; sekaligus hormati privasi orang lain (anti-doxing) dan hak kekayaan intelektual (selalu cantumkan atribusi sumber).',
        quickTrick:
          'Checklist Aman & Etis: 2FA + Password Unik + HTTPS + Backup + Atribusi; Tolak Doxing & HTTP untuk login!'
      },

      /* ----------------------- BAB B (3 SOAL) ----------------------- */
      {
        id: 'pgk-03',
        bab: 'B',
        topic: 'B.1 Revolusi Industri 4.0',
        level: 'Memahami',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Pernyataan manakah yang tepat menggambarkan ciri utama Revolusi Industri 4.0 dan kaitannya dengan teknologi digital modern?',
        options: [
          {
            text: 'Interoperabilitas memungkinkan mesin, sensor, perangkat IoT, dan manusia saling terhubung serta bertukar data secara otomatis.',
            isCorrect: true,
            note: 'Benar — interoperabilitas adalah salah satu dari 4 prinsip desain utama Industri 4.0.'
          },
          {
            text: 'Virtualisasi melalui Digital Twin menciptakan salinan digital dari proses fisik untuk pemantauan dan simulasi real-time.',
            isCorrect: true,
            note: 'Benar — Digital Twin memadukan data sensor fisik ke model virtual.'
          },
          {
            text: 'Pengambilan keputusan terdesentralisasi memungkinkan sistem cerdas (Cyber-Physical Systems) bertindak mandiri pada tugas rutin tanpa menunggu perintah manual pusat.',
            isCorrect: true,
            note: 'Benar — desentralisasi keputusan membuat lini produksi lebih adaptif dan responsif.'
          },
          {
            text: 'Industri 4.0 berfokus utama pada penemuan mesin uap dan mekanisasi pabrik tekstil pada abad ke-18.',
            isCorrect: false,
            note: 'Salah — mesin uap adalah ciri Revolusi Industri 1.0, bukan 4.0.'
          },
          {
            text: 'Teknologi Industri 4.0 sepenuhnya menolak penggunaan data internet dan hanya mengandalkan pencatatan manual di kertas.',
            isCorrect: false,
            note: 'Salah — konektivitas internet, IoT, Cloud, dan Big Data justru menjadi tulang punggung Industri 4.0.'
          }
        ],
        explanation:
          'Empat ciri kunci Revolusi Industri 4.0 (Hermann et al.): Interoperabilitas, Transparansi Informasi/Virtualisasi (Digital Twin), Bantuan Teknis (AI/Robotik), dan Keputusan Terdesentralisasi yang ditopang oleh Cyber-Physical Systems, IoT, Big Data, dan Cloud Computing.',
        quickTrick:
          '4 Pilar Desain Industri 4.0 = I-V-B-D: Interoperabilitas, Virtualisasi (Digital Twin), Bantuan Teknis, Desentralisasi.'
      },
      {
        id: 'pgk-04',
        bab: 'B',
        topic: 'B.2–B.3 IoT, AI & Big Data 5V',
        level: 'Menganalisis',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Sebuah kota cerdas (Smart City) memasang ribuan sensor kualitas udara dan kamera lalu lintas yang mengirim jutaan data per detik ke server AI untuk mengatur durasi lampu merah secara adaptif. Pernyataan yang tepat mengenai penerapan IoT, AI, dan Big Data pada sistem tersebut adalah...',
        options: [
          {
            text: 'Pengaturan durasi lampu lalu lintas otomatis berdasarkan tingkat kepadatan kendaraan merupakan contoh fungsi control (aktuasi) pada IoT.',
            isCorrect: true,
            note: 'Benar — bukan sekadar melihat data (monitoring), tetapi mengubah kondisi perangkat fisik di lapangan (control).'
          },
          {
            text: 'Jutaan data sensor yang masuk secara terus-menerus setiap detik merepresentasikan karakteristik Velocity pada Big Data 5V.',
            isCorrect: true,
            note: 'Benar — Velocity berkaitan dengan kecepatan generasi dan pemrosesan aliran data real-time.'
          },
          {
            text: 'Kombinasi data angka polusi (terstruktur) dan rekaman video kamera lalu lintas (tidak terstruktur) menunjukkan karakteristik Variety.',
            isCorrect: true,
            note: 'Benar — Variety menggambarkan keberagaman tipe dan format data.'
          },
          {
            text: 'Sensor kualitas udara berfungsi sebagai aktuator karena bertugas mengubah kondisi udara secara langsung.',
            isCorrect: false,
            note: 'Salah — sensor adalah perangkat input (membaca kondisi), sedangkan aktuator adalah perangkat output (melakukan aksi fisik seperti kipas/lampu/motor).'
          },
          {
            text: 'Keberhasilan sistem Big Data hanya ditentukan oleh ukuran penyimpanan (Volume) walaupun datanya rusak dan tidak akurat.',
            isCorrect: false,
            note: 'Salah — tanpa Veracity (kebenaran data), hasil analisis AI akan menyesatkan ("garbage in, garbage out") dan tidak menghasilkan Value.'
          }
        ],
        explanation:
          'Sistem Smart City memadukan IoT (Sensor input → jaringan → AI/Cloud → Aktuator kontrol lampu lalu lintas) dengan Big Data 5V: Velocity (aliran cepat per detik), Variety (gabungan angka & video), Veracity (keakuratan sensor), Volume (skala ribuan perangkat), dan Value (kemacetan berkurang).',
        quickTrick:
          'Ingat bedanya: Sensor = Indra (Input/baca), Aktuator = Otot (Output/gerak). Data cepat = Velocity, data beragam = Variety.'
      },
      {
        id: 'pgk-05',
        bab: 'B',
        topic: 'B.4–B.5 Komputasi Awan & Blockchain',
        level: 'Memahami',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Manakah pernyataan yang BENAR mengenai layanan Komputasi Awan (Cloud Computing) dan pemanfaatan teknologi Blockchain?',
        options: [
          {
            text: 'Cloud Computing memberikan skalabilitas elastis, akses data dari berbagai perangkat lewat internet, dan efisiensi biaya dibanding membeli server fisik sendiri.',
            isCorrect: true,
            note: 'Benar — skalabilitas, fleksibilitas akses, dan model bayar-sesuai-pakai (pay-as-you-go) adalah keunggulan inti Cloud.'
          },
          {
            text: 'Google Workspace, Microsoft 365, dan Figma termasuk layanan SaaS karena pengguna langsung memakai aplikasi jadi melalui browser.',
            isCorrect: true,
            note: 'Benar — SaaS (Software as a Service) langsung dikonsumsi pengguna akhir tanpa mengurus server atau kode.'
          },
          {
            text: 'Blockchain memanfaatkan struktur blok berantai dengan nilai hash kriptografi sehingga catatan transaksi/sertifikat bersifat immutable (tidak mudah dipalsukan).',
            isCorrect: true,
            note: 'Benar — hash chain + konsensus terdesentralisasi menjamin integritas dan verifikasi data.'
          },
          {
            text: 'Pada model IaaS, penyedia cloud menulis seluruh kode aplikasi bisnis dan pengguna sama sekali tidak boleh mengatur sistem operasi server.',
            isCorrect: false,
            note: 'Salah — justru pada IaaS (Infrastructure as a Service), pengguna memiliki kontrol penuh atas sistem operasi, middleware, dan aplikasi.'
          },
          {
            text: 'Teknologi Blockchain hanya dapat digunakan untuk mata uang kripto dan tidak bisa diterapkan pada verifikasi ijazah atau pelacakan rantai pasok.',
            isCorrect: false,
            note: 'Salah — Blockchain bermanfaat luas di luar kripto: verifikasi ijazah, rekam medis, voting transparan, dan supply chain.'
          }
        ],
        explanation:
          'Cloud Computing menyediakan sumber daya komputasi on-demand (IaaS, PaaS, SaaS) yang elastis dan hemat biaya awal. Sementara Blockchain adalah buku besar terdistribusi (distributed ledger) yang memakai hash kriptografi untuk pencatatan & verifikasi data anti-manipulasi di berbagai bidang.',
        quickTrick:
          'Cloud = Sewa komputasi elastis lewat internet (IaaS=VM, PaaS=Platform kode, SaaS=App jadi). Blockchain = Buku catatan tersebar + hash anti-ubah.'
      },

      /* ----------------------- BAB C (3 SOAL) ----------------------- */
      {
        id: 'pgk-06',
        bab: 'C',
        topic: 'C.1 SBC vs Single Board Controller',
        level: 'Menganalisis',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Berdasarkan perbandingan arsitektur antara Single Board Computer (SBC) seperti Raspberry Pi dan Single Board Controller seperti Arduino Uno/ESP32, manakah pernyataan yang BENAR?',
        options: [
          {
            text: 'Raspberry Pi (SBC) mampu menjalankan sistem operasi penuh seperti Raspberry Pi OS (Linux) sehingga mendukung multitasking berbagai aplikasi sekaligus.',
            isCorrect: true,
            note: 'Benar — SBC adalah komputer mini lengkap dengan CPU, RAM, GPU, penyimpanan microSD, dan OS penuh.'
          },
          {
            text: 'Arduino Uno (Single Board Controller) mengeksekusi satu program firmware secara langsung tanpa sistem operasi sehingga konsumsi dayanya sangat rendah dan waktu boot-nya instan.',
            isCorrect: true,
            note: 'Benar — mikrokontroler langsung menjalankan sketch dari flash memory dalam hitungan milidetik.'
          },
          {
            text: 'Arduino Uno memiliki pin input Analog bawaan (A0–A5 dengan ADC) sehingga dapat langsung membaca sensor analog seperti potensiometer atau LDR tanpa modul ADC eksternal.',
            isCorrect: true,
            note: 'Benar — berbeda dengan Raspberry Pi yang seluruh pin GPIO-nya digital (butuh ADC eksternal seperti MCP3008 untuk sensor analog).'
          },
          {
            text: 'Arduino Uno lebih cocok daripada Raspberry Pi untuk menjalankan server web besar, pengolahan video HD, dan antarmuka desktop grafis.',
            isCorrect: false,
            note: 'Salah — Arduino Uno hanya memiliki RAM 2 KB dan clock 16 MHz; tugas berat/grafis adalah ranah SBC (Raspberry Pi).'
          },
          {
            text: 'Baik Raspberry Pi maupun Arduino Uno sama sekali tidak memiliki pin GPIO untuk terhubung ke perangkat elektronik luar.',
            isCorrect: false,
            note: 'Salah — keduanya memiliki pin GPIO; itulah yang memungkinkan interaksi dengan sensor dan aktuator.'
          }
        ],
        explanation:
          'Kunci membedakan keduanya: SBC (Raspberry Pi) = komputer mini ber-OS Linux, RAM gigabyte, HDMI, multitasking berat, butuh shutdown aman. Single Board Controller (Arduino Uno/ESP32) = mikrokontroler bare-metal tanpa OS, hemat daya, punya ADC analog bawaan, tangguh untuk kontrol real-time sederhana.',
        quickTrick:
          'Banding cepat: SBC (Raspi) = Ada OS + RAM besar + HDMI + tugas berat. Controller (Arduino) = Tanpa OS + hemat daya + ADC bawaan + real-time.'
      },
      {
        id: 'pgk-07',
        bab: 'C',
        topic: 'C.2–C.3 Arduino, Komponen & Breadboard',
        level: 'Menganalisis',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Saat mengevaluasi rancangan rangkaian Arduino Uno dan breadboard di laboratorium, pernyataan manakah yang BENAR?',
        options: [
          {
            text: 'Pin Digital 3, 5, 6, 9, 10, dan 11 pada Arduino Uno memiliki tanda tilde (~) yang menandakan dukungan sinyal PWM.',
            isCorrect: true,
            note: 'Benar — hanya 6 pin tersebut yang mendukung analogWrite() PWM di Arduino Uno.'
          },
          {
            text: 'Lubang e12 dan f12 pada breadboard TIDAK terhubung secara internal karena dipisahkan oleh Center Groove (parit tengah).',
            isCorrect: true,
            note: 'Benar — baris a–e terpisah dari baris f–j oleh isolator parit tengah.'
          },
          {
            text: 'Agar rangkaian LED menyala normal, arus harus membentuk lintasan tertutup (closed loop) dari sumber tegangan → resistor → Anoda LED → Katoda LED → Ground (GND).',
            isCorrect: true,
            note: 'Benar — syarat arus mengalir pada rangkaian DC adalah lintasan tertutup dan polaritas LED maju (forward bias).'
          },
          {
            text: 'Menancapkan kedua kaki resistor pada lubang a7 dan d7 (kolom yang sama) adalah cara yang benar agar arus melewati badan resistor.',
            isCorrect: false,
            note: 'Salah — a7 dan d7 terhubung logam di bawahnya, sehingga resistor mengalami short circuit (dilewati langsung oleh jalur breadboard).'
          },
          {
            text: 'Kaki pendek LED yang berada di sisi datar bodi LED merupakan kutub Anoda (+).',
            isCorrect: false,
            note: 'Salah — kaki pendek dan sisi datar bodi LED adalah Katoda (-), sedangkan kaki panjang adalah Anoda (+).'
          }
        ],
        explanation:
          'Pemeriksaan rangkaian breadboard wajib memastikan: (1) tidak ada short circuit (kedua kaki komponen di kolom vertikal yang sama), (2) koneksi tidak terputus melintasi Center Groove tanpa jembatan komponen/kabel, (3) polaritas LED benar (Anoda kaki panjang ke positif, Katoda kaki pendek ke negatif/GND), dan (4) resistor terpasang seri sebagai pembatas arus.',
        quickTrick:
          '3 Cek Wajib Rangkaian Breadboard: (1) Kaki beda kolom? (2) Polaritas LED Anoda(+) panjang → Katoda(-) pendek? (3) Closed loop sampai GND?'
      },
      {
        id: 'pgk-08',
        bab: 'C',
        topic: 'C.4 Dasar Pemrograman Arduino',
        level: 'Menganalisis',
        instruction: 'Pilih SEMUA pernyataan yang BENAR (lebih dari satu jawaban).',
        question:
          'Perhatikan program Arduino berikut yang mengendalikan dua buah LED. LED_A (pin 6) dirangkai secara Active High (Katoda ke GND), sedangkan LED_B (pin 7) dirangkai secara Active Low (Anoda ke 5V). Manakah analisis yang BENAR?',
        code:
          'void setup() {\n  pinMode(6, OUTPUT);\n  pinMode(7, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(6, HIGH);\n  digitalWrite(7, HIGH);\n  delay(1000);\n  digitalWrite(6, LOW);\n  digitalWrite(7, LOW);\n  delay(1000);\n}',
        options: [
          {
            text: 'Pada 1 detik pertama (saat pin 6 = HIGH dan pin 7 = HIGH), LED_A MENYALA sedangkan LED_B PADAM.',
            isCorrect: true,
            note: 'Benar — LED_A (Active High) menyala saat HIGH; LED_B (Active Low) padam saat HIGH karena tidak ada beda potensial (5V vs 5V).'
          },
          {
            text: 'Pada 1 detik berikutnya (saat pin 6 = LOW dan pin 7 = LOW), LED_A PADAM sedangkan LED_B MENYALA.',
            isCorrect: true,
            note: 'Benar — LED_A padam saat LOW, sementara LED_B menyala saat LOW karena arus mengalir dari 5V menuju pin 7 (0V).'
          },
          {
            text: 'Secara visual, LED_A dan LED_B akan berkedip secara bergantian setiap 1 detik meskipun keduanya diberi logika HIGH/LOW bersamaan.',
            isCorrect: true,
            note: 'Benar — karena rangkaian fisiknya berlawanan (Active High vs Active Low), sinyal yang sama menghasilkan efek nyala bergantian.'
          },
          {
            text: 'LED_A dan LED_B akan selalu menyala bersamaan selama 1 detik lalu padam bersamaan selama 1 detik.',
            isCorrect: false,
            note: 'Salah — itu hanya terjadi jika kedua LED sama-sama memakai konfigurasi Active High atau sama-sama Active Low.'
          },
          {
            text: 'Jika baris pinMode(6, OUTPUT); dihapus, pin 6 secara default sudah otomatis menjadi OUTPUT dengan arus penuh.',
            isCorrect: false,
            note: 'Salah — secara default pin digital Arduino berstatus INPUT, sehingga wajib diatur pinMode(pin, OUTPUT) agar dapat menyalakan LED terang.'
          }
        ],
        explanation:
          'Soal HOTS ini menguji pemahaman hubungan kode program dengan rangkaian fisik: Active High aktif ketika pin = HIGH (5V), sedangkan Active Low aktif ketika pin = LOW (0V). Maka saat kedua pin sama-sama HIGH, hanya LED_A menyala; saat sama-sama LOW, hanya LED_B menyala → keduanya berkedip bergantian setiap 1000 ms (1 detik).',
        quickTrick:
          'Bikin tabel cepat di kertas buram: High→(AH:ON, AL:OFF) | Low→(AH:OFF, AL:ON). Sinyal sama pada rangkaian berlawanan = Nyala Bergantian!'
      }
    ],

    /* =====================================================================
       BAGIAN 3: MENJODOHKAN (6 PAKET SOAL INTERAKTIF, 5 PASANGAN PER PAKET)
       ===================================================================== */
    matching: [
      {
        id: 'match-01',
        bab: 'A',
        topic: 'A.1 & A.4 Pilar Literasi & Keamanan Siber',
        level: 'Memahami',
        title: 'Paket 1: Ancaman Keamanan Siber & Perlindungan Akun',
        instruction:
          'Pasangkan setiap istilah ancaman/perlindungan keamanan digital di kolom kiri dengan deskripsi yang paling tepat di kolom kanan.',
        leftTitle: 'Istilah Keamanan Digital',
        rightTitle: 'Deskripsi / Mekanisme',
        pairs: [
          {
            id: 'm1-p1',
            left: 'Phishing',
            right: 'Penipuan menyamar sebagai pihak resmi via tautan/email palsu untuk mencuri password atau OTP.',
            explanation: 'Phishing memanfaatkan rekayasa sosial untuk memancing korban menyerahkan kredensial rahasia.'
          },
          {
            id: 'm1-p2',
            left: 'Ransomware',
            right: 'Malware yang mengunci/mengenkripsi seluruh file korban lalu meminta uang tebusan agar data dibuka.',
            explanation: 'Pencegahan terbaik terhadap ransomware adalah backup data rutin di media terpisah dan tidak membuka lampiran mencurigakan.'
          },
          {
            id: 'm1-p3',
            left: 'Spyware',
            right: 'Perangkat lunak jahat yang berjalan diam-diam memata-matai ketikan keyboard atau aktivitas perangkat.',
            explanation: 'Spyware (termasuk keylogger) mencuri data secara tersembunyi tanpa disadari pengguna.'
          },
          {
            id: 'm1-p4',
            left: 'Doxing',
            right: 'Tindakan menyebarkan data pribadi sensitif seseorang (alamat, KTP, nomor HP) ke publik tanpa izin.',
            explanation: 'Doxing melanggar privasi, etika digital, serta perlindungan data pribadi.'
          },
          {
            id: 'm1-p5',
            left: '2FA (Two-Factor Authentication)',
            right: 'Lapisan keamanan tambahan berupa kode verifikasi kedua selain kata sandi saat login.',
            explanation: 'Dengan 2FA, penyerang tidak bisa masuk hanya bermodal password yang bocor.'
          }
        ],
        quickTrick:
          'Kata kunci cepat: Phishing=Pancing link/OTP, Ransomware=Tebusan enkripsi, Spyware=Mata-mata, Doxing=Sebar data pribadi, 2FA=Kunci ganda.'
      },
      {
        id: 'match-02',
        bab: 'A',
        topic: 'A.2 & A.3 Kolaborasi Digital & Etika Berbagi',
        level: 'Menerapkan',
        title: 'Paket 2: Fitur Kolaborasi Cloud & Jejak Digital',
        instruction:
          'Pasangkan fitur kolaborasi digital dan konsep etika berbagi di kolom kiri dengan fungsi/maknanya di kolom kanan.',
        leftTitle: 'Fitur / Konsep Digital',
        rightTitle: 'Fungsi / Pengertian',
        pairs: [
          {
            id: 'm2-p1',
            left: 'Hak Akses Viewer',
            right: 'Pengguna hanya dapat membaca isi dokumen tanpa bisa mengubah teks maupun memberi komentar.',
            explanation: 'Cocok untuk membagikan dokumen final atau pengumuman agar tidak berubah.'
          },
          {
            id: 'm2-p2',
            left: 'Hak Akses Commenter',
            right: 'Pengguna dapat memberi catatan masukan dan saran revisi tanpa langsung mengubah naskah utama.',
            explanation: 'Ideal bagi guru pembimbing atau reviewer saat meninjau draf tugas.'
          },
          {
            id: 'm2-p3',
            left: 'Hak Akses Editor',
            right: 'Pengguna memiliki wewenang penuh untuk menulis, mengedit, dan menghapus isi dokumen bersama.',
            explanation: 'Diberikan khusus kepada anggota tim inti yang bertanggung jawab menyusun dokumen.'
          },
          {
            id: 'm2-p4',
            left: 'Version History',
            right: 'Catatan kronologis perubahan dokumen yang memungkinkan pemulihan ke versi sebelumnya.',
            explanation: 'Menyelamatkan dokumen dari kesalahan edit/hapus dan memperlihatkan kontribusi tiap anggota.'
          },
          {
            id: 'm2-p5',
            left: 'Digital Footprint (Jejak Digital)',
            right: 'Rekam jejak permanen dari seluruh unggahan, komentar, dan aktivitas pengguna di internet.',
            explanation: 'Jejak digital sulit dihapus permanen dan dapat memengaruhi reputasi akademik maupun karier.'
          }
        ],
        quickTrick:
          'Urutan kuasa akses dari terkecil ke terbesar: Viewer (lihat) < Commenter (saran) < Editor (ubah). History = mesin waktu dokumen.'
      },
      {
        id: 'match-03',
        bab: 'B',
        topic: 'B.3 Karakteristik Big Data 5V',
        level: 'Memahami',
        title: 'Paket 3: Karakteristik Big Data 5V',
        instruction:
          'Jodohkan setiap komponen 5V Big Data di kolom kiri dengan contoh atau maknanya yang tepat di kolom kanan.',
        leftTitle: 'Komponen 5V Big Data',
        rightTitle: 'Makna & Contoh Penerapan',
        pairs: [
          {
            id: 'm3-p1',
            left: 'Volume',
            right: 'Skala ukuran data yang amat masif, mencapai ukuran terabyte hingga petabyte/zettabyte.',
            explanation: 'Volume menggambarkan seberapa besar jumlah data yang dikumpulkan dan disimpan.'
          },
          {
            id: 'm3-p2',
            left: 'Velocity',
            right: 'Kecepatan aliran data yang masuk dan harus diolah hampir seketika (real-time streaming).',
            explanation: 'Contoh: jutaan transaksi kartu pembayaran atau sensor lalu lintas per detik.'
          },
          {
            id: 'm3-p3',
            left: 'Variety',
            right: 'Keragaman format data, mulai dari tabel angka terstruktur hingga teks, foto, audio, dan video.',
            explanation: 'Big Data tidak hanya berupa baris-kolom spreadsheet, tetapi juga data tidak terstruktur.'
          },
          {
            id: 'm3-p4',
            left: 'Veracity',
            right: 'Tingkat keakuratan, kebersihan, dan kepercayaan data agar bebas dari noise atau bias.',
            explanation: 'Data yang kotor menurunkan kualitas prediksi AI; tahap data cleaning menjaga Veracity.'
          },
          {
            id: 'm3-p5',
            left: 'Value',
            right: 'Manfaat strategis dan wawasan bernilai guna yang dihasilkan untuk mendukung pengambilan keputusan.',
            explanation: 'Tujuan akhir mengolah Big Data adalah mengubah data mentah menjadi Value (keputusan tepat).'
          }
        ],
        quickTrick:
          'Ingat 5 Kata Kunci 5V: Volume=Ukuran, Velocity=Cepat, Variety=Ragam, Veracity=Valid, Value=Manfaat.'
      },
      {
        id: 'match-04',
        bab: 'B',
        topic: 'B.1, B.4 & B.5 Cloud, Industri 4.0 & Blockchain',
        level: 'Memahami',
        title: 'Paket 4: Model Cloud Computing, Industri 4.0 & Blockchain',
        instruction:
          'Pasangkan istilah teknologi masa depan di kolom kiri dengan definisi/contoh layanannya di kolom kanan.',
        leftTitle: 'Teknologi / Model Layanan',
        rightTitle: 'Definisi / Contoh Tepat',
        pairs: [
          {
            id: 'm4-p1',
            left: 'SaaS (Software as a Service)',
            right: 'Aplikasi jadi siap pakai langsung melalui browser tanpa instalasi server, mis. Google Docs & Canva.',
            explanation: 'Pengguna akhir langsung memakai fitur perangkat lunak yang dikelola penuh oleh penyedia cloud.'
          },
          {
            id: 'm4-p2',
            left: 'PaaS (Platform as a Service)',
            right: 'Lingkungan pengembangan dan deployment siap pakai sehingga programmer fokus menulis kode aplikasi.',
            explanation: 'Contoh: Google App Engine, Heroku, atau Firebase; OS dan server dikelola penyedia.'
          },
          {
            id: 'm4-p3',
            left: 'IaaS (Infrastructure as a Service)',
            right: 'Penyewaan infrastruktur virtual mentah (mesin virtual, storage, jaringan) yang OS-nya diatur pengguna.',
            explanation: 'Contoh: AWS EC2, Google Compute Engine, Azure Virtual Machines.'
          },
          {
            id: 'm4-p4',
            left: 'Digital Twin',
            right: 'Replika virtual real-time dari mesin atau sistem fisik pada Industri 4.0 untuk simulasi dan pemantauan.',
            explanation: 'Digital Twin memungkinkan deteksi dini kerusakan tanpa menghentikan operasi fisik.'
          },
          {
            id: 'm4-p5',
            left: 'Immutability (Blockchain)',
            right: 'Sifat catatan data pada blok berantai yang tidak dapat diubah atau dihapus sepihak setelah tercatat.',
            explanation: 'Dijamin oleh kriptografi hash chain dan konsensus jaringan terdesentralisasi.'
          }
        ],
        quickTrick:
          'SaaS=Pakai App, PaaS=Deploy Kode, IaaS=Sewa VM/Server; Digital Twin=Kembaran Virtual; Immutability=Anti-Ubah.'
      },
      {
        id: 'match-05',
        bab: 'C',
        topic: 'C.2 Komponen & Pin Arduino Uno',
        level: 'Mengingat',
        title: 'Paket 5: Bagian Papan Arduino Uno & Komponen Penunjang',
        instruction:
          'Jodohkan nama komponen atau bagian Arduino Uno di kolom kiri dengan fungsi spesifiknya di kolom kanan.',
        leftTitle: 'Komponen / Pin Arduino',
        rightTitle: 'Fungsi / Spesifikasi',
        pairs: [
          {
            id: 'm5-p1',
            left: 'ATmega328P',
            right: 'Chip mikrokontroler utama yang menjadi otak pemroses program pada papan Arduino Uno.',
            explanation: 'ATmega328P menyimpan sketch di flash memory 32 KB dan menjalankan instruksi dengan clock 16 MHz.'
          },
          {
            id: 'm5-p2',
            left: 'Pin PWM (~) 3, 5, 6, 9, 10, 11',
            right: 'Pin digital khusus untuk mengatur intensitas/kecerahan LED atau kecepatan motor (nilai 0–255).',
            explanation: 'PWM (Pulse Width Modulation) mensimulasikan keluaran analog lewat lebar pulsa cepat via analogWrite().'
          },
          {
            id: 'm5-p3',
            left: 'Pin Analog A0–A5',
            right: 'Pin input dengan ADC 10-bit untuk membaca sinyal tegangan kontinu sensor dalam rentang angka 0–1023.',
            explanation: 'Digunakan bersama analogRead() untuk membaca potensiometer, LDR, atau sensor suhu analog.'
          },
          {
            id: 'm5-p4',
            left: 'Resistor (220Ω–330Ω)',
            right: 'Komponen pasif pembatas arus listrik (current limiter) agar LED dan pin Arduino tidak terbakar.',
            explanation: 'Resistor tidak berpolaritas sehingga boleh dipasang bolak-balik, dan wajib dirangkai seri dengan LED.'
          },
          {
            id: 'm5-p5',
            left: 'Anoda LED',
            right: 'Kutub positif (+) pada LED yang ditandai dengan kaki logam lebih panjang.',
            explanation: 'Arus listrik mengalir dari Anoda (+) menuju Katoda (-) yang berkaki lebih pendek.'
          }
        ],
        quickTrick:
          'ATmega328P=Otak Uno | PWM(~)=Output halus 0–255 | A0–A5=Input sensor 0–1023 | Resistor=Rem arus | Anoda=Panjang(+).'
      },
      {
        id: 'match-06',
        bab: 'C',
        topic: 'C.3–C.4 Breadboard & Pemrograman Arduino',
        level: 'Menerapkan',
        title: 'Paket 6: Jalur Breadboard & Perintah Pemrograman Arduino',
        instruction:
          'Pasangkan elemen breadboard dan perintah pemrograman Arduino di kolom kiri dengan cara kerjanya di kolom kanan.',
        leftTitle: 'Breadboard / Perintah Sketch',
        rightTitle: 'Cara Kerja / Perilaku',
        pairs: [
          {
            id: 'm6-p1',
            left: 'Power Rail (+/-) Breadboard',
            right: 'Jalur konduktor memanjang secara horizontal di pinggir papan untuk distribusi 5V dan GND.',
            explanation: 'Memudahkan pembagian jalur catu daya ke banyak komponen sekaligus.'
          },
          {
            id: 'm6-p2',
            left: 'Terminal Strip (a–e & f–j)',
            right: 'Kelompok 5 lubang yang terhubung secara vertikal per kolom dan dipisahkan oleh Center Groove.',
            explanation: 'Tempat menancapkan kaki komponen; jangan menancapkan dua kaki komponen sama dalam 1 kolom.'
          },
          {
            id: 'm6-p3',
            left: 'void setup()',
            right: 'Blok fungsi Arduino yang berjalan tepat satu kali saat awal menyala untuk inisialisasi pinMode().',
            explanation: 'Konfigurasi awal seperti pinMode(pin, OUTPUT) dan Serial.begin(9600) diletakkan di sini.'
          },
          {
            id: 'm6-p4',
            left: 'void loop()',
            right: 'Blok fungsi utama yang dieksekusi berulang-ulang terus-menerus selama Arduino mendapat daya.',
            explanation: 'Seluruh logika pembacaan sensor dan kontrol kedipan LED berjalan di dalam loop().'
          },
          {
            id: 'm6-p5',
            left: 'digitalWrite(pin, LOW) pada Active Low',
            right: 'Memberikan tegangan 0V pada katoda LED sehingga tercipta beda potensial dari 5V dan LED MENYALA.',
            explanation: 'Pada Active Low, logika LOW justru menyalakan komponen sedangkan HIGH memadamkannya.'
          }
        ],
        quickTrick:
          'Breadboard: Pinggir Horizontal, Tengah Vertikal. Sketch: setup() 1x, loop() berulang. Active Low: LOW = NYALA!'
      }
    ]
  };
})();
