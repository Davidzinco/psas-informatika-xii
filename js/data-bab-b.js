/* ==========================================================================
   PSAS Informatika Kelas XII (Fase F) — SMA Negeri 1 Madiun 2026/2027
   Data Materi Bab B: Informatika Sekarang dan Masa Depan
   Classic browser JS (tanpa import/export, aman dijalankan di file:// & HTTP)
   ========================================================================== */

window.PSAS = window.PSAS || {};
window.PSAS.chapters = window.PSAS.chapters || {};

window.PSAS.chapters.B = {
  id: 'B',
  code: 'Bab B',
  title: 'Informatika Sekarang dan Masa Depan',
  subtitle: 'Revolusi Industri 4.0, Internet of Things (IoT), Kecerdasan Buatan & Big Data, Komputasi Awan, serta Blockchain',
  overview: 'Bab ini membahas lanskap teknologi digital mutakhir yang membentuk peradaban modern dan masa depan: keterkaitan ciri Industri 4.0 dengan pilar teknologi digital, cara kerja perangkat IoT memantau dan mengendalikan lingkungan, sinergi Big Data 5V dengan AI untuk pengambilan keputusan, manfaat layanan Cloud Computing, hingga pemanfaatan Blockchain untuk pencatatan dan verifikasi data yang anti-manipulasi.',
  topics: [
    /* ----------------------------------------------------------------------
       B.1 — Revolusi Industri 4.0
       ---------------------------------------------------------------------- */
    {
      id: 'b1-revolusi-industri-40',
      number: 'B.1',
      title: 'Revolusi Industri 4.0',
      kisiKisi: 'Mengenali ciri Industri 4.0 dan kaitannya dengan perkembangan teknologi digital.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menganalisis'],
      summary: 'Revolusi Industri 4.0 memadukan dunia fisik, digital, dan biologis lewat Cyber-Physical Systems yang ditandai 4 ciri utama (Interkoneksi, Otomatisasi Cerdas, Transparansi Informasi, Pengambilan Keputusan Terdesentralisasi) dan digerakkan oleh IoT, Cloud, Big Data, AI, Cyber Security, serta robotika otonom.',
      sections: [
        {
          heading: 'Evolusi Revolusi Industri 1.0 hingga 4.0',
          content: '<p>Perkembangan sistem produksi dan teknologi umat manusia bergerak melalui empat lompatan besar. Memahami pemicu tiap era memudahkan kita membedakan ciri khas <strong>Industri 4.0</strong> dari era sebelumnya:</p>',
          table: {
            headers: ['Era Industri', 'Teknologi Penggerak Utama', 'Karakteristik Kunci'],
            rows: [
              [
                'Industri 1.0 (Akhir Abad ke-18)',
                'Mesin uap & tenaga air',
                'Mekanisasi awal menggantikan tenaga otot manusia dan hewan, dimulai dari industri tekstil dan transportasi kereta uap.'
              ],
              [
                'Industri 2.0 (Akhir Abad ke-19)',
                'Energi listrik & ban berjalan (assembly line)',
                'Produksi massal (mass production) berbiaya lebih murah dengan pembagian kerja yang terstandar di pabrik.'
              ],
              [
                'Industri 3.0 (Pertengahan Abad ke-20)',
                'Komputer, elektronika & PLC',
                'Otomatisasi awal berbasis komputer dan mesin terprogram, namun tiap mesin masih cenderung bekerja terpisah.'
              ],
              [
                'Industri 4.0 (Abad ke-21 / Kini)',
                'Cyber-Physical Systems (IoT, AI, Cloud, Big Data)',
                'Integrasi dunia fisik, digital, dan biologis secara real-time; mesin saling terhubung, belajar dari data, dan beradaptasi cerdas.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: '4 Ciri Utama Revolusi Industri 4.0',
          content: '<p>Sebuah pabrik pintar (<em>smart factory</em>) atau ekosistem layanan digital disebut menerapkan prinsip <strong>Industri 4.0</strong> apabila memenuhi empat karakteristik kunci berikut:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Interkoneksi (Interconnection)',
              detail: 'Mesin, sensor, perangkat kerja, dan manusia saling terhubung serta bertukar data terus-menerus melalui jaringan internet (Internet of Things / Internet of People).'
            },
            {
              step: 2,
              title: 'Otomatisasi Cerdas (Smart Automation / Smart Factory)',
              detail: 'Proses kerja dan produksi berjalan otomatis secara adaptif menggunakan kecerdasan buatan (AI) dan robotika otonom, bukan sekadar mengulang instruksi kaku.'
            },
            {
              step: 3,
              title: 'Transparansi Informasi (Digital Twin)',
              detail: 'Data real-time dari ribuan sensor fisik dikumpulkan untuk membentuk salinan virtual dunia nyata (Digital Twin), sehingga operator dapat memantau kondisi dan mendeteksi potensi kerusakan secara presisi.'
            },
            {
              step: 4,
              title: 'Pengambilan Keputusan Terdesentralisasi',
              detail: 'Sistem siber-fisik mampu menganalisis data lokal dan mengambil keputusan operasional rutin secara mandiri tanpa selalu menunggu perintah pusat; manusia turun tangan untuk kasus pengecualian atau keputusan strategis.'
            }
          ]
        },
        {
          heading: 'Kaitan Industri 4.0 dengan Pilar Teknologi Digital',
          content: '<p>Industri 4.0 tidak berdiri sendiri, melainkan lahir dari konvergensi berbagai pilar teknologi digital modern:</p>',
          table: {
            headers: ['Pilar Teknologi Digital', 'Perannya dalam Ekosistem Industri 4.0'],
            rows: [
              [
                'Internet of Things (IoT)',
                'Menghubungkan sensor, mesin, dan peralatan fisik agar saling bertukar data kondisi secara real-time.'
              ],
              [
                'Cloud Computing',
                'Menyediakan ruang penyimpanan terpusat dan daya komputasi elastis untuk menampung data lintas pabrik/cabang.'
              ],
              [
                'Big Data Analytics',
                'Mengolah volume data masif dari sensor dan konsumen untuk menemukan pola efisiensi serta prediksi kegagalan mesin.'
              ],
              [
                'Kecerdasan Buatan (AI)',
                'Memberi kemampuan belajar, inspeksi kualitas visual otomatis, dan pengambilan keputusan cerdas pada sistem.'
              ],
              [
                'Cyber Security',
                'Melindungi jaringan mesin yang saling terhubung dari peretasan, sabotase produksi, dan pencurian data industri.'
              ],
              [
                'Robotika Otonom',
                'Menjalankan tugas presisi tinggi, berulang, atau berbahaya secara mandiri dan aman berdampingan dengan manusia.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Evolusi U-L-K-S & 4 Ciri Industri 4.0 I-O-T-D',
        mnemonic: 'Evolusi = U-L-K-S (1.0 Uap, 2.0 Listrik, 3.0 Komputer, 4.0 Siber-fisik) | 4 Ciri = I-O-T-D (Interkoneksi, Otomatisasi cerdas, Transparansi informasi/Digital Twin, Desentralisasi keputusan)',
        explanation: 'Perangkap soal paling sering adalah membedakan Industri 3.0 dan 4.0. Ingat: Industri 3.0 sudah memakai komputer dan mesin otomatis, tetapi masih bekerja TERPISAH dan KAKU. Industri 4.0 dicirikan oleh mesin yang SALING TERHUBUNG via internet (IoT), dianalisis AI/Big Data, dan mampu mengambil keputusan adaptif secara mandiri (Cyber-Physical Systems).',
        comparePairs: [
          {
            left: 'Industri 3.0',
            right: 'Industri 4.0',
            tip: '3.0 = otomatisasi komputer terpisah/terprogram kaku. 4.0 = Cyber-Physical Systems (terhubung internet, cerdas, adaptif, berbasis data real-time).'
          },
          {
            left: 'Interkoneksi',
            right: 'Transparansi Informasi (Digital Twin)',
            tip: 'Interkoneksi = kemampuan perangkat saling terhubung & komunikasi. Transparansi = data sensor divisualisasikan menjadi kembaran digital sistem fisik.'
          },
          {
            left: 'Keputusan Terpusat',
            right: 'Keputusan Terdesentralisasi',
            tip: 'Terpusat = semua aksi menunggu satu komando pusat. Terdesentralisasi (ciri 4.0) = unit siber-fisik dapat memutuskan respons rutin secara mandiri.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-b1-1', text: 'Urutan evolusi industri (U-L-K-S): 1.0 Mesin Uap, 2.0 Listrik & Produksi Massal, 3.0 Komputer & Otomatisasi Awal, 4.0 Cyber-Physical Systems (fisik + digital + biologis).' },
        { id: 'mem-b1-2', text: 'Empat ciri utama Industri 4.0 (I-O-T-D): Interkoneksi, Otomatisasi Cerdas (smart factory), Transparansi Informasi (digital twin), dan Pengambilan Keputusan Terdesentralisasi.' },
        { id: 'mem-b1-3', text: 'Pilar teknologi digital penggerak Industri 4.0 meliputi IoT, Cloud Computing, Big Data, AI, Cyber Security, dan Robotika Otonom.' },
        { id: 'mem-b1-4', text: 'Digital Twin adalah representasi/salinan virtual real-time dari mesin atau proses fisik yang terbentuk dari data sensor untuk analisis dan simulasi.' },
        { id: 'mem-b1-5', text: 'Pembeda utama 3.0 vs 4.0: pada 4.0 mesin tidak sekadar otomatis, melainkan saling terhubung, saling berbagi data, dan adaptif mengambil keputusan.' }
      ],
      labId: null
    },

    /* ----------------------------------------------------------------------
       B.2 — Internet of Things (IoT)
       ---------------------------------------------------------------------- */
    {
      id: 'b2-internet-of-things',
      number: 'B.2',
      title: 'Internet of Things (IoT)',
      kisiKisi: 'Menjelaskan bagaimana perangkat yang terhubung dapat memantau atau mengendalikan kondisi di sekitarnya.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menerapkan', 'Menganalisis'],
      summary: 'IoT menghubungkan benda fisik (things) yang dilengkapi sensor, mikrokontroler berkoneksi internet, dan aktuator sehingga mampu memantau kondisi lingkungan (monitoring) maupun mengendalikannya secara otomatis atau jarak jauh (control).',
      sections: [
        {
          heading: 'Konsep Dasar & 3 Tahap Mekanisme Monitoring dan Control',
          content: '<p><strong>Internet of Things (IoT)</strong> adalah jaringan perangkat fisik (<em>things</em>) yang ditanami sensor, perangkat lunak, dan konektivitas internet sehingga mampu bertukar data dan berinteraksi dengan lingkungannya secara otomatis.</p><p>Seluruh sistem IoT bekerja melalui <strong>tiga tahap berurutan</strong> dari pembacaan lingkungan hingga menghasilkan tindakan:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Tahap 1 — Input / Penginderaan (Sensor)',
              detail: 'Sensor mendeteksi perubahan besaran fisik di lingkungan sekitar lalu mengubahnya menjadi sinyal listrik/data digital. Contoh: DHT11/DHT22 (suhu & kelembaban udara), Soil Moisture (kelembaban tanah), LDR (intensitas cahaya), dan PIR (gerakan manusia).'
            },
            {
              step: 2,
              title: 'Tahap 2 — Pemrosesan & Transmisi (Mikrokontroler + Jaringan)',
              detail: 'Papan mikrokontroler berkoneksi Wi-Fi seperti ESP8266 atau ESP32 membaca data sensor, memproses aturan logika, lalu mengirimkan data tersebut lewat Wi-Fi/internet ke server atau platform cloud IoT.'
            },
            {
              step: 3,
              title: 'Tahap 3 — Output Dasbor (Monitoring) & Aktuator (Control)',
              detail: 'Data ditampilkan secara real-time di dasbor ponsel/web untuk pemantauan (monitoring). Jika kondisi melewati ambang batas atau ada perintah pengguna, mikrokontroler menggerakkan aktuator (relay, pompa air, lampu pintar, motor servo) untuk pengendalian (control).'
            }
          ]
        },
        {
          heading: 'Komponen Utama Sistem IoT',
          content: '<p>Kenali peran masing-masing komponen penyusun IoT beserta contoh perangkat nyatanya pada tabel di bawah ini:</p>',
          table: {
            headers: ['Peran dalam IoT', 'Fungsi Utama', 'Contoh Perangkat / Komponen'],
            rows: [
              [
                'Sensor (Input)',
                'Membaca kondisi lingkungan fisik dan mengubahnya menjadi data.',
                'DHT11/DHT22 (suhu & kelembaban udara), Soil Moisture (kelembaban tanah), LDR (cahaya), PIR (gerakan), HC-SR04 (jarak).'
              ],
              [
                'Mikrokontroler & Konektivitas (Proses + Transmisi)',
                'Mengolah data sensor dan mengirim/menerima perintah melalui jaringan internet.',
                'ESP8266 (NodeMCU), ESP32 (Wi-Fi + Bluetooth terintegrasi), modul Wi-Fi, protokol HTTP/MQTT menuju Cloud/Server.'
              ],
              [
                'Dasbor Aplikasi (Monitoring)',
                'Menyajikan grafik, angka, atau notifikasi kondisi lingkungan secara real-time kepada pengguna.',
                'Blynk, ThingSpeak, Home Assistant, aplikasi Smart Home di smartphone/web.'
              ],
              [
                'Aktuator (Output Control)',
                'Mengubah sinyal perintah listrik menjadi aksi fisik di dunia nyata.',
                'Modul Relay (saklar elektronik), pompa air, lampu pintar, motor servo (penggerak palang/kran), kipas/AC, buzzer.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Studi Kasus Lengkap: Sistem Irigasi Pintar Otomatis',
          content: '<p>Bayangkan sebuah kebun sekolah menggunakan sistem <strong>Irigasi Pintar Otomatis (<em>Smart Irrigation</em>)</strong>. Alur kerjanya menggabungkan pemantauan dan pengendalian secara utuh:</p><ol><li><strong>Sensor <em>Soil Moisture</em></strong> yang ditancapkan di tanah membaca tingkat kelembaban tanah (misal terbaca <code>28%</code> — tanah kering).</li><li><strong>Mikrokontroler ESP32</strong> membaca nilai <code>28%</code> tersebut dan mengirimkannya via <strong>Wi-Fi</strong> ke server cloud agar tampil di dasbor HP siswa (<strong>Monitoring</strong>).</li><li>Karena nilai kelembaban di bawah ambang batas <code>35%</code>, ESP32 memberi sinyal ke <strong>Relay</strong> untuk menyalakan <strong>Pompa Air</strong> secara otomatis (<strong>Control</strong>).</li><li>Saat air membasahi tanah hingga kelembaban mencapai <code>65%</code>, sensor melaporkan kondisi lembap, ESP32 mematikan Relay, dan pompa berhenti otomatis agar tidak boros air.</li></ol><p>Berikut ilustrasi sederhana logika data dan kontrol yang berjalan di mikrokontroler IoT (simulasikan langsung pada lab interaktif di bawah topik ini):</p>',
          table: null,
          codeBlock: {
            lang: 'javascript',
            title: 'Ilustrasi Alur Logika IoT — Irigasi Pintar (ESP32 -> Cloud -> Relay)',
            code: 'const payload = { device: "kebun-smasa-01", soilMoisture: 28, unit: "%" };\nkirimKeCloud(payload); // Tahap 2: Monitoring tampil di dasbor HP\n\nif (payload.soilMoisture < 35) {\n  setRelayPompa("ON");  // Tahap 3: Control -> Pompa menyiram otomatis\n} else if (payload.soilMoisture >= 65) {\n  setRelayPompa("OFF"); // Tahap 3: Control -> Pompa berhenti hemat air\n}',
            annotations: [
              { line: 1, note: 'Tahap 1 (Input): Sensor Soil Moisture membaca kelembaban tanah 28%.' },
              { line: 2, note: 'Tahap 2 (Transmisi): ESP32 mengirim data lewat Wi-Fi ke cloud untuk Monitoring.' },
              { line: 4, note: 'Ambang batas kering (< 35%) memicu keputusan otomatis di mikrokontroler.' },
              { line: 5, note: 'Tahap 3 (Control): Aktuator Relay mengaktifkan pompa air.' },
              { line: 7, note: 'Saat tanah cukup lembap (>= 65%), Relay mematikan pompa air.' }
            ]
          },
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Analogi Tubuh Manusia IoT & Beda Monitoring vs Control',
        mnemonic: 'Sensor = Indra (Input) | Mikrokontroler + Wi-Fi = Otak & Kurir (Proses/Kirim) | Aktuator = Otot/Tindakan (Output)',
        explanation: 'Di soal PSAS, perhatikan hasil akhirnya! Jika sistem hanya membaca data suhu/kelembaban lalu menampilkannya ke layar HP/web tanpa menggerakkan alat apa pun = MONITORING (Pemantauan). Jika sistem mengaktifkan relay, menyalakan pompa, menggerakkan servo, atau mematikan lampu = CONTROL (Pengendalian).',
        comparePairs: [
          {
            left: 'Sensor (Input)',
            right: 'Aktuator (Output)',
            tip: 'Sensor MENGUKUR lingkungan jadi data (DHT11, LDR, PIR, Soil Moisture). Aktuator MELAKUKAN AKSI fisik (relay, pompa, servo, lampu).'
          },
          {
            left: 'Monitoring (Pemantauan)',
            right: 'Control (Pengendalian)',
            tip: 'Monitoring = hanya melihat/memantau kondisi di dasbor. Control = mengubah kondisi lingkungan lewat aktuator (otomatis atau jarak jauh).'
          },
          {
            left: 'ESP8266 / ESP32',
            right: 'Arduino Uno standar',
            tip: 'ESP8266/ESP32 sudah memiliki chip Wi-Fi bawaan sehingga langsung siap untuk IoT, sedangkan Arduino Uno standar belum memiliki Wi-Fi bawaan.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-b2-1', text: 'IoT adalah jaringan benda fisik (things) berbekal sensor, perangkat lunak, dan konektivitas internet untuk bertukar data serta berinteraksi dengan lingkungan.' },
        { id: 'mem-b2-2', text: 'Tiga tahap kerja IoT: (1) Input Sensor, (2) Pemrosesan & Transmisi (ESP8266/ESP32 -> Wi-Fi -> Server/Cloud), (3) Output Dasbor Monitoring & Aktuator Control.' },
        { id: 'mem-b2-3', text: 'Contoh sensor penting: DHT11 (suhu & kelembaban udara), Soil Moisture (kelembaban tanah), LDR (cahaya), PIR (gerakan).' },
        { id: 'mem-b2-4', text: 'Contoh aktuator penting: Relay (saklar otomatis), pompa air, lampu pintar, dan motor servo.' },
        { id: 'mem-b2-5', text: 'Monitoring berarti memantau data kondisi di dasbor secara real-time, sedangkan Control berarti menggerakkan aktuator untuk mengubah kondisi fisik.' },
        { id: 'mem-b2-6', text: 'Pada Irigasi Pintar Otomatis: Soil Moisture (input) -> ESP32 + Wi-Fi (proses/kirim) -> Dasbor (monitoring) & Relay + Pompa Air (control).' }
      ],
      labId: 'iot-sbc-sim'
    },

    /* ----------------------------------------------------------------------
       B.3 — Kecerdasan Buatan (AI) dan Big Data
       ---------------------------------------------------------------------- */
    {
      id: 'b3-ai-dan-big-data',
      number: 'B.3',
      title: 'Kecerdasan Buatan (AI) dan Big Data',
      kisiKisi: 'Mengenali kegunaan kecerdasan buatan dan analisis data dalam pengambilan keputusan.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menganalisis'],
      summary: 'Big Data (dengan karakteristik 5V: Volume, Velocity, Variety, Veracity, Value) menjadi bahan baku bagi Kecerdasan Buatan (AI) dan Machine Learning untuk mengenali pola, memprediksi tren, serta mendukung pengambilan keputusan akurat di sektor bisnis, kesehatan, dan transportasi/smart city.',
      sections: [
        {
          heading: 'Karakteristik Big Data (5V)',
          content: '<p><strong>Big Data</strong> adalah kumpulan data berukuran sangat besar, mengalir cepat, dan sangat beragam sehingga tidak lagi memadai diolah dengan perangkat pengolah data tradisional. Big Data dikenali melalui <strong>lima karakteristik utama (5V)</strong>:</p>',
          table: {
            headers: ['Karakteristik 5V', 'Makna Inti', 'Contoh Konkret Sehari-hari'],
            rows: [
              [
                'Volume',
                'Ukuran atau jumlah data yang sangat masif (terabyte, petabyte, hingga exabyte).',
                'Miliaran unggahan foto, video, dan transaksi harian di media sosial serta e-commerce global.'
              ],
              [
                'Velocity',
                'Kecepatan data dihasilkan, mengalir, dan harus diproses secara real-time.',
                'Data lokasi GPS jutaan kendaraan di aplikasi peta atau aliran transaksi pembayaran QRIS per detik.'
              ],
              [
                'Variety',
                'Keberagaman format dan jenis data — terstruktur (tabel), semi-terstruktur (JSON), hingga tidak terstruktur.',
                'Gabungan tabel transaksi, teks ulasan, rekaman suara, foto CCTV, dan log sensor IoT.'
              ],
              [
                'Veracity',
                'Tingkat kebenaran, keakuratan, dan keandalan data (bebas dari duplikasi, bias, atau noise).',
                'Memastikan data rekam medis pasien valid dan bersih sebelum dipakai melatih sistem diagnosis.'
              ],
              [
                'Value',
                'Nilai manfaat atau wawasan strategis yang berhasil diekstrak dari pengolahan data.',
                'Hasil analisis penjualan yang membantu toko menentukan stok barang terlaris agar tidak rugi.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Kecerdasan Buatan (AI) dan Machine Learning',
          content: '<p><strong>Kecerdasan Buatan (<em>Artificial Intelligence / AI</em>)</strong> adalah cabang ilmu informatika yang merancang sistem komputer agar mampu meniru kemampuan kognitif manusia, seperti belajar, menalar, mengenali gambar/suara, memahami bahasa, dan mengambil keputusan.</p><p>Inti perkembangan AI modern adalah <strong><em>Machine Learning</em> (Pembelajaran Mesin)</strong>, yakni metode yang memungkinkan komputer <strong>belajar pola secara otomatis dari data historis</strong> tanpa harus diprogram aturan kaku satu per satu. Semakin melimpah dan akurat <em>Big Data</em> yang tersedia, semakin cerdas kemampuan AI dalam:</p><ul><li><strong>Pengenalan pola &amp; klasifikasi:</strong> mendeteksi wajah, mengenali tulisan tangan, menyaring email spam, dan mengenali perintah suara.</li><li><strong>Prediksi (<em>forecasting</em>):</strong> memperkirakan permintaan produk, risiko kemacetan, cuaca ekstrem, atau potensi kerusakan mesin sebelum terjadi.</li><li><strong>Rekomendasi personal:</strong> menyarankan konten belajar, film, musik, atau produk yang paling sesuai dengan minat pengguna.</li></ul>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Kegunaan AI dan Analisis Data dalam Pengambilan Keputusan',
          content: '<p>Sinergi analisis Big Data dan AI membantu manusia maupun organisasi mengambil keputusan berbasis bukti (<em>data-driven decision making</em>) yang lebih cepat dan presisi di tiga sektor utama:</p>',
          table: {
            headers: ['Sektor Penerapan', 'Kegunaan AI & Analisis Data', 'Dampak pada Pengambilan Keputusan'],
            rows: [
              [
                'Bisnis & Perdagangan',
                'Sistem rekomendasi produk e-commerce, analisis sentimen ulasan pelanggan, prediksi stok gudang, dan deteksi penipuan transaksi.',
                'Perusahaan dapat menentukan strategi promosi, jumlah stok tepat sasaran, dan mencegah kerugian finansial.'
              ],
              [
                'Kesehatan',
                'Deteksi dini kelainan pada citra medis (X-ray, CT-Scan, MRI), pemetaan pola penyebaran penyakit menular, dan analisis riwayat pasien.',
                'Dokter terbantu menegakkan diagnosis lebih cepat dan dinas kesehatan dapat memprioritaskan wilayah rawan wabah.'
              ],
              [
                'Transportasi & Smart City',
                'Penentuan rute tercepat real-time, pengaturan durasi lampu lalu lintas adaptif berdasarkan kepadatan jalan, dan peringatan dini bencana.',
                'Mengurangi kemacetan kota, menghemat waktu/bahan bakar, serta mempercepat evakuasi saat curah hujan ekstrem atau banjir.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Kode Kata Kunci 5V & Analogi Bahan Mentah vs Koki',
        mnemonic: '5V = Volume (Ukuran), Velocity (Kecepatan), Variety (Ragam format), Veracity (Kebenaran/Akurasi), Value (Nilai Manfaat) | Big Data = Bahan Mentah, AI = Koki Pengolahnya',
        explanation: 'Saat menjumpai soal 5V Big Data, langsung tangkap kata kuncinya: "terabyte/sangat besar" = Volume; "real-time/per detik" = Velocity; "teks+foto+video+suara" = Variety; "akurat/valid/bebas error" = Veracity; "manfaat/profit/keputusan tepat" = Value. Ingat pula relasinya: Big Data menyediakan BAHAN MENTAH data raksasa, sementara AI bertindak sebagai KOKI/OTAK yang mengolahnya menjadi prediksi dan keputusan.',
        comparePairs: [
          {
            left: 'Big Data',
            right: 'Kecerdasan Buatan (AI)',
            tip: 'Big Data = kumpulan data masif berkarakter 5V (bahan mentah). AI = sistem cerdas yang belajar pola dari data itu untuk prediksi & keputusan (koki/otak).'
          },
          {
            left: 'Velocity',
            right: 'Variety',
            tip: 'Velocity = kecepatan aliran & pemrosesan data real-time. Variety = keragaman jenis/format data (angka, teks, gambar, video, audio).'
          },
          {
            left: 'Veracity',
            right: 'Value',
            tip: 'Veracity = keakuratan/kebenaran kualitas data (valid atau kotor). Value = nilai guna atau dampak positif yang dihasilkan setelah data dianalisis.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-b3-1', text: '5V Big Data: Volume (ukuran raksasa), Velocity (kecepatan real-time), Variety (ragam format data), Veracity (kebenaran/akurasi data), dan Value (nilai manfaat).' },
        { id: 'mem-b3-2', text: 'AI meniru kemampuan kognitif manusia, sedangkan Machine Learning memungkinkan sistem belajar pola dari data historis untuk pengenalan pola dan prediksi.' },
        { id: 'mem-b3-3', text: 'Hubungan Big Data dan AI: Big Data adalah bahan baku data melimpah, sedangkan AI adalah otak pengolah yang mengekstrak pola untuk mendukung keputusan.' },
        { id: 'mem-b3-4', text: 'Penerapan di Bisnis: sistem rekomendasi produk, analisis sentimen pelanggan, dan prediksi kebutuhan stok.' },
        { id: 'mem-b3-5', text: 'Penerapan di Kesehatan: bantuan deteksi anomali pada citra X-ray/MRI serta pemetaan penyebaran penyakit.' },
        { id: 'mem-b3-6', text: 'Penerapan di Transportasi & Smart City: rekomendasi rute real-time, pengaturan durasi lampu lalu lintas otomatis, dan peringatan dini bencana.' }
      ],
      labId: null
    },

    /* ----------------------------------------------------------------------
       B.4 — Komputasi Awan (Cloud Computing)
       ---------------------------------------------------------------------- */
    {
      id: 'b4-komputasi-awan',
      number: 'B.4',
      title: 'Komputasi Awan (Cloud Computing)',
      kisiKisi: 'Menjelaskan manfaat layanan komputasi awan untuk penyimpanan dan akses data.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menerapkan'],
      summary: 'Komputasi awan menyediakan penyimpanan, server, dan aplikasi secara on-demand melalui internet dengan 4 manfaat utama (akses fleksibel, skalabilitas mudah, efisiensi biaya, keamanan & backup otomatis) dalam tiga model layanan: IaaS, PaaS, dan SaaS.',
      sections: [
        {
          heading: 'Pengertian dan 4 Manfaat Utama Komputasi Awan',
          content: '<p><strong>Komputasi Awan (<em>Cloud Computing</em>)</strong> adalah model penyediaan sumber daya komputasi — meliputi ruang penyimpanan data, server, basis data, jaringan, dan perangkat lunak — secara <strong><em>on-demand</em> (sesuai permintaan) melalui jaringan internet</strong>. Pengguna tidak perlu membeli dan merawat server fisik sendiri di lokasi.</p><p>Empat manfaat utama penggunaan layanan komputasi awan untuk penyimpanan dan akses data:</p>',
          table: {
            headers: ['Manfaat Utama Cloud', 'Penjelasan', 'Contoh Manfaat Nyata'],
            rows: [
              [
                'Akses Fleksibel (Anywhere, Anytime)',
                'Data dan dokumen tersimpan di server cloud sehingga dapat dibuka kapan saja, dari mana saja, dan lintas perangkat (laptop, tablet, HP) selama ada internet.',
                'Siswa mengetik tugas di komputer sekolah, lalu langsung melanjutkannya dari ponsel atau laptop di rumah tanpa flashdisk.'
              ],
              [
                'Skalabilitas Mudah (Scalability)',
                'Kapasitas penyimpanan atau daya server bisa diperbesar atau diperkecil secara cepat sesuai lonjakan kebutuhan.',
                'Sekolah meningkatkan kapasitas server ujian daring hanya saat pekan PSAS berlangsung, lalu menurunkannya kembali setelah selesai.'
              ],
              [
                'Efisiensi Biaya (Cost Efficiency)',
                'Menerapkan model bayar sesuai pemakaian (pay-as-you-go), menghemat biaya pembelian server fisik mahal, listrik, pendingin, dan perawatan.',
                'Startup atau UMKM cukup menyewa penyimpanan cloud bulanan tanpa harus membangun ruang server sendiri.'
              ],
              [
                'Keamanan & Backup Otomatis (Redundancy)',
                'Penyedia cloud mencadangkan data secara berkala di beberapa lokasi server (redundansi) dan menerapkan enkripsi keamanan tingkat lanjut.',
                'Jika laptop rusak, hilang, atau terkena virus lokal, file tugas penting di Google Drive tetap aman dan dapat diakses kembali.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: 'Perbandingan Model Layanan Cloud: IaaS vs PaaS vs SaaS',
          content: '<p>Layanan komputasi awan dibagi menjadi tiga model utama berdasarkan tingkat pengelolaan yang ditangani penyedia cloud dibanding pengguna. Agar mudah diingat, perhatikan <strong>Analogi Restoran Pizza</strong> di tabel berikut:</p>',
          table: {
            headers: ['Model Layanan', 'Kepanjangan & Fokus', 'Contoh Layanan Nyata', 'Analogi Pizza'],
            rows: [
              [
                'IaaS',
                'Infrastructure as a Service — Menyewa infrastruktur mentah (server virtual, storage, jaringan); pengguna mengatur sendiri sistem operasi & aplikasinya.',
                'Amazon EC2 (AWS), Google Compute Engine (GCE), Microsoft Azure VM.',
                'Sewa dapur & oven kosong: kamu membeli bahan, meracik adonan, dan memanggang sendiri.'
              ],
              [
                'PaaS',
                'Platform as a Service — Menyewa platform siap pakai untuk membangun, menguji, dan menjalankan aplikasi tanpa repot mengurus OS/hardware server.',
                'Google App Engine, Heroku, Render, Vercel.',
                'Pesan adonan & oven siap pakai: kamu tinggal menaruh topping (coding aplikasi) lalu langsung memanggang.'
              ],
              [
                'SaaS',
                'Software as a Service — Menggunakan perangkat lunak jadi langsung lewat browser atau aplikasi tanpa instalasi/perawatan server.',
                'Google Drive, Google Docs, Canva, Microsoft 365, Zoom, Gmail.',
                'Makan pizza siap saji di restoran: tinggal langsung dinikmati tanpa perlu memasak atau cuci piring.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Tangga I-P-S & Pembeda Cloud Computing vs Big Data',
        mnemonic: 'I-P-S = IaaS (Infrastruktur server mentah), PaaS (Platform untuk coding developer), SaaS (Software siap pakai di browser)',
        explanation: 'Jangan tertukar antara Big Data dan Cloud Computing! Big Data berbicara tentang KARAKTERISTIK DATA (5V: besar, cepat, beragam), sedangkan Cloud Computing berbicara tentang LAYANAN PENYIMPANAN & SERVER VIA INTERNET. Untuk soal model cloud: siswa/guru memakai Google Drive atau Canva = SaaS; programmer mengunggah kode web tanpa urus OS server = PaaS; admin IT menyewa server virtual (VM) dan menginstal OS sendiri = IaaS.',
        comparePairs: [
          {
            left: 'Cloud Computing',
            right: 'Big Data',
            tip: 'Cloud = layanan sewa penyimpanan, server, dan software on-demand lewat internet. Big Data = karakteristik data masif 5V yang dianalisis.'
          },
          {
            left: 'SaaS (Software as a Service)',
            right: 'PaaS (Platform as a Service)',
            tip: 'SaaS untuk pengguna akhir (Google Drive, Canva, M365). PaaS untuk developer membangun & deploy aplikasi (Google App Engine, Heroku).'
          },
          {
            left: 'PaaS (Platform as a Service)',
            right: 'IaaS (Infrastructure as a Service)',
            tip: 'Di PaaS, OS dan runtime dikelola penyedia cloud. Di IaaS (Amazon EC2, Google Compute Engine), pengguna menyewa infrastruktur virtual dan mengatur OS sendiri.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-b4-1', text: 'Cloud Computing menyediakan penyimpanan, server, dan perangkat lunak secara on-demand melalui internet tanpa harus memiliki server fisik sendiri.' },
        { id: 'mem-b4-2', text: 'Empat manfaat utama Cloud: Akses Fleksibel (kapan saja/di mana saja/lintas perangkat), Skalabilitas Mudah, Efisiensi Biaya (pay-as-you-go), serta Keamanan & Backup/Redundansi otomatis.' },
        { id: 'mem-b4-3', text: 'SaaS (Software as a Service) = aplikasi siap pakai di browser (Google Drive, Canva, Microsoft 365).' },
        { id: 'mem-b4-4', text: 'PaaS (Platform as a Service) = platform bagi developer untuk mengembangkan & menjalankan aplikasi (Google App Engine, Heroku).' },
        { id: 'mem-b4-5', text: 'IaaS (Infrastructure as a Service) = sewa infrastruktur komputasi virtual seperti server/storage (Amazon EC2, Google Compute Engine).' }
      ],
      labId: null
    },

    /* ----------------------------------------------------------------------
       B.5 — Blockchain (Materi Tambahan)
       ---------------------------------------------------------------------- */
    {
      id: 'b5-blockchain',
      number: 'B.5',
      title: 'Blockchain (Materi Tambahan)',
      kisiKisi: 'Mengenali pemanfaatan blockchain untuk mencatat dan memverifikasi data.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menganalisis'],
      summary: 'Blockchain adalah buku besar digital terdistribusi (distributed ledger) yang mengikat blok-blok data memakai hash kriptografis di banyak node, menghasilkan pencatatan yang terdesentralisasi, kekal (immutable), dan transparan untuk memverifikasi transaksi, rantai pasok, hingga ijazah digital.',
      sections: [
        {
          heading: 'Pengertian dan Cara Kerja Pencatatan & Verifikasi Blockchain',
          content: '<p><strong>Blockchain</strong> adalah teknologi <strong>buku besar digital terdistribusi (<em>distributed ledger</em>)</strong> yang mencatat data atau transaksi ke dalam rangkaian <strong>blok</strong>. Setiap blok dikunci oleh sidik jari matematika kriptografis bernama <strong><em>hash</em></strong> dan menyimpan <em>hash</em> milik blok sebelumnya, sehingga membentuk rantai yang saling mengunci. Salinan rantai ini disimpan secara identik di banyak komputer (<strong><em>node</em></strong>) dalam jaringan.</p><p>Berikut alur pencatatan hingga verifikasi data pada jaringan Blockchain:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Penciptaan Transaksi / Data Baru',
              detail: 'Sebuah catatan baru dibuat — misalnya penerbitan nomor ijazah digital lulusan, perpindahan barang di rantai pasok, atau transfer aset.'
            },
            {
              step: 2,
              title: 'Penyebaran ke Seluruh Jaringan (Node)',
              detail: 'Permintaan catatan baru dikirimkan ke banyak komputer peserta jaringan (node) yang tersebar secara terdistribusi.'
            },
            {
              step: 3,
              title: 'Validasi Bersama (Konsensus)',
              detail: 'Para node memverifikasi keabsahan data sesuai aturan kriptografi jaringan. Hanya catatan yang disepakati valid oleh mekanisme konsensus yang dapat diterima.'
            },
            {
              step: 4,
              title: 'Pembentukan Blok & Pengikatan Hash',
              detail: 'Data sah dikemas ke dalam blok baru yang berisi: isi data, stempel waktu (timestamp), previousHash (hash blok sebelumnya), serta hash unik blok itu sendiri.'
            },
            {
              step: 5,
              title: 'Penambahan Permanen ke Rantai',
              detail: 'Blok baru ditambahkan ke ujung rantai dan salinan buku besar di seluruh node diperbarui serentak. Data kini tersimpan permanen dan sangat sulit dipalsukan.'
            }
          ]
        },
        {
          heading: 'Visualisasi Rantai Hash & 3 Karakteristik Kunci Blockchain',
          content: '<p>Kekuatan verifikasi Blockchain bertumpu pada <strong>tiga karakteristik kunci</strong>:</p><ul><li><strong>Desentralisasi:</strong> tidak bergantung pada satu server pusat atau perantara tunggal; salinan data tersebar di banyak <em>node</em> sehingga tidak ada satu pihak pun yang dapat memanipulasi catatan secara sepihak.</li><li><strong><em>Immutability</em> (Kekekalan Data):</strong> data yang sudah tercatat dalam rantai tidak bisa diubah diam-diam. Jika seseorang mengubah satu karakter saja pada Blok #102, nilai <code>hash</code> Blok #102 otomatis berubah total sehingga tidak lagi cocok dengan <code>previousHash</code> milik Blok #103 dan semua blok sesudahnya — manipulasi langsung terdeteksi!</li><li><strong>Transparansi &amp; Auditabilitas:</strong> riwayat pencatatan tersusun kronologis dan dapat diverifikasi keasliannya kapan saja oleh pihak yang berwenang.</li></ul><p>Perhatikan bagaimana <code>previousHash</code> mengunci Blok #103 ke Blok #102:</p>',
          table: null,
          codeBlock: {
            lang: 'json',
            title: 'Struktur Konseptual Rantai Blok (Hash Mengunci Integritas Data)',
            code: '// Blok #102 (Tercatat Sah)\n{\n  "index": 102,\n  "timestamp": "2026-05-15T09:00:00Z",\n  "data": "Ijazah SMA-1-MADIUN | NISN 0081234567 | Lulus",\n  "previousHash": "0000a9f2...7c11",\n  "hash": "0000e4b8...91fd"\n}\n// Blok #103 (Terkunci ke Hash Blok #102)\n{\n  "index": 103,\n  "timestamp": "2026-05-15T09:02:10Z",\n  "data": "Ijazah SMA-1-MADIUN | NISN 0081234568 | Lulus",\n  "previousHash": "0000e4b8...91fd",\n  "hash": "0000c71a...42be"\n}',
            annotations: [
              { line: 5, note: 'Jika data di baris ini dipalsukan, nilai hash Blok #102 langsung berubah drastis.' },
              { line: 7, note: 'Sidik jari kriptografi unik (hash) milik Blok #102.' },
              { line: 14, note: 'previousHash Blok #103 HARUS sama persis dengan hash Blok #102; jika beda, rantai dianggap rusak/dimanipulasi.' }
            ]
          },
          steps: null
        },
        {
          heading: 'Pemanfaatan Nyata Blockchain & Perbedaan dengan Sistem Terpusat',
          content: '<p>Blockchain tidak hanya digunakan untuk mata uang kripto, tetapi semakin luas dipakai untuk pencatatan dan verifikasi data yang menuntut kepercayaan tinggi:</p><ul><li><strong>Verifikasi Ijazah &amp; Sertifikat Digital:</strong> kampus atau sekolah mencatat hash ijazah di blockchain sehingga perusahaan dapat mengecek keaslian ijazah dalam hitungan detik dan mencegah pemalsuan dokumen.</li><li><strong>Pelacakan Rantai Pasok (<em>Supply Chain</em>):</strong> melacak asal-usul produk (kopi, obat-obatan, bahan pangan) mulai dari petani/pabrik, distribusi, hingga rak toko untuk menjamin keaslian dan mutu barang.</li><li><strong>Aset Kripto &amp; Transaksi Keuangan:</strong> mencatat perpindahan aset digital secara transparan tanpa bank perantara tunggal.</li></ul>',
          table: {
            headers: ['Aspek Perbandingan', 'Sistem Terpusat (Cloud / Server Tradisional)', 'Blockchain (Terdistribusi)'],
            rows: [
              [
                'Penyimpanan Data',
                'Tersimpan dan dikelola di server milik satu penyedia atau otoritas pusat.',
                'Tersebar (terdistribusi) secara identik di banyak node dalam jaringan.'
              ],
              [
                'Pengubahan Data',
                'Admin pusat memiliki hak mengubah atau menghapus catatan di basis data.',
                'Immutable (kekal): mengubah satu blok merusak hash seluruh blok berikutnya dan ditolak jaringan.'
              ],
              [
                'Verifikasi & Kepercayaan',
                'Bergantung pada kepercayaan terhadap satu lembaga/penyedia server.',
                'Diverifikasi bersama melalui kriptografi hash dan mekanisme konsensus antar-node.'
              ],
              [
                'Cocok untuk',
                'Kolaborasi dokumen harian, penyimpanan file fleksibel, dan aplikasi umum berkecepatan tinggi.',
                'Pencatatan & verifikasi dokumen anti-pemalsuan (ijazah, sertifikat, supply chain, aset kripto).'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Analogi Buku Kas Difotokopi & Kode D-I-T',
        mnemonic: 'D-I-T = Desentralisasi (banyak node tanpa server pusat), Immutability (kekal/anti-ubah lewat rantai hash), Transparansi (terbuka diaudit & diverifikasi)',
        explanation: 'Bayangkan Blockchain seperti "Buku Kas Transparan yang Difotokopi ke Semua Warga (Node) dan Disegel Rantai Hash". Kalau satu orang curang mengubah angka di bukunya, segel hash-nya langsung rusak dan ketahuan tidak cocok dengan fotokopi ribuan warga lain! Jadi jika soal menyebut "mencatat dan memverifikasi ijazah/supply chain agar tidak bisa dimanipulasi tanpa server pusat", jawabannya pasti Blockchain.',
        comparePairs: [
          {
            left: 'Cloud Computing (Terpusat)',
            right: 'Blockchain (Terdistribusi)',
            tip: 'Cloud dikelola terpusat oleh penyedia layanan untuk akses & backup fleksibel. Blockchain tersebar di banyak node dan immutable untuk verifikasi anti-pemalsuan.'
          },
          {
            left: 'Hash Blok Ini',
            right: 'Previous Hash',
            tip: 'Hash adalah sidik jari blok saat ini. Previous Hash menyimpan hash blok sebelumnya agar seluruh blok saling terikat menjadi rantai.'
          },
          {
            left: 'Aset Kripto',
            right: 'Ijazah Digital & Supply Chain',
            tip: 'Kripto hanyalah SALAH SATU penerapan blockchain; penerapan non-kripto yang sering keluar di ujian adalah verifikasi ijazah/sertifikat dan pelacakan supply chain.'
          }
        ]
      },
      mustMemorize: [
        { id: 'mem-b5-1', text: 'Blockchain adalah buku besar digital terdistribusi (distributed ledger) berisi blok-blok data yang saling terhubung dengan hash kriptografis di banyak node.' },
        { id: 'mem-b5-2', text: 'Tiga karakteristik kunci Blockchain (D-I-T): Desentralisasi (tanpa server pusat tunggal), Immutability (kekekalan data), dan Transparansi/Auditabilitas.' },
        { id: 'mem-b5-3', text: 'Mengubah isi satu blok akan mengubah nilai hash-nya dan merusak kecocokan previousHash pada blok-blok berikutnya sehingga pemalsuan langsung terdeteksi.' },
        { id: 'mem-b5-4', text: 'Alur verifikasi Blockchain: transaksi baru -> disebar ke node -> divalidasi lewat konsensus -> dikunci dengan hash -> dirantai permanen.' },
        { id: 'mem-b5-5', text: 'Contoh pemanfaatan nyata Blockchain: aset kripto, pelacakan rantai pasok (supply chain), serta verifikasi ijazah dan sertifikat digital anti-pemalsuan.' }
      ],
      labId: null
    }
  ]
};
