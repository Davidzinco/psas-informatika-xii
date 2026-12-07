/* ==========================================================================
   PSAS Informatika Kelas XII (Fase F) — SMA Negeri 1 Madiun 2026/2027
   Data Materi Bab A: Informatika dan Literasi Digital
   Classic browser JS (tanpa import/export, aman dijalankan di file:// & HTTP)
   ========================================================================== */

window.PSAS = window.PSAS || {};
window.PSAS.chapters = window.PSAS.chapters || {};

window.PSAS.chapters.A = {
  id: 'A',
  code: 'Bab A',
  title: 'Informatika dan Literasi Digital',
  subtitle: 'Fondasi berpikir komputasional, cek fakta, kolaborasi cloud, etika ruang digital, dan perlindungan data pribadi',
  overview: 'Bab ini membekali peserta didik kelas XII dengan pemahaman utuh tentang peran informatika dalam kehidupan modern serta penguasaan empat pilar literasi digital: cakap memanfaatkan teknologi dan menilai keandalan informasi, berbudaya dan beretika saat berinteraksi, serta sigap melindungi akun dan data pribadi dari ancaman siber.',
  topics: [
    /* ----------------------------------------------------------------------
       A.1 — Dasar Literasi Digital
       ---------------------------------------------------------------------- */
    {
      id: 'a1-dasar-literasi',
      number: 'A.1',
      title: 'Dasar Literasi Digital',
      kisiKisi: 'Menjelaskan peran informatika dan pentingnya literasi digital dalam kehidupan sehari-hari.',
      cognitiveLevels: ['Mengingat', 'Memahami'],
      summary: 'Informatika berperan mengolah data menjadi informasi, mengotomatisasi pekerjaan, dan melatih berpikir komputasional, sementara literasi digital dengan 4 pilarnya (Cakap, Budaya, Etika, Keamanan) menjadikan kita pengguna teknologi yang kritis, produktif, dan aman.',
      sections: [
        {
          heading: 'Peran Informatika dan Berpikir Komputasional dalam Kehidupan Sehari-hari',
          content: '<p><strong>Informatika</strong> bukan sekadar keterampilan mengoperasikan komputer atau gawai, melainkan disiplin ilmu yang mempelajari pengelolaan data menjadi informasi bermakna, perancangan sistem komputasi, otomatisasi proses, dan komunikasi jarak jauh lintas ruang serta waktu.</p><p>Di balik teknologi modern, informatika melatih pola pikir <strong>Berpikir Komputasional (<em>Computational Thinking</em>)</strong> yang terdiri dari empat fondasi utama:</p><ul><li><strong>Dekomposisi:</strong> memecah masalah besar dan rumit menjadi bagian-bagian kecil yang lebih mudah diselesaikan.</li><li><strong>Pengenalan Pola (<em>Pattern Recognition</em>):</strong> menemukan kesamaan, tren, atau keteraturan dari data maupun kejadian berulang.</li><li><strong>Abstraksi:</strong> menyaring informasi yang benar-benar penting dan mengabaikan detail yang tidak relevan.</li><li><strong>Algoritma:</strong> menyusun langkah-langkah solusi yang runtut, logis, dan dapat dieksekusi manusia maupun mesin.</li></ul><p>Penerapan nyata peran informatika terasa di berbagai sektor vital:</p><ul><li><strong>Pendidikan:</strong> <em>Learning Management System</em> (LMS), perpustakaan digital, laboratorium virtual, dan asesmen berbasis komputer.</li><li><strong>Kesehatan:</strong> rekam medis elektronik (<em>Electronic Medical Record</em>), layanan <em>telemedicine</em>, serta pemantauan pasien berbasis sensor.</li><li><strong>Ekonomi &amp; Bisnis:</strong> perdagangan elektronik (<em>e-commerce</em>), sistem pembayaran digital (QRIS/<em>mobile banking</em>), dan otomatisasi rantai pasok.</li><li><strong>Pemerintahan:</strong> layanan publik elektronik (<em>e-Government</em>/SPBE) seperti administrasi kependudukan, perpajakan daring, dan transparansi anggaran.</li></ul>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Mengapa Literasi Digital Sangat Penting?',
          content: '<p><strong>Literasi digital</strong> adalah kecakapan mengakses, memahami, mengevaluasi, mencipta, dan mengomunikasikan informasi secara <strong>cerdas, kritis, kreatif, etis, dan aman</strong> melalui perangkat digital.</p><p>Tanpa literasi digital yang kuat, pengguna internet mudah terjebak menjadi <strong>konsumen pasif</strong> yang sekadar menerima informasi mentah-mentah. Sebaliknya, warga digital yang literat mampu:</p><ul><li><strong>Menyaring informasi secara kritis</strong> agar tidak tertipu atau ikut menyebarkan hoaks, misinformasi, dan disinformasi.</li><li><strong>Beradaptasi cepat</strong> terhadap perkembangan perangkat lunak, kecerdasan buatan, dan model kerja kolaboratif modern.</li><li><strong>Menciptakan karya produktif</strong> (konten edukatif, presentasi, program, atau solusi digital) alih-alih hanya mengonsumsi hiburan.</li><li><strong>Menghindari kejahatan siber</strong> seperti penipuan daring, peretasan akun, perundungan siber, dan pencurian data pribadi.</li></ul>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: '4 Pilar Literasi Digital',
          content: '<p>Kerangka literasi digital nasional merangkum kompetensi warga digital ke dalam <strong>empat pilar utama</strong> yang saling melengkapi. Pahami batas fungsi tiap pilar melalui tabel perbandingan berikut:</p>',
          table: {
            headers: ['Pilar Literasi Digital', 'Fokus Utama', 'Contoh Penerapan Nyata Siswa SMA'],
            rows: [
              [
                'Kecakapan Digital (Digital Skills)',
                'Kemampuan teknis mengetahui, memahami, dan menggunakan perangkat keras, perangkat lunak, mesin pencari, serta aplikasi kolaborasi secara efektif.',
                'Menggunakan Google Docs untuk kerja kelompok real-time, memverifikasi berita dengan mesin pencari, dan mengolah data nilai di spreadsheet.'
              ],
              [
                'Budaya Digital (Digital Culture)',
                'Kemampuan membangun wawasan kebangsaan, nilai Pancasila, Bhinneka Tunggal Ika, identitas budaya lokal, dan cinta produk dalam negeri di ruang digital.',
                'Membuat konten promosi batik atau kuliner khas Madiun, menghormati keberagaman suku/agama di forum online, dan menggunakan bahasa Indonesia yang baik.'
              ],
              [
                'Etika Digital (Digital Ethics)',
                'Kemampuan menyadari, menyesuaikan diri, dan menerapkan tata krama komunikasi (netiket) serta tanggung jawab moral dalam berinteraksi dan berbagi informasi.',
                'Berkomentar sopan tanpa ujaran kebencian, mencantumkan sumber/sitasi karya orang lain, dan meminta izin sebelum mengunggah foto teman.'
              ],
              [
                'Keamanan Digital (Digital Safety)',
                'Kemampuan mengenali, mempolakan, menerapkan, dan meningkatkan kesadaran perlindungan data pribadi serta keamanan akun/perangkat dari risiko siber.',
                'Mengaktifkan autentikasi dua faktor (2FA), membuat kata sandi kuat dan unik, memeriksa HTTPS, serta menolak membagikan kode OTP dan foto KTP.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Jembatan Keledai C-B-E-K & Pembeda Budaya vs Etika',
        mnemonic: '4 Pilar = C-B-E-K (Cakap, Budaya, Etika, Keamanan) | Berpikir Komputasional = D-P-A-A (Dekomposisi, Pola, Abstraksi, Algoritma)',
        explanation: 'Soal PSAS sering mengecoh siswa antara Budaya Digital dan Etika Digital. Kuncinya mudah: Budaya Digital berfokus pada NILAI, IDENTITAS, dan KEBANGSAAN (Pancasila, keberagaman, pelestarian budaya lokal), sedangkan Etika Digital berfokus pada SOPAN SANTUN dan TATA KRAMA interaksi (netiket, anti-cyberbullying, sitasi karya).',
        comparePairs: [
          {
            left: 'Budaya Digital (Digital Culture)',
            right: 'Etika Digital (Digital Ethics)',
            tip: 'Budaya = identitas, nilai Pancasila, keberagaman, kearifan lokal. Etika = tata krama, sopan santun, netiket, dan tanggung jawab saat berinteraksi/berbagi.'
          },
          {
            left: 'Kecakapan Digital (Digital Skills)',
            right: 'Keamanan Digital (Digital Safety)',
            tip: 'Kecakapan = bisa mengoperasikan perangkat & alat digital (how to use). Keamanan = melindungi data, privasi, dan akun dari ancaman (how to protect).'
          },
          {
            left: 'Dekomposisi',
            right: 'Abstraksi',
            tip: 'Dekomposisi = memecah masalah besar jadi bagian kecil. Abstraksi = menyaring informasi inti dan membuang detail yang tidak relevan.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-a1-1', text: 'Empat fondasi Berpikir Komputasional: Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma (D-P-A-A).' },
        { id: 'mem-a1-2', text: 'Peran utama Informatika: pengolahan data menjadi informasi, otomatisasi proses, komunikasi jarak jauh, dan pemecahan masalah sistematis di bidang pendidikan, kesehatan, ekonomi, serta pemerintahan.' },
        { id: 'mem-a1-3', text: 'Literasi digital membentuk pengguna yang cerdas, kritis, kreatif, etis, dan aman — bukan konsumen pasif.' },
        { id: 'mem-a1-4', text: 'Empat Pilar Literasi Digital (C-B-E-K): Kecakapan Digital (Skills), Budaya Digital (Culture), Etika Digital (Ethics), dan Keamanan Digital (Safety).' },
        { id: 'mem-a1-5', text: 'Pembeda kunci: Budaya Digital menekankan wawasan kebangsaan/Pancasila/keragaman, sedangkan Etika Digital menekankan sopan santun/netiket dan tanggung jawab berbagi.' }
      ],
      labId: null
    },

    /* ----------------------------------------------------------------------
       A.2 — Kecakapan Digital
       ---------------------------------------------------------------------- */
    {
      id: 'a2-kecakapan-digital',
      number: 'A.2',
      title: 'Kecakapan Digital',
      kisiKisi: 'Menilai keandalan informasi dan menggunakan perangkat digital untuk bekerja sama.',
      cognitiveLevels: ['Memahami', 'Menerapkan', 'Menganalisis'],
      summary: 'Kecakapan digital mencakup kemampuan menyaring kebenaran informasi melalui 4 langkah cek fakta serta memanfaatkan platform kolaborasi cloud secara real-time dengan pengaturan hak akses, komentar, dan riwayat versi.',
      sections: [
        {
          heading: '4 Langkah Sistematis Menilai Keandalan Informasi (Cek Fakta)',
          content: '<p>Informasi yang viral belum tentu benar. Sebelum mempercayai apalagi meneruskan berita atau pesan berantai, terapkan <strong>empat langkah verifikasi fakta</strong> berikut secara berurutan:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Periksa Sumber & Kredibilitas Domain',
              detail: 'Pastikan informasi berasal dari situs atau lembaga resmi yang dapat dipertanggungjawabkan, seperti domain pemerintah (.go.id), perguruan tinggi (.ac.id), sekolah (.sch.id), organisasi resmi (.or.id), atau media massa yang terverifikasi Dewan Pers — bukan blog anonim.'
            },
            {
              step: 2,
              title: 'Cek Tanggal & Konteks Kejadian',
              detail: 'Perhatikan tanggal publikasi dan konteks aslinya. Banyak hoaks berupa berita lama yang didaur ulang atau foto/video kejadian lain yang dipotong lalu diberi keterangan menyesatkan. Manfaatkan pencarian gambar terbalik (reverse image search) bila ragu.'
            },
            {
              step: 3,
              title: 'Bandingkan Sumber (Cross-Check)',
              detail: 'Jangan bergantung pada satu sumber tunggal. Bandingkan isi berita dengan minimal 2–3 media arus utama kredibel lain atau periksa di kanal cek fakta terpercaya (misalnya TurnBackHoax/Mafindo dan CekFakta).'
            },
            {
              step: 4,
              title: 'Waspadai Ciri-Ciri Hoaks',
              detail: 'Kenali tanda bahaya: judul sensasional/clickbait, bahasa provokatif yang memancing amarah atau panik, tidak mencantumkan nama penulis maupun narasumber jelas, sumber data kabur, dan terdapat desakan "sebarkan segera ke semua grup!".'
            }
          ]
        },
        {
          heading: 'Kolaborasi Digital Real-Time Berbasis Cloud',
          content: '<p>Kolaborasi digital modern memanfaatkan komputasi awan agar seluruh anggota tim dapat mengerjakan proyek yang sama secara serentak (<em>real-time</em>) tanpa saling mengirim berkas berulang-ulang dengan versi yang membingungkan.</p><p>Pemilihan perangkat kolaborasi perlu disesuaikan dengan jenis pekerjaannya:</p>',
          table: {
            headers: ['Platform / Perangkat', 'Kategori Kolaborasi', 'Kegunaan Utama dalam Proyek Tim'],
            rows: [
              [
                'Google Workspace (Docs, Sheets, Slides)',
                'Dokumen, data & presentasi real-time',
                'Menulis laporan, mengolah tabel/grafik, dan menyusun slide presentasi secara serentak di browser dengan penyimpanan otomatis di Google Drive.'
              ],
              [
                'Microsoft 365 (Word, Excel, PowerPoint Online, Teams)',
                'Dokumen kantor & rapat tim terintegrasi',
                'Penyuntingan dokumen daring lintas perangkat disertai ruang obrolan, rapat video, dan pembagian berkas terpusat.'
              ],
              [
                'Trello / Notion',
                'Manajemen tugas & pengetahuan proyek',
                'Membagi daftar tugas (papan Kanban: To Do, Doing, Done), menetapkan tenggat waktu (deadline), dan mendokumentasikan catatan rapat.'
              ],
              [
                'GitHub',
                'Kolaborasi kode & pengembangan perangkat lunak',
                'Menyimpan kode sumber bersama, melacak setiap perubahan (commit), bekerja paralel di cabang terpisah (branch), dan meninjau kode (pull request).'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Fitur Kunci Kolaborasi Dokumen: Hak Akses, Komentar & Riwayat Versi',
          content: '<p>Agar kerja kelompok berjalan tertib dan aman dari penghapusan tidak sengaja, pengguna harus memahami tiga fitur inti pada aplikasi dokumen kolaboratif:</p><ul><li><strong>Pengaturan Hak Akses (<em>Access Control</em>):</strong> membatasi kewenangan tiap orang yang menerima tautan atau undangan dokumen agar integritas isi terjaga.</li><li><strong>Komentar &amp; <code>@mention</code>:</strong> memberi catatan koreksi, diskusi, atau menugaskan revisi ke anggota tertentu (contoh: <code>@Rina tolong lengkapi tabel bab 2</code>) tanpa langsung mengubah teks utama.</li><li><strong>Riwayat Versi (<em>Version History</em>):</strong> mencatat secara otomatis siapa mengubah bagian apa dan kapan, sekaligus memungkinkan tim <strong>memulihkan (<em>restore</em>)</strong> dokumen ke versi sebelumnya jika terjadi kesalahan atau teks terhapus.</li></ul>',
          table: {
            headers: ['Tingkat Hak Akses', 'Izin yang Dimiliki', 'Kapan Tepat Digunakan?'],
            rows: [
              [
                'Viewer (Pelihat)',
                'Hanya dapat membaca/melihat dokumen; tidak bisa mengubah isi maupun menulis komentar.',
                'Membagikan modul belajar, pengumuman final, atau laporan jadi agar tidak berubah oleh pembaca.'
              ],
              [
                'Commenter (Pengomentar)',
                'Dapat membaca dan memberi komentar/saran (suggesting), tetapi tidak dapat langsung mengubah atau menghapus teks utama.',
                'Meminta guru pembimbing atau reviewer memberikan masukan revisi tanpa mengubah naskah asli secara langsung.'
              ],
              [
                'Editor (Penyunting)',
                'Memiliki kendali penuh untuk menambah, mengubah, memformat, dan menghapus isi dokumen secara langsung.',
                'Anggota inti kelompok yang bertugas bersama-sama menyusun dan menyunting laporan atau presentasi.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Rumus Cek Fakta S-T-B-H & Tangga Hak Akses V-C-E',
        mnemonic: 'Cek Fakta = S-T-B-H (Sumber, Tanggal, Bandingkan, Hoaks-check) | Hak Akses = V-C-E (Viewer = Lihat, Commenter = Lihat+Saran, Editor = Ubah Penuh)',
        explanation: 'Pada soal studi kasus kolaborasi: jika seseorang hanya boleh membaca = Viewer; jika boleh memberi masukan/koreksi tanpa merusak isi asli = Commenter; jika boleh ikut mengetik dan menyunting = Editor. Jika teks kelompok tidak sengaja terhapus, solusi cepatnya adalah Version History (Riwayat Versi).',
        comparePairs: [
          {
            left: 'Viewer',
            right: 'Commenter',
            tip: 'Viewer murni membaca (read-only). Commenter bisa menambahkan catatan diskusi atau saran revisi tanpa mengubah isi asli secara langsung.'
          },
          {
            left: 'Commenter',
            right: 'Editor',
            tip: 'Commenter hanya mengusulkan perubahan (butuh persetujuan). Editor langsung mengubah, menambah, atau menghapus konten dokumen.'
          },
          {
            left: 'Komentar & @mention',
            right: 'Version History (Riwayat Versi)',
            tip: 'Komentar/@mention dipakai untuk koordinasi & penugasan revisi. Version History dipakai melacak rekam jejak kontribusi dan memulihkan versi lama.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-a2-1', text: 'Empat langkah cek fakta (S-T-B-H): periksa Sumber & kredibilitas (.go.id/.ac.id/media terverifikasi), cek Tanggal & konteks, Bandingkan sumber (cross-check), dan waspadai ciri Hoaks.' },
        { id: 'mem-a2-2', text: 'Ciri khas hoaks: judul clickbait, nada provokatif memicu emosi, tidak ada penulis/narasumber jelas, berita lama didaur ulang, dan ajakan "sebarkan segera".' },
        { id: 'mem-a2-3', text: 'Tiga tingkat hak akses dokumen cloud: Viewer (hanya lihat), Commenter (lihat & beri komentar/saran), Editor (ubah & kelola penuh).' },
        { id: 'mem-a2-4', text: 'Fitur @mention pada komentar berfungsi menandai anggota tertentu agar mendapat notifikasi tugas revisi secara spesifik.' },
        { id: 'mem-a2-5', text: 'Version History (Riwayat Versi) berguna melacak siapa mengubah apa/kapan dan memulihkan dokumen jika terjadi kesalahan atau penghapusan tak sengaja.' }
      ],
      labId: null
    },

    /* ----------------------------------------------------------------------
       A.3 — Budaya dan Etika Digital
       ---------------------------------------------------------------------- */
    {
      id: 'a3-budaya-etika-digital',
      number: 'A.3',
      title: 'Budaya dan Etika Digital',
      kisiKisi: 'Menentukan sikap yang bertanggung jawab saat berkomunikasi dan berbagi informasi.',
      cognitiveLevels: ['Memahami', 'Menerapkan', 'Menganalisis'],
      summary: 'Sikap bertanggung jawab di ruang digital diwujudkan melalui penerapan netiket, prinsip saring sebelum sharing, penghargaan terhadap HAKI dan lisensi Creative Commons, perlindungan privasi anti-doxing, serta kesadaran atas jejak digital.',
      sections: [
        {
          heading: 'Netiket: Tata Krama Berkomunikasi di Ruang Digital',
          content: '<p><strong>Netiket (<em>Network Etiquette</em>)</strong> adalah pedoman sopan santun dan tanggung jawab moral saat berkomunikasi melalui media digital (chat, forum, email, maupun media sosial). Prinsip utamanya adalah mengingat bahwa di balik setiap layar terdapat manusia nyata yang memiliki perasaan dan hak.</p><ul><li><strong>Gunakan bahasa yang santun dan jelas:</strong> hindari mengetik seluruh kalimat dengan HURUF KAPITAL karena dimaknai sebagai teriakan atau kemarahan; sampaikan kritik pada gagasan, bukan menyerang pribadi.</li><li><strong>Hargai perbedaan pendapat dan keberagaman:</strong> hindari ujaran kebencian (<em>hate speech</em>), provokasi bermuatan SARA, perundungan siber (<em>cyberbullying</em>), serta pencemaran nama baik.</li><li><strong>Pahami batas ruang privat dan ruang publik:</strong> pesan pribadi, rekaman suara, atau tangkapan layar percakapan privat tidak boleh disebarluaskan ke grup atau media sosial tanpa persetujuan pihak terkait.</li></ul>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Etika Berbagi, HAKI, dan Lisensi Creative Commons',
          content: '<p>Sebelum menekan tombol unggah atau teruskan, terapkan prinsip <strong>"Saring sebelum Sharing"</strong>: pastikan informasi tersebut benar, bermanfaat, dan tidak merugikan orang lain.</p><p>Saat memanfaatkan teks, foto, musik, video, atau kode milik orang lain, kita wajib menghormati <strong>Hak Kekayaan Intelektual (HAKI)</strong> dengan cara <strong>menghindari plagiarisme</strong>, selalu mencantumkan sitasi/kredit pencipta, dan mematuhi aturan lisensinya. Di internet, banyak karya terbuka menggunakan <strong>lisensi Creative Commons (CC)</strong> dengan ketentuan sebagai berikut:</p>',
          table: {
            headers: ['Kode Lisensi CC', 'Kepanjangan', 'Aturan Penggunaan Karya'],
            rows: [
              [
                'CC BY',
                'Attribution',
                'Bebas disalin, diubah, dan digunakan (termasuk komersial) asalkan wajib mencantumkan kredit/nama pencipta asli.'
              ],
              [
                'CC BY-SA',
                'Attribution-ShareAlike',
                'Boleh dimodifikasi dan dibagikan, tetapi karya turunannya wajib dibagikan kembali dengan lisensi yang sama (contoh: Wikipedia).'
              ],
              [
                'CC BY-NC',
                'Attribution-NonCommercial',
                'Boleh digunakan dan diubah dengan mencantumkan kredit pencipta, tetapi TIDAK boleh untuk tujuan komersial/mencari keuntungan.'
              ],
              [
                'CC BY-ND',
                'Attribution-NoDerivatives',
                'Boleh dibagikan ulang dengan kredit pencipta, tetapi TIDAK boleh diubah, dipotong, atau dimodifikasi bentuk aslinya.'
              ],
              [
                'CC0',
                'Public Domain Dedication',
                'Karya dilepas ke domain publik sehingga dapat digunakan bebas tanpa syarat atribusi (meski tetap etis menyebut sumber).'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Menjaga Privasi, Anti-Doxing, dan Kesadaran Jejak Digital',
          content: '<p>Tanggung jawab berbagi juga mencakup perlindungan privasi diri sendiri dan orang lain:</p><ul><li><strong>Minta izin sebelum mengunggah:</strong> hormati hak privasi teman atau keluarga sebelum memposting foto, video, atau lokasi mereka secara terbuka.</li><li><strong>Hindari <em>Doxing</em>:</strong> <em>doxing</em> adalah tindakan mengumpulkan dan menyebarluaskan informasi pribadi seseorang (alamat rumah, nomor telepon, nama sekolah, data keluarga) tanpa izin ke publik, biasanya untuk mempermalukan, mengintimidasi, atau memicu perundungan massal.</li><li><strong>Sadari Jejak Digital (<em>Digital Footprint</em>):</strong> setiap aktivitas daring meninggalkan rekaman yang sangat sulit dihapus sepenuhnya dan dapat ditelusuri kembali di masa depan — termasuk oleh panitia seleksi beasiswa, perguruan tinggi, maupun perekrut kerja (HRD).</li></ul>',
          table: {
            headers: ['Jenis Jejak Digital', 'Cara Terbentuk', 'Contoh Nyata'],
            rows: [
              [
                'Jejak Digital Aktif',
                'Data yang sengaja dibuat, ditulis, atau diunggah langsung oleh pengguna ke internet.',
                'Unggahan foto/video media sosial, komentar di forum, unggahan blog, pengisian formulir daring, dan ulasan produk.'
              ],
              [
                'Jejak Digital Pasif',
                'Data yang terekam secara otomatis oleh sistem atau situs tanpa disadari langsung oleh pengguna.',
                'Alamat IP, riwayat pencarian (browsing history), cookies pelacak iklan, data lokasi GPS, dan waktu akses aplikasi.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Filter T-H-I-N-K Sebelum Posting & Pembeda Pelanggaran Etika',
        mnemonic: 'T-H-I-N-K = True (Benar?), Helpful (Bermanfaat?), Inspiring (Menginspirasi?), Necessary (Perlu?), Kind (Santun?)',
        explanation: 'Bedakan tiga istilah yang sering muncul bersamaan di pilihan jawaban PSAS: Plagiarisme/HAKI berkaitan dengan menjiplak KARYA tanpa izin/sitasi; Doxing berkaitan dengan membocorkan DATA PRIBADI orang lain tanpa izin; Jejak Digital adalah REKAMAN AKTIVITAS online yang permanen dan berdampak pada akademik maupun karier.',
        comparePairs: [
          {
            left: 'Plagiarisme (Pelanggaran HAKI)',
            right: 'Doxing (Pelanggaran Privasi)',
            tip: 'Plagiarisme = mencuri/mengaku karya (tulisan, gambar, kode) tanpa sitasi. Doxing = menyebarkan identitas/alamat/kontak pribadi orang lain tanpa izin.'
          },
          {
            left: 'Jejak Digital Aktif',
            right: 'Jejak Digital Pasif',
            tip: 'Aktif = sengaja kamu posting/komentari. Pasif = terekam otomatis oleh sistem (IP address, cookies, riwayat pencarian).'
          },
          {
            left: 'CC BY-NC (NonCommercial)',
            right: 'CC BY-ND (NoDerivatives)',
            tip: 'NC = tidak boleh dikomersialkan (dijual). ND = tidak boleh dimodifikasi/diubah bentuk aslinya.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-a3-1', text: 'Netiket menuntut bahasa santun, menghargai perbedaan, menjauhi ujaran kebencian/SARA/cyberbullying, dan menjaga batas ruang privat vs publik.' },
        { id: 'mem-a3-2', text: 'Prinsip "Saring sebelum Sharing" dengan filter T-H-I-N-K (True, Helpful, Inspiring, Necessary, Kind) sebelum mengunggah atau meneruskan konten.' },
        { id: 'mem-a3-3', text: 'Menghargai HAKI berarti anti-plagiarisme, selalu mencantumkan sitasi/kredit pencipta, dan mematuhi lisensi Creative Commons (BY=atribusi, SA=lisensi sama, NC=non-komersial, ND=tanpa modifikasi).' },
        { id: 'mem-a3-4', text: 'Doxing adalah penyebaran data pribadi orang lain (alamat, nomor HP, identitas) ke publik tanpa izin — termasuk pelanggaran privasi serius.' },
        { id: 'mem-a3-5', text: 'Jejak digital terbagi dua: Aktif (sengaja diunggah: posting/komentar) dan Pasif (terekam otomatis: IP, cookies, riwayat pencarian); keduanya berdampak jangka panjang pada reputasi akademik dan karier.' }
      ],
      labId: null
    },

    /* ----------------------------------------------------------------------
       A.4 — Keamanan Digital
       ---------------------------------------------------------------------- */
    {
      id: 'a4-keamanan-digital',
      number: 'A.4',
      title: 'Keamanan Digital',
      kisiKisi: 'Mengenali risiko di internet dan memilih cara melindungi data pribadi serta akun.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menerapkan', 'Menganalisis'],
      summary: 'Keamanan digital menuntut kepekaan mengenali ancaman siber seperti phishing, social engineering, 4 jenis malware, dan data breach, serta menerapkan perlindungan berlapis lewat password kuat, 2FA/MFA, HTTPS, pembaruan rutin, dan kehati-hatian di Wi-Fi publik.',
      sections: [
        {
          heading: 'Risiko dan Ancaman Siber di Internet',
          content: '<p>Aktivitas daring menyimpan berbagai risiko keamanan yang menyasar celah teknologi maupun kelengahan manusia. Kenali perbedaan tiap ancaman utama pada tabel berikut agar mampu memilih langkah pencegahan yang tepat:</p>',
          table: {
            headers: ['Jenis Ancaman Siber', 'Cara Kerja / Modus Serangan', 'Contoh Kasus Nyata'],
            rows: [
              [
                'Phishing & Social Engineering',
                'Manipulasi psikologis untuk menipu korban agar secara sukarela menyerahkan kata sandi, PIN, nomor kartu, atau kode OTP.',
                'Tautan situs bank/hadiah palsu via email/chat, penipu mengaku petugas resmi meminta OTP, atau file .apk palsu berkedok undangan nikah/resi kurir.'
              ],
              [
                'Malware — Virus',
                'Program berbahaya yang menempel pada berkas/aplikasi sah dan menyebar (menggandakan diri) saat berkas terinfeksi dijalankan.',
                'Dokumen atau program bajakan yang menyebar ke seluruh file di flashdisk dan merusak sistem operasi.'
              ],
              [
                'Malware — Trojan Horse',
                'Program jahat yang menyamar sebagai aplikasi berguna/resmi untuk mengelabui pengguna agar memasangnya, lalu membuka akses pencurian data.',
                'Aplikasi "game mod" atau "pembersih RAM gratis" dari luar toko resmi yang diam-diam mencuri akses akun perbankan.'
              ],
              [
                'Malware — Spyware',
                'Perangkat lunak mata-mata yang memantau aktivitas pengguna secara diam-diam tanpa sepengetahuan korban (termasuk keylogger pencatat ketikan).',
                'Program tersembunyi yang merekam username, password, dan kebiasaan browsing lalu mengirimkannya ke penyerang.'
              ],
              [
                'Malware — Ransomware',
                'Program jahat yang mengenkripsi (mengunci) seluruh data atau sistem korban lalu menuntut uang tebusan agar kunci pembuka diberikan.',
                'Seluruh file tugas dan dokumen komputer mendadak berubah ekstensi tidak bisa dibuka disertai layar tuntutan tebusan.'
              ],
              [
                'Data Breach & Pencurian Identitas',
                'Kebocoran basis data layanan atau penyalahgunaan data pribadi sensitif untuk kejahatan finansial dan penipuan atas nama korban.',
                'Foto KTP dan NIK yang tersebar dipakai pelaku untuk mengajukan pinjaman online (pinjol) ilegal atau membobol akun finansial.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: '6 Langkah Praktis Melindungi Data Pribadi dan Akun',
          content: '<p>Keamanan siber bekerja paling efektif dengan pendekatan <strong>pertahanan berlapis</strong> (<em>defense in depth</em>). Terapkan enam langkah berikut dalam kebiasaan digital sehari-hari:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Gunakan Kata Sandi Kuat dan Unik',
              detail: 'Buat password minimal 12 karakter yang memadukan huruf besar, huruf kecil, angka, dan simbol. Hindari informasi mudah ditebak (tanggal lahir, nama sendiri, "123456"), jangan gunakan password yang sama untuk banyak akun, dan gunakan password manager bila perlu.'
            },
            {
              step: 2,
              title: 'Aktifkan Autentikasi Dua Faktor (2FA / MFA)',
              detail: 'Tambahkan lapisan verifikasi kedua selain password menggunakan aplikasi autentikator (seperti Google Authenticator) atau kode OTP. Dengan 2FA, penyerang tetap gagal masuk meski berhasil mencuri password Anda. Jangan pernah membagikan kode OTP ke siapa pun!'
            },
            {
              step: 3,
              title: 'Jaga Ketat Data Pribadi Sensitif',
              detail: 'Lindungi dan jangan mengunggah sembarangan NIK, Nomor Kartu Keluarga (KK), nama ibu kandung, tanggal lahir lengkap, foto/swafoto KTP, PIN, CVV kartu, maupun kode OTP di media sosial atau formulir tidak resmi.'
            },
            {
              step: 4,
              title: 'Periksa Protokol HTTPS dan Alamat Domain',
              detail: 'Sebelum memasukkan kredensial login atau data pembayaran, pastikan URL diawali https:// (terenkripsi) dan ejaan nama domain benar-benar asli (waspadai situs tiruan seperti g00gle.com atau bank-promo-gratis.xyz).'
            },
            {
              step: 5,
              title: 'Rutin Perbarui (Update) OS & Aplikasi',
              detail: 'Pembaruan sistem operasi, browser, dan antivirus menutup celah keamanan (security patch) yang sering dimanfaatkan malware. Unduh aplikasi hanya dari sumber resmi seperti Google Play Store atau Apple App Store.'
            },
            {
              step: 6,
              title: 'Hindari Transaksi Sensitif di Wi-Fi Publik Tanpa VPN',
              detail: 'Jaringan Wi-Fi gratis di kafe atau tempat umum rawan penyadapan lalu lintas data (Man-in-the-Middle). Gunakan paket data seluler pribadi atau koneksi VPN terpercaya saat mengakses akun penting dan layanan perbankan.'
            }
          ]
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Kode V-T-S-R untuk 4 Malware & Pembeda Phishing vs Malware',
        mnemonic: 'V-T-S-R: Virus = Menular ke file, Trojan = Menyamar (Kuda Troya), Spyware = Mengintip diam-diam, Ransomware = Menyandera data & minta tebusan!',
        explanation: 'Saat membaca soal cerita keamanan siber, cari sumber masalahnya: jika korban DITIPU agar mengklik tautan palsu atau menyerahkan password/OTP = Phishing (Social Engineering). Jika perangkat TERINFEKSI program berbahaya yang mengunci/merusak/memata-matai = Malware. Jika ditanya langkah terbaik mencegah pembobolan akun walau password bocor = aktifkan 2FA/MFA.',
        comparePairs: [
          {
            left: 'Phishing (Social Engineering)',
            right: 'Malware',
            tip: 'Phishing menyerang kelengahan MANUSIA (tipu daya tautan/OTP palsu). Malware adalah PROGRAM JAHAT yang menginfeksi perangkat.'
          },
          {
            left: 'Trojan Horse',
            right: 'Spyware',
            tip: 'Trojan menonjolkan cara masuknya: MENYAMAR jadi aplikasi berguna. Spyware menonjolkan perilakunya: MEMATA-MATAI/merekam aktivitas diam-diam.'
          },
          {
            left: 'Ransomware',
            right: 'Virus',
            tip: 'Ransomware MENGENKRIPSI/menyandera file lalu meminta tebusan (ransom). Virus menular dan menggandakan diri dari file ke file.'
          },
          {
            left: 'HTTP',
            right: 'HTTPS',
            tip: 'HTTP mengirim data tanpa enkripsi (teks biasa, mudah disadap). HTTPS mengenkripsi jalur komunikasi antara browser dan server.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-a4-1', text: 'Phishing & Social Engineering menipu korban agar membocorkan password, PIN, atau kode OTP lewat tautan/pesan/file .apk palsu.' },
        { id: 'mem-a4-2', text: 'Empat jenis Malware (V-T-S-R): Virus (menular ke file), Trojan (menyamar jadi aplikasi sah), Spyware (memata-matai diam-diam), Ransomware (mengenkripsi data & minta tebusan).' },
        { id: 'mem-a4-3', text: 'Data breach & kebocoran foto KTP/NIK berisiko memicu pencurian identitas seperti pinjol ilegal dan penipuan finansial.' },
        { id: 'mem-a4-4', text: 'Standar password kuat: minimal 12 karakter, unik tiap akun, kombinasi huruf besar, huruf kecil, angka, dan simbol.' },
        { id: 'mem-a4-5', text: '2FA/MFA (autentikasi dua faktor via aplikasi autentikator atau OTP) melindungi akun meski password bocor — dan kode OTP bersifat sangat rahasia.' },
        { id: 'mem-a4-6', text: 'Selalu cek HTTPS, rutin update OS/aplikasi, jaga data sensitif (NIK, KK, nama ibu kandung, tanggal lahir, OTP, foto KTP), dan hindari transaksi sensitif di Wi-Fi publik tanpa VPN.' }
      ],
      labId: null
    }
  ]
};
