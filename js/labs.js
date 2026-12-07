(function () {
  'use strict';

  window.PSAS = window.PSAS || {};

  var instanceSeq = 0;

  function nextUid(prefix) {
    instanceSeq += 1;
    return (prefix || 'lab') + '-' + instanceSeq;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
   * LAB 1: ARDUINO UNO INTERACTIVE PINOUT EXPLORER ('arduino-pinout')
   * ====================================================================== */
  var ARDUINO_PARTS = {
    usb: {
      id: 'usb',
      name: 'Port USB (Type-B)',
      category: 'Komponen Utama',
      voltage: 'Input 5V DC (maks. ~500 mA dari komputer)',
      func: 'Menghubungkan papan Arduino Uno ke komputer untuk mengunggah (upload) program Sketch dari Arduino IDE, komunikasi data lewat Serial Monitor, sekaligus menyuplai daya listrik 5V.',
      code: 'Serial.begin(9600);\nSerial.println("Arduino Uno Terhubung!");',
      examTip: 'Port USB memiliki dua fungsi sekaligus: jalur unggah program & komunikasi serial, serta sumber daya 5V saat terhubung ke laptop/PC.'
    },
    jack: {
      id: 'jack',
      name: 'Jack Daya (DC Barrel Jack)',
      category: 'Daya (Power)',
      voltage: 'Rekomendasi 7V – 12V DC (batas 6V – 20V)',
      func: 'Menerima sumber listrik eksternal dari adaptor DC atau paket baterai agar papan Arduino Uno dapat berjalan mandiri tanpa tersambung ke komputer.',
      code: '// Tidak memerlukan perintah kode.\n// Regulator internal menurunkan 7–12V menjadi 5V stabil.',
      examTip: 'Gunakan adaptor 7V–12V DC di Barrel Jack saat Arduino bekerja mandiri (standalone). Jangan memasukkan >12V terlalu lama agar regulator tidak panas.'
    },
    reset: {
      id: 'reset',
      name: 'Tombol Reset',
      category: 'Komponen Utama',
      voltage: 'Active Low (menarik pin RESET ke GND)',
      func: 'Memulai ulang eksekusi program dari awal: chip akan menjalankan ulang void setup() satu kali lalu masuk kembali ke void loop(). Program di memori TIDAK terhapus.',
      code: '// Saat Reset ditekan:\n// 1. void setup() berjalan 1x lagi\n// 2. void loop() berjalan berulang dari baris pertama',
      examTip: 'Menekan tombol Reset TIDAK menghapus program di Arduino, melainkan hanya mengulang eksekusi program dari awal.'
    },
    mcu: {
      id: 'mcu',
      name: 'Chip Mikrokontroler ATmega328P',
      category: 'Komponen Utama',
      voltage: '5V operasi | Clock 16 MHz | Flash 32 KB | SRAM 2 KB',
      func: 'Otak utama papan Arduino Uno. Chip IC ini menyimpan kode Sketch yang sudah dikompilasi, membaca sinyal dari pin input, memproses logika, dan mengendalikan sinyal pada pin output.',
      code: '// Seluruh perintah setup() dan loop()\n// disimpan dan dieksekusi di dalam ATmega328P.',
      examTip: 'Hafalkan nama chip Arduino Uno: ATmega328P! Ini sangat sering ditanyakan pada soal pilihan ganda level C1 (Mengingat).'
    },
    pwr_3v3: {
      id: 'pwr_3v3',
      name: 'Pin Daya 3.3V',
      category: 'Daya (Power)',
      voltage: 'Output 3.3V DC terregulasi (maks. 50 mA)',
      func: 'Menyuplai tegangan positif 3.3V bagi sensor atau modul bertegangan rendah (seperti beberapa sensor tekanan, modul RF, atau OLED tertentu) agar tidak rusak oleh 5V.',
      code: '// Pin daya selalu aktif saat papan menyala.\n// Sambungkan ke pin VCC sensor 3.3V.',
      examTip: 'Perhatikan spesifikasi sensor sebelum menyambung: sensor 3.3V bisa rusak jika dipaksa masuk ke pin 5V.'
    },
    pwr_5v: {
      id: 'pwr_5v',
      name: 'Pin Daya 5V',
      category: 'Daya (Power)',
      voltage: 'Output 5V DC terregulasi',
      func: 'Menyuplai tegangan positif 5V untuk menyalakan komponen penunjang seperti sensor DHT11, sensor ultrasonik HC-SR04, modul relay, atau sisi Anoda LED pada rangkaian Active Low.',
      code: '// Pada rangkaian LED Active Low:\n// Anoda (+) -> Resistor -> 5V, Katoda (-) -> Pin 8',
      examTip: 'Pada rangkaian Active Low, kaki Anoda (+) LED disambungkan ke pin 5V (lewat resistor), sehingga LED menyala saat Pin Digital bernilai LOW (0V).'
    },
    pwr_gnd: {
      id: 'pwr_gnd',
      name: 'Pin GND (Ground)',
      category: 'Daya (Power)',
      voltage: '0V (Referensi Tegangan Negatif)',
      func: 'Jalur referensi 0V (kutub negatif) yang wajib terhubung agar rangkaian listrik membentuk jalur tertutup (closed loop). Arduino Uno menyediakan 3 pin GND yang semuanya saling terhubung.',
      code: '// Semua rangkaian wajib punya jalur kembali ke GND\n// agar arus listrik dapat mengalir (closed loop).',
      examTip: 'Tanpa sambungan ke GND, tidak ada jalur tertutup sehingga LED maupun sensor tidak akan bekerja.'
    },
    pwr_vin: {
      id: 'pwr_vin',
      name: 'Pin Vin (Voltage In)',
      category: 'Daya (Power)',
      voltage: 'Input 7V – 12V DC (setara Barrel Jack)',
      func: 'Alternatif jalur masuk tegangan daya eksternal langsung melalui kabel jumper (misalnya dari baterai 9V) menuju regulator tegangan papan.',
      code: '// Sambungkan (+) baterai 9V ke Vin\n// dan (-) baterai ke GND.',
      examTip: 'Vin adalah input daya eksternal (7–12V), bukan pin sinyal digital dan bukan output 5V.'
    }
  };

  // Populate Digital 0-13
  var PWM_PINS = [3, 5, 6, 9, 10, 11];
  for (var d = 0; d <= 13; d += 1) {
    var isPwm = PWM_PINS.indexOf(d) !== -1;
    var extraName = '';
    var extraFunc = '';
    var extraCode = '';
    var extraTip = '';

    if (d === 0) {
      extraName = ' (RX)';
      extraFunc = ' Selain sebagai pin digital I/O, pin 0 berperan sebagai jalur penerima data serial (RX) saat unggah program via USB.';
      extraTip = 'Hindari memakai Pin 0 (RX) dan Pin 1 (TX) untuk LED/tombol saat butuh upload program atau Serial Monitor.';
    } else if (d === 1) {
      extraName = ' (TX)';
      extraFunc = ' Selain sebagai pin digital I/O, pin 1 berperan sebagai jalur pengirim data serial (TX) ke komputer.';
      extraTip = 'Pin 0 (RX) dan Pin 1 (TX) digunakan komunikasi serial USB.';
    } else if (d === 13) {
      extraName = ' (LED_BUILTIN)';
      extraFunc = ' Terhubung langsung ke LED bawaan (bertanda "L") di papan Arduino Uno sehingga praktis untuk pengujian cepat program Blink.';
      extraTip = 'Pin 13 terhubung dengan LED internal (LED_BUILTIN) di papan Arduino Uno.';
    }

    if (isPwm) {
      extraCode =
        'pinMode(' + d + ', OUTPUT);\n' +
        'analogWrite(' + d + ', 128); // PWM ~50% kecerahan/kecepatan';
      extraTip =
        'Pin ' + d + ' bertanda tilde (~) sehingga mendukung PWM! Hafalkan semua 6 pin PWM Arduino Uno: 3, 5, 6, 9, 10, 11.';
    } else {
      extraCode =
        'pinMode(' + d + ', OUTPUT);\n' +
        'digitalWrite(' + d + ', HIGH); // Keluarkan 5V';
      if (!extraTip) {
        extraTip =
          'Pin ' + d + ' adalah pin digital murni (tanpa tanda ~): hanya mengenal kondisi HIGH (5V) dan LOW (0V), tidak mendukung analogWrite PWM.';
      }
    }

    ARDUINO_PARTS['d' + d] = {
      id: 'd' + d,
      name: 'Pin Digital ' + (isPwm ? '~' : '') + d + extraName,
      category: isPwm ? 'Pin PWM (~)' : 'Pin Digital (0–13)',
      voltage: isPwm
        ? 'Digital: HIGH (5V) / LOW (0V) | PWM: 0 – 255'
        : 'Digital biner: HIGH (5V) atau LOW (0V)',
      func:
        (isPwm
          ? 'Pin Digital berkemampuan PWM (Pulse Width Modulation) bertanda ~. Bisa berfungsi sebagai I/O digital biasa maupun menyimulasikan keluaran analog (0–255) untuk mengatur kecerahan LED atau kecepatan motor.'
          : 'Pin Digital I/O umum (bagian dari Pin 0–13). Dapat diatur sebagai OUTPUT untuk menyalakan LED/buzzer/relay atau INPUT untuk membaca tombol tekan/sensor digital.') +
        extraFunc,
      code: extraCode,
      examTip: extraTip
    };
  }

  // Populate Analog A0-A5
  for (var a = 0; a <= 5; a += 1) {
    ARDUINO_PARTS['a' + a] = {
      id: 'a' + a,
      name: 'Pin Analog A' + a,
      category: 'Pin Analog (A0–A5)',
      voltage: 'Input kontinu 0V – 5V → Nilai ADC 0 – 1023 (10-bit)',
      func:
        'Membaca sinyal tegangan kontinu dari sensor analog (seperti potensiometer, sensor cahaya LDR, sensor kelembaban tanah, atau sensor suhu LM35) dan mengubahnya menjadi bilangan bulat 0 sampai 1023 menggunakan ADC 10-bit internal.' +
        (a === 4 ? ' Pin A4 juga berfungsi sebagai jalur SDA (komunikasi I2C).' : '') +
        (a === 5 ? ' Pin A5 juga berfungsi sebagai jalur SCL (komunikasi I2C).' : ''),
      code: 'int nilaiSensor = analogRead(A' + a + ');\n// Rentang hasil: 0 (0V) hingga 1023 (5V)',
      examTip: 'Pin Analog Arduino Uno berjumlah 6 pin (A0–A5) dengan rentang pembacaan 0 sampai 1023 (2^10 = 1024 tingkat).'
    };
  }

  function mountArduinoPinout(containerEl) {
    var uid = nextUid('ard');
    var selectedId = 'mcu';
    var highlightPwm = false;
    var activeFilter = 'all';

    // Top digital pins right-to-left like real Arduino Uno: 13..8, gap, 7..0
    // Layout coordinates along top header (y=36)
    var digitalOrder = [13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
    var digitalPinsSvg = '';
    for (var i = 0; i < digitalOrder.length; i += 1) {
      var pinNum = digitalOrder[i];
      var isPwm = PWM_PINS.indexOf(pinNum) !== -1;
      var gapOffset = i >= 6 ? 16 : 0;
      var cx = 210 + i * 27 + gapOffset;
      var pid = 'd' + pinNum;
      digitalPinsSvg +=
        '<g class="ard-hotspot ard-pin ' +
        (isPwm ? 'is-pwm' : 'is-digital') +
        '" data-part="' +
        pid +
        '" data-cat="' +
        (isPwm ? 'pwm' : 'digital') +
        '" tabindex="0" role="button" aria-label="Pin Digital ' +
        (isPwm ? 'PWM ' : '') +
        pinNum +
        '">' +
        '<rect class="ard-pin-pad" x="' +
        (cx - 10) +
        '" y="28" width="20" height="24" rx="3" />' +
        '<circle class="ard-pin-hole" cx="' +
        cx +
        '" cy="40" r="4.5" />' +
        '<text class="ard-silk-pin" x="' +
        cx +
        '" y="68" text-anchor="middle">' +
        (isPwm ? '~' : '') +
        pinNum +
        '</text>' +
        '</g>';
    }

    // Bottom Power pins: 3.3V, 5V, GND, GND, Vin
    var powerDefs = [
      { id: 'pwr_3v3', label: '3.3V', x: 248 },
      { id: 'pwr_5v', label: '5V', x: 277 },
      { id: 'pwr_gnd', label: 'GND', x: 306 },
      { id: 'pwr_gnd', label: 'GND', x: 335 },
      { id: 'pwr_vin', label: 'Vin', x: 364 }
    ];
    var powerPinsSvg = '';
    for (var p = 0; p < powerDefs.length; p += 1) {
      var pdef = powerDefs[p];
      powerPinsSvg +=
        '<g class="ard-hotspot ard-pin is-power" data-part="' +
        pdef.id +
        '" data-cat="power" tabindex="0" role="button" aria-label="Pin Daya ' +
        pdef.label +
        '">' +
        '<rect class="ard-pin-pad" x="' +
        (pdef.x - 11) +
        '" y="348" width="22" height="24" rx="3" />' +
        '<circle class="ard-pin-hole" cx="' +
        pdef.x +
        '" cy="360" r="4.5" />' +
        '<text class="ard-silk-pin ard-silk-pin-sm" x="' +
        pdef.x +
        '" y="340" text-anchor="middle">' +
        pdef.label +
        '</text>' +
        '</g>';
    }

    // Bottom Analog pins: A0..A5
    var analogPinsSvg = '';
    for (var k = 0; k <= 5; k += 1) {
      var ax = 436 + k * 29;
      analogPinsSvg +=
        '<g class="ard-hotspot ard-pin is-analog" data-part="a' +
        k +
        '" data-cat="analog" tabindex="0" role="button" aria-label="Pin Analog A' +
        k +
        '">' +
        '<rect class="ard-pin-pad" x="' +
        (ax - 11) +
        '" y="348" width="22" height="24" rx="3" />' +
        '<circle class="ard-pin-hole" cx="' +
        ax +
        '" cy="360" r="4.5" />' +
        '<text class="ard-silk-pin" x="' +
        ax +
        '" y="340" text-anchor="middle">A' +
        k +
        '</text>' +
        '</g>';
    }

    // DIP IC legs decoration for ATmega328P
    var icLegsSvg = '';
    for (var leg = 0; leg < 14; leg += 1) {
      var lx = 338 + leg * 16;
      icLegsSvg += '<rect class="ard-ic-leg" x="' + lx + '" y="220" width="6" height="8" rx="1" />';
      icLegsSvg += '<rect class="ard-ic-leg" x="' + lx + '" y="282" width="6" height="8" rx="1" />';
    }

    containerEl.innerHTML =
      '<div class="lab-card" data-lab="arduino-pinout">' +
      '  <div class="lab-header">' +
      '    <div class="lab-header-text">' +
      '      <span class="lab-badge">LAB 01 · ARDUINO UNO R3</span>' +
      '      <h3 class="lab-title">Eksplorasi Interaktif Papan Arduino Uno</h3>' +
      '      <p class="lab-subtitle">Klik pin atau komponen pada papan PCB di bawah ini untuk memeriksa fungsi, tegangan, perintah kode, dan poin penting ujian PSAS.</p>' +
      '    </div>' +
      '    <div class="lab-header-actions">' +
      '      <button type="button" class="lab-btn lab-btn-amber" data-action="toggle-pwm" aria-pressed="false">' +
      '        <span class="lab-dot-pwm" aria-hidden="true"></span> Sorot Pin PWM (~)' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="lab-filter-row" role="group" aria-label="Filter kelompok pin Arduino">' +
      '    <button type="button" class="lab-pill is-active" data-filter="all">Semua Bagian</button>' +
      '    <button type="button" class="lab-pill" data-filter="digital">Pin Digital (0–13)</button>' +
      '    <button type="button" class="lab-pill" data-filter="pwm">Pin PWM (~)</button>' +
      '    <button type="button" class="lab-pill" data-filter="analog">Pin Analog (A0–A5)</button>' +
      '    <button type="button" class="lab-pill" data-filter="power">Pin Daya</button>' +
      '    <button type="button" class="lab-pill" data-filter="core">Komponen Utama</button>' +
      '  </div>' +
      '  <div class="lab-split lab-split-arduino">' +
      '    <div class="lab-stage">' +
      '      <svg class="ard-svg" viewBox="0 0 640 400" role="img" aria-label="Diagram interaktif papan Arduino Uno">' +
      '        <defs>' +
      '          <linearGradient id="' + uid + '-pcb" x1="0" y1="0" x2="1" y2="1">' +
      '            <stop offset="0%" stop-color="#0d7a72" />' +
      '            <stop offset="100%" stop-color="#074d48" />' +
      '          </linearGradient>' +
      '          <linearGradient id="' + uid + '-usb" x1="0" y1="0" x2="0" y2="1">' +
      '            <stop offset="0%" stop-color="#e2e8f0" />' +
      '            <stop offset="50%" stop-color="#cbd5e1" />' +
      '            <stop offset="100%" stop-color="#94a3b8" />' +
      '          </linearGradient>' +
      '        </defs>' +
      '        <!-- Board Silhouette -->' +
      '        <path class="ard-board-outline" d="M 52 16 L 598 16 L 622 40 L 622 360 L 598 384 L 52 384 Z" fill="url(#' + uid + '-pcb)" />' +
      '        <!-- Subtle PCB Traces -->' +
      '        <g class="ard-traces" opacity="0.22" fill="none" stroke="#5eead4" stroke-width="1.5">' +
      '          <path d="M 160 120 H 250 L 270 140 V 210" />' +
      '          <path d="M 160 132 H 242 L 260 150 V 210" />' +
      '          <path d="M 355 220 V 140 L 385 110 V 56" />' +
      '          <path d="M 420 220 V 150 L 455 115 V 56" />' +
      '          <path d="M 480 288 V 330 L 494 344" />' +
      '          <path d="M 520 288 V 325 L 552 344" />' +
      '        </g>' +
      '        <!-- Mounting Holes -->' +
      '        <circle cx="80" cy="40" r="8" class="ard-mount-hole" />' +
      '        <circle cx="595" cy="60" r="8" class="ard-mount-hole" />' +
      '        <circle cx="595" cy="340" r="8" class="ard-mount-hole" />' +
      '        <!-- Header Background Bars -->' +
      '        <rect x="196" y="24" width="170" height="32" rx="4" class="ard-header-bar" />' +
      '        <rect x="374" y="24" width="222" height="32" rx="4" class="ard-header-bar" />' +
      '        <rect x="232" y="344" width="148" height="32" rx="4" class="ard-header-bar" />' +
      '        <rect x="420" y="344" width="176" height="32" rx="4" class="ard-header-bar" />' +
      '        <!-- Silkscreen Group Labels -->' +
      '        <text x="394" y="88" text-anchor="middle" class="ard-silk-group">DIGITAL (PWM ~)</text>' +
      '        <text x="306" y="321" text-anchor="middle" class="ard-silk-group">POWER</text>' +
      '        <text x="508" y="321" text-anchor="middle" class="ard-silk-group">ANALOG IN</text>' +
      '        <!-- Board Branding -->' +
      '        <text x="194" y="152" class="ard-brand">ARDUINO</text>' +
      '        <rect x="312" y="132" width="56" height="24" rx="4" fill="#ffffff" opacity="0.92" />' +
      '        <text x="340" y="149" text-anchor="middle" class="ard-brand-uno">UNO</text>' +
      '        <text x="194" y="172" class="ard-brand-sub">OPEN-SOURCE MICROCONTROLLER</text>' +
      '        <!-- Decorative Crystal & Status LEDs -->' +
      '        <rect x="210" y="205" width="42" height="16" rx="8" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2" />' +
      '        <text x="231" y="216" text-anchor="middle" font-size="7" font-family="monospace" fill="#1e293b">16MHz</text>' +
      '        <g class="ard-status-leds">' +
      '          <circle cx="484" cy="140" r="4" fill="#22c55e" /><text x="495" y="143" class="ard-silk-mini">ON</text>' +
      '          <circle cx="484" cy="158" r="4" fill="#f59e0b" /><text x="495" y="161" class="ard-silk-mini">L (13)</text>' +
      '          <circle cx="484" cy="176" r="4" fill="#38bdf8" /><text x="495" y="179" class="ard-silk-mini">TX/RX</text>' +
      '        </g>' +
      '        <!-- USB Port -->' +
      '        <g class="ard-hotspot is-core" data-part="usb" data-cat="core" tabindex="0" role="button" aria-label="Port USB Type-B">' +
      '          <rect class="ard-comp-shape" x="24" y="68" width="108" height="84" rx="5" fill="url(#' + uid + '-usb)" />' +
      '          <rect x="34" y="84" width="68" height="52" rx="3" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3" />' +
      '          <text x="78" y="114" text-anchor="middle" class="ard-comp-label-dark">USB PORT</text>' +
      '        </g>' +
      '        <!-- Reset Button -->' +
      '        <g class="ard-hotspot is-core" data-part="reset" data-cat="core" tabindex="0" role="button" aria-label="Tombol Reset">' +
      '          <rect class="ard-comp-shape" x="144" y="42" width="38" height="38" rx="6" fill="#e2e8f0" />' +
      '          <circle cx="163" cy="61" r="10" fill="#dc2626" />' +
      '          <text x="163" y="94" text-anchor="middle" class="ard-silk-mini">RESET</text>' +
      '        </g>' +
      '        <!-- DC Power Barrel Jack -->' +
      '        <g class="ard-hotspot is-power" data-part="jack" data-cat="power" tabindex="0" role="button" aria-label="Jack Daya 7 sampai 12 Volt">' +
      '          <rect class="ard-comp-shape" x="24" y="280" width="114" height="72" rx="5" fill="#1e293b" />' +
      '          <circle cx="46" cy="316" r="14" fill="#0f172a" stroke="#64748b" stroke-width="2" />' +
      '          <circle cx="46" cy="316" r="4.5" fill="#cbd5e1" />' +
      '          <text x="93" y="313" text-anchor="middle" class="ard-comp-label-light">DC JACK</text>' +
      '          <text x="93" y="328" text-anchor="middle" class="ard-comp-sub-light">7–12V</text>' +
      '        </g>' +
      '        <!-- ATmega328P Microcontroller Chip -->' +
      '        <g class="ard-hotspot is-core" data-part="mcu" data-cat="core" tabindex="0" role="button" aria-label="Chip Mikrokontroler ATmega328P">' +
      icLegsSvg +
      '          <rect class="ard-comp-shape" x="330" y="226" width="236" height="58" rx="5" fill="#18202c" />' +
      '          <path d="M 330 245 A 10 10 0 0 1 330 265" fill="#334155" />' +
      '          <text x="452" y="253" text-anchor="middle" class="ard-comp-label-light">ATmega328P</text>' +
      '          <text x="452" y="270" text-anchor="middle" class="ard-comp-sub-light">MIKROKONTROLER UTAMA</text>' +
      '        </g>' +
      '        <!-- Interactive Pin Groups -->' +
      digitalPinsSvg +
      powerPinsSvg +
      analogPinsSvg +
      '      </svg>' +
      '      <div class="lab-legend-bar">' +
      '        <span class="lab-legend-item"><i class="leg-swatch leg-digital"></i> Digital 0–13</span>' +
      '        <span class="lab-legend-item"><i class="leg-swatch leg-pwm"></i> PWM (~3,5,6,9,10,11)</span>' +
      '        <span class="lab-legend-item"><i class="leg-swatch leg-analog"></i> Analog A0–A5</span>' +
      '        <span class="lab-legend-item"><i class="leg-swatch leg-power"></i> Daya (5V/3.3V/GND)</span>' +
      '      </div>' +
      '    </div>' +
      '    <aside class="lab-inspector" aria-live="polite" data-role="inspector"></aside>' +
      '  </div>' +
      '</div>';

    var root = containerEl.querySelector('.lab-card');
    var inspectorEl = root.querySelector('[data-role="inspector"]');
    var pwmBtn = root.querySelector('[data-action="toggle-pwm"]');
    var filterBtns = root.querySelectorAll('[data-filter]');
    var hotspots = root.querySelectorAll('.ard-hotspot');

    function renderInspector(partId) {
      var info = ARDUINO_PARTS[partId] || ARDUINO_PARTS.mcu;
      inspectorEl.innerHTML =
        '<div class="insp-top">' +
        '  <span class="insp-cat">' + escapeHtml(info.category) + '</span>' +
        '  <h4 class="insp-name">' + escapeHtml(info.name) + '</h4>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Fungsi Utama</div>' +
        '  <p class="insp-text">' + escapeHtml(info.func) + '</p>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Tegangan / Rentang Nilai</div>' +
        '  <div class="insp-spec">' + escapeHtml(info.voltage) + '</div>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Contoh Perintah Kode</div>' +
        '  <pre class="insp-code"><code>' + escapeHtml(info.code) + '</code></pre>' +
        '</div>' +
        '<div class="insp-exam-tip">' +
        '  <strong>Catatan Ujian PSAS:</strong> ' + escapeHtml(info.examTip) +
        '</div>';
    }

    function updateBoardClasses() {
      root.classList.toggle('is-pwm-spotlight', highlightPwm);
      pwmBtn.setAttribute('aria-pressed', highlightPwm ? 'true' : 'false');
      pwmBtn.classList.toggle('is-active', highlightPwm);

      for (var idx = 0; idx < hotspots.length; idx += 1) {
        var el = hotspots[idx];
        var pid = el.getAttribute('data-part');
        var cat = el.getAttribute('data-cat');
        el.classList.toggle('is-selected', pid === selectedId);

        var dimmed = false;
        if (activeFilter !== 'all') {
          if (activeFilter === 'digital') {
            dimmed = cat !== 'digital' && cat !== 'pwm';
          } else {
            dimmed = cat !== activeFilter;
          }
        }
        el.classList.toggle('is-dimmed', dimmed);
      }

      for (var f = 0; f < filterBtns.length; f += 1) {
        var btn = filterBtns[f];
        btn.classList.toggle('is-active', btn.getAttribute('data-filter') === activeFilter);
      }
    }

    function selectPart(partId) {
      selectedId = partId;
      renderInspector(partId);
      updateBoardClasses();
    }

    for (var h = 0; h < hotspots.length; h += 1) {
      (function (el) {
        el.addEventListener('click', function () {
          selectPart(el.getAttribute('data-part'));
        });
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectPart(el.getAttribute('data-part'));
          }
        });
      })(hotspots[h]);
    }

    pwmBtn.addEventListener('click', function () {
      highlightPwm = !highlightPwm;
      if (highlightPwm && PWM_PINS.indexOf(Number(selectedId.replace('d', ''))) === -1) {
        selectedId = 'd9';
        renderInspector(selectedId);
      }
      updateBoardClasses();
    });

    var filterDefaultPart = {
      all: 'mcu',
      digital: 'd8',
      pwm: 'd9',
      analog: 'a0',
      power: 'pwr_5v',
      core: 'mcu'
    };

    for (var fb = 0; fb < filterBtns.length; fb += 1) {
      (function (btn) {
        btn.addEventListener('click', function () {
          activeFilter = btn.getAttribute('data-filter');
          if (activeFilter === 'pwm') {
            highlightPwm = true;
          }
          selectedId = filterDefaultPart[activeFilter] || 'mcu';
          renderInspector(selectedId);
          updateBoardClasses();
        });
      })(filterBtns[fb]);
    }

    selectPart('mcu');
  }

  /* ========================================================================
   * LAB 2: BREADBOARD INTERNAL STRIP & CIRCUIT TESTER ('breadboard-sim')
   * ====================================================================== */
  var BB_COLS = 15;
  var BB_ROW_DEFS = [
    { key: 'tp', label: '+', y: 34, type: 'rail', group: 'rail-top-plus' },
    { key: 'tm', label: '-', y: 56, type: 'rail', group: 'rail-top-minus' },
    { key: 'A', label: 'A', y: 92, type: 'term-top' },
    { key: 'B', label: 'B', y: 112, type: 'term-top' },
    { key: 'C', label: 'C', y: 132, type: 'term-top' },
    { key: 'D', label: 'D', y: 152, type: 'term-top' },
    { key: 'E', label: 'E', y: 172, type: 'term-top' },
    { key: 'F', label: 'F', y: 216, type: 'term-bot' },
    { key: 'G', label: 'G', y: 236, type: 'term-bot' },
    { key: 'H', label: 'H', y: 256, type: 'term-bot' },
    { key: 'I', label: 'I', y: 276, type: 'term-bot' },
    { key: 'J', label: 'J', y: 296, type: 'term-bot' },
    { key: 'bp', label: '+', y: 332, type: 'rail', group: 'rail-bot-plus' },
    { key: 'bm', label: '-', y: 354, type: 'rail', group: 'rail-bot-minus' }
  ];

  function bbColX(col) {
    return 78 + (col - 1) * 41;
  }

  function bbRowY(rowKey) {
    for (var i = 0; i < BB_ROW_DEFS.length; i += 1) {
      if (BB_ROW_DEFS[i].key === rowKey) return BB_ROW_DEFS[i].y;
    }
    return 92;
  }

  function bbGroupFor(rowKey, col) {
    if (rowKey === 'tp') return 'rail-top-plus';
    if (rowKey === 'tm') return 'rail-top-minus';
    if (rowKey === 'bp') return 'rail-bot-plus';
    if (rowKey === 'bm') return 'rail-bot-minus';
    if ('ABCDE'.indexOf(rowKey) !== -1) return 'top-col-' + col;
    return 'bot-col-' + col;
  }

  var BB_SCENARIOS = {
    valid: {
      id: 'valid',
      shortTitle: '1. Rangkaian Benar',
      statusType: 'success',
      statusLabel: 'LED NYALA · CLOSED LOOP BENAR',
      headline: 'Skenario 1: Rangkaian Benar (Closed Loop)',
      summary:
        'Arus mengalir lengkap: Pin 8 (5V) → Kabel ke A2 → Jalur vertikal A2–C2 → Resistor 220Ω (C2 ke C6) → Jalur vertikal C6–E6 → Anoda LED (+) di E6 → Katoda LED (-) di E9 → Jalur vertikal E9–A9 → Kabel ke Power Rail GND (-).',
      checks: [
        { ok: true, text: 'Jalur Tertutup (Closed Loop): Sumber 5V terhubung sampai ke GND.' },
        { ok: true, text: 'Polaritas LED Benar: Anoda (+) di kolom 6 (sisi resistor/pin), Katoda (-) di kolom 9 (sisi GND).' },
        { ok: true, text: 'Bebas Short Circuit: Kedua kaki resistor dan kedua kaki LED berada di nomor kolom berbeda.' },
        { ok: true, text: 'Center Groove Aman: Semua sambungan seri berada pada sisi A–E yang sama.' }
      ],
      fix: 'Rangkaian ini sudah ideal dan siap dijalankan dengan digitalWrite(8, HIGH).'
    },
    reversed: {
      id: 'reversed',
      shortTitle: '2. LED Terbalik',
      statusType: 'error',
      statusLabel: 'GAGAL · LED PADAM (POLARITAS TERBALIK)',
      headline: 'Skenario 2: Polaritas LED Terbalik (Reverse Bias)',
      summary:
        'Kabel dan resistor sudah membentuk jalur dari Pin 8 ke GND, TETAPI kaki LED terpasang terbalik! Katoda (-) justru masuk ke kolom 6 (sisi 5V) dan Anoda (+) masuk ke kolom 9 (sisi GND). Dioda memblokir arus balik sehingga LED tetap padam.',
      checks: [
        { ok: true, text: 'Jalur Tertutup: Semua kabel dan kolom sudah tersambung rapi.' },
        { ok: false, text: 'Polaritas LED SALAH: Katoda (-) menghadap sumber 5V, Anoda (+) menghadap GND.' },
        { ok: true, text: 'Bebas Short Circuit: Kaki LED berada di kolom berbeda (6 dan 9).' },
        { ok: true, text: 'Center Groove Aman: Tidak terputus parit tengah.' }
      ],
      fix: 'Perbaikan: Cabut LED lalu putar 180° — tancapkan kaki panjang Anoda (+) di E6 dan kaki pendek Katoda (-) di E9.'
    },
    short: {
      id: 'short',
      shortTitle: '3. Short Circuit',
      statusType: 'danger',
      statusLabel: 'BAHAYA · SHORT CIRCUIT (KORSLETING)',
      headline: 'Skenario 3: Short Circuit di Kolom Vertikal 5',
      summary:
        'Kedua kaki LED (Anoda di E5 dan Katoda di B5) ditancapkan pada NOMOR KOLOM VERTIKAL YANG SAMA (Kolom 5)! Karena A5–E5 disambung klip logam internal breadboard, arus langsung melintas lewat klip logam menuju GND di A5 tanpa melewati badan LED.',
      checks: [
        { ok: true, text: 'Jalur sampai ke GND ada, tetapi langsung memintas (bypass) LED.' },
        { ok: false, text: 'SHORT CIRCUIT TERDETEKSI: Anoda (E5) dan Katoda (B5) menempel di strip logam vertikal Kolom 5!' },
        { ok: false, text: 'Dampak: LED tidak akan pernah menyala, dan arus melaju langsung ke GND.' }
      ],
      fix: 'Perbaikan: Pindahkan kaki Katoda (-) LED ke kolom lain yang kosong (misal E8), lalu pindahkan pula ujung kabel GND ke A8!'
    },
    groove: {
      id: 'groove',
      shortTitle: '4. Terputus Parit Tengah',
      statusType: 'warning',
      statusLabel: 'GAGAL · OPEN CIRCUIT (TERPUTUS CENTER GROOVE)',
      headline: 'Skenario 4: Jalur Terputus di Center Groove',
      summary:
        'Ujung resistor berada di lubang C5 (area atas A–E), sedangkan kaki Anoda LED ditancapkan di F5 (area bawah F–J). Meski nomor kolomnya sama-sama 5, Center Groove (parit tengah) memutus total hubungan antara E5 dan F5!',
      checks: [
        { ok: false, text: 'Rangkaian Terbuka (Open Circuit): Ada celah isolator di antara E5 dan F5.' },
        { ok: true, text: 'Polaritas LED sudah benar (Anoda di F5, Katoda di F9 menuju GND).' },
        { ok: false, text: 'Center Groove memutus aliran arus sehingga LED tetap padam.' }
      ],
      fix: 'Perbaikan: Pindahkan kaki Anoda LED ke E5 (sisi atas yang sama dengan resistor C5), ATAU tambahkan kabel jumper kecil dari E5 ke F5!'
    }
  };

  function buildScenarioOverlaySvg(scenarioId, uid) {
    // Coordinates helper
    var x2 = bbColX(2);
    var x5 = bbColX(5);
    var x6 = bbColX(6);
    var x9 = bbColX(9);
    var x12 = bbColX(12);

    var yTm = bbRowY('tm');
    var yA = bbRowY('A');
    var yB = bbRowY('B');
    var yC = bbRowY('C');
    var yE = bbRowY('E');
    var yF = bbRowY('F');
    var yJ = bbRowY('J');
    var yBm = bbRowY('bm');

    function drawResistor(xStart, xEnd, y) {
      var mid = (xStart + xEnd) / 2;
      return (
        '<g class="bb-comp">' +
        '  <line x1="' + xStart + '" y1="' + y + '" x2="' + xEnd + '" y2="' + y + '" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" />' +
        '  <rect x="' + (mid - 26) + '" y="' + (y - 9) + '" width="52" height="18" rx="5" fill="#e6c38c" stroke="#855a24" stroke-width="1.5" />' +
        '  <rect x="' + (mid - 16) + '" y="' + (y - 9) + '" width="5" height="18" fill="#dc2626" />' +
        '  <rect x="' + (mid - 6) + '" y="' + (y - 9) + '" width="5" height="18" fill="#dc2626" />' +
        '  <rect x="' + (mid + 4) + '" y="' + (y - 9) + '" width="5" height="18" fill="#78350f" />' +
        '  <rect x="' + (mid + 14) + '" y="' + (y - 9) + '" width="4" height="18" fill="#eab308" />' +
        '  <circle cx="' + xStart + '" cy="' + y + '" r="4.5" fill="#475569" />' +
        '  <circle cx="' + xEnd + '" cy="' + y + '" r="4.5" fill="#475569" />' +
        '  <text x="' + mid + '" y="' + (y - 14) + '" text-anchor="middle" class="bb-comp-tag">R 220Ω</text>' +
        '</g>'
      );
    }

    function drawLed(xAnode, yAnode, xCathode, yCathode, isLit, isReversed, placeBelow) {
      var mx = (xAnode + xCathode) / 2;
      var my = placeBelow ? Math.max(yAnode, yCathode) + 28 : Math.min(yAnode, yCathode) - 22;
      var legTargetY = placeBelow ? my - 10 : my + 10;
      var polOffsetY = placeBelow ? -10 : 16;
      var glow = isLit
        ? '<circle cx="' + mx + '" cy="' + my + '" r="28" fill="url(#' + uid + '-led-glow)" class="bb-led-glow" />'
        : '';
      var bodyFill = isLit ? '#22c55e' : '#94a3b8';
      var bodyStroke = isLit ? '#15803d' : '#475569';
      return (
        '<g class="bb-comp">' +
        '  <path d="M ' + xAnode + ' ' + yAnode + ' L ' + (mx - 6) + ' ' + legTargetY + '" stroke="#d97706" stroke-width="3.2" fill="none" stroke-linecap="round" />' +
        '  <path d="M ' + xCathode + ' ' + yCathode + ' L ' + (mx + 6) + ' ' + legTargetY + '" stroke="#64748b" stroke-width="3.2" fill="none" stroke-linecap="round" />' +
        '  <circle cx="' + xAnode + '" cy="' + yAnode + '" r="4.5" fill="#d97706" />' +
        '  <circle cx="' + xCathode + '" cy="' + yCathode + '" r="4.5" fill="#475569" />' +
        glow +
        '  <circle cx="' + mx + '" cy="' + my + '" r="13" fill="' + bodyFill + '" stroke="' + bodyStroke + '" stroke-width="2" />' +
        '  <circle cx="' + (mx - 4) + '" cy="' + (my - 4) + '" r="3.5" fill="#ffffff" opacity="0.65" />' +
        '  <text x="' + xAnode + '" y="' + (yAnode + polOffsetY) + '" text-anchor="middle" class="bb-pol-plus">+ Anoda</text>' +
        '  <text x="' + xCathode + '" y="' + (yCathode + polOffsetY) + '" text-anchor="middle" class="bb-pol-minus">- Katoda</text>' +
        (isReversed
          ? '<text x="' + mx + '" y="' + (my - 18) + '" text-anchor="middle" class="bb-alert-text">✕ TERBALIK</text>'
          : '') +
        '</g>'
      );
    }

    if (scenarioId === 'valid') {
      return (
        '<g class="bb-overlay">' +
        '  <!-- Active Internal Vertical Strips -->' +
        '  <rect x="' + (x2 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-ok" />' +
        '  <rect x="' + (x6 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-ok" />' +
        '  <rect x="' + (x9 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-ok" />' +
        '  <!-- Wire Pin 8 -> A2 -->' +
        '  <rect x="6" y="72" width="52" height="24" rx="5" fill="#0f766e" />' +
        '  <text x="32" y="88" text-anchor="middle" class="bb-src-tag">PIN 8</text>' +
        '  <path d="M 58 84 L ' + x2 + ' ' + yA + '" class="bb-wire-red" />' +
        '  <!-- Wire A9 -> GND Rail -->' +
        '  <path d="M ' + x9 + ' ' + yA + ' Q ' + (x9 + 18) + ' 66 ' + x12 + ' ' + yTm + '" class="bb-wire-gnd" />' +
        '  <rect x="' + (x12 + 12) + '" y="' + (yTm - 11) + '" width="50" height="22" rx="5" fill="#1e293b" />' +
        '  <text x="' + (x12 + 37) + '" y="' + (yTm + 4) + '" text-anchor="middle" class="bb-src-tag">GND</text>' +
        '  <!-- Animated Current Flow Path -->' +
        '  <path d="M 58 84 L ' + x2 + ' ' + yA + ' L ' + x2 + ' ' + yC + ' L ' + x6 + ' ' + yC + ' L ' + x6 + ' ' + yE + ' L ' + x9 + ' ' + yE + ' L ' + x9 + ' ' + yA + ' Q ' + (x9 + 18) + ' 66 ' + x12 + ' ' + yTm + '" class="bb-current-flow" />' +
        drawResistor(x2, x6, yC) +
        drawLed(x6, yE, x9, yE, true, false) +
        '</g>'
      );
    }

    if (scenarioId === 'reversed') {
      return (
        '<g class="bb-overlay">' +
        '  <rect x="' + (x2 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-warn" />' +
        '  <rect x="' + (x6 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-warn" />' +
        '  <rect x="' + (x9 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-warn" />' +
        '  <rect x="6" y="72" width="52" height="24" rx="5" fill="#0f766e" />' +
        '  <text x="32" y="88" text-anchor="middle" class="bb-src-tag">PIN 8</text>' +
        '  <path d="M 58 84 L ' + x2 + ' ' + yA + '" class="bb-wire-red" />' +
        '  <path d="M ' + x9 + ' ' + yA + ' Q ' + (x9 + 18) + ' 66 ' + x12 + ' ' + yTm + '" class="bb-wire-gnd" />' +
        '  <rect x="' + (x12 + 12) + '" y="' + (yTm - 11) + '" width="50" height="22" rx="5" fill="#1e293b" />' +
        '  <text x="' + (x12 + 37) + '" y="' + (yTm + 4) + '" text-anchor="middle" class="bb-src-tag">GND</text>' +
        drawResistor(x2, x6, yC) +
        // Reversed: Cathode at x6, Anode at x9!
        drawLed(x9, yE, x6, yE, false, true) +
        '</g>'
      );
    }

    if (scenarioId === 'short') {
      return (
        '<g class="bb-overlay">' +
        '  <rect x="' + (x2 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-warn" />' +
        '  <!-- Shorted Column 5! -->' +
        '  <rect x="' + (x5 - 11) + '" y="' + (yA - 10) + '" width="22" height="' + (yE - yA + 20) + '" rx="7" class="bb-strip-danger" />' +
        '  <rect x="6" y="72" width="52" height="24" rx="5" fill="#0f766e" />' +
        '  <text x="32" y="88" text-anchor="middle" class="bb-src-tag">PIN 8</text>' +
        '  <path d="M 58 84 L ' + x2 + ' ' + yA + '" class="bb-wire-red" />' +
        '  <path d="M ' + x5 + ' ' + yA + ' Q ' + (x5 + 32) + ' 62 ' + x9 + ' ' + yTm + '" class="bb-wire-gnd" />' +
        '  <rect x="' + (x9 + 12) + '" y="' + (yTm - 11) + '" width="50" height="22" rx="5" fill="#1e293b" />' +
        '  <text x="' + (x9 + 37) + '" y="' + (yTm + 4) + '" text-anchor="middle" class="bb-src-tag">GND</text>' +
        drawResistor(x2, x5, yC) +
        // LED Anode at E5, Cathode at B5 (same vertical column!)
        '  <g class="bb-comp">' +
        '    <path d="M ' + x5 + ' ' + yE + ' Q ' + (x5 + 42) + ' ' + (yE - 4) + ' ' + (x5 + 56) + ' ' + ((yB + yE) / 2 + 5) + '" stroke="#d97706" stroke-width="3" fill="none" />' +
        '    <path d="M ' + x5 + ' ' + yB + ' Q ' + (x5 + 42) + ' ' + (yB + 4) + ' ' + (x5 + 56) + ' ' + ((yB + yE) / 2 - 5) + '" stroke="#64748b" stroke-width="3" fill="none" />' +
        '    <circle cx="' + x5 + '" cy="' + yE + '" r="4.5" fill="#d97706" />' +
        '    <circle cx="' + x5 + '" cy="' + yB + '" r="4.5" fill="#475569" />' +
        '    <circle cx="' + (x5 + 66) + '" cy="' + ((yB + yE) / 2) + '" r="13" fill="#94a3b8" stroke="#475569" stroke-width="2" />' +
        '    <text x="' + (x5 + 94) + '" y="' + (yB + 6) + '" class="bb-pol-minus">Katoda di B5</text>' +
        '    <text x="' + (x5 + 94) + '" y="' + (yE + 4) + '" class="bb-pol-plus">Anoda di E5</text>' +
        '    <rect x="' + (x5 + 88) + '" y="' + ((yB + yE) / 2 - 12) + '" width="154" height="24" rx="5" fill="#dc2626" />' +
        '    <text x="' + (x5 + 165) + '" y="' + ((yB + yE) / 2 + 4) + '" text-anchor="middle" class="bb-src-tag">! SHORT DI KOLOM 5</text>' +
        '  </g>' +
        '</g>'
      );
    }

    // Scenario 4: Open Circuit at Center Groove
    return (
      '<g class="bb-overlay">' +
      '  <rect x="' + (x2 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-warn" />' +
      '  <rect x="' + (x5 - 8) + '" y="' + (yA - 8) + '" width="16" height="' + (yE - yA + 16) + '" rx="6" class="bb-strip-warn" />' +
      '  <rect x="' + (x5 - 8) + '" y="' + (yF - 8) + '" width="16" height="' + (yJ - yF + 16) + '" rx="6" class="bb-strip-muted" />' +
      '  <rect x="' + (x9 - 8) + '" y="' + (yF - 8) + '" width="16" height="' + (yJ - yF + 16) + '" rx="6" class="bb-strip-muted" />' +
      '  <rect x="6" y="72" width="52" height="24" rx="5" fill="#0f766e" />' +
      '  <text x="32" y="88" text-anchor="middle" class="bb-src-tag">PIN 8</text>' +
      '  <path d="M 58 84 L ' + x2 + ' ' + yA + '" class="bb-wire-red" />' +
      '  <path d="M ' + x9 + ' ' + yJ + ' Q ' + (x9 + 18) + ' 322 ' + x12 + ' ' + yBm + '" class="bb-wire-gnd" />' +
      '  <rect x="' + (x12 + 12) + '" y="' + (yBm - 11) + '" width="50" height="22" rx="5" fill="#1e293b" />' +
      '  <text x="' + (x12 + 37) + '" y="' + (yBm + 4) + '" text-anchor="middle" class="bb-src-tag">GND</text>' +
      drawResistor(x2, x5, yC) +
      drawLed(x5, yF, x9, yF, false, false, true) +
      '  <!-- Break Indicator at Center Groove between E5 and F5 -->' +
      '  <line x1="' + (x5 - 14) + '" y1="194" x2="' + (x5 + 14) + '" y2="194" stroke="#dc2626" stroke-width="4" />' +
      '  <rect x="' + (x5 + 22) + '" y="182" width="194" height="24" rx="5" fill="#b45309" />' +
      '  <text x="' + (x5 + 119) + '" y="198" text-anchor="middle" class="bb-src-tag">✕ TERPUTUS DI PARIT (E5 ≠ F5)</text>' +
      '</g>'
    );
  }

  function mountBreadboardSim(containerEl) {
    var uid = nextUid('bb');
    var mode = 'explore'; // 'explore' | 'scenarios'
    var selectedHole = { row: 'C', col: 5 };
    var activeScenario = 'valid';

    // Build grid of holes + labels
    var colLabelsSvg = '';
    for (var c = 1; c <= BB_COLS; c += 1) {
      var cx = bbColX(c);
      colLabelsSvg +=
        '<text x="' + cx + '" y="76" text-anchor="middle" class="bb-coord">' + c + '</text>' +
        '<text x="' + cx + '" y="317" text-anchor="middle" class="bb-coord">' + c + '</text>';
    }

    var rowLabelsSvg = '';
    var holesSvg = '';
    for (var r = 0; r < BB_ROW_DEFS.length; r += 1) {
      var rdef = BB_ROW_DEFS[r];
      var lblClass = 'bb-coord';
      if (rdef.key === 'tp' || rdef.key === 'bp') lblClass = 'bb-rail-plus-txt';
      if (rdef.key === 'tm' || rdef.key === 'bm') lblClass = 'bb-rail-minus-txt';
      rowLabelsSvg +=
        '<text x="48" y="' + (rdef.y + 4) + '" text-anchor="middle" class="' + lblClass + '">' + rdef.label + '</text>' +
        '<text x="684" y="' + (rdef.y + 4) + '" text-anchor="middle" class="' + lblClass + '">' + rdef.label + '</text>';

      for (var col = 1; col <= BB_COLS; col += 1) {
        var hx = bbColX(col);
        var grp = bbGroupFor(rdef.key, col);
        var coordName =
          rdef.type === 'rail'
            ? (rdef.key === 'tp' ? 'Rel + Atas' : rdef.key === 'tm' ? 'Rel - Atas' : rdef.key === 'bp' ? 'Rel + Bawah' : 'Rel - Bawah') +
              ' #' + col
            : rdef.label + col;

        holesSvg +=
          '<g class="bb-hole-hit" data-row="' +
          rdef.key +
          '" data-col="' +
          col +
          '" data-group="' +
          grp +
          '" tabindex="0" role="button" aria-label="Lubang breadboard ' +
          coordName +
          '">' +
          '<rect class="bb-hole-box" x="' +
          (hx - 6.5) +
          '" y="' +
          (rdef.y - 6.5) +
          '" width="13" height="13" rx="2.5" />' +
          '<rect class="bb-hole-inner" x="' +
          (hx - 3.5) +
          '" y="' +
          (rdef.y - 3.5) +
          '" width="7" height="7" rx="1" />' +
          '</g>';
      }
    }

    containerEl.innerHTML =
      '<div class="lab-card" data-lab="breadboard-sim">' +
      '  <div class="lab-header">' +
      '    <div class="lab-header-text">' +
      '      <span class="lab-badge">LAB 02 · BREADBOARD & RANGKAIAN</span>' +
      '      <h3 class="lab-title">Simulator Jalur Breadboard &amp; Cek Rangkaian</h3>' +
      '      <p class="lab-subtitle">Arahkan kursor atau klik lubang breadboard untuk melihat arah klip logam internal (P-H / T-V), lalu uji 4 skenario kesalahan rangkaian.</p>' +
      '    </div>' +
      '    <div class="lab-tabs" role="tablist">' +
      '      <button type="button" class="lab-tab is-active" role="tab" aria-selected="true" data-mode="explore">Mode 1: Cek Jalur Internal</button>' +
      '      <button type="button" class="lab-tab" role="tab" aria-selected="false" data-mode="scenarios">Mode 2: Uji 4 Kasus Rangkaian</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="bb-controls-bar" data-role="controls"></div>' +
      '  <div class="lab-split lab-split-bb">' +
      '    <div class="lab-stage">' +
      '      <svg class="bb-svg" viewBox="0 0 720 384" role="img" aria-label="Simulator interaktif breadboard">' +
      '        <defs>' +
      '          <radialGradient id="' + uid + '-led-glow" cx="50%" cy="50%" r="50%">' +
      '            <stop offset="0%" stop-color="#4ade80" stop-opacity="0.95" />' +
      '            <stop offset="55%" stop-color="#22c55e" stop-opacity="0.4" />' +
      '            <stop offset="100%" stop-color="#22c55e" stop-opacity="0" />' +
      '          </radialGradient>' +
      '        </defs>' +
      '        <!-- Breadboard Plastic Body -->' +
      '        <rect x="28" y="10" width="676" height="364" rx="14" class="bb-body" />' +
      '        <!-- Power Rail Guide Lines -->' +
      '        <line x1="66" y1="22" x2="664" y2="22" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />' +
      '        <line x1="66" y1="68" x2="664" y2="68" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />' +
      '        <line x1="66" y1="320" x2="664" y2="320" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />' +
      '        <line x1="66" y1="366" x2="664" y2="366" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" />' +
      '        <!-- Center Groove -->' +
      '        <rect x="34" y="185" width="664" height="18" rx="4" class="bb-groove" />' +
      '        <text x="366" y="197.5" text-anchor="middle" class="bb-groove-label">CENTER GROOVE — PARIT PEMISAH (A–E TERPUTUS DARI F–J)</text>' +
      '        <!-- Dynamic Internal Strip Highlight Layer -->' +
      '        <g data-role="strip-layer"></g>' +
      '        <!-- Labels & Holes -->' +
      colLabelsSvg +
      rowLabelsSvg +
      '        <g data-role="holes-layer">' + holesSvg + '</g>' +
      '        <!-- Scenario Overlay Layer -->' +
      '        <g data-role="scenario-layer"></g>' +
      '      </svg>' +
      '    </div>' +
      '    <aside class="lab-inspector" aria-live="polite" data-role="bb-panel"></aside>' +
      '  </div>' +
      '</div>';

    var root = containerEl.querySelector('.lab-card');
    var modeBtns = root.querySelectorAll('[data-mode]');
    var controlsEl = root.querySelector('[data-role="controls"]');
    var stripLayer = root.querySelector('[data-role="strip-layer"]');
    var scenarioLayer = root.querySelector('[data-role="scenario-layer"]');
    var panelEl = root.querySelector('[data-role="bb-panel"]');
    var holeNodes = root.querySelectorAll('.bb-hole-hit');

    function renderExploreState(rowKey, col) {
      selectedHole = { row: rowKey, col: col };
      var targetGroup = bbGroupFor(rowKey, col);

      for (var i = 0; i < holeNodes.length; i += 1) {
        var h = holeNodes[i];
        var sameGroup = h.getAttribute('data-group') === targetGroup;
        var isExact = h.getAttribute('data-row') === rowKey && Number(h.getAttribute('data-col')) === col;
        h.classList.toggle('is-connected', sameGroup);
        h.classList.toggle('is-picked', isExact);
      }

      // Draw glowing internal metal bus bar behind connected holes
      var xStart = bbColX(1) - 10;
      var xEnd = bbColX(BB_COLS) + 10;
      var cx = bbColX(col);

      var title = '';
      var direction = '';
      var explanation = '';
      var tip = '';

      if (targetGroup.indexOf('rail-') === 0) {
        var ry = bbRowY(rowKey);
        var isPlus = rowKey === 'tp' || rowKey === 'bp';
        var isTop = rowKey === 'tp' || rowKey === 'tm';
        stripLayer.innerHTML =
          '<rect x="' + xStart + '" y="' + (ry - 9) + '" width="' + (xEnd - xStart) + '" height="18" rx="6" class="bb-strip-active ' +
          (isPlus ? 'is-plus' : 'is-minus') + '" />';
        title = 'Power Rail (' + (isPlus ? '+ Merah' : '- Biru/GND') + ') ' + (isTop ? 'Atas' : 'Bawah');
        direction = 'HORIZONTAL (Memanjang ke Samping · 15 Lubang)';
        explanation =
          'Seluruh lubang pada garis ' +
          (isPlus ? 'merah (+)' : 'biru (-)') +
          ' ini tersambung secara HORIZONTAL dari kiri ke kanan. Namun rel ini TIDAK tersambung ke rel sebelahnya maupun ke area tengah (A–J).';
        tip = 'Ingat rumus P-H: Power Rail = Horizontal! Biasanya dipakai membagi jalur 5V (+) dan GND (-) ke seluruh rangkaian.';
      } else {
        var isTopSide = targetGroup.indexOf('top-col-') === 0;
        var y1 = isTopSide ? bbRowY('A') - 10 : bbRowY('F') - 10;
        var y2 = isTopSide ? bbRowY('E') + 10 : bbRowY('J') + 10;
        var otherSideLabel = isTopSide ? 'F' + col + '–J' + col : 'A' + col + '–E' + col;
        var thisSideLabel = isTopSide ? 'A' + col + '–E' + col : 'F' + col + '–J' + col;
        stripLayer.innerHTML =
          '<rect x="' + (cx - 10) + '" y="' + y1 + '" width="20" height="' + (y2 - y1) + '" rx="6" class="bb-strip-active is-term" />' +
          '<line x1="' + (cx - 14) + '" y1="194" x2="' + (cx + 14) + '" y2="194" stroke="#dc2626" stroke-width="3.5" />';
        title = 'Lubang ' + rowKey + col + ' → Terminal Strip Kolom ' + col + ' (' + thisSideLabel + ')';
        direction = 'VERTIKAL (5 Lubang Satu Kolom · Putus di Center Groove)';
        explanation =
          'Kelima lubang ' +
          thisSideLabel +
          ' terhubung secara VERTIKAL oleh satu klip logam internal. Jalur BERHENTI di Center Groove (tidak nyambung ke ' +
          otherSideLabel +
          ') dan tidak nyambung ke kolom ' +
          (col > 1 ? col - 1 : col + 1) +
          '.';
        tip = 'Ingat rumus T-V: Terminal Tengah = Vertikal 5 lubang! Jangan menancapkan kedua kaki LED di kolom ' + col + ' yang sama karena akan terjadi short circuit.';
      }

      panelEl.innerHTML =
        '<div class="insp-top">' +
        '  <span class="insp-cat">MODE EKSPLORASI JALUR INTERNAL</span>' +
        '  <h4 class="insp-name">' + escapeHtml(title) + '</h4>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Arah Sambungan Internal</div>' +
        '  <div class="insp-spec">' + escapeHtml(direction) + '</div>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Mengapa Lubang Menyala Ini Terhubung?</div>' +
        '  <p class="insp-text">' + escapeHtml(explanation) + '</p>' +
        '</div>' +
        '<div class="insp-exam-tip">' +
        '  <strong>Trik Cepat P-H / T-V:</strong> ' + escapeHtml(tip) +
        '</div>';
    }

    function renderScenarioState(scenId) {
      activeScenario = scenId;
      var sc = BB_SCENARIOS[scenId] || BB_SCENARIOS.valid;

      // Clear explore highlights
      stripLayer.innerHTML = '';
      for (var i = 0; i < holeNodes.length; i += 1) {
        holeNodes[i].classList.remove('is-connected', 'is-picked');
      }

      scenarioLayer.innerHTML = buildScenarioOverlaySvg(sc.id, uid);

      var checksHtml = '';
      for (var k = 0; k < sc.checks.length; k += 1) {
        var ch = sc.checks[k];
        checksHtml +=
          '<li class="bb-check-item ' + (ch.ok ? 'is-ok' : 'is-fail') + '">' +
          '<span class="bb-check-icon" aria-hidden="true">' + (ch.ok ? '✓' : '✕') + '</span>' +
          '<span>' + escapeHtml(ch.text) + '</span>' +
          '</li>';
      }

      panelEl.innerHTML =
        '<div class="insp-top">' +
        '  <span class="lab-status-pill is-' + sc.statusType + '">' + escapeHtml(sc.statusLabel) + '</span>' +
        '  <h4 class="insp-name">' + escapeHtml(sc.headline) + '</h4>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <p class="insp-text">' + escapeHtml(sc.summary) + '</p>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Hasil Pemeriksaan 4 Langkah</div>' +
        '  <ul class="bb-check-list">' + checksHtml + '</ul>' +
        '</div>' +
        '<div class="insp-exam-tip">' +
        '  <strong>Solusi / Catatan:</strong> ' + escapeHtml(sc.fix) +
        '</div>';

      // Update active button state
      var scBtns = controlsEl.querySelectorAll('[data-scenario]');
      for (var b = 0; b < scBtns.length; b += 1) {
        scBtns[b].classList.toggle('is-active', scBtns[b].getAttribute('data-scenario') === sc.id);
      }
    }

    function renderControlsBar() {
      if (mode === 'explore') {
        controlsEl.innerHTML =
          '<span class="bb-ctrl-hint">Contoh cepat:</span>' +
          '<button type="button" class="lab-pill" data-jump="tp:5">Rel Daya (+) Horizontal</button>' +
          '<button type="button" class="lab-pill" data-jump="tm:5">Rel GND (-) Horizontal</button>' +
          '<button type="button" class="lab-pill" data-jump="C:5">Terminal A5–E5 (Vertikal)</button>' +
          '<button type="button" class="lab-pill" data-jump="H:5">Terminal F5–J5 (Seberang Parit)</button>';

        var jumpBtns = controlsEl.querySelectorAll('[data-jump]');
        for (var j = 0; j < jumpBtns.length; j += 1) {
          (function (btn) {
            btn.addEventListener('click', function () {
              var parts = btn.getAttribute('data-jump').split(':');
              renderExploreState(parts[0], Number(parts[1]));
            });
          })(jumpBtns[j]);
        }
      } else {
        var keys = ['valid', 'reversed', 'short', 'groove'];
        var html = '<span class="bb-ctrl-hint">Pilih Skenario:</span>';
        for (var k = 0; k < keys.length; k += 1) {
          var sc = BB_SCENARIOS[keys[k]];
          html +=
            '<button type="button" class="lab-pill ' +
            (sc.id === activeScenario ? 'is-active' : '') +
            '" data-scenario="' + sc.id + '">' +
            escapeHtml(sc.shortTitle) +
            '</button>';
        }
        controlsEl.innerHTML = html;

        var scBtns = controlsEl.querySelectorAll('[data-scenario]');
        for (var s = 0; s < scBtns.length; s += 1) {
          (function (btn) {
            btn.addEventListener('click', function () {
              renderScenarioState(btn.getAttribute('data-scenario'));
            });
          })(scBtns[s]);
        }
      }
    }

    function setMode(nextMode) {
      mode = nextMode;
      root.setAttribute('data-bb-mode', mode);
      for (var m = 0; m < modeBtns.length; m += 1) {
        var isSel = modeBtns[m].getAttribute('data-mode') === mode;
        modeBtns[m].classList.toggle('is-active', isSel);
        modeBtns[m].setAttribute('aria-selected', isSel ? 'true' : 'false');
      }
      renderControlsBar();
      if (mode === 'explore') {
        scenarioLayer.innerHTML = '';
        renderExploreState(selectedHole.row, selectedHole.col);
      } else {
        renderScenarioState(activeScenario);
      }
    }

    for (var mb = 0; mb < modeBtns.length; mb += 1) {
      (function (btn) {
        btn.addEventListener('click', function () {
          setMode(btn.getAttribute('data-mode'));
        });
      })(modeBtns[mb]);
    }

    for (var hn = 0; hn < holeNodes.length; hn += 1) {
      (function (el) {
        function activate() {
          if (mode !== 'explore') return;
          renderExploreState(el.getAttribute('data-row'), Number(el.getAttribute('data-col')));
        }
        el.addEventListener('mouseenter', activate);
        el.addEventListener('click', activate);
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      })(holeNodes[hn]);
    }

    setMode('explore');
  }

  /* ========================================================================
   * LAB 3: ARDUINO LED LOGIC SIMULATOR ('led-logic-sim')
   * Active High vs Active Low + Auto Blink Stepper
   * ====================================================================== */
  var BLINK_CODE_LINES = [
    { num: 1, text: 'const int ledPin = 8;' },
    { num: 2, text: '' },
    { num: 3, text: 'void setup() {' },
    { num: 4, text: '  pinMode(ledPin, OUTPUT);' },
    { num: 5, text: '}' },
    { num: 6, text: '' },
    { num: 7, text: 'void loop() {' },
    { num: 8, text: '  digitalWrite(ledPin, HIGH);' },
    { num: 9, text: '  delay(1000);' },
    { num: 10, text: '  digitalWrite(ledPin, LOW);' },
    { num: 11, text: '  delay(1000);' },
    { num: 12, text: '}' }
  ];

  var BLINK_STEPS = [
    {
      line: 4,
      phase: 'setup()',
      pinState: 'LOW',
      label: 'Inisialisasi Pin 8 sebagai OUTPUT (1 kali saat start)'
    },
    {
      line: 8,
      phase: 'loop()',
      pinState: 'HIGH',
      label: 'digitalWrite(8, HIGH) → Pin 8 mengeluarkan tegangan 5V'
    },
    {
      line: 9,
      phase: 'loop()',
      pinState: 'HIGH',
      label: 'delay(1000) → Tahan status Pin 8 = HIGH selama 1 detik'
    },
    {
      line: 10,
      phase: 'loop()',
      pinState: 'LOW',
      label: 'digitalWrite(8, LOW) → Pin 8 mengeluarkan tegangan 0V'
    },
    {
      line: 11,
      phase: 'loop()',
      pinState: 'LOW',
      label: 'delay(1000) → Tahan status Pin 8 = LOW selama 1 detik, lalu ulang loop()'
    }
  ];

  function mountLedLogicSim(containerEl) {
    var uid = nextUid('led');
    var wiringMode = 'active-high'; // 'active-high' | 'active-low'
    var pinState = 'HIGH'; // 'HIGH' | 'LOW'
    var stepIndex = 1; // Starts at line 8 (HIGH)
    var loopCount = 1;
    var timerId = null;

    var codeHtml = '';
    for (var i = 0; i < BLINK_CODE_LINES.length; i += 1) {
      var ln = BLINK_CODE_LINES[i];
      codeHtml +=
        '<div class="sim-code-line" data-line="' + ln.num + '">' +
        '  <span class="sim-ln">' + ln.num + '</span>' +
        '  <span class="sim-code-txt">' + (ln.text ? escapeHtml(ln.text) : '&nbsp;') + '</span>' +
        '</div>';
    }

    containerEl.innerHTML =
      '<div class="lab-card" data-lab="led-logic-sim">' +
      '  <div class="lab-header">' +
      '    <div class="lab-header-text">' +
      '      <span class="lab-badge">LAB 03 · LOGIKA PIN DIGITAL &amp; SKETCH</span>' +
      '      <h3 class="lab-title">Simulator Logika LED Arduino (Active High vs Active Low)</h3>' +
      '      <p class="lab-subtitle">Ubah jenis rangkaian LED dan jalankan perintah HIGH/LOW atau Auto Blink step-by-step untuk melihat bagaimana beda potensial (ΔV) menentukan LED menyala atau padam.</p>' +
      '    </div>' +
      '    <div class="lab-tabs" role="tablist" aria-label="Pilih mode rangkaian LED">' +
      '      <button type="button" class="lab-tab is-active" role="tab" aria-selected="true" data-wiring="active-high">Active High (Anoda → Pin 8)</button>' +
      '      <button type="button" class="lab-tab" role="tab" aria-selected="false" data-wiring="active-low">Active Low (Katoda → Pin 8)</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="led-controls-bar">' +
      '    <div class="led-ctrl-group">' +
      '      <span class="bb-ctrl-hint">Kontrol Manual:</span>' +
      '      <button type="button" class="lab-btn lab-btn-primary" data-cmd="HIGH">digitalWrite(8, HIGH) · 5V</button>' +
      '      <button type="button" class="lab-btn" data-cmd="LOW">digitalWrite(8, LOW) · 0V</button>' +
      '    </div>' +
      '    <div class="led-ctrl-group">' +
      '      <span class="bb-ctrl-hint">Blink Stepper:</span>' +
      '      <button type="button" class="lab-btn lab-btn-amber" data-stepper="play">Play Blink</button>' +
      '      <button type="button" class="lab-btn" data-stepper="next">Next Step</button>' +
      '      <button type="button" class="lab-btn" data-stepper="reset">Reset</button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="lab-split lab-split-led">' +
      '    <div class="lab-stage">' +
      '      <div data-role="schematic-wrap"></div>' +
      '      <div class="led-telemetry" data-role="telemetry"></div>' +
      '    </div>' +
      '    <div class="led-code-panel">' +
      '      <div class="led-code-head">' +
      '        <span class="led-file-name">blink_led_pin8.ino</span>' +
      '        <span class="led-phase-badge" data-role="phase-badge">void loop() · Putaran #1</span>' +
      '      </div>' +
      '      <div class="sim-code-box" data-role="code-box">' + codeHtml + '</div>' +
      '      <div class="led-narration" aria-live="polite" data-role="narration"></div>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var root = containerEl.querySelector('.lab-card');
    var wiringBtns = root.querySelectorAll('[data-wiring]');
    var cmdHighBtn = root.querySelector('[data-cmd="HIGH"]');
    var cmdLowBtn = root.querySelector('[data-cmd="LOW"]');
    var playBtn = root.querySelector('[data-stepper="play"]');
    var nextBtn = root.querySelector('[data-stepper="next"]');
    var resetBtn = root.querySelector('[data-stepper="reset"]');
    var schematicWrap = root.querySelector('[data-role="schematic-wrap"]');
    var telemetryEl = root.querySelector('[data-role="telemetry"]');
    var phaseBadge = root.querySelector('[data-role="phase-badge"]');
    var codeLines = root.querySelectorAll('.sim-code-line');
    var narrationEl = root.querySelector('[data-role="narration"]');

    function stopAuto() {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
      playBtn.textContent = 'Play Blink';
      playBtn.classList.remove('is-active');
    }

    function render() {
      var isHigh = pinState === 'HIGH';
      var pinV = isHigh ? 5 : 0;
      var anodeV = wiringMode === 'active-high' ? pinV : 5;
      var cathodeV = wiringMode === 'active-high' ? 0 : pinV;
      var deltaV = anodeV - cathodeV;
      var isLedOn = deltaV > 0;

      // Update button states
      for (var w = 0; w < wiringBtns.length; w += 1) {
        var active = wiringBtns[w].getAttribute('data-wiring') === wiringMode;
        wiringBtns[w].classList.toggle('is-active', active);
        wiringBtns[w].setAttribute('aria-selected', active ? 'true' : 'false');
      }
      cmdHighBtn.classList.toggle('is-active', isHigh);
      cmdLowBtn.classList.toggle('is-active', !isHigh);

      // Update active code line highlight
      var currentStep = BLINK_STEPS[stepIndex] || BLINK_STEPS[1];
      for (var c = 0; c < codeLines.length; c += 1) {
        var lnNum = Number(codeLines[c].getAttribute('data-line'));
        codeLines[c].classList.toggle('is-active-line', lnNum === currentStep.line);
      }

      phaseBadge.textContent =
        currentStep.phase === 'setup()'
          ? 'void setup() · Dijalankan 1x'
          : 'void loop() · Putaran #' + loopCount;

      // Build dynamic schematic SVG
      var activeWireClass = isLedOn ? 'led-wire-flow' : 'led-wire-idle';
      var wirePath =
        wiringMode === 'active-high'
          ? 'M 142 150 H 192 M 262 150 H 296 V 104 H 348 V 116 M 348 184 V 230 H 142'
          : 'M 142 74 H 192 M 262 74 H 348 V 116 M 348 184 V 230 H 240 V 150 H 142';

      var flowLoopPath =
        wiringMode === 'active-high'
          ? 'M 142 150 H 296 V 104 H 348 V 230 H 142'
          : 'M 142 74 H 348 V 230 H 240 V 150 H 142';

      var resistorY = wiringMode === 'active-high' ? 150 : 74;

      schematicWrap.innerHTML =
        '<svg class="led-svg" viewBox="0 0 460 280" role="img" aria-label="Skema rangkaian LED Arduino ' +
        (wiringMode === 'active-high' ? 'Active High' : 'Active Low') +
        '">' +
        '  <defs>' +
        '    <radialGradient id="' + uid + '-glow" cx="50%" cy="50%" r="50%">' +
        '      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.95" />' +
        '      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.35" />' +
        '      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />' +
        '    </radialGradient>' +
        '  </defs>' +
        '  <!-- Arduino Mini Block -->' +
        '  <rect x="20" y="34" width="122" height="222" rx="10" fill="#0b6b64" stroke="#064e49" stroke-width="2" />' +
        '  <text x="81" y="56" text-anchor="middle" class="led-board-title">ARDUINO UNO</text>' +
        '  <!-- Terminal 5V -->' +
        '  <rect x="34" y="62" width="108" height="24" rx="4" fill="' +
        (wiringMode === 'active-low' ? '#b91c1c' : '#134e4a') +
        '" />' +
        '  <text x="88" y="78" text-anchor="middle" class="led-term-txt">5V (Sumber)</text>' +
        '  <circle cx="142" cy="74" r="5" fill="#f87171" />' +
        '  <!-- Terminal Pin 8 -->' +
        '  <rect x="34" y="136" width="108" height="28" rx="4" fill="' +
        (isHigh ? '#d97706' : '#1e293b') +
        '" stroke="#fde68a" stroke-width="1.5" />' +
        '  <text x="88" y="154" text-anchor="middle" class="led-term-txt">Pin 8: ' + pinState + ' (' + pinV + 'V)</text>' +
        '  <circle cx="142" cy="150" r="5.5" fill="' + (isHigh ? '#fbbf24' : '#94a3b8') + '" />' +
        '  <!-- Terminal GND -->' +
        '  <rect x="34" y="218" width="108" height="24" rx="4" fill="' +
        (wiringMode === 'active-high' ? '#0f172a' : '#134e4a') +
        '" />' +
        '  <text x="88" y="234" text-anchor="middle" class="led-term-txt">GND (0V)</text>' +
        '  <circle cx="142" cy="230" r="5" fill="#94a3b8" />' +
        '  <!-- Base Wires -->' +
        '  <path d="' + wirePath + '" class="led-wire-base" />' +
        '  <!-- Animated Current Flow -->' +
        (isLedOn ? '<path d="' + flowLoopPath + '" class="' + activeWireClass + '" />' : '') +
        '  <!-- Resistor 220 Ohm -->' +
        '  <g>' +
        '    <rect x="192" y="' + (resistorY - 11) + '" width="70" height="22" rx="6" fill="#e6c38c" stroke="#855a24" stroke-width="1.6" />' +
        '    <rect x="206" y="' + (resistorY - 11) + '" width="6" height="22" fill="#dc2626" />' +
        '    <rect x="218" y="' + (resistorY - 11) + '" width="6" height="22" fill="#dc2626" />' +
        '    <rect x="230" y="' + (resistorY - 11) + '" width="6" height="22" fill="#78350f" />' +
        '    <rect x="244" y="' + (resistorY - 11) + '" width="5" height="22" fill="#eab308" />' +
        '    <text x="227" y="' + (resistorY - 17) + '" text-anchor="middle" class="led-label-muted">Resistor 220Ω</text>' +
        '  </g>' +
        '  <!-- LED Assembly -->' +
        '  <g transform="translate(348, 150)">' +
        (isLedOn ? '<circle cx="0" cy="0" r="46" fill="url(#' + uid + '-glow)" class="led-bulb-glow" />' : '') +
        '    <line x1="0" y1="-34" x2="0" y2="-16" stroke="#d97706" stroke-width="3.5" />' +
        '    <line x1="0" y1="16" x2="0" y2="34" stroke="#64748b" stroke-width="3.5" />' +
        '    <!-- LED Bulb -->' +
        '    <circle cx="0" cy="0" r="22" fill="' + (isLedOn ? '#fbbf24' : '#cbd5e1') + '" stroke="' + (isLedOn ? '#b45309' : '#64748b') + '" stroke-width="2.5" />' +
        '    <!-- Diode Triangle Inside -->' +
        '    <polygon points="-9,-9 9,-9 0,6" fill="' + (isLedOn ? '#fffbeb' : '#64748b') + '" />' +
        '    <line x1="-9" y1="7" x2="9" y2="7" stroke="' + (isLedOn ? '#fffbeb' : '#475569') + '" stroke-width="2.5" />' +
        '    <!-- Pin Labels -->' +
        '    <text x="32" y="-22" class="led-pol-plus">+ Anoda (' + anodeV + 'V)</text>' +
        '    <text x="32" y="28" class="led-pol-minus">- Katoda (' + cathodeV + 'V)</text>' +
        '    <text x="0" y="54" text-anchor="middle" class="' + (isLedOn ? 'led-state-on' : 'led-state-off') + '">' +
        (isLedOn ? '● LED NYALA' : '○ LED PADAM') +
        '    </text>' +
        '  </g>' +
        '  <!-- Mode Annotation -->' +
        '  <text x="296" y="266" text-anchor="middle" class="led-label-muted">' +
        (wiringMode === 'active-high'
          ? 'Konfigurasi Active High: Pin 8 (Sourcing) → LED → GND'
          : 'Konfigurasi Active Low: 5V → LED → Pin 8 (Sinking)') +
        '  </text>' +
        '</svg>';

      // Telemetry cards
      telemetryEl.innerHTML =
        '<div class="led-stat">' +
        '  <span class="led-stat-k">Tegangan Pin 8</span>' +
        '  <strong class="led-stat-v">' + pinState + ' (' + pinV + 'V)</strong>' +
        '</div>' +
        '<div class="led-stat">' +
        '  <span class="led-stat-k">Beda Potensial (ΔV)</span>' +
        '  <strong class="led-stat-v ' + (isLedOn ? 'is-on' : 'is-off') + '">' +
        anodeV + 'V − ' + cathodeV + 'V = ' + deltaV + 'V' +
        '  </strong>' +
        '</div>' +
        '<div class="led-stat">' +
        '  <span class="led-stat-k">Aliran Arus &amp; LED</span>' +
        '  <strong class="led-stat-v ' + (isLedOn ? 'is-on' : 'is-off') + '">' +
        (isLedOn ? 'Arus Mengalir → NYALA' : 'Tidak Ada Arus → PADAM') +
        '  </strong>' +
        '</div>';

      // Narration
      var reasonText = '';
      if (wiringMode === 'active-high') {
        reasonText = isLedOn
          ? 'Karena Anoda (+) terhubung ke Pin 8 (5V) dan Katoda (-) ke GND (0V), muncul beda potensial ΔV = 5V sehingga arus mengalir dan LED MENYALA.'
          : 'Karena Pin 8 bernilai LOW (0V) dan Katoda (-) juga di GND (0V), beda potensial ΔV = 0V sehingga tidak ada arus dan LED PADAM.';
      } else {
        reasonText = isLedOn
          ? 'Karena Anoda (+) sudah terpasang ke 5V sedangkan Pin 8 bernilai LOW (0V), muncul beda potensial ΔV = 5V (arus mengalir dari 5V masuk ke Pin 8 / sinking) sehingga LED MENYALA!'
          : 'Meski Pin 8 bernilai HIGH (5V), kaki Anoda (+) juga berada di 5V! Karena 5V vs 5V (ΔV = 0V), tidak ada arus mengalir sehingga LED justru PADAM.';
      }

      narrationEl.innerHTML =
        '<div class="led-narr-step"><strong>Baris ' + currentStep.line + ':</strong> ' + escapeHtml(currentStep.label) + '</div>' +
        '<p class="led-narr-why">' + escapeHtml(reasonText) + '</p>' +
        '<div class="insp-exam-tip"><strong>Trik Cepat PSAS:</strong> Cek kaki LED yang masuk Pin! Anoda (+) ke Pin → <code>HIGH</code> nyala; Katoda (-) ke Pin → <code>LOW</code> nyala.</div>';
    }

    function advanceStep() {
      stepIndex += 1;
      if (stepIndex >= BLINK_STEPS.length) {
        stepIndex = 1; // Loop back to line 8 inside void loop(), never re-run setup()!
        loopCount += 1;
      }
      pinState = BLINK_STEPS[stepIndex].pinState;
      render();
    }

    for (var wb = 0; wb < wiringBtns.length; wb += 1) {
      (function (btn) {
        btn.addEventListener('click', function () {
          wiringMode = btn.getAttribute('data-wiring');
          render();
        });
      })(wiringBtns[wb]);
    }

    cmdHighBtn.addEventListener('click', function () {
      stopAuto();
      pinState = 'HIGH';
      stepIndex = 1;
      render();
    });

    cmdLowBtn.addEventListener('click', function () {
      stopAuto();
      pinState = 'LOW';
      stepIndex = 3;
      render();
    });

    playBtn.addEventListener('click', function () {
      if (timerId !== null) {
        stopAuto();
        return;
      }
      playBtn.textContent = 'Pause Blink';
      playBtn.classList.add('is-active');
      timerId = window.setInterval(function () {
        if (!containerEl.isConnected) {
          stopAuto();
          return;
        }
        advanceStep();
      }, 1150);
    });

    nextBtn.addEventListener('click', function () {
      stopAuto();
      advanceStep();
    });

    resetBtn.addEventListener('click', function () {
      stopAuto();
      stepIndex = 0;
      loopCount = 1;
      pinState = 'LOW';
      render();
    });

    render();
  }

  /* ========================================================================
   * LAB 4: IOT SMART IRRIGATION & SBC vs CONTROLLER SELECTOR ('iot-sbc-sim')
   * ====================================================================== */
  var SBC_CASES = [
    {
      id: 'face-ai',
      title: 'Kamera Absensi Deteksi Wajah (AI / OpenCV)',
      tags: ['Kamera', 'AI Lokal', 'OS Penuh'],
      recommendation: 'Single Board Computer (SBC)',
      boards: 'Raspberry Pi 4/5 atau NVIDIA Jetson Nano',
      type: 'sbc',
      reasons: [
        'Memproses citra kamera dan model kecerdasan buatan (Computer Vision) membutuhkan CPU multi-core, GPU, dan RAM berukuran GB.',
        'Memerlukan Sistem Operasi (Linux/Ubuntu) untuk menjalankan pustaka Python, OpenCV, dan penyimpanan database wajah.',
        'Mikrokontroler biasa tidak memiliki kapasitas RAM/komputasi memadai untuk inferensi deteksi wajah presisi.'
      ],
      examNote: 'Kata kunci "kamera AI", "deteksi wajah", atau "visi komputer" di soal PSAS → langsung pilih SBC!'
    },
    {
      id: 'soil-battery',
      title: 'Penyiram Tanaman Otomatis Hemat Baterai',
      tags: ['Sensor Analog', 'Hemat Daya', 'Real-time'],
      recommendation: 'Single Board Controller',
      boards: 'Arduino Uno / Arduino Nano / ESP32',
      type: 'controller',
      reasons: [
        'Tugas tunggal sederhana: membaca sensor kelembaban tanah lalu mengaktifkan relay pompa saat tanah kering.',
        'Konsumsi daya sangat kecil (miliwatt) sehingga mampu beroperasi berhari-hari menggunakan baterai atau panel surya mini.',
        'Memiliki pin ADC bawaan (seperti A0–A5) dan langsung bekerja instan tanpa menunggu proses booting OS.'
      ],
      examNote: 'Kata kunci "hemat baterai", "sensor sederhana", "pompa/relay", atau "biaya ekonomis" → pilih Single Board Controller!'
    },
    {
      id: 'hdmi-kiosk',
      title: 'Papan Informasi Sekolah Layar Monitor HDMI & Browser',
      tags: ['Monitor HDMI', 'Multitasking', 'GUI'],
      recommendation: 'Single Board Computer (SBC)',
      boards: 'Raspberry Pi 4 / Raspberry Pi 5',
      type: 'sbc',
      reasons: [
        'Memiliki port HDMI bawaan dan GPU untuk menampilkan antarmuka grafis penuh (browser web, video pengumuman, jadwal).',
        'Mampu menjalankan multitasking: memperbarui data dari jaringan sembari memutar tampilan layar tanpa putus.'
      ],
      examNote: 'Arduino/ESP32 tidak memiliki port HDMI untuk monitor desktop. Kebutuhan layar desktop → wajib SBC.'
    },
    {
      id: 'led-traffic',
      title: 'Kontrol 3 Lampu LED Simulasi Lalu Lintas Presisi',
      tags: ['Pin Digital', 'Real-time', 'Murah'],
      recommendation: 'Single Board Controller',
      boards: 'Arduino Uno atau Arduino Nano',
      type: 'controller',
      reasons: [
        'Hanya memerlukan 3 pin digital OUTPUT untuk menyalakan LED Merah, Kuning, Hijau dengan jeda waktu presisi (delay/millis).',
        'Sangat murah, aman langsung dicabut dayanya tanpa shutdown OS, dan ideal untuk kendali perangkat keras real-time.'
      ],
      examNote: 'Memakai Raspberry Pi hanya untuk mengedipkan 3 LED sangat boros daya dan biaya (overkill).'
    },
    {
      id: 'iot-weather',
      title: 'Stasiun Cuaca IoT Kirim Suhu ke Cloud via Wi-Fi',
      tags: ['IoT Wi-Fi', 'Sensor DHT11', 'Hemat Biaya'],
      recommendation: 'Single Board Controller (Wi-Fi)',
      boards: 'ESP32 atau ESP8266 (NodeMCU)',
      type: 'controller',
      reasons: [
        'ESP32/ESP8266 sudah memiliki modul Wi-Fi terintegrasi untuk mengirim data sensor ke dashboard cloud dengan harga sangat terjangkau.',
        'Jauh lebih hemat listrik dan tahan mati listrik mendadak dibanding SBC ber-OS.'
      ],
      examNote: 'ESP32 termasuk kategori Single Board Controller yang paling populer untuk node sensor IoT berbasis Wi-Fi.'
    },
    {
      id: 'local-server',
      title: 'Server Web & Database Lokal Ruang Kelas',
      tags: ['Server', 'Database', 'Multitasking'],
      recommendation: 'Single Board Computer (SBC)',
      boards: 'Raspberry Pi 4/5 atau BeagleBone Black',
      type: 'sbc',
      reasons: [
        'Menjalankan web server (Nginx/Apache), basis data (MySQL/SQLite), dan melayani banyak permintaan siswa bersamaan membutuhkan Sistem Operasi penuh dan penyimpanan besar (microSD/SSD).',
        'Konektivitas Ethernet Gigabit dan RAM besar menjamin kestabilan layanan multi-pengguna.'
      ],
      examNote: 'Kebutuhan "server web lokal", "database", atau "banyak aplikasi bersamaan" → pilih SBC.'
    }
  ];

  function mountIotSbcSim(containerEl) {
    var uid = nextUid('iot');
    var activeTab = 'iot'; // 'iot' | 'selector'
    var soilMoisture = 34; // %
    var airTemp = 31; // C
    var controlMode = 'auto'; // 'auto' | 'manual'
    var manualPumpOn = false;
    var selectedCaseId = SBC_CASES[0].id;
    var soilHistory = [54, 48, 43, 39, 36, 34];

    containerEl.innerHTML =
      '<div class="lab-card" data-lab="iot-sbc-sim">' +
      '  <div class="lab-header">' +
      '    <div class="lab-header-text">' +
      '      <span class="lab-badge">LAB 04 · IOT &amp; ARSITEKTUR PAPAN</span>' +
      '      <h3 class="lab-title">Simulator Alur IoT Irigasi Pintar &amp; Pemilih SBC vs Controller</h3>' +
      '      <p class="lab-subtitle">Amati alur 3 tahap IoT (Sensor → Mikrokontroler → Cloud &amp; Aktuator) secara real-time, atau latih ketepatan memilih Raspberry Pi (SBC) vs Arduino/ESP32 (Controller).</p>' +
      '    </div>' +
      '    <div class="lab-tabs" role="tablist">' +
      '      <button type="button" class="lab-tab is-active" role="tab" aria-selected="true" data-tab="iot">Tab A: Simulasi IoT Monitoring &amp; Control</button>' +
      '      <button type="button" class="lab-tab" role="tab" aria-selected="false" data-tab="selector">Tab B: Penentu Papan (SBC vs Controller)</button>' +
      '    </div>' +
      '  </div>' +
      '  <div data-role="tab-iot">' +
      '    <div class="iot-sliders-bar">' +
      '      <div class="iot-slider-group">' +
      '        <label class="iot-slider-label" for="' + uid + '-soil">' +
      '          <span>Kelembaban Tanah (Sensor Soil Moisture)</span>' +
      '          <strong data-role="soil-val">34%</strong>' +
      '        </label>' +
      '        <input id="' + uid + '-soil" type="range" min="0" max="100" value="34" class="iot-range" data-input="soil" />' +
      '        <div class="iot-scale-marks"><span>0% (Kering)</span><span class="iot-thresh">Batas Otomatis: 40%</span><span>100% (Basah)</span></div>' +
      '      </div>' +
      '      <div class="iot-slider-group">' +
      '        <label class="iot-slider-label" for="' + uid + '-temp">' +
      '          <span>Suhu Udara (Sensor DHT11)</span>' +
      '          <strong data-role="temp-val">31°C</strong>' +
      '        </label>' +
      '        <input id="' + uid + '-temp" type="range" min="15" max="45" value="31" class="iot-range" data-input="temp" />' +
      '        <div class="iot-scale-marks"><span>15°C (Sejuk)</span><span>30°C (Normal)</span><span>45°C (Panas)</span></div>' +
      '      </div>' +
      '      <div class="iot-override-group">' +
      '        <span class="iot-slider-label">Mode Kendali Pompa</span>' +
      '        <div class="iot-override-btns">' +
      '          <button type="button" class="lab-btn is-active" data-ctrl="auto">Otomatis (&lt; 40%)</button>' +
      '          <button type="button" class="lab-btn" data-ctrl="manual-on">Override: ON</button>' +
      '          <button type="button" class="lab-btn" data-ctrl="manual-off">Override: OFF</button>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="iot-pipeline" data-role="pipeline"></div>' +
      '  </div>' +
      '  <div data-role="tab-selector" hidden>' +
      '    <div class="sbc-layout">' +
      '      <div class="sbc-case-list" data-role="case-list"></div>' +
      '      <aside class="lab-inspector" aria-live="polite" data-role="case-result"></aside>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var root = containerEl.querySelector('.lab-card');
    var tabBtns = root.querySelectorAll('[data-tab]');
    var tabIotEl = root.querySelector('[data-role="tab-iot"]');
    var tabSelEl = root.querySelector('[data-role="tab-selector"]');
    var soilInput = root.querySelector('[data-input="soil"]');
    var tempInput = root.querySelector('[data-input="temp"]');
    var soilValEl = root.querySelector('[data-role="soil-val"]');
    var tempValEl = root.querySelector('[data-role="temp-val"]');
    var ctrlBtns = root.querySelectorAll('[data-ctrl]');
    var pipelineEl = root.querySelector('[data-role="pipeline"]');
    var caseListEl = root.querySelector('[data-role="case-list"]');
    var caseResultEl = root.querySelector('[data-role="case-result"]');

    function isPumpActive() {
      if (controlMode === 'auto') {
        return soilMoisture < 40;
      }
      return manualPumpOn;
    }

    function renderIotPipeline() {
      var pumpOn = isPumpActive();
      var soilStatus = soilMoisture < 40 ? 'Kering (Butuh Air)' : soilMoisture <= 70 ? 'Lembab Ideal' : 'Sangat Basah';
      var soilBadgeCls = soilMoisture < 40 ? 'is-warning' : 'is-success';
      var tempStatus = airTemp >= 34 ? 'Panas' : airTemp <= 22 ? 'Sejuk' : 'Normal';

      soilValEl.textContent = soilMoisture + '%';
      tempValEl.textContent = airTemp + '°C';

      for (var cb = 0; cb < ctrlBtns.length; cb += 1) {
        var cval = ctrlBtns[cb].getAttribute('data-ctrl');
        var active =
          (cval === 'auto' && controlMode === 'auto') ||
          (cval === 'manual-on' && controlMode === 'manual' && manualPumpOn) ||
          (cval === 'manual-off' && controlMode === 'manual' && !manualPumpOn);
        ctrlBtns[cb].classList.toggle('is-active', active);
      }

      // Mini history bars for dashboard monitoring
      var barsHtml = '';
      for (var b = 0; b < soilHistory.length; b += 1) {
        var hv = soilHistory[b];
        barsHtml +=
          '<div class="iot-bar-col">' +
          '  <div class="iot-bar-fill ' + (hv < 40 ? 'is-low' : '') + '" style="height:' + Math.max(8, hv) + '%"></div>' +
          '</div>';
      }

      var decisionExpr =
        controlMode === 'auto'
          ? 'if (soil (' + soilMoisture + '%) < 40) → ' + (pumpOn ? 'TRUE (AKTIFKAN RELAY)' : 'FALSE (MATIKAN RELAY)')
          : 'MANUAL OVERRIDE DARI CLOUD → ' + (pumpOn ? 'PAKSA POMPA ON' : 'PAKSA POMPA OFF');

      var payloadJson =
        '{"soil":' +
        soilMoisture +
        ',"temp":' +
        airTemp +
        ',"mode":"' +
        controlMode +
        '","pump":"' +
        (pumpOn ? 'ON' : 'OFF') +
        '"}';

      pipelineEl.innerHTML =
        '<div class="iot-stage-card">' +
        '  <div class="iot-stage-num">TAHAP 1 · INPUT (INDRA)</div>' +
        '  <h4 class="iot-stage-title">Sensor Lingkungan</h4>' +
        '  <div class="iot-metric-row">' +
        '    <div class="iot-metric-box">' +
        '      <span class="iot-m-name">Soil Moisture (A0)</span>' +
        '      <strong class="iot-m-val">' + soilMoisture + '%</strong>' +
        '      <span class="lab-status-pill ' + soilBadgeCls + '">' + soilStatus + '</span>' +
        '    </div>' +
        '    <div class="iot-metric-box">' +
        '      <span class="iot-m-name">DHT11 Suhu (D4)</span>' +
        '      <strong class="iot-m-val">' + airTemp + '°C</strong>' +
        '      <span class="lab-status-pill is-neutral">' + tempStatus + '</span>' +
        '    </div>' +
        '  </div>' +
        '  <p class="iot-stage-note">Sensor mengubah kondisi fisik tanah &amp; udara menjadi sinyal listrik agar dapat dibaca mikrokontroler.</p>' +
        '</div>' +
        '<div class="iot-arrow" aria-hidden="true"><span>→</span><small>Data Sensor</small></div>' +
        '<div class="iot-stage-card is-mcu">' +
        '  <div class="iot-stage-num">TAHAP 2 · PROSES &amp; TRANSMISI</div>' +
        '  <h4 class="iot-stage-title">ESP32 + Modul Wi-Fi</h4>' +
        '  <div class="iot-mcu-chip">' +
        '    <span class="iot-wifi-dot" aria-hidden="true"></span>' +
        '    <span>Wi-Fi Terhubung · Kirim ke Cloud</span>' +
        '  </div>' +
        '  <div class="iot-rule-box">' + escapeHtml(decisionExpr) + '</div>' +
        '  <pre class="iot-json-box"><code>' + escapeHtml(payloadJson) + '</code></pre>' +
        '  <p class="iot-stage-note">Mikrokontroler menjadi otak pengambil keputusan sekaligus kurir pengirim data telemetri ke internet.</p>' +
        '</div>' +
        '<div class="iot-arrow" aria-hidden="true"><span>→</span><small>Monitor &amp; Kontrol</small></div>' +
        '<div class="iot-stage-card">' +
        '  <div class="iot-stage-num">TAHAP 3 · OUTPUT (MONITORING &amp; CONTROL)</div>' +
        '  <h4 class="iot-stage-title">Cloud Dashboard &amp; Aktuator</h4>' +
        '  <div class="iot-output-split">' +
        '    <div class="iot-dash-box">' +
        '      <div class="iot-sub-tag">MONITORING (PANTAU)</div>' +
        '      <div class="iot-bars" aria-label="Grafik riwayat kelembaban">' + barsHtml + '</div>' +
        '      <div class="iot-dash-caption">Riwayat Kelembaban Live</div>' +
        '    </div>' +
        '    <div class="iot-actuator-box ' + (pumpOn ? 'is-running' : '') + '">' +
        '      <div class="iot-sub-tag">CONTROL (TINDAKAN)</div>' +
        '      <div class="iot-pump-visual">' +
        '        <svg class="iot-pump-rotor" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '          <circle cx="12" cy="12" r="3" />' +
        '          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M19.07 4.93l-2.83 2.83M7.76 16.24l-2.83 2.83" />' +
        '        </svg>' +
        '        <div>' +
        '          <div class="iot-relay-txt">Relay: <strong>' + (pumpOn ? 'CLOSED (AKTIF)' : 'OPEN (MATI)') + '</strong></div>' +
        '          <div class="iot-pump-txt">Pompa Air: <strong>' + (pumpOn ? 'MENYIRAM (AKTIF)' : 'SIAGA (OFF)') + '</strong></div>' +
        '        </div>' +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <p class="iot-stage-note"><strong>Bedakan!</strong> Dashboard hanya <em>Monitoring</em> (memantau), sedangkan Relay + Pompa Air adalah <em>Control</em> (tindakan fisik).</p>' +
        '</div>';
    }

    function renderSelectorTab() {
      var listHtml = '<div class="sbc-list-head">Pilih Studi Kasus Proyek (6 Kasus Ujian PSAS):</div>';
      for (var i = 0; i < SBC_CASES.length; i += 1) {
        var sc = SBC_CASES[i];
        var isSel = sc.id === selectedCaseId;
        var tagsHtml = '';
        for (var t = 0; t < sc.tags.length; t += 1) {
          tagsHtml += '<span class="sbc-tag">' + escapeHtml(sc.tags[t]) + '</span>';
        }
        listHtml +=
          '<button type="button" class="sbc-case-btn ' + (isSel ? 'is-selected' : '') + '" data-case="' + sc.id + '">' +
          '  <span class="sbc-case-title">' + escapeHtml(sc.title) + '</span>' +
          '  <span class="sbc-case-tags">' + tagsHtml + '</span>' +
          '</button>';
      }
      caseListEl.innerHTML = listHtml;

      var btns = caseListEl.querySelectorAll('[data-case]');
      for (var b = 0; b < btns.length; b += 1) {
        (function (btn) {
          btn.addEventListener('click', function () {
            selectedCaseId = btn.getAttribute('data-case');
            renderSelectorTab();
          });
        })(btns[b]);
      }

      // Render recommendation
      var chosen = SBC_CASES[0];
      for (var k = 0; k < SBC_CASES.length; k += 1) {
        if (SBC_CASES[k].id === selectedCaseId) {
          chosen = SBC_CASES[k];
          break;
        }
      }

      var reasonsHtml = '';
      for (var r = 0; r < chosen.reasons.length; r += 1) {
        reasonsHtml += '<li>' + escapeHtml(chosen.reasons[r]) + '</li>';
      }

      caseResultEl.innerHTML =
        '<div class="insp-top">' +
        '  <span class="lab-status-pill ' + (chosen.type === 'sbc' ? 'is-sbc' : 'is-success') + '">' +
        'REKOMENDASI: ' + escapeHtml(chosen.recommendation.toUpperCase()) +
        '  </span>' +
        '  <h4 class="insp-name">' + escapeHtml(chosen.boards) + '</h4>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Kasus Terpilih</div>' +
        '  <p class="insp-text"><strong>' + escapeHtml(chosen.title) + '</strong></p>' +
        '</div>' +
        '<div class="insp-section">' +
        '  <div class="insp-label">Mengapa Papan Ini Paling Tepat?</div>' +
        '  <ul class="sbc-reason-list">' + reasonsHtml + '</ul>' +
        '</div>' +
        '<div class="insp-exam-tip">' +
        '  <strong>Trik Ujian PSAS:</strong> ' + escapeHtml(chosen.examNote) +
        '</div>';
    }

    function setTab(nextTab) {
      activeTab = nextTab;
      tabIotEl.hidden = activeTab !== 'iot';
      tabSelEl.hidden = activeTab !== 'selector';
      for (var i = 0; i < tabBtns.length; i += 1) {
        var active = tabBtns[i].getAttribute('data-tab') === activeTab;
        tabBtns[i].classList.toggle('is-active', active);
        tabBtns[i].setAttribute('aria-selected', active ? 'true' : 'false');
      }
      if (activeTab === 'selector') {
        renderSelectorTab();
      }
    }

    for (var tb = 0; tb < tabBtns.length; tb += 1) {
      (function (btn) {
        btn.addEventListener('click', function () {
          setTab(btn.getAttribute('data-tab'));
        });
      })(tabBtns[tb]);
    }

    soilInput.addEventListener('input', function () {
      soilMoisture = Number(soilInput.value);
      soilHistory = soilHistory.slice(1).concat([soilMoisture]);
      renderIotPipeline();
    });

    tempInput.addEventListener('input', function () {
      airTemp = Number(tempInput.value);
      renderIotPipeline();
    });

    for (var cbi = 0; cbi < ctrlBtns.length; cbi += 1) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var v = btn.getAttribute('data-ctrl');
          if (v === 'auto') {
            controlMode = 'auto';
          } else if (v === 'manual-on') {
            controlMode = 'manual';
            manualPumpOn = true;
          } else {
            controlMode = 'manual';
            manualPumpOn = false;
          }
          renderIotPipeline();
        });
      })(ctrlBtns[cbi]);
    }

    renderIotPipeline();
    renderSelectorTab();
  }

  /* ========================================================================
   * PUBLIC LABS API
   * ====================================================================== */
  var LAB_REGISTRY = {
    'arduino-pinout': mountArduinoPinout,
    'breadboard-sim': mountBreadboardSim,
    'led-logic-sim': mountLedLogicSim,
    'iot-sbc-sim': mountIotSbcSim
  };

  function mountLab(labId, containerEl) {
    if (!containerEl) return false;
    var mountFn = LAB_REGISTRY[labId];
    if (!mountFn) {
      containerEl.innerHTML =
        '<div class="lab-card"><p class="lab-subtitle">Lab tidak ditemukan: ' +
        escapeHtml(labId || '') +
        '</p></div>';
      return false;
    }
    mountFn(containerEl);
    containerEl.dataset.mounted = '1';
    return true;
  }

  function mountAll(rootEl) {
    var scope = rootEl && rootEl.querySelectorAll ? rootEl : document;
    var slots = scope.querySelectorAll('.lab-slot[data-lab-id]');
    var count = 0;
    for (var i = 0; i < slots.length; i += 1) {
      var el = slots[i];
      if (el.dataset.mounted === '1') continue;
      if (mountLab(el.dataset.labId, el)) {
        count += 1;
      }
    }
    return count;
  }

  window.PSAS.labs = {
    mountAll: mountAll,
    mountLab: mountLab
  };
})();
