/* ==========================================================================
   js/app.js
   Core App Orchestrator — Portal Belajar PSAS Informatika XII
   SMA Negeri 1 Madiun (TP 2026/2027) — Classic Browser JS (file:// & HTTP)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_THEME = 'psas_info_xii_theme';
  var STORAGE_MEM = 'psas_info_xii_memorized';

  var LAB_META = {
    'arduino-pinout': { code: 'LAB-01', label: 'Eksplorasi Papan Arduino Uno (Pinout Interaktif)' },
    'breadboard-sim': { code: 'LAB-02', label: 'Simulator Jalur Breadboard & Diagnosis Rangkaian' },
    'led-logic-sim': { code: 'LAB-03', label: 'Simulator Logika LED (Active High vs Active Low)' },
    'iot-sbc-sim': { code: 'LAB-04', label: 'Simulator Alur IoT & Pemilih SBC vs Controller' }
  };

  var state = {
    chapters: [],
    allTopics: [],
    memorized: {},
    kisiBabFilter: 'ALL',
    labFilter: 'ALL',
    csStatusFilter: 'ALL',
    csBabFilter: 'ALL',
    searchQuery: '',
    resetConfirmTimer: null
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage quota / privacy mode restrictions
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtml(html) {
    if (!html) return '';
    return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function isNumericCell(text) {
    var clean = stripHtml(text).trim();
    return /^[-+]?\d[\d.,]*(\s*(%|ms|s|V|mA|kΩ|Ω|bit|Hz|KB|MB|GB|°C))?$/i.test(clean);
  }

  function getTopicAnchorId(topic) {
    return 'topic-' + String(topic.id || topic.number || 'item').toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
  }

  function highlightArduinoLine(rawLine) {
    var tokenRegex = /(\/\/.*$|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:void|int|const|bool|boolean|byte|char|float|double|long|unsigned|if|else|for|while|return|true|false|#define|#include)\b|\b(?:setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|Serial|begin|print|println|HIGH|LOW|OUTPUT|INPUT|INPUT_PULLUP|LED_BUILTIN)\b|\b\d+(?:\.\d+)?\b)/g;
    var out = '';
    var lastIdx = 0;
    var match;

    while ((match = tokenRegex.exec(rawLine)) !== null) {
      if (match.index > lastIdx) {
        out += escapeHtml(rawLine.slice(lastIdx, match.index));
      }
      var tok = match[0];
      var cls = 'tok-kw';
      if (tok.indexOf('//') === 0 || tok.indexOf('/*') === 0) {
        cls = 'tok-com';
      } else if (tok.charAt(0) === '"' || tok.charAt(0) === "'") {
        cls = 'tok-str';
      } else if (/^\d/.test(tok)) {
        cls = 'tok-num';
      } else if (/^(setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|Serial|begin|print|println|HIGH|LOW|OUTPUT|INPUT|INPUT_PULLUP|LED_BUILTIN)$/.test(tok)) {
        cls = 'tok-fn';
      }
      out += '<span class="' + cls + '">' + escapeHtml(tok) + '</span>';
      lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < rawLine.length) {
      out += escapeHtml(rawLine.slice(lastIdx));
    }
    return out || ' ';
  }

  function iconSvg(name, extraClass) {
    var cls = 'icon ' + (extraClass || '');
    if (name === 'check') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
    }
    if (name === 'arrow-right') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
    }
    if (name === 'spark') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>';
    }
    if (name === 'bookmark') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>';
    }
    if (name === 'target') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5"></circle></svg>';
    }
    if (name === 'cpu') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1"></rect><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"></path></svg>';
    }
    if (name === 'copy') {
      return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
    }
    return '';
  }

  /* ------------------------------------------------------------------------
     Data Loading & Normalization
     ------------------------------------------------------------------------ */
  function loadData() {
    var psas = window.PSAS || {};
    var chaptersObj = psas.chapters || {};
    var keys = ['A', 'B', 'C'];
    var loaded = [];
    var flatTopics = [];

    for (var i = 0; i < keys.length; i++) {
      var ch = chaptersObj[keys[i]];
      if (!ch || typeof ch !== 'object') continue;

      var normalizedTopics = [];
      var rawTopics = Array.isArray(ch.topics) ? ch.topics : [];
      for (var j = 0; j < rawTopics.length; j++) {
        var t = rawTopics[j];
        if (!t || typeof t !== 'object') continue;
        var norm = {
          id: t.id || (keys[i].toLowerCase() + (j + 1)),
          anchorId: getTopicAnchorId(t),
          babId: ch.id || keys[i],
          babCode: ch.code || ('Bab ' + keys[i]),
          babTitle: ch.title || '',
          number: t.number || (keys[i] + '.' + (j + 1)),
          title: t.title || 'Topik Tanpa Judul',
          kisiKisi: t.kisiKisi || '',
          cognitiveLevels: Array.isArray(t.cognitiveLevels) ? t.cognitiveLevels : [],
          summary: t.summary || '',
          sections: Array.isArray(t.sections) ? t.sections : [],
          quickTrick: t.quickTrick && typeof t.quickTrick === 'object' ? t.quickTrick : null,
          mustMemorize: Array.isArray(t.mustMemorize) ? t.mustMemorize : [],
          labId: t.labId || null
        };
        normalizedTopics.push(norm);
        flatTopics.push(norm);
      }

      loaded.push({
        id: ch.id || keys[i],
        code: ch.code || ('Bab ' + keys[i]),
        title: ch.title || ('Bab ' + keys[i]),
        subtitle: ch.subtitle || '',
        overview: ch.overview || '',
        topics: normalizedTopics
      });
    }

    state.chapters = loaded;
    state.allTopics = flatTopics;

    // Load memorized progress
    var savedMem = safeGetStorage(STORAGE_MEM);
    if (savedMem) {
      try {
        var parsed = JSON.parse(savedMem);
        if (parsed && typeof parsed === 'object') {
          state.memorized = parsed;
        }
      } catch (e) {
        state.memorized = {};
      }
    }
  }

  function saveMemorized() {
    safeSetStorage(STORAGE_MEM, JSON.stringify(state.memorized));
  }

  function getAllMustMemorizeIds() {
    var ids = [];
    for (var i = 0; i < state.allTopics.length; i++) {
      var list = state.allTopics[i].mustMemorize;
      for (var j = 0; j < list.length; j++) {
        if (list[j] && list[j].id) {
          ids.push(list[j].id);
        }
      }
    }
    return ids;
  }

  function getReadinessStats() {
    var ids = getAllMustMemorizeIds();
    var total = ids.length;
    var done = 0;
    for (var i = 0; i < ids.length; i++) {
      if (state.memorized[ids[i]]) done++;
    }
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total: total, done: done, todo: total - done, pct: pct };
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function initTheme() {
    var toggleBtn = document.getElementById('theme-toggle');
    var moonIcon = document.getElementById('theme-icon-moon');
    var sunIcon = document.getElementById('theme-icon-sun');
    var labelEl = document.getElementById('theme-toggle-label');

    function applyTheme(theme) {
      var isDark = theme === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        toggleBtn.setAttribute('aria-label', isDark ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap');
      }
      if (moonIcon) {
        if (isDark) moonIcon.setAttribute('hidden', '');
        else moonIcon.removeAttribute('hidden');
      }
      if (sunIcon) {
        if (isDark) sunIcon.removeAttribute('hidden');
        else sunIcon.setAttribute('hidden', '');
      }
      if (labelEl) labelEl.textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
    }

    var current = document.documentElement.getAttribute('data-theme');
    if (current !== 'dark' && current !== 'light') {
      current = safeGetStorage(STORAGE_THEME) === 'dark' ? 'dark' : 'light';
    }
    applyTheme(current);

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        safeSetStorage(STORAGE_THEME, next);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Dynamic Hero & Sidebar Metadata Counts
     ------------------------------------------------------------------------ */
  function updateStaticCounts() {
    var chCount = state.chapters.length;
    var topicCount = state.allTopics.length;
    var specCoverage = document.getElementById('spec-coverage');
    if (specCoverage && topicCount > 0) {
      specCoverage.textContent = chCount + ' Bab · ' + topicCount + ' Topik';
    }

    var tocKisiCount = document.getElementById('toc-kisi-count');
    if (tocKisiCount && topicCount > 0) {
      tocKisiCount.textContent = String(topicCount);
    }

    var quizData = window.PSAS && window.PSAS.quizData;
    if (quizData) {
      var pgLen = Array.isArray(quizData.pg) ? quizData.pg.length : 0;
      var pgkLen = Array.isArray(quizData.pgk) ? quizData.pgk.length : 0;
      var matchLen = Array.isArray(quizData.matching) ? quizData.matching.length : 0;
      var totalQuiz = pgLen + pgkLen + matchLen;
      var specQuiz = document.getElementById('spec-quiz-summary');
      var tocQuiz = document.getElementById('toc-quiz-count');
      if (specQuiz && totalQuiz > 0) {
        specQuiz.textContent = pgLen + ' PG · ' + pgkLen + ' PGK · ' + matchLen + ' Paket Jodohkan';
      }
      if (tocQuiz && totalQuiz > 0) {
        tocQuiz.textContent = String(totalQuiz);
      }
    }

    // Wire lab-hub topic jump links to exact actual anchor IDs
    var jumpLinks = document.querySelectorAll('.lab-topic-jump[data-jump-topic-num]');
    for (var i = 0; i < jumpLinks.length; i++) {
      var targetNum = jumpLinks[i].getAttribute('data-jump-topic-num');
      for (var k = 0; k < state.allTopics.length; k++) {
        if (state.allTopics[k].number === targetNum) {
          jumpLinks[i].setAttribute('href', '#' + state.allTopics[k].anchorId);
          break;
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     Render Sidebar TOC
     ------------------------------------------------------------------------ */
  function renderSidebarToc() {
    var tocTree = document.getElementById('toc-tree');
    if (!tocTree) return;

    if (state.chapters.length === 0) {
      tocTree.innerHTML = '<div class="toc-section-label">Daftar Bab</div><p class="search-meta">Data materi belum dimuat.</p>';
      return;
    }

    var html = '';
    for (var i = 0; i < state.chapters.length; i++) {
      var ch = state.chapters[i];
      html += '<div class="toc-bab-group" data-toc-bab="' + escapeHtml(ch.id) + '">';
      html += '<a href="#bab-' + escapeHtml(ch.id.toLowerCase()) + '" class="toc-bab-heading">';
      html += '<div><span class="toc-bab-code">' + escapeHtml(ch.code) + '</span>';
      html += '<span class="toc-bab-name">' + escapeHtml(ch.title) + '</span></div>';
      html += '</a>';
      html += '<ul class="toc-topic-list">';

      for (var j = 0; j < ch.topics.length; j++) {
        var t = ch.topics[j];
        var isMastered = isTopicMastered(t);
        html += '<li data-toc-topic="' + escapeHtml(t.id) + '">';
        html += '<a href="#' + escapeHtml(t.anchorId) + '" class="toc-topic-link" data-toc-link="' + escapeHtml(t.anchorId) + '">';
        html += '<span class="toc-pin">' + escapeHtml(t.number) + '</span>';
        html += '<span class="toc-topic-title">' + escapeHtml(t.title) + '</span>';
        html += '<span class="toc-check-mark" data-toc-check="' + escapeHtml(t.id) + '"' + (isMastered ? '' : ' hidden') + ' title="Semua poin wajib hafal dikuasai">' + iconSvg('check', 'icon-sm') + '</span>';
        html += '</a></li>';
      }

      html += '</ul></div>';
    }

    tocTree.innerHTML = html;
  }

  function isTopicMastered(topic) {
    if (!topic.mustMemorize || topic.mustMemorize.length === 0) return false;
    for (var i = 0; i < topic.mustMemorize.length; i++) {
      if (!state.memorized[topic.mustMemorize[i].id]) return false;
    }
    return true;
  }

  /* ------------------------------------------------------------------------
     Render Interactive Kisi-Kisi Matrix
     ------------------------------------------------------------------------ */
  function renderKisiMatrix() {
    var tbody = document.getElementById('kisi-matrix-body');
    if (!tbody) return;

    var topics = state.allTopics.filter(function (t) {
      return state.kisiBabFilter === 'ALL' || t.babId === state.kisiBabFilter;
    });

    if (topics.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--color-muted);padding:24px;">Belum ada data kisi-kisi untuk bab ini.</td></tr>';
      return;
    }

    var html = '';
    for (var i = 0; i < topics.length; i++) {
      var t = topics[i];
      var cogHtml = '<div class="cog-list">';
      for (var c = 0; c < t.cognitiveLevels.length; c++) {
        var lvl = t.cognitiveLevels[c];
        cogHtml += '<span class="cog-pill" data-level="' + escapeHtml(lvl) + '">' + escapeHtml(lvl) + '</span>';
      }
      cogHtml += '</div>';

      html += '<tr class="matrix-row" tabindex="0" role="link" data-jump-target="' + escapeHtml(t.anchorId) + '" aria-label="Buka materi ' + escapeHtml(t.number + ' ' + t.title) + '">';
      html += '<td><span class="toc-pin">' + escapeHtml(t.number) + '</span></td>';
      html += '<td class="matrix-topic-cell"><span class="matrix-bab-label">' + escapeHtml(t.babCode) + '</span><span class="matrix-topic-name">' + escapeHtml(t.title) + '</span></td>';
      html += '<td>' + escapeHtml(t.kisiKisi) + '</td>';
      html += '<td>' + cogHtml + '</td>';
      html += '<td><span class="matrix-jump">Buka ' + iconSvg('arrow-right', 'icon-sm') + '</span></td>';
      html += '</tr>';
    }

    tbody.innerHTML = html;
  }

  function jumpToAnchor(anchorId) {
    var target = document.getElementById(anchorId);
    if (!target) return;
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) {
      target.setAttribute('tabindex', '-1');
    }
    target.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------------
     Render Full Chapters & Topics
     ------------------------------------------------------------------------ */
  function renderTableHtml(tableObj) {
    if (!tableObj || !Array.isArray(tableObj.headers) || !Array.isArray(tableObj.rows)) return '';
    var html = '<div class="table-wrap subsection-table-wrap" tabindex="0"><table class="data-table"><thead><tr>';
    for (var h = 0; h < tableObj.headers.length; h++) {
      html += '<th scope="col">' + escapeHtml(tableObj.headers[h]) + '</th>';
    }
    html += '</tr></thead><tbody>';
    for (var r = 0; r < tableObj.rows.length; r++) {
      var row = Array.isArray(tableObj.rows[r]) ? tableObj.rows[r] : [];
      html += '<tr>';
      for (var c = 0; c < row.length; c++) {
        var cellVal = row[c] === null || row[c] === undefined ? '' : String(row[c]);
        var numCls = isNumericCell(cellVal) ? ' class="col-num"' : '';
        html += '<td' + numCls + '>' + cellVal + '</td>';
      }
      html += '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  function renderStepsHtml(steps) {
    if (!Array.isArray(steps) || steps.length === 0) return '';
    var html = '<ol class="step-list">';
    for (var i = 0; i < steps.length; i++) {
      var s = steps[i];
      if (!s) continue;
      var num = s.step !== undefined ? String(s.step) : String(i + 1);
      if (num.length === 1) num = '0' + num;
      html += '<li class="step-item">';
      html += '<span class="step-num">' + escapeHtml(num) + '</span>';
      html += '<div>';
      if (s.title) html += '<div class="step-title">' + escapeHtml(s.title) + '</div>';
      if (s.detail) html += '<p class="step-detail">' + s.detail + '</p>';
      html += '</div></li>';
    }
    html += '</ol>';
    return html;
  }

  function renderCodeBlockHtml(cb, blockUid) {
    if (!cb || !cb.code) return '';
    var lines = String(cb.code).replace(/\r\n/g, '\n').split('\n');
    var noteMap = {};
    var annotations = Array.isArray(cb.annotations) ? cb.annotations : [];
    for (var a = 0; a < annotations.length; a++) {
      if (annotations[a] && annotations[a].line !== undefined) {
        noteMap[String(annotations[a].line)] = true;
      }
    }

    var html = '<div class="code-slab" data-code-id="' + escapeHtml(blockUid) + '">';
    html += '<div class="code-slab-head">';
    html += '<div class="code-slab-meta">';
    html += '<span class="code-lang-pill">' + escapeHtml(cb.lang || 'cpp') + '</span>';
    html += '<span class="code-slab-title">' + escapeHtml(cb.title || 'Program Sketch') + '</span>';
    html += '</div>';
    html += '<button type="button" class="code-copy-btn" data-copy-code="' + escapeHtml(blockUid) + '" aria-label="Salin kode ' + escapeHtml(cb.title || '') + '">' + iconSvg('copy', 'icon-sm') + '<span>Salin</span></button>';
    html += '</div>';

    html += '<pre class="code-pre"><code>';
    for (var i = 0; i < lines.length; i++) {
      var ln = i + 1;
      var hasNote = noteMap[String(ln)] ? ' has-note' : '';
      html += '<div class="code-line' + hasNote + '"><span class="code-ln">' + ln + '</span><span class="code-src">' + highlightArduinoLine(lines[i]) + '</span></div>';
    }
    html += '</code></pre>';

    if (annotations.length > 0) {
      html += '<div class="code-annotations">';
      html += '<div class="code-annotations-title">Anotasi Baris Kode</div>';
      html += '<ul class="code-annotations-list">';
      for (var n = 0; n < annotations.length; n++) {
        var ann = annotations[n];
        if (!ann) continue;
        html += '<li><span class="code-note-line">Baris ' + escapeHtml(ann.line) + '</span><span>' + escapeHtml(ann.note) + '</span></li>';
      }
      html += '</ul></div>';
    }

    html += '</div>';
    return html;
  }

  function renderQuickTrickHtml(qt) {
    if (!qt) return '';
    var html = '<div class="trick-box">';
    html += '<div class="trick-head"><span class="trick-tag">' + iconSvg('spark', 'icon-sm') + ' Trik Cepat / Jembatan Keledai</span></div>';
    if (qt.title) html += '<h4 class="trick-title">' + escapeHtml(qt.title) + '</h4>';
    if (qt.mnemonic) html += '<div class="trick-mnemonic">' + escapeHtml(qt.mnemonic) + '</div>';
    if (qt.explanation) html += '<p class="trick-explanation">' + qt.explanation + '</p>';

    if (Array.isArray(qt.comparePairs) && qt.comparePairs.length > 0) {
      html += '<div class="compare-grid">';
      for (var i = 0; i < qt.comparePairs.length; i++) {
        var pair = qt.comparePairs[i];
        if (!pair) continue;
        html += '<div class="compare-pair">';
        html += '<div class="compare-pair-head"><span>' + escapeHtml(pair.left) + '</span><span class="compare-vs">vs</span><span>' + escapeHtml(pair.right) + '</span></div>';
        if (pair.tip) html += '<p class="compare-tip">' + escapeHtml(pair.tip) + '</p>';
        html += '</div>';
      }
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  function renderMemorizeListHtml(items, contextPrefix) {
    var html = '<ul class="memorize-list">';
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item || !item.id) continue;
      var checked = !!state.memorized[item.id];
      var inputId = contextPrefix + '-' + item.id;
      html += '<li>';
      html += '<label class="memorize-item' + (checked ? ' is-checked' : '') + '" for="' + escapeHtml(inputId) + '">';
      html += '<input type="checkbox" class="memorize-checkbox" id="' + escapeHtml(inputId) + '" data-mem-id="' + escapeHtml(item.id) + '"' + (checked ? ' checked' : '') + '>';
      html += '<span class="memorize-text">' + escapeHtml(item.text) + '</span>';
      html += '<span class="memorize-status-badge" data-mem-badge="' + escapeHtml(item.id) + '">' + (checked ? 'Hafal' : 'Belum') + '</span>';
      html += '</label></li>';
    }
    html += '</ul>';
    return html;
  }

  var codeStore = {};

  function renderChapters() {
    var mount = document.getElementById('chapters-mount');
    if (!mount) return;

    if (state.chapters.length === 0) {
      mount.innerHTML = '<div class="fallback-banner"><h3>Data Materi Belum Tersedia</h3><p>Pastikan file <code>js/data-bab-a.js</code>, <code>js/data-bab-b.js</code>, dan <code>js/data-bab-c.js</code> berada di folder <code>js/</code>.</p></div>';
      return;
    }

    codeStore = {};
    var html = '';

    for (var i = 0; i < state.chapters.length; i++) {
      var ch = state.chapters[i];
      html += '<div class="chapter-block" id="bab-' + escapeHtml(ch.id.toLowerCase()) + '">';
      html += '<header class="chapter-header">';
      html += '<div class="chapter-header-top">';
      html += '<span class="chapter-badge">' + escapeHtml(ch.code) + '</span>';
      html += '<span class="chapter-count">' + ch.topics.length + ' Topik Ujian</span>';
      html += '</div>';
      html += '<h3 class="chapter-title">' + escapeHtml(ch.title) + '</h3>';
      if (ch.subtitle) html += '<div class="chapter-subtitle">' + escapeHtml(ch.subtitle) + '</div>';
      if (ch.overview) html += '<p class="chapter-overview">' + escapeHtml(ch.overview) + '</p>';
      html += '</header>';

      html += '<div class="topic-stack">';
      for (var j = 0; j < ch.topics.length; j++) {
        var t = ch.topics[j];
        var cogHtml = '<div class="cog-list">';
        for (var c = 0; c < t.cognitiveLevels.length; c++) {
          var lvl = t.cognitiveLevels[c];
          cogHtml += '<span class="cog-pill" data-level="' + escapeHtml(lvl) + '">' + escapeHtml(lvl) + '</span>';
        }
        cogHtml += '</div>';

        html += '<article class="topic-card" id="' + escapeHtml(t.anchorId) + '" data-topic-id="' + escapeHtml(t.id) + '">';
        html += '<header class="topic-header">';
        html += '<div class="topic-head-row">';
        html += '<div class="topic-index-group"><span class="pin-badge">' + escapeHtml(t.number) + '</span><h3 class="topic-title">' + escapeHtml(t.title) + '</h3></div>';
        html += cogHtml;
        html += '</div>';

        if (t.kisiKisi) {
          html += '<div class="kisi-target-box">';
          html += '<div class="kisi-target-label">' + iconSvg('target', 'icon-sm') + ' Target Kisi-Kisi PSAS</div>';
          html += '<p class="kisi-target-text">' + escapeHtml(t.kisiKisi) + '</p>';
          html += '</div>';
        }
        html += '</header>';

        if (t.summary) {
          html += '<p class="topic-summary">' + escapeHtml(t.summary) + '</p>';
        }

        // Sections
        if (t.sections.length > 0) {
          html += '<div class="topic-sections">';
          for (var s = 0; s < t.sections.length; s++) {
            var sec = t.sections[s];
            if (!sec) continue;
            html += '<section class="topic-subsection">';
            if (sec.heading) html += '<h4 class="topic-subsection-title">' + escapeHtml(sec.heading) + '</h4>';
            if (sec.content) html += '<div class="prose">' + sec.content + '</div>';
            if (sec.table) html += renderTableHtml(sec.table);
            if (sec.steps) html += renderStepsHtml(sec.steps);
            if (sec.codeBlock && sec.codeBlock.code) {
              var codeUid = t.id + '-sec-' + s;
              codeStore[codeUid] = String(sec.codeBlock.code);
              html += renderCodeBlockHtml(sec.codeBlock, codeUid);
            }
            html += '</section>';
          }
          html += '</div>';
        }

        // Trik Cepat
        if (t.quickTrick) {
          html += renderQuickTrickHtml(t.quickTrick);
        }

        // Note Wajib Hafal
        if (t.mustMemorize.length > 0) {
          var topicDone = 0;
          for (var m = 0; m < t.mustMemorize.length; m++) {
            if (state.memorized[t.mustMemorize[m].id]) topicDone++;
          }
          var isDoneAll = topicDone === t.mustMemorize.length;
          html += '<div class="memorize-box">';
          html += '<div class="memorize-head">';
          html += '<div class="memorize-title">' + iconSvg('bookmark', 'icon-sm') + ' Note Wajib Hafal (' + escapeHtml(t.number) + ')</div>';
          html += '<span class="memorize-counter' + (isDoneAll ? ' is-complete' : '') + '" data-topic-counter="' + escapeHtml(t.id) + '">' + topicDone + '/' + t.mustMemorize.length + ' Hafal</span>';
          html += '</div>';
          html += renderMemorizeListHtml(t.mustMemorize, 'inline');
          html += '</div>';
        }

        // Inline Lab Slot when topic.labId is set
        if (t.labId) {
          var labInfo = LAB_META[t.labId] || { code: 'LAB', label: 'Simulasi Interaktif' };
          html += '<div class="inline-lab-wrap">';
          html += '<div class="inline-lab-head">';
          html += '<span class="inline-lab-label">' + iconSvg('cpu', 'icon-sm') + ' ' + escapeHtml(labInfo.code + ' · ' + labInfo.label) + '</span>';
          html += '<a href="#lab-hub" class="btn btn-ghost btn-sm">Buka Pusat Lab</a>';
          html += '</div>';
          html += '<div class="inline-lab-body"><div class="lab-slot" data-lab-id="' + escapeHtml(t.labId) + '"></div></div>';
          html += '</div>';
        }

        html += '</article>';
      }
      html += '</div></div>';
    }

    mount.innerHTML = html;
  }

  /* ------------------------------------------------------------------------
     Render Aggregated Cheat Sheet (#hafalan)
     ------------------------------------------------------------------------ */
  function renderCheatSheet() {
    var mount = document.getElementById('cheatsheet-mount');
    if (!mount) return;

    var cardsHtml = '';
    var visibleCount = 0;

    for (var i = 0; i < state.allTopics.length; i++) {
      var t = state.allTopics[i];
      if (state.csBabFilter !== 'ALL' && t.babId !== state.csBabFilter) continue;

      var filteredItems = t.mustMemorize.filter(function (item) {
        var checked = !!state.memorized[item.id];
        if (state.csStatusFilter === 'DONE') return checked;
        if (state.csStatusFilter === 'TODO') return !checked;
        return true;
      });

      // If filtering by DONE/TODO and this topic has no matching items, hide card
      if (state.csStatusFilter !== 'ALL' && filteredItems.length === 0) continue;

      visibleCount++;
      var doneInTopic = 0;
      for (var k = 0; k < t.mustMemorize.length; k++) {
        if (state.memorized[t.mustMemorize[k].id]) doneInTopic++;
      }
      var allDone = t.mustMemorize.length > 0 && doneInTopic === t.mustMemorize.length;

      cardsHtml += '<article class="cheatsheet-card">';
      cardsHtml += '<div class="cheatsheet-card-head">';
      cardsHtml += '<div class="cheatsheet-card-title"><span class="toc-pin">' + escapeHtml(t.number) + '</span><span>' + escapeHtml(t.title) + '</span></div>';
      cardsHtml += '<div style="display:flex;align-items:center;gap:8px;">';
      cardsHtml += '<span class="memorize-counter' + (allDone ? ' is-complete' : '') + '" data-topic-counter="' + escapeHtml(t.id) + '">' + doneInTopic + '/' + t.mustMemorize.length + ' Hafal</span>';
      cardsHtml += '<a href="#' + escapeHtml(t.anchorId) + '" class="btn btn-ghost btn-sm">Materi</a>';
      cardsHtml += '</div></div>';

      if (t.quickTrick) {
        cardsHtml += '<div class="cheatsheet-trick-mini">';
        cardsHtml += '<div class="cheatsheet-trick-mini-label">Trik Cepat · ' + escapeHtml(t.quickTrick.title || 'Jembatan Keledai') + '</div>';
        if (t.quickTrick.mnemonic) {
          cardsHtml += '<div class="cheatsheet-trick-mini-formula">' + escapeHtml(t.quickTrick.mnemonic) + '</div>';
        }
        if (t.quickTrick.explanation) {
          cardsHtml += '<p class="cheatsheet-trick-mini-note">' + t.quickTrick.explanation + '</p>';
        }
        cardsHtml += '</div>';
      }

      if (filteredItems.length > 0) {
        cardsHtml += renderMemorizeListHtml(filteredItems, 'cs');
      }

      cardsHtml += '</article>';
    }

    if (visibleCount === 0) {
      var emptyMsg = state.csStatusFilter === 'TODO'
        ? 'Semua poin wajib hafal pada filter ini sudah Anda kuasai.'
        : state.csStatusFilter === 'DONE'
          ? 'Belum ada poin wajib hafal yang dicentang pada filter ini.'
          : 'Tidak ada item untuk filter yang dipilih.';
      mount.innerHTML = '<div class="empty-state"><h3>Tidak Ada Item yang Ditampilkan</h3><p>' + escapeHtml(emptyMsg) + '</p><button type="button" class="btn btn-secondary btn-sm" id="cs-clear-filters-btn">Tampilkan Semua</button></div>';
      var clr = document.getElementById('cs-clear-filters-btn');
      if (clr) {
        clr.addEventListener('click', function () {
          state.csStatusFilter = 'ALL';
          state.csBabFilter = 'ALL';
          syncFilterPills('#cs-status-filter', 'data-cs-status', 'ALL');
          syncFilterPills('#cs-bab-filter', 'data-cs-bab', 'ALL');
          renderCheatSheet();
        });
      }
      return;
    }

    mount.innerHTML = cardsHtml;
  }

  /* ------------------------------------------------------------------------
     Sync Memorized Checkboxes & Readiness Meters Across Entire Page
     ------------------------------------------------------------------------ */
  function updateReadinessUI() {
    var stats = getReadinessStats();

    var sidebarPct = document.getElementById('sidebar-pct');
    var sidebarFill = document.getElementById('sidebar-progress-fill');
    var sidebarBar = document.getElementById('sidebar-progressbar');
    var sidebarSub = document.getElementById('sidebar-readiness-sub');
    var tocHafalan = document.getElementById('toc-hafalan-count');

    if (sidebarPct) sidebarPct.textContent = stats.pct + '%';
    if (sidebarFill) sidebarFill.style.width = stats.pct + '%';
    if (sidebarBar) sidebarBar.setAttribute('aria-valuenow', String(stats.pct));
    if (sidebarSub) sidebarSub.textContent = stats.done + ' dari ' + stats.total + ' poin dikuasai';
    if (tocHafalan) tocHafalan.textContent = stats.pct + '%';

    var heroPct = document.getElementById('hero-pct');
    var heroFill = document.getElementById('hero-progress-fill');
    var heroBar = document.getElementById('hero-progressbar');
    if (heroPct) heroPct.textContent = stats.pct + '%';
    if (heroFill) heroFill.style.width = stats.pct + '%';
    if (heroBar) heroBar.setAttribute('aria-valuenow', String(stats.pct));

    var csPct = document.getElementById('cs-pct');
    var csFill = document.getElementById('cs-progress-fill');
    var csBar = document.getElementById('cs-progressbar');
    var csDone = document.getElementById('cs-done-count');
    var csTodo = document.getElementById('cs-todo-count');
    var csTotal = document.getElementById('cs-total-count');

    if (csPct) csPct.textContent = stats.pct + '%';
    if (csFill) csFill.style.width = stats.pct + '%';
    if (csBar) csBar.setAttribute('aria-valuenow', String(stats.pct));
    if (csDone) csDone.textContent = String(stats.done);
    if (csTodo) csTodo.textContent = String(stats.todo);
    if (csTotal) csTotal.textContent = String(stats.total);

    // Update per-topic counters and TOC mastery checkmarks
    for (var i = 0; i < state.allTopics.length; i++) {
      var t = state.allTopics[i];
      var tDone = 0;
      for (var m = 0; m < t.mustMemorize.length; m++) {
        if (state.memorized[t.mustMemorize[m].id]) tDone++;
      }
      var complete = t.mustMemorize.length > 0 && tDone === t.mustMemorize.length;

      var counters = document.querySelectorAll('[data-topic-counter="' + t.id + '"]');
      for (var c = 0; c < counters.length; c++) {
        counters[c].textContent = tDone + '/' + t.mustMemorize.length + ' Hafal';
        counters[c].classList.toggle('is-complete', complete);
      }

      var tocMark = document.querySelector('[data-toc-check="' + t.id + '"]');
      if (tocMark) {
        tocMark.hidden = !complete;
      }
    }
  }

  function handleMemorizeToggle(memId, checked) {
    if (checked) {
      state.memorized[memId] = true;
    } else {
      delete state.memorized[memId];
    }
    saveMemorized();

    // Sync all checkboxes with same memId (inline + cheat sheet)
    var boxes = document.querySelectorAll('input[data-mem-id="' + memId + '"]');
    for (var i = 0; i < boxes.length; i++) {
      boxes[i].checked = checked;
      var label = boxes[i].closest('.memorize-item');
      if (label) {
        label.classList.toggle('is-checked', checked);
      }
    }
    var badges = document.querySelectorAll('[data-mem-badge="' + memId + '"]');
    for (var b = 0; b < badges.length; b++) {
      badges[b].textContent = checked ? 'Hafal' : 'Belum';
    }

    updateReadinessUI();

    // If cheat sheet is currently filtered by TODO or DONE, re-render it cleanly
    if (state.csStatusFilter !== 'ALL') {
      renderCheatSheet();
    }
  }

  /* ------------------------------------------------------------------------
     Live Search Engine (Topics, Keywords, Tricks, Must-Memorize)
     ------------------------------------------------------------------------ */
  function highlightQueryMatch(text, query) {
    var safeText = escapeHtml(text);
    if (!query) return safeText;
    var escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('(' + escapedQ + ')', 'ig');
    return safeText.replace(re, '<mark>$1</mark>');
  }

  function makeSnippet(fullText, query) {
    var clean = stripHtml(fullText);
    var idx = clean.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return clean.slice(0, 140) + (clean.length > 140 ? '...' : '');
    var start = Math.max(0, idx - 45);
    var end = Math.min(clean.length, idx + query.length + 95);
    return (start > 0 ? '...' : '') + clean.slice(start, end) + (end < clean.length ? '...' : '');
  }

  function runSearch(rawQuery) {
    var q = String(rawQuery || '').trim();
    state.searchQuery = q;

    var clearBtn = document.getElementById('search-clear-btn');
    var metaEl = document.getElementById('search-meta');
    var panel = document.getElementById('search-results-panel');
    var panelTitle = document.getElementById('search-results-title');
    var panelList = document.getElementById('search-results-list');

    if (clearBtn) clearBtn.hidden = q.length === 0;

    // Filter sidebar TOC links
    var tocItems = document.querySelectorAll('[data-toc-topic]');
    var tocGroups = document.querySelectorAll('[data-toc-bab]');

    if (!q) {
      if (metaEl) metaEl.textContent = '';
      if (panel) panel.hidden = true;
      for (var i = 0; i < tocItems.length; i++) tocItems[i].hidden = false;
      for (var g = 0; g < tocGroups.length; g++) tocGroups[g].hidden = false;
      return;
    }

    var qLower = q.toLowerCase();
    var hits = [];
    var matchedTopicIds = {};

    for (var tIdx = 0; tIdx < state.allTopics.length; tIdx++) {
      var t = state.allTopics[tIdx];
      var foundMatch = false;

      // 1. Check Topic Title, Number, Kisi-Kisi, Summary
      var coreBlob = [t.number, t.title, t.kisiKisi, t.summary, t.babCode, t.babTitle].join(' ');
      if (coreBlob.toLowerCase().indexOf(qLower) !== -1) {
        foundMatch = true;
        hits.push({
          type: 'Topik & Kisi-Kisi',
          topic: t,
          snippet: makeSnippet(t.kisiKisi || t.summary, q)
        });
      }

      // 2. Check Trik Cepat
      if (t.quickTrick) {
        var qtParts = [t.quickTrick.title || '', t.quickTrick.mnemonic || '', stripHtml(t.quickTrick.explanation || '')];
        if (Array.isArray(t.quickTrick.comparePairs)) {
          for (var p = 0; p < t.quickTrick.comparePairs.length; p++) {
            var pr = t.quickTrick.comparePairs[p];
            if (pr) qtParts.push(pr.left + ' ' + pr.right + ' ' + pr.tip);
          }
        }
        var qtBlob = qtParts.join(' — ');
        if (qtBlob.toLowerCase().indexOf(qLower) !== -1) {
          foundMatch = true;
          hits.push({
            type: 'Trik Cepat',
            topic: t,
            snippet: makeSnippet(t.quickTrick.mnemonic + ' — ' + stripHtml(t.quickTrick.explanation), q)
          });
        }
      }

      // 3. Check Must-Memorize
      for (var m = 0; m < t.mustMemorize.length; m++) {
        var mem = t.mustMemorize[m];
        if (mem && mem.text && mem.text.toLowerCase().indexOf(qLower) !== -1) {
          foundMatch = true;
          hits.push({
            type: 'Wajib Hafal',
            topic: t,
            snippet: makeSnippet(mem.text, q)
          });
          break;
        }
      }

      // 4. Check Section Content, Tables, Steps, Code
      if (!foundMatch) {
        for (var s = 0; s < t.sections.length; s++) {
          var sec = t.sections[s];
          if (!sec) continue;
          var secParts = [sec.heading || '', stripHtml(sec.content || '')];
          if (sec.table && Array.isArray(sec.table.rows)) {
            secParts.push(sec.table.headers.join(' '));
            for (var r = 0; r < sec.table.rows.length; r++) {
              secParts.push(sec.table.rows[r].join(' '));
            }
          }
          if (Array.isArray(sec.steps)) {
            for (var st = 0; st < sec.steps.length; st++) {
              secParts.push((sec.steps[st].title || '') + ' ' + stripHtml(sec.steps[st].detail || ''));
            }
          }
          if (sec.codeBlock && sec.codeBlock.code) {
            secParts.push(sec.codeBlock.title || '');
            secParts.push(sec.codeBlock.code);
          }
          var secBlob = secParts.join(' ');
          if (secBlob.toLowerCase().indexOf(qLower) !== -1) {
            foundMatch = true;
            hits.push({
              type: 'Materi: ' + (sec.heading || t.number),
              topic: t,
              snippet: makeSnippet(secBlob, q)
            });
            break;
          }
        }
      }

      if (foundMatch) {
        matchedTopicIds[t.id] = true;
      }
    }

    // Update sidebar visibility
    for (var ti = 0; ti < tocItems.length; ti++) {
      var tid = tocItems[ti].getAttribute('data-toc-topic');
      tocItems[ti].hidden = !matchedTopicIds[tid];
    }
    for (var tg = 0; tg < tocGroups.length; tg++) {
      var visibleKids = tocGroups[tg].querySelectorAll('[data-toc-topic]:not([hidden])');
      tocGroups[tg].hidden = visibleKids.length === 0;
    }

    var matchedCount = Object.keys(matchedTopicIds).length;
    if (metaEl) {
      metaEl.textContent = matchedCount > 0
        ? 'Ditemukan di ' + matchedCount + ' topik (' + hits.length + ' kecocokan).'
        : 'Tidak ada kecocokan untuk "' + q + '".';
    }

    if (panel && panelTitle && panelList) {
      panel.hidden = false;
      panelTitle.textContent = 'Hasil Pencarian "' + q + '" (' + hits.length + ')';
      if (hits.length === 0) {
        panelList.innerHTML = '<div class="empty-state"><h3>Tidak Ditemukan</h3><p>Coba kata kunci lain seperti <code>PWM</code>, <code>Active Low</code>, <code>Breadboard</code>, <code>5V</code>, <code>Phishing</code>, atau <code>SaaS</code>.</p></div>';
      } else {
        var resHtml = '';
        var limit = Math.min(hits.length, 14);
        for (var h = 0; h < limit; h++) {
          var hit = hits[h];
          resHtml += '<a href="#' + escapeHtml(hit.topic.anchorId) + '" class="search-hit" data-search-jump="' + escapeHtml(hit.topic.anchorId) + '">';
          resHtml += '<div class="search-hit-top">';
          resHtml += '<span class="toc-pin">' + escapeHtml(hit.topic.number) + '</span>';
          resHtml += '<span class="search-hit-title">' + highlightQueryMatch(hit.topic.title, q) + '</span>';
          resHtml += '<span class="search-hit-type">' + escapeHtml(hit.type) + '</span>';
          resHtml += '</div>';
          resHtml += '<p class="search-hit-snippet">' + highlightQueryMatch(hit.snippet, q) + '</p>';
          resHtml += '</a>';
        }
        panelList.innerHTML = resHtml;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Filter Pills Helper & Event Wiring
     ------------------------------------------------------------------------ */
  function syncFilterPills(containerSelector, attrName, activeVal) {
    var container = document.querySelector(containerSelector);
    if (!container) return;
    var btns = container.querySelectorAll('[' + attrName + ']');
    for (var i = 0; i < btns.length; i++) {
      var match = btns[i].getAttribute(attrName) === activeVal;
      btns[i].classList.toggle('is-active', match);
      btns[i].setAttribute('aria-pressed', match ? 'true' : 'false');
    }
  }

  function applyLabHubFilter(labId) {
    state.labFilter = labId;
    syncFilterPills('#lab-hub-filter', 'data-lab-filter', labId);
    var cards = document.querySelectorAll('.lab-hub-card[data-hub-lab]');
    for (var i = 0; i < cards.length; i++) {
      var id = cards[i].getAttribute('data-hub-lab');
      cards[i].hidden = (labId !== 'ALL' && id !== labId);
    }
  }

  /* ------------------------------------------------------------------------
     Mount External Modules Defensively (Labs & Quiz)
     ------------------------------------------------------------------------ */
  function mountLabs() {
    var labsApi = window.PSAS && window.PSAS.labs;
    if (labsApi && typeof labsApi.mountAll === 'function') {
      try {
        labsApi.mountAll(document);
      } catch (err) {
        if (window.console && console.warn) {
          console.warn('[PSAS] Labs mount warning:', err);
        }
      }
    }

    // Friendly fallback for any unmounted lab slots
    var slots = document.querySelectorAll('.lab-slot');
    for (var i = 0; i < slots.length; i++) {
      if (!slots[i].innerHTML.trim()) {
        var labId = slots[i].getAttribute('data-lab-id') || '';
        slots[i].innerHTML = '<div class="fallback-banner"><h3>Simulator "' + escapeHtml(labId) + '" Belum Dimuat</h3><p>Pastikan file <code>js/labs.js</code> tersedia dan termuat tanpa galat.</p></div>';
      }
    }
  }

  function mountQuiz() {
    var quizEl = document.getElementById('quiz-mount');
    if (!quizEl) return;

    var engine = window.PSAS && window.PSAS.quizEngine;
    if (engine && typeof engine.mount === 'function') {
      try {
        engine.mount(quizEl);
      } catch (err) {
        if (window.console && console.warn) {
          console.warn('[PSAS] Quiz mount warning:', err);
        }
      }
    }

    if (!quizEl.innerHTML.trim()) {
      quizEl.innerHTML = '<div class="fallback-banner"><h3>Bank Soal Belum Dimuat</h3><p>Pastikan file <code>js/data-quiz.js</code> dan <code>js/quiz-engine.js</code> tersedia.</p></div>';
    }
  }

  /* ------------------------------------------------------------------------
     Sidebar Drawer, Scroll Progress, Scroll-Spy & Global Interactions
     ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    var appShell = document.getElementById('app-shell');
    var sidebar = document.getElementById('sidebar');
    var backdrop = document.getElementById('drawer-backdrop');
    var mobileOpenBtn = document.getElementById('mobile-menu-btn');
    var mobileCloseBtn = document.getElementById('mobile-close-btn');
    var desktopToggleBtn = document.getElementById('desktop-sidebar-btn');

    function openDrawer() {
      if (!sidebar || !backdrop) return;
      sidebar.classList.add('is-open');
      backdrop.classList.add('is-open');
      if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (mobileCloseBtn) mobileCloseBtn.focus();
    }

    function closeDrawer(restoreFocus) {
      if (!sidebar || !backdrop) return;
      var wasOpen = sidebar.classList.contains('is-open');
      sidebar.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      if (mobileOpenBtn) mobileOpenBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restoreFocus && wasOpen && mobileOpenBtn) {
        mobileOpenBtn.focus();
      }
    }

    if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openDrawer);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', function () { closeDrawer(true); });
    if (backdrop) backdrop.addEventListener('click', function () { closeDrawer(true); });

    if (desktopToggleBtn && appShell) {
      desktopToggleBtn.addEventListener('click', function () {
        var collapsed = appShell.classList.toggle('sidebar-collapsed');
        desktopToggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      });
    }

    // Close mobile drawer when clicking any link inside sidebar
    if (sidebar) {
      sidebar.addEventListener('click', function (e) {
        var link = e.target.closest('a[href^="#"]');
        if (link && window.innerWidth < 1120) {
          closeDrawer(false);
        }
      });
    }

    // Global keyboard shortcuts: '/' focuses search, Escape closes drawer / clears search
    document.addEventListener('keydown', function (e) {
      var searchInput = document.getElementById('global-search');
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && searchInput) {
          e.preventDefault();
          if (window.innerWidth < 1120) openDrawer();
          searchInput.focus();
        }
      } else if (e.key === 'Escape') {
        if (sidebar && sidebar.classList.contains('is-open')) {
          closeDrawer(true);
        } else if (searchInput && document.activeElement === searchInput && searchInput.value) {
          searchInput.value = '';
          runSearch('');
        }
      }
    });

    // Reading progress bar & back-to-top visibility
    var progressBar = document.getElementById('read-progress-bar');
    var backToTopBtn = document.getElementById('back-to-top');
    var ticking = false;

    function updateScrollUI() {
      ticking = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollTop > 550);
      }
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    }, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
      });
    }

    // Scroll-spy for sidebar TOC active topic
    if ('IntersectionObserver' in window) {
      var topicEls = document.querySelectorAll('.topic-card[id]');
      var observer = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            var activeId = entries[i].target.id;
            var links = document.querySelectorAll('[data-toc-link]');
            for (var k = 0; k < links.length; k++) {
              links[k].classList.toggle('is-active', links[k].getAttribute('data-toc-link') === activeId);
            }
            break;
          }
        }
      }, { rootMargin: '-80px 0px -65% 0px', threshold: 0.01 });

      for (var t = 0; t < topicEls.length; t++) {
        observer.observe(topicEls[t]);
      }
    }
  }

  function initInteractions() {
    // Search input & clear buttons
    var searchInput = document.getElementById('global-search');
    var searchClear = document.getElementById('search-clear-btn');
    var panelClear = document.getElementById('search-panel-clear');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        runSearch(searchInput.value);
      });
    }
    function clearSearch() {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      runSearch('');
    }
    if (searchClear) searchClear.addEventListener('click', clearSearch);
    if (panelClear) {
      panelClear.addEventListener('click', function () {
        if (searchInput) searchInput.value = '';
        runSearch('');
      });
    }

    // Clickable Kisi-Kisi Matrix rows (click + keyboard Enter/Space)
    var matrixBody = document.getElementById('kisi-matrix-body');
    if (matrixBody) {
      matrixBody.addEventListener('click', function (e) {
        var row = e.target.closest('.matrix-row[data-jump-target]');
        if (row) {
          jumpToAnchor(row.getAttribute('data-jump-target'));
        }
      });
      matrixBody.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          var row = e.target.closest('.matrix-row[data-jump-target]');
          if (row) {
            e.preventDefault();
            jumpToAnchor(row.getAttribute('data-jump-target'));
          }
        }
      });
    }

    // Kisi-Kisi Bab Filter
    var kisiFilterBar = document.getElementById('kisi-filter-bar');
    if (kisiFilterBar) {
      kisiFilterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-kisi-bab]');
        if (!btn) return;
        state.kisiBabFilter = btn.getAttribute('data-kisi-bab');
        syncFilterPills('#kisi-filter-bar', 'data-kisi-bab', state.kisiBabFilter);
        renderKisiMatrix();
      });
    }

    // Lab Hub Filter
    var labFilterBar = document.getElementById('lab-hub-filter');
    if (labFilterBar) {
      labFilterBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-lab-filter]');
        if (!btn) return;
        applyLabHubFilter(btn.getAttribute('data-lab-filter'));
      });
    }

    // Cheat Sheet Filters
    var csStatusBar = document.getElementById('cs-status-filter');
    if (csStatusBar) {
      csStatusBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cs-status]');
        if (!btn) return;
        state.csStatusFilter = btn.getAttribute('data-cs-status');
        syncFilterPills('#cs-status-filter', 'data-cs-status', state.csStatusFilter);
        renderCheatSheet();
      });
    }

    var csBabBar = document.getElementById('cs-bab-filter');
    if (csBabBar) {
      csBabBar.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-cs-bab]');
        if (!btn) return;
        state.csBabFilter = btn.getAttribute('data-cs-bab');
        syncFilterPills('#cs-bab-filter', 'data-cs-bab', state.csBabFilter);
        renderCheatSheet();
      });
    }

    // Cheat Sheet 2-step Reset Button
    var resetBtn = document.getElementById('cs-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (resetBtn.dataset.confirming !== '1') {
          resetBtn.dataset.confirming = '1';
          resetBtn.textContent = 'Klik Lagi untuk Konfirmasi Reset';
          window.clearTimeout(state.resetConfirmTimer);
          state.resetConfirmTimer = window.setTimeout(function () {
            resetBtn.dataset.confirming = '0';
            resetBtn.textContent = 'Reset Progres Hafalan';
          }, 4000);
          return;
        }
        window.clearTimeout(state.resetConfirmTimer);
        resetBtn.dataset.confirming = '0';
        resetBtn.textContent = 'Reset Progres Hafalan';
        state.memorized = {};
        saveMemorized();
        var allBoxes = document.querySelectorAll('input[data-mem-id]');
        for (var i = 0; i < allBoxes.length; i++) {
          allBoxes[i].checked = false;
          var lbl = allBoxes[i].closest('.memorize-item');
          if (lbl) lbl.classList.remove('is-checked');
        }
        var allBadges = document.querySelectorAll('[data-mem-badge]');
        for (var b = 0; b < allBadges.length; b++) {
          allBadges[b].textContent = 'Belum';
        }
        updateReadinessUI();
        renderCheatSheet();
      });
    }

    // Delegated Must-Memorize Checkbox Listener (works for both inline & cheat sheet)
    document.addEventListener('change', function (e) {
      var cb = e.target.closest('input.memorize-checkbox[data-mem-id]');
      if (!cb) return;
      handleMemorizeToggle(cb.getAttribute('data-mem-id'), cb.checked);
    });

    // Delegated Copy Code Button Listener
    document.addEventListener('click', function (e) {
      var copyBtn = e.target.closest('[data-copy-code]');
      if (!copyBtn) return;
      var uid = copyBtn.getAttribute('data-copy-code');
      var raw = codeStore[uid];
      if (!raw) return;

      function markCopied() {
        var span = copyBtn.querySelector('span');
        if (span) span.textContent = 'Tersalin';
        window.setTimeout(function () {
          if (span) span.textContent = 'Salin';
        }, 1600);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(raw).then(markCopied).catch(function () {});
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = raw;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          markCopied();
        } catch (err) {
          // Ignore clipboard fallback failure
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot Application
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    loadData();
    updateStaticCounts();
    renderSidebarToc();
    renderKisiMatrix();
    renderChapters();
    renderCheatSheet();
    updateReadinessUI();
    initNavigationAndScroll();
    initInteractions();
    mountLabs();
    mountQuiz();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
