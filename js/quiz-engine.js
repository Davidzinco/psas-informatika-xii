/**
 * Interactive Quiz Engine — PSAS Informatika Kelas XII (SMA Negeri 1 Madiun)
 * Mendukung 3 bentuk soal: Pilihan Ganda (PG), Pilihan Ganda Kompleks (PGK),
 * dan Menjodohkan interaktif (click-to-pair + dropdown aksesibel).
 * Classic browser JS (tanpa import/export, kompatibel file:// & HTTP).
 */
(function () {
  'use strict';

  window.PSAS = window.PSAS || {};

  var STORAGE_KEY = 'psas_informatika_xii_quiz_v1';
  var OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* -----------------------------------------------------------------------
     Utilities
     ----------------------------------------------------------------------- */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMultiline(str) {
    return escapeHtml(str).replace(/\n/g, '<br>');
  }

  function loadState() {
    var fallback = {
      pg: {},
      pgk: {},
      matching: {},
      prefs: {
        typeFilter: 'all',
        babFilter: 'all',
        instantCheck: false,
        showAllExplanations: false
      }
    };
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return {
        pg: parsed && typeof parsed.pg === 'object' && parsed.pg ? parsed.pg : {},
        pgk: parsed && typeof parsed.pgk === 'object' && parsed.pgk ? parsed.pgk : {},
        matching: parsed && typeof parsed.matching === 'object' && parsed.matching ? parsed.matching : {},
        prefs: Object.assign({}, fallback.prefs, parsed && parsed.prefs ? parsed.prefs : {})
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Abaikan error quota / mode privat */
    }
  }

  /**
   * Pengacakan deterministik (seeded PRNG) untuk kolom kanan soal Menjodohkan
   * agar urutan tidak pernah sejajar 1-to-1 namun tetap konsisten per paket.
   */
  function hashSeed(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    var s = seed >>> 0;
    return function () {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function getShuffledRightItems(paket) {
    var items = paket.pairs.map(function (p, idx) {
      return { id: p.id, right: p.right, origIdx: idx };
    });
    var rand = seededRandom(hashSeed(paket.id + '_psas2026'));
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    /* Pastikan tidak ada item yang kebetulan diam di posisi asal jika memungkinkan */
    if (items.length > 1) {
      for (var k = 0; k < items.length; k++) {
        if (items[k].origIdx === k) {
          var swapIdx = (k + 1) % items.length;
          var t = items[k];
          items[k] = items[swapIdx];
          items[swapIdx] = t;
        }
      }
    }
    return items.map(function (item, idx) {
      return {
        id: item.id,
        right: item.right,
        letter: OPTION_LETTERS[idx] || String(idx + 1)
      };
    });
  }

  /* -----------------------------------------------------------------------
     Scoring Logic
     ----------------------------------------------------------------------- */
  function isPgCorrect(q, entry) {
    return !!(entry && entry.checked && entry.selected === q.answerIndex);
  }

  function evaluatePgk(q, entry) {
    var selected = (entry && Array.isArray(entry.selected)) ? entry.selected : [];
    var correctIndices = [];
    q.options.forEach(function (opt, idx) {
      if (opt.isCorrect) correctIndices.push(idx);
    });
    var hits = 0;
    var wrongPicks = 0;
    selected.forEach(function (idx) {
      if (q.options[idx] && q.options[idx].isCorrect) hits++;
      else wrongPicks++;
    });
    var missed = correctIndices.length - hits;
    var exact = !!(entry && entry.checked && hits === correctIndices.length && wrongPicks === 0);
    return {
      totalCorrect: correctIndices.length,
      hits: hits,
      wrongPicks: wrongPicks,
      missed: missed,
      exact: exact
    };
  }

  function evaluateMatching(paket, entry) {
    var assignments = (entry && entry.assignments) ? entry.assignments : {};
    var total = paket.pairs.length;
    var matchedCount = 0;
    var correctCount = 0;
    paket.pairs.forEach(function (pair) {
      var assigned = assignments[pair.id];
      if (assigned) {
        matchedCount++;
        if (assigned === pair.id) correctCount++;
      }
    });
    var exact = !!(entry && entry.checked && correctCount === total);
    return {
      total: total,
      matchedCount: matchedCount,
      correctCount: correctCount,
      exact: exact
    };
  }

  function computeStats(data, state) {
    var totalQuestions = data.pg.length + data.pgk.length + data.matching.length;
    var answered = 0;
    var correct = 0;

    data.pg.forEach(function (q) {
      var e = state.pg[q.id];
      if (e && e.checked) {
        answered++;
        if (isPgCorrect(q, e)) correct++;
      }
    });

    data.pgk.forEach(function (q) {
      var e = state.pgk[q.id];
      if (e && e.checked) {
        answered++;
        if (evaluatePgk(q, e).exact) correct++;
      }
    });

    data.matching.forEach(function (p) {
      var e = state.matching[p.id];
      if (e && e.checked) {
        answered++;
        if (evaluateMatching(p, e).exact) correct++;
      }
    });

    var percent = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    var completionPercent = totalQuestions > 0 ? Math.round((answered / totalQuestions) * 100) : 0;

    return {
      totalQuestions: totalQuestions,
      answered: answered,
      correct: correct,
      percent: percent,
      completionPercent: completionPercent
    };
  }

  /* -----------------------------------------------------------------------
     SVG Icons (Crisp, Color-Independent Status Indicators)
     ----------------------------------------------------------------------- */
  var ICONS = {
    check:
      '<svg class="qz-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.2 8.5 6.5 11.8 12.8 4.6"/></svg>',
    cross:
      '<svg class="qz-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="4" x2="12" y2="12"/><line x1="12" y1="4" x2="4" y2="12"/></svg>',
    bulb:
      '<svg class="qz-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 11.5h5M6.3 13.8h3.4M8 2a4.2 4.2 0 0 0-2.5 7.6c.4.3.7.8.7 1.4h3.6c0-.6.3-1.1.7-1.4A4.2 4.2 0 0 0 8 2z"/></svg>',
    book:
      '<svg class="qz-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 3.5h4.2A2 2 0 0 1 8.5 5.5v8a1.5 1.5 0 0 0-1.5-1.5H2.5z"/><path d="M13.5 3.5H9.3A2 2 0 0 0 7.5 5.5v8A1.5 1.5 0 0 1 9 12h4.5z"/></svg>',
    reset:
      '<svg class="qz-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8a5 5 0 1 0 1.4-3.5L3 6"/><polyline points="3 2.5 3 6 6.5 6"/></svg>',
    link:
      '<svg class="qz-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.8 9.2l2.4-2.4"/><path d="M5.3 10.7l-1.1 1.1a2.2 2.2 0 0 1-3.1-3.1l1.8-1.8a2.2 2.2 0 0 1 3.1 0"/><path d="M10.7 5.3l1.1-1.1a2.2 2.2 0 0 1 3.1 3.1l-1.8 1.8a2.2 2.2 0 0 1-3.1 0"/></svg>'
  };

  /* -----------------------------------------------------------------------
     Card Renderers
     ----------------------------------------------------------------------- */
  function renderLevelClass(level) {
    var l = (level || '').toLowerCase();
    if (l.indexOf('analisis') !== -1) return 'qz-level--hots';
    if (l.indexOf('terap') !== -1) return 'qz-level--apply';
    if (l.indexOf('paham') !== -1) return 'qz-level--understand';
    return 'qz-level--remember';
  }

  function renderCodeBlock(code) {
    if (!code) return '';
    return (
      '<div class="qz-code-wrap">' +
      '<div class="qz-code-bar"><span class="qz-code-lang">Arduino C++ Sketch</span></div>' +
      '<pre class="qz-code"><code>' +
      escapeHtml(code) +
      '</code></pre>' +
      '</div>'
    );
  }

  function renderExplanationBox(explanation, quickTrick, visible, extraHtml) {
    if (!visible) return '';
    return (
      '<div class="qz-feedback-panel" role="region" aria-label="Pembahasan dan Trik Cepat">' +
      (extraHtml || '') +
      '<div class="qz-explain-block">' +
      '<div class="qz-explain-title">' +
      ICONS.book +
      '<span>Pembahasan Lengkap</span>' +
      '</div>' +
      '<p class="qz-explain-text">' +
      formatMultiline(explanation) +
      '</p>' +
      '</div>' +
      (quickTrick
        ? '<div class="qz-trick-block">' +
          '<div class="qz-trick-title">' +
          ICONS.bulb +
          '<span>Trik Cepat PSAS</span>' +
          '</div>' +
          '<p class="qz-trick-text">' +
          formatMultiline(quickTrick) +
          '</p>' +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderPgCardInner(q, idx, entry, showAllExplanations) {
    var selected = entry && typeof entry.selected === 'number' ? entry.selected : null;
    var checked = !!(entry && entry.checked);
    var correct = isPgCorrect(q, entry);
    var showExp = checked || showAllExplanations;

    var statusBanner = '';
    if (checked) {
      statusBanner = correct
        ? '<div class="qz-result-banner is-correct" role="status">' +
          ICONS.check +
          '<span><strong>Jawaban Benar!</strong> Kamu memilih opsi ' +
          OPTION_LETTERS[q.answerIndex] +
          '.</span></div>'
        : '<div class="qz-result-banner is-wrong" role="status">' +
          ICONS.cross +
          '<span><strong>Belum Tepat.</strong> Jawaban yang benar adalah opsi <strong>' +
          OPTION_LETTERS[q.answerIndex] +
          '</strong>. Pelajari pembahasannya di bawah.</span></div>';
    }

    var optionsHtml = q.options
      .map(function (optText, optIdx) {
        var isSelected = selected === optIdx;
        var isAnswer = optIdx === q.answerIndex;
        var cls = ['qz-option'];
        var stateBadge = '';

        if (checked) {
          if (isAnswer) {
            cls.push('is-correct');
            stateBadge =
              '<span class="qz-opt-badge is-correct">' +
              ICONS.check +
              (isSelected ? ' Benar' : ' Kunci Jawaban') +
              '</span>';
          } else if (isSelected && !isAnswer) {
            cls.push('is-wrong');
            stateBadge = '<span class="qz-opt-badge is-wrong">' + ICONS.cross + ' Pilihanmu</span>';
          }
        } else if (isSelected) {
          cls.push('is-selected');
        } else if (showAllExplanations && isAnswer) {
          cls.push('is-hint-correct');
          stateBadge = '<span class="qz-opt-badge is-correct">' + ICONS.check + ' Kunci</span>';
        }

        return (
          '<button type="button" class="' +
          cls.join(' ') +
          '" role="radio" aria-checked="' +
          (isSelected ? 'true' : 'false') +
          '" data-action="pg-select" data-qid="' +
          escapeHtml(q.id) +
          '" data-index="' +
          optIdx +
          '"' +
          (checked ? ' aria-disabled="true"' : '') +
          '>' +
          '<span class="qz-opt-key" aria-hidden="true">' +
          OPTION_LETTERS[optIdx] +
          '</span>' +
          '<span class="qz-opt-body">' +
          '<span class="qz-opt-text">' +
          escapeHtml(optText) +
          '</span>' +
          stateBadge +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var numLabel = 'PG ' + String(idx + 1).padStart(2, '0');

    return (
      '<div class="qz-card-head">' +
      '<div class="qz-badges">' +
      '<span class="qz-badge qz-badge--type">' +
      numLabel +
      '</span>' +
      '<span class="qz-badge qz-badge--bab">Bab ' +
      escapeHtml(q.bab) +
      '</span>' +
      '<span class="qz-badge qz-badge--topic">' +
      escapeHtml(q.topic) +
      '</span>' +
      '</div>' +
      '<span class="qz-level ' +
      renderLevelClass(q.level) +
      '">' +
      escapeHtml(q.level) +
      '</span>' +
      '</div>' +
      '<p class="qz-question-text">' +
      escapeHtml(q.question) +
      '</p>' +
      renderCodeBlock(q.code) +
      '<div class="qz-options-list" role="radiogroup" aria-label="Pilihan jawaban ' +
      numLabel +
      '">' +
      optionsHtml +
      '</div>' +
      statusBanner +
      '<div class="qz-card-actions">' +
      (!checked
        ? '<button type="button" class="qz-btn qz-btn--primary" data-action="pg-check" data-qid="' +
          escapeHtml(q.id) +
          '"' +
          (selected === null ? ' disabled' : '') +
          '>Periksa Jawaban</button>'
        : '<button type="button" class="qz-btn qz-btn--ghost" data-action="pg-retry" data-qid="' +
          escapeHtml(q.id) +
          '">' +
          ICONS.reset +
          ' Coba Ulang Soal Ini</button>') +
      '</div>' +
      renderExplanationBox(q.explanation, q.quickTrick, showExp)
    );
  }

  function renderPgkCardInner(q, idx, entry, showAllExplanations) {
    var selected = entry && Array.isArray(entry.selected) ? entry.selected : [];
    var checked = !!(entry && entry.checked);
    var evalRes = evaluatePgk(q, entry);
    var showExp = checked || showAllExplanations;

    var statusBanner = '';
    if (checked) {
      if (evalRes.exact) {
        statusBanner =
          '<div class="qz-result-banner is-correct" role="status">' +
          ICONS.check +
          '<span><strong>Sempurna!</strong> Kamu tepat memilih seluruh ' +
          evalRes.totalCorrect +
          ' pernyataan yang benar tanpa memilih pengecoh.</span></div>';
      } else {
        var detailParts = [
          evalRes.hits + ' dari ' + evalRes.totalCorrect + ' pernyataan benar terpilih'
        ];
        if (evalRes.wrongPicks > 0) detailParts.push(evalRes.wrongPicks + ' pernyataan salah ikut dipilih');
        if (evalRes.missed > 0) detailParts.push(evalRes.missed + ' pernyataan benar terlewat');
        statusBanner =
          '<div class="qz-result-banner is-wrong" role="status">' +
          ICONS.cross +
          '<span><strong>Belum Sempurna.</strong> ' +
          detailParts.join('; ') +
          '. Cek catatan tiap opsi di atas.</span></div>';
      }
    }

    var optionsHtml = q.options
      .map(function (opt, optIdx) {
        var isSelected = selected.indexOf(optIdx) !== -1;
        var cls = ['qz-option', 'qz-option--checkbox'];
        var badge = '';
        var noteHtml = '';

        if (checked) {
          if (opt.isCorrect && isSelected) {
            cls.push('is-correct');
            badge = '<span class="qz-opt-badge is-correct">' + ICONS.check + ' Benar &amp; Dipilih</span>';
          } else if (opt.isCorrect && !isSelected) {
            cls.push('is-missed');
            badge = '<span class="qz-opt-badge is-warn">' + ICONS.check + ' Seharusnya Dipilih</span>';
          } else if (!opt.isCorrect && isSelected) {
            cls.push('is-wrong');
            badge = '<span class="qz-opt-badge is-wrong">' + ICONS.cross + ' Pernyataan Salah</span>';
          } else {
            cls.push('is-neutral-checked');
            badge = '<span class="qz-opt-badge is-muted">✕ Salah (Tidak Dipilih)</span>';
          }
          if (opt.note) {
            noteHtml = '<span class="qz-opt-note">' + escapeHtml(opt.note) + '</span>';
          }
        } else {
          if (isSelected) cls.push('is-selected');
          if (showAllExplanations) {
            badge = opt.isCorrect
              ? '<span class="qz-opt-badge is-correct">' + ICONS.check + ' Pernyataan Benar</span>'
              : '<span class="qz-opt-badge is-muted">✕ Pernyataan Salah</span>';
            if (opt.note) {
              noteHtml = '<span class="qz-opt-note">' + escapeHtml(opt.note) + '</span>';
            }
          }
        }

        return (
          '<button type="button" class="' +
          cls.join(' ') +
          '" role="checkbox" aria-checked="' +
          (isSelected ? 'true' : 'false') +
          '" data-action="pgk-toggle" data-qid="' +
          escapeHtml(q.id) +
          '" data-index="' +
          optIdx +
          '"' +
          (checked ? ' aria-disabled="true"' : '') +
          '>' +
          '<span class="qz-checkbox-box" aria-hidden="true">' +
          (isSelected ? ICONS.check : '') +
          '</span>' +
          '<span class="qz-opt-body">' +
          '<span class="qz-opt-text">' +
          escapeHtml(opt.text) +
          '</span>' +
          badge +
          noteHtml +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var numLabel = 'PGK ' + String(idx + 1).padStart(2, '0');

    return (
      '<div class="qz-card-head">' +
      '<div class="qz-badges">' +
      '<span class="qz-badge qz-badge--pgk">' +
      numLabel +
      '</span>' +
      '<span class="qz-badge qz-badge--bab">Bab ' +
      escapeHtml(q.bab) +
      '</span>' +
      '<span class="qz-badge qz-badge--topic">' +
      escapeHtml(q.topic) +
      '</span>' +
      '<span class="qz-badge qz-badge--multi">Pilih lebih dari 1 jawaban</span>' +
      '</div>' +
      '<span class="qz-level ' +
      renderLevelClass(q.level) +
      '">' +
      escapeHtml(q.level) +
      '</span>' +
      '</div>' +
      '<p class="qz-instruction">' +
      escapeHtml(q.instruction || 'Pilih semua pernyataan yang BENAR (lebih dari satu jawaban).') +
      '</p>' +
      '<p class="qz-question-text">' +
      escapeHtml(q.question) +
      '</p>' +
      renderCodeBlock(q.code) +
      '<div class="qz-options-list" role="group" aria-label="Pernyataan ' +
      numLabel +
      '">' +
      optionsHtml +
      '</div>' +
      statusBanner +
      '<div class="qz-card-actions">' +
      (!checked
        ? '<button type="button" class="qz-btn qz-btn--primary" data-action="pgk-check" data-qid="' +
          escapeHtml(q.id) +
          '"' +
          (selected.length === 0 ? ' disabled' : '') +
          '>Periksa Jawaban (' +
          selected.length +
          ' dipilih)</button>'
        : '<button type="button" class="qz-btn qz-btn--ghost" data-action="pgk-retry" data-qid="' +
          escapeHtml(q.id) +
          '">' +
          ICONS.reset +
          ' Coba Ulang Soal Ini</button>') +
      '</div>' +
      renderExplanationBox(q.explanation, q.quickTrick, showExp)
    );
  }

  function renderMatchingCardInner(paket, idx, entry, activeLeftId, showAllExplanations) {
    var assignments = entry && entry.assignments ? entry.assignments : {};
    var checked = !!(entry && entry.checked);
    var shuffledRight = getShuffledRightItems(paket);
    var evalRes = evaluateMatching(paket, entry);
    var showExp = checked || showAllExplanations;

    /* Peta rightId -> { leftIndex, leftId } dan rightId -> letter */
    var rightToLeft = {};
    var rightIdToLetter = {};
    shuffledRight.forEach(function (r) {
      rightIdToLetter[r.id] = r.letter;
    });
    paket.pairs.forEach(function (pair, pIdx) {
      var assignedRight = assignments[pair.id];
      if (assignedRight) {
        rightToLeft[assignedRight] = { leftIdx: pIdx, leftId: pair.id };
      }
    });

    /* Prompt bantuan saat pengguna sedang memilih item kiri */
    var activePromptHtml = '';
    if (!checked) {
      if (activeLeftId) {
        var activeIdx = -1;
        var activeLeftLabel = '';
        paket.pairs.forEach(function (p, i) {
          if (p.id === activeLeftId) {
            activeIdx = i;
            activeLeftLabel = p.left;
          }
        });
        activePromptHtml =
          '<div class="qz-match-hint is-active" role="status">' +
          ICONS.link +
          '<span>Dipilih <strong>[' +
          (activeIdx + 1) +
          '] ' +
          escapeHtml(activeLeftLabel) +
          '</strong> — sekarang klik pasangannya di kolom kanan, atau pilih lewat dropdown.</span></div>';
      } else {
        activePromptHtml =
          '<div class="qz-match-hint">' +
          ICONS.link +
          '<span>Cara bermain: klik item di <strong>kolom kiri</strong>, lalu klik pasangannya di <strong>kolom kanan</strong> (atau pakai menu pilih A–E).</span></div>';
      }
    }

    var leftHtml = paket.pairs
      .map(function (pair, pIdx) {
        var assignedRightId = assignments[pair.id] || '';
        var assignedLetter = assignedRightId ? rightIdToLetter[assignedRightId] : '';
        var isActive = !checked && activeLeftId === pair.id;
        var isCorrectPair = checked && assignedRightId === pair.id;
        var isWrongPair = checked && assignedRightId !== pair.id;
        var pairColorClass = 'qz-pair-c' + ((pIdx % 5) + 1);

        var cls = ['qz-match-item', 'qz-match-item--left', pairColorClass];
        if (isActive) cls.push('is-active');
        if (assignedRightId && !checked) cls.push('is-paired');
        if (isCorrectPair) cls.push('is-correct');
        if (isWrongPair) cls.push('is-wrong');

        var selectOptions =
          '<option value="">— Pilih pasangan —</option>' +
          shuffledRight
            .map(function (r) {
              return (
                '<option value="' +
                escapeHtml(r.id) +
                '"' +
                (assignedRightId === r.id ? ' selected' : '') +
                '>' +
                r.letter +
                '. ' +
                escapeHtml(r.right.length > 54 ? r.right.slice(0, 54) + '…' : r.right) +
                '</option>'
              );
            })
            .join('');

        var feedbackTag = '';
        if (checked) {
          if (isCorrectPair) {
            feedbackTag =
              '<span class="qz-match-status is-correct">' +
              ICONS.check +
              ' Cocok (' +
              rightIdToLetter[pair.id] +
              ')</span>';
          } else {
            feedbackTag =
              '<span class="qz-match-status is-wrong">' +
              ICONS.cross +
              ' Seharusnya ' +
              rightIdToLetter[pair.id] +
              '</span>';
          }
        } else if (assignedLetter) {
          feedbackTag =
            '<span class="qz-match-link-pill ' +
            pairColorClass +
            '">→ ' +
            assignedLetter +
            '</span>';
        }

        return (
          '<div class="' +
          cls.join(' ') +
          '">' +
          '<button type="button" class="qz-match-btn" data-action="match-left" data-pid="' +
          escapeHtml(paket.id) +
          '" data-left-id="' +
          escapeHtml(pair.id) +
          '" aria-pressed="' +
          (isActive ? 'true' : 'false') +
          '"' +
          (checked ? ' disabled' : '') +
          '>' +
          '<span class="qz-pair-num ' +
          pairColorClass +
          '">' +
          (pIdx + 1) +
          '</span>' +
          '<span class="qz-match-text">' +
          escapeHtml(pair.left) +
          '</span>' +
          feedbackTag +
          '</button>' +
          '<div class="qz-match-controls">' +
          '<select class="qz-match-select" aria-label="Pilih pasangan untuk ' +
          escapeHtml(pair.left) +
          '" data-action="match-select" data-pid="' +
          escapeHtml(paket.id) +
          '" data-left-id="' +
          escapeHtml(pair.id) +
          '"' +
          (checked ? ' disabled' : '') +
          '>' +
          selectOptions +
          '</select>' +
          (assignedRightId && !checked
            ? '<button type="button" class="qz-unpair-btn" data-action="match-unpair" data-pid="' +
              escapeHtml(paket.id) +
              '" data-left-id="' +
              escapeHtml(pair.id) +
              '" aria-label="Lepas pasangan ' +
              escapeHtml(pair.left) +
              '" title="Lepas pasangan">×</button>'
            : '') +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var rightHtml = shuffledRight
      .map(function (r) {
        var linked = rightToLeft[r.id] || null;
        var cls = ['qz-match-item', 'qz-match-item--right'];
        var badgeHtml = '';

        if (linked) {
          var cClass = 'qz-pair-c' + ((linked.leftIdx % 5) + 1);
          cls.push(cClass);
          if (checked) {
            if (linked.leftId === r.id) {
              cls.push('is-correct');
              badgeHtml =
                '<span class="qz-pair-num ' +
                cClass +
                '" title="Cocok dengan nomor ' +
                (linked.leftIdx + 1) +
                '">' +
                (linked.leftIdx + 1) +
                ' ✓</span>';
            } else {
              cls.push('is-wrong');
              badgeHtml =
                '<span class="qz-pair-num is-wrong-num" title="Dipasangkan ke nomor ' +
                (linked.leftIdx + 1) +
                '">' +
                (linked.leftIdx + 1) +
                ' ✕</span>';
            }
          } else {
            cls.push('is-paired');
            badgeHtml =
              '<span class="qz-pair-num ' +
              cClass +
              '" title="Terhubung ke nomor ' +
              (linked.leftIdx + 1) +
              '">' +
              (linked.leftIdx + 1) +
              '</span>';
          }
        } else if (!checked && activeLeftId) {
          cls.push('is-targetable');
        }

        return (
          '<button type="button" class="' +
          cls.join(' ') +
          '" data-action="match-right" data-pid="' +
          escapeHtml(paket.id) +
          '" data-right-id="' +
          escapeHtml(r.id) +
          '"' +
          (checked ? ' disabled' : '') +
          '>' +
          '<span class="qz-right-letter">' +
          r.letter +
          '</span>' +
          '<span class="qz-match-text">' +
          escapeHtml(r.right) +
          '</span>' +
          badgeHtml +
          '</button>'
        );
      })
      .join('');

    var statusBanner = '';
    if (checked) {
      statusBanner = evalRes.exact
        ? '<div class="qz-result-banner is-correct" role="status">' +
          ICONS.check +
          '<span><strong>Sempurna!</strong> Semua ' +
          evalRes.total +
          ' pasangan terjawab benar (100%).</span></div>'
        : '<div class="qz-result-banner is-wrong" role="status">' +
          ICONS.cross +
          '<span><strong>Skor Paket: ' +
          evalRes.correctCount +
          ' / ' +
          evalRes.total +
          ' benar.</strong> Cek kunci &amp; penjelasan tiap pasangan di bawah ini.</span></div>';
    }

    var pairKeyHtml =
      '<div class="qz-pair-key">' +
      '<div class="qz-explain-title">' +
      ICONS.book +
      '<span>Kunci &amp; Pembahasan Setiap Pasangan</span>' +
      '</div>' +
      '<ul class="qz-pair-key-list">' +
      paket.pairs
        .map(function (p, i) {
          return (
            '<li><strong>[' +
            (i + 1) +
            '] ' +
            escapeHtml(p.left) +
            ' ↔ ' +
            rightIdToLetter[p.id] +
            '</strong>: ' +
            escapeHtml(p.right) +
            (p.explanation ? ' <span class="qz-pair-exp">— ' + escapeHtml(p.explanation) + '</span>' : '') +
            '</li>'
          );
        })
        .join('') +
      '</ul>' +
      '</div>';

    var numLabel = 'MENJODOHKAN ' + String(idx + 1).padStart(2, '0');

    return (
      '<div class="qz-card-head">' +
      '<div class="qz-badges">' +
      '<span class="qz-badge qz-badge--match">' +
      numLabel +
      '</span>' +
      '<span class="qz-badge qz-badge--bab">Bab ' +
      escapeHtml(paket.bab) +
      '</span>' +
      '<span class="qz-badge qz-badge--topic">' +
      escapeHtml(paket.topic) +
      '</span>' +
      '</div>' +
      '<span class="qz-level ' +
      renderLevelClass(paket.level) +
      '">' +
      escapeHtml(paket.level) +
      '</span>' +
      '</div>' +
      '<h3 class="qz-match-title">' +
      escapeHtml(paket.title) +
      '</h3>' +
      '<p class="qz-instruction">' +
      escapeHtml(paket.instruction) +
      '</p>' +
      activePromptHtml +
      '<div class="qz-match-grid">' +
      '<div class="qz-match-col">' +
      '<div class="qz-match-col-title">' +
      escapeHtml(paket.leftTitle || 'Kolom Kiri') +
      '</div>' +
      '<div class="qz-match-list">' +
      leftHtml +
      '</div>' +
      '</div>' +
      '<div class="qz-match-col">' +
      '<div class="qz-match-col-title">' +
      escapeHtml(paket.rightTitle || 'Kolom Kanan') +
      '</div>' +
      '<div class="qz-match-list">' +
      rightHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      statusBanner +
      '<div class="qz-card-actions">' +
      (!checked
        ? '<button type="button" class="qz-btn qz-btn--primary" data-action="match-check" data-pid="' +
          escapeHtml(paket.id) +
          '"' +
          (evalRes.matchedCount === 0 ? ' disabled' : '') +
          '>Periksa Pasangan (' +
          evalRes.matchedCount +
          '/' +
          evalRes.total +
          ')</button>' +
          (evalRes.matchedCount > 0
            ? '<button type="button" class="qz-btn qz-btn--ghost" data-action="match-clear" data-pid="' +
              escapeHtml(paket.id) +
              '">Bersihkan Pilihan</button>'
            : '')
        : '<button type="button" class="qz-btn qz-btn--ghost" data-action="match-retry" data-pid="' +
          escapeHtml(paket.id) +
          '">' +
          ICONS.reset +
          ' Coba Ulang Paket Ini</button>') +
      '</div>' +
      (showExp
        ? '<div class="qz-feedback-panel" role="region" aria-label="Kunci dan Trik Cepat">' +
          pairKeyHtml +
          (paket.quickTrick
            ? '<div class="qz-trick-block">' +
              '<div class="qz-trick-title">' +
              ICONS.bulb +
              '<span>Trik Cepat PSAS</span>' +
              '</div>' +
              '<p class="qz-trick-text">' +
              formatMultiline(paket.quickTrick) +
              '</p>' +
              '</div>'
            : '') +
          '</div>'
        : '')
    );
  }

  /* -----------------------------------------------------------------------
     Main Mount Controller
     ----------------------------------------------------------------------- */
  function mount(containerEl) {
    if (!containerEl) return;

    var data = window.PSAS && window.PSAS.quizData;
    if (!data || !Array.isArray(data.pg) || !Array.isArray(data.pgk) || !Array.isArray(data.matching)) {
      containerEl.innerHTML =
        '<div class="qz-empty">Data bank soal belum dimuat. Pastikan <code>js/data-quiz.js</code> dimuat sebelum <code>js/quiz-engine.js</code>.</div>';
      return;
    }

    var state = loadState();
    var activeMatchingLeft = {}; /* { [paketId]: leftPairId | null } */

    /* Peta cepat untuk lookup by id */
    var pgMap = {};
    data.pg.forEach(function (q, i) {
      pgMap[q.id] = { item: q, index: i };
    });
    var pgkMap = {};
    data.pgk.forEach(function (q, i) {
      pgkMap[q.id] = { item: q, index: i };
    });
    var matchMap = {};
    data.matching.forEach(function (p, i) {
      matchMap[p.id] = { item: p, index: i };
    });

    function buildShell() {
      containerEl.innerHTML =
        '<div class="qz-root">' +
        '<div class="qz-dashboard" data-qz-dashboard></div>' +
        '<div class="qz-toolbar" data-qz-toolbar></div>' +
        '<div class="qz-list" data-qz-list></div>' +
        '</div>';
    }

    function renderDashboard() {
      var dashEl = containerEl.querySelector('[data-qz-dashboard]');
      if (!dashEl) return;
      var stats = computeStats(data, state);
      var statusLabel =
        stats.answered === 0
          ? 'Belum ada soal diperiksa'
          : stats.percent >= 85
          ? 'Siap Tempur PSAS!'
          : stats.percent >= 65
          ? 'Cukup Baik — Evaluasi Pembahasan'
          : 'Perlu Latihan Lagi';

      dashEl.innerHTML =
        '<div class="qz-stats-grid">' +
        '<div class="qz-stat">' +
        '<span class="qz-stat-label">Total Dijawab</span>' +
        '<span class="qz-stat-value">' +
        stats.answered +
        '<span class="qz-stat-sub"> / ' +
        stats.totalQuestions +
        '</span></span>' +
        '</div>' +
        '<div class="qz-stat">' +
        '<span class="qz-stat-label">Total Benar</span>' +
        '<span class="qz-stat-value qz-stat-value--ok">' +
        stats.correct +
        '</span>' +
        '</div>' +
        '<div class="qz-stat">' +
        '<span class="qz-stat-label">Skor Persentase</span>' +
        '<span class="qz-stat-value qz-stat-value--accent">' +
        stats.percent +
        '%</span>' +
        '<span class="qz-stat-hint">' +
        statusLabel +
        '</span>' +
        '</div>' +
        '</div>' +
        '<div class="qz-progress-track" role="progressbar" aria-label="Progres pengerjaan latihan soal" aria-valuenow="' +
        stats.completionPercent +
        '" aria-valuemin="0" aria-valuemax="100">' +
        '<div class="qz-progress-fill" style="width:' +
        stats.completionPercent +
        '%"></div>' +
        '</div>' +
        '<div class="qz-dash-actions">' +
        '<label class="qz-toggle-label">' +
        '<input type="checkbox" class="qz-toggle-input" data-action="toggle-instant"' +
        (state.prefs.instantCheck ? ' checked' : '') +
        '>' +
        '<span>Cek Langsung (PG)</span>' +
        '</label>' +
        '<div class="qz-dash-btns">' +
        '<button type="button" class="qz-btn ' +
        (state.prefs.showAllExplanations ? 'qz-btn--accent-soft is-active' : 'qz-btn--secondary') +
        '" data-action="toggle-all-exp" aria-pressed="' +
        (state.prefs.showAllExplanations ? 'true' : 'false') +
        '">' +
        ICONS.book +
        (state.prefs.showAllExplanations ? ' Sembunyikan Semua Pembahasan' : ' Tampilkan Semua Pembahasan') +
        '</button>' +
        '<button type="button" class="qz-btn qz-btn--danger-outline" data-action="reset-all">' +
        ICONS.reset +
        ' Reset Jawaban</button>' +
        '</div>' +
        '</div>';
    }

    function renderToolbar() {
      var barEl = containerEl.querySelector('[data-qz-toolbar]');
      if (!barEl) return;

      var typeFilters = [
        { key: 'all', label: 'Semua (' + (data.pg.length + data.pgk.length + data.matching.length) + ')' },
        { key: 'pg', label: 'Pilihan Ganda (' + data.pg.length + ')' },
        { key: 'pgk', label: 'PG Kompleks (' + data.pgk.length + ')' },
        { key: 'matching', label: 'Menjodohkan (' + data.matching.length + ')' }
      ];

      var babFilters = [
        { key: 'all', label: 'Semua Bab' },
        { key: 'A', label: 'Bab A · Literasi Digital' },
        { key: 'B', label: 'Bab B · Masa Depan' },
        { key: 'C', label: 'Bab C · Arduino' }
      ];

      barEl.innerHTML =
        '<div class="qz-filter-row">' +
        '<div class="qz-filter-group" role="group" aria-label="Filter bentuk soal">' +
        '<span class="qz-filter-label">Bentuk Soal</span>' +
        '<div class="qz-pills">' +
        typeFilters
          .map(function (f) {
            var active = state.prefs.typeFilter === f.key;
            return (
              '<button type="button" class="qz-pill' +
              (active ? ' is-active' : '') +
              '" data-action="filter-type" data-value="' +
              f.key +
              '" aria-pressed="' +
              (active ? 'true' : 'false') +
              '">' +
              f.label +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '</div>' +
        '<div class="qz-filter-group" role="group" aria-label="Filter bab materi">' +
        '<span class="qz-filter-label">Filter Bab</span>' +
        '<div class="qz-pills">' +
        babFilters
          .map(function (f) {
            var active = state.prefs.babFilter === f.key;
            return (
              '<button type="button" class="qz-pill' +
              (active ? ' is-active' : '') +
              '" data-action="filter-bab" data-value="' +
              f.key +
              '" aria-pressed="' +
              (active ? 'true' : 'false') +
              '">' +
              f.label +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '</div>' +
        '</div>';
    }

    function renderList() {
      var listEl = containerEl.querySelector('[data-qz-list]');
      if (!listEl) return;

      var tf = state.prefs.typeFilter;
      var bf = state.prefs.babFilter;
      var showExp = !!state.prefs.showAllExplanations;
      var chunks = [];
      var visibleCount = 0;

      if (tf === 'all' || tf === 'pg') {
        var pgItems = data.pg.filter(function (q) {
          return bf === 'all' || q.bab === bf;
        });
        if (pgItems.length > 0) {
          chunks.push(
            '<div class="qz-section-divider">' +
              '<h3>Bagian I — Pilihan Ganda</h3>' +
              '<span>' +
              pgItems.length +
              ' soal</span>' +
              '</div>'
          );
          pgItems.forEach(function (q) {
            visibleCount++;
            var origIdx = pgMap[q.id].index;
            chunks.push(
              '<article class="qz-card" data-card-type="pg" data-card-id="' +
                escapeHtml(q.id) +
                '">' +
                renderPgCardInner(q, origIdx, state.pg[q.id], showExp) +
                '</article>'
            );
          });
        }
      }

      if (tf === 'all' || tf === 'pgk') {
        var pgkItems = data.pgk.filter(function (q) {
          return bf === 'all' || q.bab === bf;
        });
        if (pgkItems.length > 0) {
          chunks.push(
            '<div class="qz-section-divider">' +
              '<h3>Bagian II — Pilihan Ganda Kompleks</h3>' +
              '<span>' +
              pgkItems.length +
              ' soal · Pilih semua pernyataan yang benar</span>' +
              '</div>'
          );
          pgkItems.forEach(function (q) {
            visibleCount++;
            var origIdx = pgkMap[q.id].index;
            chunks.push(
              '<article class="qz-card qz-card--pgk" data-card-type="pgk" data-card-id="' +
                escapeHtml(q.id) +
                '">' +
                renderPgkCardInner(q, origIdx, state.pgk[q.id], showExp) +
                '</article>'
            );
          });
        }
      }

      if (tf === 'all' || tf === 'matching') {
        var matchItems = data.matching.filter(function (p) {
          return bf === 'all' || p.bab === bf;
        });
        if (matchItems.length > 0) {
          chunks.push(
            '<div class="qz-section-divider">' +
              '<h3>Bagian III — Menjodohkan Interaktif</h3>' +
              '<span>' +
              matchItems.length +
              ' paket soal</span>' +
              '</div>'
          );
          matchItems.forEach(function (p) {
            visibleCount++;
            var origIdx = matchMap[p.id].index;
            chunks.push(
              '<article class="qz-card qz-card--match" data-card-type="matching" data-card-id="' +
                escapeHtml(p.id) +
                '">' +
                renderMatchingCardInner(p, origIdx, state.matching[p.id], activeMatchingLeft[p.id] || null, showExp) +
                '</article>'
            );
          });
        }
      }

      if (visibleCount === 0) {
        listEl.innerHTML =
          '<div class="qz-empty">Tidak ada soal untuk kombinasi filter saat ini.</div>';
      } else {
        listEl.innerHTML = chunks.join('');
      }
    }

    function updateSingleCard(type, id) {
      var selector = '.qz-card[data-card-type="' + type + '"][data-card-id="' + id + '"]';
      var cardEl = containerEl.querySelector(selector);
      if (!cardEl) return;
      var showExp = !!state.prefs.showAllExplanations;

      if (type === 'pg' && pgMap[id]) {
        cardEl.innerHTML = renderPgCardInner(pgMap[id].item, pgMap[id].index, state.pg[id], showExp);
      } else if (type === 'pgk' && pgkMap[id]) {
        cardEl.innerHTML = renderPgkCardInner(pgkMap[id].item, pgkMap[id].index, state.pgk[id], showExp);
      } else if (type === 'matching' && matchMap[id]) {
        cardEl.innerHTML = renderMatchingCardInner(
          matchMap[id].item,
          matchMap[id].index,
          state.matching[id],
          activeMatchingLeft[id] || null,
          showExp
        );
      }
    }

    /* -----------------------------------------------------------------------
       Event Delegation
       ----------------------------------------------------------------------- */
    containerEl.addEventListener('click', function (ev) {
      var target = ev.target.closest('[data-action]');
      if (!target || !containerEl.contains(target)) return;
      if (target.disabled || target.getAttribute('aria-disabled') === 'true') return;

      var action = target.getAttribute('data-action');

      /* Filters */
      if (action === 'filter-type') {
        state.prefs.typeFilter = target.getAttribute('data-value') || 'all';
        saveState(state);
        renderToolbar();
        renderList();
        return;
      }

      if (action === 'filter-bab') {
        state.prefs.babFilter = target.getAttribute('data-value') || 'all';
        saveState(state);
        renderToolbar();
        renderList();
        return;
      }

      /* Dashboard actions */
      if (action === 'toggle-all-exp') {
        state.prefs.showAllExplanations = !state.prefs.showAllExplanations;
        saveState(state);
        renderDashboard();
        renderList();
        return;
      }

      if (action === 'reset-all') {
        var ok = window.confirm('Reset semua jawaban latihan soal dan mulai ulang skor dari 0?');
        if (!ok) return;
        state.pg = {};
        state.pgk = {};
        state.matching = {};
        activeMatchingLeft = {};
        saveState(state);
        renderDashboard();
        renderList();
        return;
      }

      /* Pilihan Ganda */
      if (action === 'pg-select') {
        var qid = target.getAttribute('data-qid');
        var optIdx = parseInt(target.getAttribute('data-index'), 10);
        if (!pgMap[qid] || isNaN(optIdx)) return;
        var current = state.pg[qid] || { selected: null, checked: false };
        if (current.checked) return;
        state.pg[qid] = {
          selected: optIdx,
          checked: !!state.prefs.instantCheck
        };
        saveState(state);
        updateSingleCard('pg', qid);
        renderDashboard();
        return;
      }

      if (action === 'pg-check') {
        var checkQid = target.getAttribute('data-qid');
        if (!pgMap[checkQid] || !state.pg[checkQid] || state.pg[checkQid].selected === null) return;
        state.pg[checkQid].checked = true;
        saveState(state);
        updateSingleCard('pg', checkQid);
        renderDashboard();
        return;
      }

      if (action === 'pg-retry') {
        var retryQid = target.getAttribute('data-qid');
        delete state.pg[retryQid];
        saveState(state);
        updateSingleCard('pg', retryQid);
        renderDashboard();
        return;
      }

      /* Pilihan Ganda Kompleks */
      if (action === 'pgk-toggle') {
        var pgkId = target.getAttribute('data-qid');
        var pIdx = parseInt(target.getAttribute('data-index'), 10);
        if (!pgkMap[pgkId] || isNaN(pIdx)) return;
        var entry = state.pgk[pgkId] || { selected: [], checked: false };
        if (entry.checked) return;
        var list = entry.selected.slice();
        var pos = list.indexOf(pIdx);
        if (pos === -1) list.push(pIdx);
        else list.splice(pos, 1);
        list.sort(function (a, b) {
          return a - b;
        });
        state.pgk[pgkId] = { selected: list, checked: false };
        saveState(state);
        updateSingleCard('pgk', pgkId);
        return;
      }

      if (action === 'pgk-check') {
        var pgkCheckId = target.getAttribute('data-qid');
        if (!pgkMap[pgkCheckId] || !state.pgk[pgkCheckId] || state.pgk[pgkCheckId].selected.length === 0) return;
        state.pgk[pgkCheckId].checked = true;
        saveState(state);
        updateSingleCard('pgk', pgkCheckId);
        renderDashboard();
        return;
      }

      if (action === 'pgk-retry') {
        var pgkRetryId = target.getAttribute('data-qid');
        delete state.pgk[pgkRetryId];
        saveState(state);
        updateSingleCard('pgk', pgkRetryId);
        renderDashboard();
        return;
      }

      /* Menjodohkan */
      if (action === 'match-left') {
        var pidL = target.getAttribute('data-pid');
        var leftId = target.getAttribute('data-left-id');
        if (!matchMap[pidL]) return;
        var mEntryL = state.matching[pidL];
        if (mEntryL && mEntryL.checked) return;
        activeMatchingLeft[pidL] = activeMatchingLeft[pidL] === leftId ? null : leftId;
        updateSingleCard('matching', pidL);
        return;
      }

      if (action === 'match-right') {
        var pidR = target.getAttribute('data-pid');
        var rightId = target.getAttribute('data-right-id');
        if (!matchMap[pidR]) return;
        var mEntryR = state.matching[pidR] || { assignments: {}, checked: false };
        if (mEntryR.checked) return;
        var assigns = Object.assign({}, mEntryR.assignments);
        var activeLeft = activeMatchingLeft[pidR];

        if (activeLeft) {
          /* Lepas rightId jika sebelumnya dipakai item kiri lain */
          Object.keys(assigns).forEach(function (k) {
            if (assigns[k] === rightId) delete assigns[k];
          });
          assigns[activeLeft] = rightId;
          state.matching[pidR] = { assignments: assigns, checked: false };

          /* Otomatis geser ke item kiri berikutnya yang belum berpasangan */
          var nextUnpaired = null;
          var pairs = matchMap[pidR].item.pairs;
          for (var i = 0; i < pairs.length; i++) {
            if (!assigns[pairs[i].id]) {
              nextUnpaired = pairs[i].id;
              break;
            }
          }
          activeMatchingLeft[pidR] = nextUnpaired;
        } else {
          /* Jika tidak ada item kiri aktif, klik item kanan yang sudah terpasang untuk melepasnya */
          var removed = false;
          Object.keys(assigns).forEach(function (k) {
            if (assigns[k] === rightId) {
              delete assigns[k];
              removed = true;
            }
          });
          if (removed) {
            state.matching[pidR] = { assignments: assigns, checked: false };
          }
        }
        saveState(state);
        updateSingleCard('matching', pidR);
        return;
      }

      if (action === 'match-unpair') {
        var pidU = target.getAttribute('data-pid');
        var leftU = target.getAttribute('data-left-id');
        if (!state.matching[pidU] || state.matching[pidU].checked) return;
        var assignsU = Object.assign({}, state.matching[pidU].assignments);
        delete assignsU[leftU];
        state.matching[pidU] = { assignments: assignsU, checked: false };
        saveState(state);
        updateSingleCard('matching', pidU);
        return;
      }

      if (action === 'match-clear') {
        var pidClr = target.getAttribute('data-pid');
        delete state.matching[pidClr];
        activeMatchingLeft[pidClr] = null;
        saveState(state);
        updateSingleCard('matching', pidClr);
        return;
      }

      if (action === 'match-check') {
        var pidChk = target.getAttribute('data-pid');
        if (!matchMap[pidChk] || !state.matching[pidChk]) return;
        state.matching[pidChk].checked = true;
        activeMatchingLeft[pidChk] = null;
        saveState(state);
        updateSingleCard('matching', pidChk);
        renderDashboard();
        return;
      }

      if (action === 'match-retry') {
        var pidRet = target.getAttribute('data-pid');
        delete state.matching[pidRet];
        activeMatchingLeft[pidRet] = null;
        saveState(state);
        updateSingleCard('matching', pidRet);
        renderDashboard();
        return;
      }
    });

    /* Change events untuk checkbox instantCheck dan dropdown <select> Menjodohkan */
    containerEl.addEventListener('change', function (ev) {
      var target = ev.target;
      if (!target || !containerEl.contains(target)) return;
      var action = target.getAttribute('data-action');

      if (action === 'toggle-instant') {
        state.prefs.instantCheck = !!target.checked;
        saveState(state);
        return;
      }

      if (action === 'match-select') {
        var pid = target.getAttribute('data-pid');
        var leftId = target.getAttribute('data-left-id');
        var rightId = target.value;
        if (!matchMap[pid]) return;
        var entry = state.matching[pid] || { assignments: {}, checked: false };
        if (entry.checked) return;
        var assigns = Object.assign({}, entry.assignments);

        if (!rightId) {
          delete assigns[leftId];
        } else {
          Object.keys(assigns).forEach(function (k) {
            if (assigns[k] === rightId) delete assigns[k];
          });
          assigns[leftId] = rightId;
        }
        state.matching[pid] = { assignments: assigns, checked: false };
        activeMatchingLeft[pid] = null;
        saveState(state);
        updateSingleCard('matching', pid);
      }
    });

    /* Initial Render */
    buildShell();
    renderDashboard();
    renderToolbar();
    renderList();
  }

  window.PSAS.quizEngine = {
    mount: mount
  };
})();
