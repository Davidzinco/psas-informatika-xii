window.PSAS = window.PSAS || {};
window.PSAS.chapters = window.PSAS.chapters || {};

window.PSAS.chapters.C = {
  id: 'C',
  code: 'Bab C',
  title: 'Sistem Komputer dan Arduino',
  subtitle: 'Perbandingan SBC vs Controller, arsitektur Arduino Uno, jalur breadboard, dan logika pemrograman pin digital',
  overview:
    'Bab C membahas perangkat keras sistem tertanam (embedded system) dan kendali elektronika berbasis mikrokontroler. Fokus utama PSAS meliputi pemilihan papan komputasi (Single Board Computer vs Single Board Controller), pengenalan pin serta komponen pendukung Arduino Uno, membaca dan memeriksa jalur rangkaian pada breadboard, hingga menganalisis struktur program Sketch dan logika kendali LED (Active High vs Active Low).',
  topics: [
    {
      id: 'c1-sbc-vs-controller',
      number: 'C.1',
      title: 'Single Board Computer (SBC) vs Single Board Controller',
      kisiKisi: 'Membedakan fungsi kedua jenis papan dan memilih penggunaannya sesuai kebutuhan.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menerapkan', 'Menganalisis'],
      summary:
        'Single Board Computer (SBC) adalah komputer mini lengkap dengan sistem operasi untuk komputasi kompleks dan multitasking, sedangkan Single Board Controller adalah papan mikrokontroler tanpa OS penuh yang unggul untuk kendali real-time, hemat daya, dan pembacaan sensor sederhana.',
      sections: [
        {
          heading: '1. Pengertian Dasar dan Arsitektur Keduanya',
          content:
            '<p>Dalam proyek elektronika dan <em>Internet of Things</em> (IoT), pemilihan papan kendali yang tepat sangat menentukan efisiensi biaya, daya, dan kinerja sistem. Dua kategori papan tunggal yang paling umum digunakan adalah:</p>' +
            '<ul>' +
            '<li><strong>Single Board Computer (SBC)</strong>: Papan sirkuit tunggal yang memuat seluruh komponen komputer utuh dalam satu papan — prosesor/mikroprosesor (SoC), RAM besar (ratusan MB hingga GB), penyimpanan (microSD/eMMC), port HDMI/USB/Ethernet, serta menjalankan <strong>Sistem Operasi (OS)</strong> penuh seperti Raspberry Pi OS (Linux), Ubuntu, atau Windows IoT.</li>' +
            '<li><strong>Single Board Controller (Papan Mikrokontroler)</strong>: Papan kendali yang berintikan chip <strong>mikrokontroler (MCU)</strong> dengan memori kecil (KB) dan <strong>tidak menjalankan OS penuh</strong>. Program (<em>firmware</em>) langsung dieksekusi di atas perangkat keras (<em>bare-metal</em>) secara berulang-ulang dengan ketepatan waktu (<em>real-time</em>) tinggi.</li>' +
            '</ul>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: '2. Tabel Perbandingan Lengkap SBC vs Single Board Controller',
          content:
            '<p>Pelajari perbedaan mendasar berikut karena sering muncul dalam soal perbandingan maupun studi kasus pemilihan perangkat PSAS:</p>',
          table: {
            headers: ['Aspek Pembanding', 'Single Board Computer (SBC)', 'Single Board Controller'],
            rows: [
              [
                'Komponen Utama',
                'Mikroprosesor / System on Chip (SoC), RAM besar (512 MB – 16 GB), GPU, konektor HDMI, USB, LAN/Wi-Fi, GPIO.',
                'Chip Mikrokontroler (MCU) seperti ATmega328P atau Xtensa, RAM sangat kecil (2 KB – 520 KB), pin I/O Digital & Analog.'
              ],
              [
                'Sistem Operasi (OS)',
                'Wajib menggunakan OS penuh (Linux / Raspberry Pi OS, Ubuntu, Android) untuk mengelola file, jaringan, dan aplikasi.',
                'Tanpa OS penuh (bare-metal). Langsung menjalankan satu program firmware secara terus-menerus begitu daya masuk.'
              ],
              [
                'Kemampuan Tugas',
                'Multitasking tinggi: menjalankan banyak proses sekaligus (server web, AI/visi komputer, tampilan desktop, basis data).',
                'Tugas tunggal yang fokus & real-time presisi: membaca sensor analog/digital, mengendalikan LED, relay, motor servo/DC.'
              ],
              [
                'Waktu Booting & Shutdown',
                'Memerlukan proses booting OS (15–45 detik) dan harus dimatikan lewat prosedur shutdown agar microSD/OS tidak korup.',
                'Instan (< 1 detik langsung jalan) dan aman langsung dicabut sumber dayanya tanpa prosedur shutdown.'
              ],
              [
                'Konsumsi Daya & Harga',
                'Konsumsi daya relatif besar (5V / 2A–5A, beberapa Watt) dan harga lebih mahal (ratusan ribu hingga jutaan rupiah).',
                'Sangat hemat daya (miliwatt, bisa pakai baterai berhari-hari/berbulan-bulan) dan harga ekonomis (puluhan hingga seratus ribuan).'
              ],
              [
                'Pembacaan Sinyal Analog',
                'Umumnya tidak memiliki ADC (Analog-to-Digital Converter) bawaan, butuh modul eksternal (contoh: MCP3008).',
                'Memiliki pin ADC bawaan (contoh: Arduino Uno punya A0–A5) untuk langsung membaca sensor analog.'
              ],
              [
                'Contoh Perangkat Populer',
                'Raspberry Pi (Pi 4, Pi 5, Pi Zero), NVIDIA Jetson Nano, BeagleBone Black, Orange Pi.',
                'Arduino Uno, Arduino Nano, Arduino Mega, ESP32, ESP8266 (NodeMCU), STM32.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: '3. Panduan Memilih Papan Sesuai Kebutuhan Proyek',
          content:
            '<p>Ketika menghadapi soal studi kasus PSAS yang meminta memilih papan paling tepat, ikuti alur keputusan 4 langkah berikut:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Cek Kebutuhan Komputasi Berat, Layar, atau Kamera AI',
              detail:
                'Jika proyek membutuhkan pemrosesan video/kamera (deteksi wajah, pengenalan plat nomor), menjalankan kecerdasan buatan lokal, antarmuka grafis monitor HDMI, atau menjadi server/database lokal -> Pilih Single Board Computer (misal: Raspberry Pi atau NVIDIA Jetson Nano).'
            },
            {
              step: 2,
              title: 'Cek Kebutuhan Kendali Sensor & Aktuator Sederhana',
              detail:
                'Jika proyek berfokus membaca sensor suhu/kelembaban/cahaya/jarak lalu menyalakan LED, buzzer, pompa, atau menggerakkan palang pintu servo secara cepat dan tepat waktu -> Pilih Single Board Controller (misal: Arduino Uno / Nano).'
            },
            {
              step: 3,
              title: 'Cek Kebutuhan Koneksi Internet (IoT) & Hemat Baterai',
              detail:
                'Jika proyek butuh kirim data sensor ke cloud via Wi-Fi/Bluetooth dengan konsumsi daya kecil dan harga murah -> Pilih Single Board Controller berkemampuan nirkabel seperti ESP32 atau ESP8266 (NodeMCU).'
            },
            {
              step: 4,
              title: 'Pertimbangkan Skema Hibrida (Kolaborasi SBC + Controller)',
              detail:
                'Pada sistem besar (misalnya robot otonom atau smart greenhouse skala besar), Arduino/ESP32 bertugas membaca sensor real-time dan mengendalikan motor, sedangkan Raspberry Pi menjadi pusat pemrosesan kamera, dashboard lokal, dan penyimpanan data.'
            }
          ]
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Bedakan SBC vs Controller dalam 3 Detik',
        mnemonic: 'SBC = Komputer Mini Ber-OS (Multitasking), Controller = Pekerja Spesialis Tanpa OS (Real-time & Hemat Daya)',
        explanation:
          'Bayangkan SBC (Raspberry Pi) seperti seorang Manajer dengan laptop lengkap: bisa buka banyak aplikasi, olah video, dan jalankan server, tapi butuh daya listrik lebih besar dan waktu booting. Bayangkan Controller (Arduino/ESP32) seperti Satpam gerbang otomatis: begitu listrik nyala langsung sigap menjalankan 1 tugas secara presisi, murah, dan hemat baterai.',
        comparePairs: [
          {
            left: 'Ada Kamera AI / Monitor HDMI / Server / Multitasking',
            right: 'Sensor Suhu / LED / Servo / Hemat Baterai / Real-time',
            tip: 'Kiri wajib pakai SBC (Raspberry Pi / Jetson Nano); Kanan paling efisien pakai Controller (Arduino / ESP32).'
          },
          {
            left: 'Raspberry Pi, NVIDIA Jetson Nano, BeagleBone',
            right: 'Arduino Uno, Arduino Nano, ESP32, ESP8266',
            tip: 'Hafalkan merek populernya! Ada kata "Pi", "Jetson", "BeagleBone" -> SBC. Ada kata "Arduino" atau "ESP" -> Controller.'
          }
        ]
      },
      mustMemorize: [
        {
          id: 'mem-c1-1',
          text: 'SBC (Single Board Computer) menjalankan Sistem Operasi penuh (seperti Linux/Raspberry Pi OS) sehingga mampu melakukan multitasking kompleks (AI, kamera, server, monitor HDMI).'
        },
        {
          id: 'mem-c1-2',
          text: 'Single Board Controller (Arduino Uno, Nano, ESP32) TIDAK menjalankan OS penuh, langsung mengeksekusi 1 program secara real-time, sangat hemat daya, dan berbiaya murah.'
        },
        {
          id: 'mem-c1-3',
          text: 'Contoh SBC: Raspberry Pi, NVIDIA Jetson Nano, BeagleBone. Contoh Single Board Controller: Arduino Uno, Arduino Nano, ESP32, ESP8266.'
        },
        {
          id: 'mem-c1-4',
          text: 'Jika soal meminta deteksi wajah berbasis kamera atau server lokal -> pilih SBC; jika meminta otomatisasi lampu/pompa/sensor hemat baterai -> pilih Controller.'
        }
      ],
      labId: 'iot-sbc-sim'
    },
    {
      id: 'c2-arduino-komponen',
      number: 'C.2',
      title: 'Arduino dan Komponen Penunjang',
      kisiKisi: 'Mengenali fungsi papan Arduino dan komponen penyusun rangkaian sederhana.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menerapkan'],
      summary:
        'Arduino Uno adalah papan mikrokontroler open-source berbasis chip ATmega328P yang menerima input dari sensor/tombol, memproses logika program, lalu mengendalikan output seperti LED dan aktuator dengan bantuan resistor, tombol tekan, dan kabel jumper.',
      sections: [
        {
          heading: '1. Fungsi Utama Papan Arduino',
          content:
            '<p><strong>Arduino</strong> adalah platform perangkat keras dan perangkat lunak bersifat <strong>open-source</strong> yang dirancang untuk memudahkan pembuatan prototipe elektronika interaktif. Cara kerja papan Arduino selalu mengikuti siklus <strong>Input &rarr; Proses &rarr; Output</strong>:</p>' +
            '<ol>' +
            '<li><strong>Membaca Input</strong>: Menerima sinyal dari lingkungan melalui tombol (<em>push button</em>) atau sensor (suhu, cahaya LDR, kelembaban, jarak ultrasonik).</li>' +
            '<li><strong>Memproses Program</strong>: Chip mikrokontroler mengeksekusi instruksi kode (<em>Sketch</em>) yang diunggah dari komputer melalui Arduino IDE.</li>' +
            '<li><strong>Mengendalikan Output</strong>: Mengirim tegangan listrik melalui pin keluaran untuk menyalakan LED, membunyikan buzzer, menampilkan teks ke LCD, atau menggerakkan motor/relay.</li>' +
            '</ol>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: '2. Bagian-Bagian dan Peta Pin Arduino Uno',
          content:
            '<p>Arduino Uno merupakan model standar yang paling sering diujikan. Kenali fungsi setiap bagian dan kelompok pinnya secara teliti:</p>',
          table: {
            headers: ['Bagian / Kelompok Pin', 'Lokasi / Label', 'Fungsi & Karakteristik Penting'],
            rows: [
              [
                'Chip Mikrokontroler',
                'ATmega328P (IC hitam panjang)',
                'Otak utama papan Arduino Uno yang menyimpan memori program (Flash 32 KB) dan mengeksekusi perintah logika.'
              ],
              [
                'Pin Digital I/O',
                'Pin 0 sampai 13',
                'Berfungsi sebagai Input atau Output sinyal biner: hanya mengenal 2 kondisi, yaitu HIGH (5V) dan LOW (0V). Pin 0 (RX) & 1 (TX) dipakai komunikasi serial.'
              ],
              [
                'Pin PWM (Pulse Width Modulation)',
                'Pin 3, 5, 6, 9, 10, 11 (bertanda tilde ~)',
                'Bagian dari pin digital yang bisa menyimulasikan tegangan analog melalui pulsa cepat (nilai 0–255 dengan analogWrite). Digunakan untuk meredupkan/menerangkan LED atau mengatur kecepatan motor.'
              ],
              [
                'Pin Analog Input',
                'A0 sampai A5 (6 pin)',
                'Membaca tegangan kontinu (0V–5V) dari sensor analog menggunakan ADC 10-bit, menghasilkan rentang angka digital 0 sampai 1023 melalui analogRead().'
              ],
              [
                'Pin Daya (Power)',
                '5V, 3.3V, GND, Vin',
                '5V dan 3.3V menyuplai tegangan positif terregulasi untuk komponen/sensor; GND (Ground) adalah referensi tegangan 0V (kutub negatif); Vin untuk input daya eksternal.'
              ],
              [
                'Port USB (Type-B)',
                'Konektor logam persegi di tepi kiri',
                'Berfungsi ganda: (1) mengunggah (upload) program dari komputer ke Arduino, komunikasi Serial Monitor, dan (2) menyuplai daya 5V dari komputer.'
              ],
              [
                'Jack Daya (Barrel Jack)',
                'Konektor bulat hitam di kiri bawah',
                'Menerima sumber daya eksternal dari adaptor DC atau baterai (rekomendasi 7V–12V DC) agar Arduino dapat bekerja mandiri tanpa komputer.'
              ],
              [
                'Tombol Reset',
                'Tombol tekan kecil di dekat USB',
                'Mengulang eksekusi program dari awal (menjalankan ulang void setup() lalu masuk ke void loop()) tanpa menghapus program di memori.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: '3. Komponen Penunjang Rangkaian Sederhana',
          content:
            '<p>Papan Arduino tidak bekerja sendirian. Berikut empat komponen utama penyusun rangkaian dasar yang wajib dikenali fungsi dan polaritasnya:</p>',
          table: {
            headers: ['Komponen', 'Fungsi Utama', 'Hal Penting yang Sering Keluar di Ujian'],
            rows: [
              [
                'LED (Light Emitting Diode)',
                'Komponen semikonduktor yang memancarkan cahaya ketika dialiri arus listrik maju (forward bias).',
                'Memiliki polaritas! Kaki panjang = Anoda (+) masuk ke tegangan tinggi/pin. Kaki pendek (atau sisi bodi rata) = Katoda (-) masuk ke Ground (GND). Jika terbalik, LED tidak menyala.'
              ],
              [
                'Resistor',
                'Menghambat dan membatasi besar arus listrik dalam rangkaian (satuan Ohm / Ω).',
                'Wajib dipasang seri dengan LED (umumnya 220 Ω – 330 Ω pada 5V) agar arus tidak berlebih sehingga LED tidak panas/putus/terbakar. Resistor TIDAK memiliki polaritas (boleh dipasang bolak-balik). Contoh gelang warna 220 Ω: Merah-Merah-Cokelat-Emas.'
              ],
              [
                'Push Button (Tombol Tekan)',
                'Sakelar sementara (momentary switch) sebagai perangkat input digital untuk menyambung atau memutus arus saat ditekan.',
                'Memiliki 4 kaki (2 pasang yang terhubung internal). Sering dipadukan dengan resistor pull-down/pull-up atau fitur INPUT_PULLUP agar pembacaan tidak mengambang (floating).'
              ],
              [
                'Kabel Jumper',
                'Penghantar listrik fleksibel untuk menghubungkan pin Arduino, lubang breadboard, dan komponen tanpa solder.',
                'Ada 3 jenis konektor: Male-Male (jarum-jarum, untuk Arduino ke breadboard), Male-Female (jarum-lubang, untuk sensor berpin ke Arduino/breadboard), dan Female-Female (lubang-lubang, antar pin header modul).'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Polaritas LED, Pin PWM, & Rentang Analog',
        mnemonic: 'P-A / P-K (Panjang = Anoda +, Pendek = Katoda -) | PWM (~) = 3, 5, 6, 9, 10, 11 | Analog A0–A5 = 0–1023',
        explanation:
          'Agar tidak pernah tertukar saat membaca diagram LED, ingat huruf awal "P-A" (Panjang-Anoda-Positif) dan "P-K" (Pendek-Katoda-Negatif, ada sisi badan rata seperti huruf "d" pada katoda). Untuk pin PWM Arduino Uno, lihat tanda gelombang (~) pada angka 3, 5, 6, 9, 10, 11 — mudah diingat sebagai "3-5-6" dan "9-10-11". Untuk nilai sensor analog, ingat 10-bit = 2^10 = 1024 tingkat, mulai dari 0 sampai 1023.',
        comparePairs: [
          {
            left: 'Pin Digital (0–13)',
            right: 'Pin Analog (A0–A5)',
            tip: 'Digital hanya baca/tulis 2 nilai (HIGH=5V / LOW=0V); Analog membaca sinyal kontinu (0–1023).'
          },
          {
            left: 'LED (Berpolaritas)',
            right: 'Resistor (Non-Polar)',
            tip: 'LED tidak boleh terbalik (+ ke anoda, - ke katoda); Resistor bebas dibolak-balik dan wajib membatasi arus LED.'
          }
        ]
      },
      mustMemorize: [
        {
          id: 'mem-c2-1',
          text: 'Otak papan Arduino Uno adalah chip mikrokontroler ATmega328P.'
        },
        {
          id: 'mem-c2-2',
          text: 'Pin Digital Arduino Uno berjumlah 14 pin (0–13) dengan dua logika: HIGH (5V) dan LOW (0V).'
        },
        {
          id: 'mem-c2-3',
          text: 'Pin PWM bertanda tilde (~) berada di pin 3, 5, 6, 9, 10, dan 11 — berfungsi mengatur kecerahan LED atau kecepatan motor.'
        },
        {
          id: 'mem-c2-4',
          text: 'Pin Analog A0–A5 membaca tegangan sensor kontinu dan mengonversinya ke nilai angka 0 hingga 1023 (ADC 10-bit).'
        },
        {
          id: 'mem-c2-5',
          text: 'LED: kaki panjang = Anoda (+), kaki pendek / sisi rata = Katoda (-). Resistor dipasang seri dengan LED untuk membatasi arus agar LED tidak terbakar.'
        },
        {
          id: 'mem-c2-6',
          text: '3 jenis kabel jumper: Male-Male (jarum-jarum), Male-Female (jarum-lubang), dan Female-Female (lubang-lubang).'
        }
      ],
      labId: 'arduino-pinout'
    },
    {
      id: 'c3-breadboard-rangkaian',
      number: 'C.3',
      title: 'Breadboard dan Rangkaian',
      kisiKisi: 'Membaca hubungan antarkomponen dan memeriksa sambungan pada rangkaian.',
      cognitiveLevels: ['Memahami', 'Menerapkan', 'Menganalisis'],
      summary:
        'Breadboard (papan proyek) memungkinkan perakitan rangkaian elektronika tanpa solder (solderless) berkat strip logam internal: Power Rails terhubung horizontal di tepi, Terminal Strips terhubung vertikal per 5 lubang di tengah, dan Center Groove memisahkan sisi A–E dengan F–J.',
      sections: [
        {
          heading: '1. Fungsi Breadboard dan Pola Sambungan Internal',
          content:
            '<p><strong>Breadboard</strong> (papan roti / <em>solderless breadboard</em>) adalah papan berlubang dengan klip logam penghantar di bagian dalamnya yang berguna untuk menyusun, menguji, dan mengubah rangkaian elektronika sementara <strong>tanpa perlu menyolder</strong>. Kesalahan terbesar pemula dalam merakit rangkaian Arduino berasal dari salah membaca arah sambungan di dalam breadboard.</p>',
          table: {
            headers: ['Area Breadboard', 'Posisi & Label', 'Arah Hubungan Internal', 'Fungsi Umum'],
            rows: [
              [
                'Power Rails (Rel Daya / Bus Strip)',
                'Baris tepi paling atas dan paling bawah bertanda garis merah (+) dan biru/hitam (-).',
                'HORIZONTAL (memanjang ke samping sepanjang rel). Catatan: pada breadboard panjang kadang terputus di tengah jika garis warnanya putus.',
                'Mendistribusikan jalur daya positif (5V/3.3V) dan Ground (GND) ke banyak komponen secara rapi.'
              ],
              [
                'Terminal Strips (Area Komponen Tengah)',
                'Baris huruf A–E (atas) dan F–J (bawah) yang diberi nomor kolom 1, 2, 3, dst.',
                'VERTIKAL (setiap 5 lubang dalam satu nomor kolom yang sama, misal A5–B5–C5–D5–E5, saling terhubung). Antar nomor kolom (misal kolom 5 dan 6) TIDAK terhubung.',
                'Tempat menancapkan kaki LED, resistor, tombol tekan, dan kabel jumper agar kaki-kaki komponen saling tersambung.'
              ],
              [
                'Center Groove (Parit Pemisah Tengah)',
                'Celah memanjang di tengah yang memisahkan area baris A–E dengan area baris F–J.',
                'TIDAK TERHUBUNG (isolator pemutus). Lubang E5 tidak terhubung dengan lubang F5.',
                'Memisahkan dua sisi kaki IC (DIP) atau push button 4 kaki agar tidak terjadi korsleting, serta menyediakan jalur pemisah komponen.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: '2. Cara Membaca Hubungan Jalur Breadboard',
          content:
            '<p>Untuk menentukan apakah dua kaki komponen saling terhubung di gambar soal breadboard, periksa koordinat lubangnya dengan aturan sederhana:</p>' +
            '<ul>' +
            '<li><strong>Di area Terminal (A–E atau F–J)</strong>: Dua titik terhubung <em>hanya jika</em> berada di <strong>nomor kolom yang sama</strong> DAN berada di <strong>sisi Center Groove yang sama</strong>. Contoh: <code>A4</code> dan <code>E4</code> <strong>TERHUBUNG</strong>, tetapi <code>E4</code> dan <code>F4</code> <strong>TIDAK TERHUBUNG</strong> (terhalang parit tengah), serta <code>A4</code> dan <code>A5</code> <strong>TIDAK TERHUBUNG</strong> (beda kolom).</li>' +
            '<li><strong>Di area Power Rail (+ atau -)</strong>: Semua lubang dalam satu baris bertanda sama (misal baris <code>-</code> atas) saling <strong>TERHUBUNG HORIZONTAL</strong> dari kiri ke kanan. Namun baris <code>+</code> dan <code>-</code> terpisah, serta rel atas dan rel bawah tidak terhubung kecuali disambung kabel jumper.</li>' +
            '<li><strong>Melintasi Komponen</strong>: Jika sebuah resistor diletakkan di <code>C3</code> dan <code>C7</code>, maka arus mengalir dari kolom 3, melewati badan resistor, menuju kolom 7 — bukan langsung lewat logam breadboard.</li>' +
            '</ul>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: '3. Empat Langkah Memeriksa Sambungan Rangkaian (Troubleshooting)',
          content:
            '<p>Jika rangkaian pada soal ujian atau praktik tidak menyala, lakukan pemeriksaan sistematis menggunakan 4 langkah berikut:</p>',
          table: null,
          codeBlock: null,
          steps: [
            {
              step: 1,
              title: 'Cek Jalur Tertutup (Closed Loop)',
              detail:
                'Telusuri aliran listrik mulai dari sumber tegangan (Pin Digital / 5V) -> kabel jumper -> resistor -> komponen (LED) -> kabel jumper -> berakhir di GND (Ground). Jika ada satu titik yang salah kolom atau kabel GND lupa dipasang, terjadi rangkaian terbuka (open circuit) dan arus tidak mengalir.'
            },
            {
              step: 2,
              title: 'Cek Polaritas Komponen (Khususnya LED)',
              detail:
                'Pastikan kaki Anoda (+ / kaki panjang) mengarah ke sisi tegangan positif / Pin Digital (melalui resistor), dan kaki Katoda (- / kaki pendek) mengarah ke GND (untuk konfigurasi standar Active High). LED yang terpasang terbalik akan menghambat arus sehingga tetap padam.'
            },
            {
              step: 3,
              title: 'Cek Tidak Ada Short Circuit (Korsleting)',
              detail:
                'Periksa apakah kedua kaki satu komponen (misalnya Anoda dan Katoda LED, atau kedua kaki resistor) tidak sengaja ditancapkan pada NOMOR KOLOM VERTIKAL YANG SAMA (misal B5 dan E5). Karena kolom 5 terhubung logam internal, arus langsung melintas lewat strip logam tanpa melewati LED — menyebabkan korsleting atau komponen tidak bekerja.'
            },
            {
              step: 4,
              title: 'Cek Pemisah Center Groove (Parit Tengah)',
              detail:
                'Pastikan parit tengah tidak memutus sambungan yang seharusnya menyatu (misal kaki resistor di E5 sementara kaki LED di F5 tanpa jumper -> arus terputus!). Sebaliknya, parit tengah justru tepat dipakai untuk melangkahi kaki IC atau menempatkan kaki komponen yang memang harus terpisah.'
            }
          ]
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Ingat Arah Jalur Breadboard',
        mnemonic: 'P-H / T-V (Power Rail = Horizontal ke samping; Terminal Tengah = Vertikal 5 lubang, putus di Parit Tengah)',
        explanation:
          'Bayangkan Power Rail seperti rel kereta api di pinggir papan yang memanjang ke samping (Horizontal). Di bagian tengah, Terminal Strip seperti kolom-kolom tangga pendek 5 lubang (A–E dan F–J) yang terhubung ke bawah (Vertikal) dan dipisahkan oleh sungai di tengah (Center Groove). Dua kaki komponen yang sama TIDAK BOLEH ditaruh satu kolom vertikal karena akan langsung menempel (short circuit)!',
        comparePairs: [
          {
            left: 'Anoda di B5 & Katoda di E5 (1 kolom)',
            right: 'Anoda di E5 & Katoda di F5 (seberang parit)',
            tip: 'Kiri = Short circuit (korsleting, kedua kaki menempel di klip logam sama). Kanan = Benar terpisah oleh parit tengah (atau beda kolom seperti E5 dan E7).'
          },
          {
            left: 'Resistor di E5 & LED di F5 (tanpa kabel)',
            right: 'Resistor di C5 & LED di E5 (satu sisi kolom 5)',
            tip: 'Kiri = Open circuit (terputus parit tengah, arus tidak nyambung). Kanan = Tersambung sempurna lewat strip vertikal kolom 5!'
          }
        ]
      },
      mustMemorize: [
        {
          id: 'mem-c3-1',
          text: 'Breadboard digunakan untuk merakit dan menguji rangkaian elektronika sementara tanpa perlu menyolder (solderless).'
        },
        {
          id: 'mem-c3-2',
          text: 'Power Rails (+ merah dan - biru/hitam di tepi) terhubung secara HORIZONTAL memanjang ke samping.'
        },
        {
          id: 'mem-c3-3',
          text: 'Terminal Strips (tengah A–E dan F–J) terhubung secara VERTIKAL per 5 lubang dalam nomor kolom yang sama, dan TERPUTUS di Center Groove (parit tengah).'
        },
        {
          id: 'mem-c3-4',
          text: 'Menancapkan dua kaki LED atau dua kaki resistor di satu kolom vertikal yang sama (misal B5 dan E5) menyebabkan short circuit (korsleting).'
        },
        {
          id: 'mem-c3-5',
          text: '4 syarat cek rangkaian: (1) Jalur tertutup (closed loop ke GND), (2) Polaritas LED benar, (3) Tidak ada short circuit, (4) Tidak terputus Center Groove.'
        }
      ],
      labId: 'breadboard-sim'
    },
    {
      id: 'c4-pemrograman-arduino',
      number: 'C.4',
      title: 'Dasar Pemrograman Arduino',
      kisiKisi: 'Mengenali struktur program dan menjelaskan bagaimana perintah pada pin digital mengendalikan komponen seperti LED.',
      cognitiveLevels: ['Mengingat', 'Memahami', 'Menerapkan', 'Menganalisis'],
      summary:
        'Program Arduino (Sketch) ditulis dalam bahasa C/C++ dengan dua fungsi wajib: void setup() yang dieksekusi sekali untuk konfigurasi pin, dan void loop() yang berjalan berulang tanpa henti. Kendali LED bergantung pada perintah digitalWrite(pin, HIGH/LOW) serta rangkaian Active High atau Active Low.',
      sections: [
        {
          heading: '1. Struktur Dasar Program Arduino (Sketch)',
          content:
            '<p>Kode program pada Arduino IDE disebut <strong>Sketch</strong> (berbasis bahasa C/C++). Setiap Sketch yang valid wajib memiliki struktur tiga bagian berikut:</p>' +
            '<ol>' +
            '<li><strong>Bagian Deklarasi Global (Opsional namun dianjurkan)</strong>: Mendefinisikan konstanta/variabel nomor pin (misalnya <code>const int ledPin = 8;</code>) atau mengimpor pustaka (<code>#include</code>) agar kode mudah dibaca dan diubah.</li>' +
            '<li><strong>Fungsi <code>void setup()</code></strong>: Dijalankan <strong>hanya 1 kali</strong> tepat ketika Arduino dinyalakan atau tombol Reset ditekan. Digunakan untuk menetapkan mode pin (<code>pinMode</code>) dan inisialisasi komunikasi (<code>Serial.begin(9600)</code>).</li>' +
            '<li><strong>Fungsi <code>void loop()</code></strong>: Dijalankan <strong>terus-menerus secara berulang</strong> (dari atas ke bawah, lalu kembali ke atas lagi) selama Arduino mendapatkan daya listrik. Di sinilah logika utama membaca sensor dan menyalakan/mematikan aktuator ditulis.</li>' +
            '</ol>',
          table: null,
          codeBlock: null,
          steps: null
        },
        {
          heading: '2. Tabel Perintah Dasar Pin Digital Arduino',
          content:
            '<p>Hafalkan penulisan kapitalisasi (<em>case-sensitive</em>) dan fungsi setiap perintah inti berikut — kesalahan huruf besar/kecil atau lupa titik koma (<code>;</code>) akan menyebabkan galat kompilasi:</p>',
          table: {
            headers: ['Perintah', 'Parameter & Nilai', 'Fungsi & Contoh Penggunaan'],
            rows: [
              [
                'pinMode(pin, mode)',
                'mode: OUTPUT, INPUT, atau INPUT_PULLUP',
                'Menentukan peran pin digital di dalam void setup(). Contoh: pinMode(8, OUTPUT); menjadikan pin 8 pengirim tegangan ke LED.'
              ],
              [
                'digitalWrite(pin, value)',
                'value: HIGH (5V / logika 1) atau LOW (0V / logika 0)',
                'Memberikan tegangan keluar pada pin bertipe OUTPUT. Contoh: digitalWrite(8, HIGH); mengeluarkan 5V di pin 8.'
              ],
              [
                'digitalRead(pin)',
                'Mengembalikan nilai HIGH (1) atau LOW (0)',
                'Membaca status logika pada pin bertipe INPUT (misalnya mengecek apakah tombol ditekan atau tidak). Contoh: int status = digitalRead(2);'
              ],
              [
                'delay(ms)',
                'ms: durasi jeda dalam milidetik (1000 ms = 1 detik)',
                'Menjeda eksekusi program sementara waktu. Contoh: delay(500); menahan keadaan selama 0,5 detik; delay(1000); selama 1 detik.'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        },
        {
          heading: '3. Program Blink Lengkap & Anotasi Alur Baris demi Baris',
          content:
            '<p>Berikut contoh klasik program <em>Blink</em> yang membuat LED pada pin 8 berkedip menyala 1 detik dan padam 0,5 detik secara berulang:</p>',
          table: null,
          codeBlock: {
            lang: 'cpp',
            title: 'blink_led_pin8.ino — Program Kendali LED Berkedip',
            code:
              'const int ledPin = 8;\n' +
              '\n' +
              'void setup() {\n' +
              '  pinMode(ledPin, OUTPUT);\n' +
              '}\n' +
              '\n' +
              'void loop() {\n' +
              '  digitalWrite(ledPin, HIGH);\n' +
              '  delay(1000);\n' +
              '  digitalWrite(ledPin, LOW);\n' +
              '  delay(500);\n' +
              '}',
            annotations: [
              {
                line: 1,
                note: 'Deklarasi konstanta: memberi nama "ledPin" untuk Pin Digital 8 agar kode mudah dibaca.'
              },
              {
                line: 3,
                note: 'void setup() dijalankan tepat 1 kali saat Arduino menyala atau tombol Reset ditekan.'
              },
              {
                line: 4,
                note: 'Mengatur Pin 8 sebagai OUTPUT agar mampu mengirim tegangan listrik (5V / 0V) ke LED.'
              },
              {
                line: 7,
                note: 'void loop() dieksekusi berulang-ulang tanpa henti selama daya tersambung.'
              },
              {
                line: 8,
                note: 'Mengirim logika HIGH (5V) ke Pin 8. Pada rangkaian Active High, LED langsung MENYALA.'
              },
              {
                line: 9,
                note: 'Menahan kondisi LED menyala selama 1000 milidetik (= 1 detik).'
              },
              {
                line: 10,
                note: 'Mengirim logika LOW (0V) ke Pin 8. Pada rangkaian Active High, beda potensial 0V -> LED PADAM.'
              },
              {
                line: 11,
                note: 'Menahan kondisi LED padam selama 500 milidetik (= 0,5 detik), lalu otomatis kembali ke baris 8!'
              }
            ]
          },
          steps: null
        },
        {
          heading: '4. Analisis Mendalam: Active High vs Active Low',
          content:
            '<p>Soal analisis (C4) pada PSAS sering menguji apakah siswa benar-benar paham prinsip <strong>beda potensial listrik</strong> pada kendali LED — tidak sekadar menghafal "HIGH selalu nyala". Arus listrik hanya mengalir ke LED bila <strong>tegangan di Anoda (+) lebih tinggi daripada tegangan di Katoda (-)</strong> (ada selisih potensial &Delta;V = 5V).</p>',
          table: {
            headers: ['Konfigurasi', 'Cara Pemasangan Kaki LED', 'Saat digitalWrite(pin, HIGH) [5V]', 'Saat digitalWrite(pin, LOW) [0V]'],
            rows: [
              [
                'Active High (Standar / Sourcing)',
                'Anoda (+) -> Resistor -> Pin Digital; Katoda (-) -> GND (0V).',
                'LED MENYALA! Anoda 5V, Katoda 0V -> beda potensial ΔV = 5V, arus mengalir dari pin ke GND.',
                'LED PADAM! Anoda 0V, Katoda 0V -> beda potensial ΔV = 0V, tidak ada arus mengalir.'
              ],
              [
                'Active Low (Terbalik / Sinking)',
                'Anoda (+) -> Resistor -> Pin 5V; Katoda (-) -> Pin Digital.',
                'LED PADAM! Anoda 5V, Katoda 5V -> beda potensial ΔV = 0V, tidak ada arus mengalir.',
                'LED MENYALA! Anoda 5V, Katoda 0V -> beda potensial ΔV = 5V, arus mengalir dari 5V masuk ke pin (sinking).'
              ]
            ]
          },
          codeBlock: null,
          steps: null
        }
      ],
      quickTrick: {
        title: 'Trik Cepat: Tentukan Active High vs Active Low Seketika',
        mnemonic: 'Cek Kaki LED yang Masuk Pin! Anoda (+) ke Pin -> HIGH Nyala; Katoda (-) ke Pin -> LOW Nyala!',
        explanation:
          'Jangan langsung menebak HIGH = menyala sebelum melihat gambar rangkaian! Cari kaki LED mana yang tersambung ke Pin Digital Arduino. Jika Anoda (+) yang masuk ke Pin (dan Katoda ke GND), maka butuh 5V (HIGH) supaya nyala (Active High). Jika Katoda (-) yang masuk ke Pin (dan Anoda ke 5V), maka Pin harus 0V (LOW) supaya tercipta beda potensial 5V -> 0V (Active Low).',
        comparePairs: [
          {
            left: 'void setup()',
            right: 'void loop()',
            tip: 'setup() jalan 1 KALI (taruh pinMode di sini); loop() jalan BERULANG terus-menerus (taruh digitalWrite & delay di sini).'
          },
          {
            left: 'Active High (Anoda ke Pin)',
            right: 'Active Low (Katoda ke Pin)',
            tip: 'Active High: HIGH = Nyala, LOW = Padam. Active Low: LOW = Nyala, HIGH = Padam (karena Anoda sudah di 5V).'
          }
        ]
      },
      mustMemorize: [
        {
          id: 'mem-c4-1',
          text: 'void setup() hanya dijalankan 1 kali saat Arduino menyala/reset (untuk konfigurasi pinMode), sedangkan void loop() berjalan berulang terus-menerus.'
        },
        {
          id: 'mem-c4-2',
          text: 'pinMode(pin, OUTPUT) mengatur pin sebagai keluaran; digitalWrite(pin, HIGH/LOW) mengirim 5V/0V; digitalRead(pin) membaca input digital.'
        },
        {
          id: 'mem-c4-3',
          text: 'Satuan fungsi delay() adalah milidetik (ms): delay(1000) = 1 detik, delay(500) = 0,5 detik, delay(2000) = 2 detik.'
        },
        {
          id: 'mem-c4-4',
          text: 'Active High (Anoda ke Pin, Katoda ke GND): HIGH (5V) = LED NYALA, LOW (0V) = LED PADAM.'
        },
        {
          id: 'mem-c4-5',
          text: 'Active Low (Anoda ke 5V, Katoda ke Pin): LOW (0V) = LED NYALA (beda potensial 5V -> 0V), HIGH (5V) = LED PADAM (5V vs 5V -> ΔV = 0V).'
        }
      ],
      labId: 'led-logic-sim'
    }
  ]
};
