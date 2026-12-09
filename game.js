/* game.js - cartoon jigsaw puzzle */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var BOX = 1000;
  var LEVELS = [
    { cols: 2, rows: 2, key: 'easy' },
    { cols: 3, rows: 3, key: 'medium' },
    { cols: 4, rows: 4, key: 'hard' },
    { cols: 7, rows: 7, key: 'pro' }
  ];

  var T = {
    ar: {
      name: 'بازل', sub: 'جمّع القطع وطلّع الصورة', pickPic: 'اختار صورة', pickDiff: 'اختار الصعوبة',
      easy: 'سهل', medium: 'متوسط', hard: 'صعب', pro: 'محترف', pieces: 'قطع', piece: 'قطعة',
      time: 'الوقت', moves: 'الحركات', placed: 'القطع', hint: 'مساعدة', hintOn: 'مساعدة',
      back: 'رجوع', win: 'مبروك!', winSub: 'خلّصت الصورة كاملة', next: 'الصورة اللي بعدها',
      again: 'أعيد الصورة', all: 'كل الصور', best: 'أفضل وقت', done: 'خلصت',
      tip: 'اسحب القطعة لمكانها، أو دوس عليها وبعدين دوس على مكانها في الشبكة',
      sound: 'الصوت', start: 'ابدأ', breakApart: 'فك البازل', breakHint: 'رجّع كل القطع تاني'
    },
    en: {
      name: 'Puzzle', sub: 'Fit the pieces together', pickPic: 'Pick a picture', pickDiff: 'Pick a difficulty',
      easy: 'Easy', medium: 'Medium', hard: 'Hard', pro: 'Pro', pieces: 'pieces', piece: 'piece',
      time: 'Time', moves: 'Moves', placed: 'Placed', hint: 'Hint', hintOn: 'Hint on',
      back: 'Back', win: 'You did it!', winSub: 'Picture complete', next: 'Next picture',
      again: 'Play again', all: 'All pictures', best: 'Best time', done: 'Done',
      tip: 'Drag a piece into place, or tap it and then tap its spot on the grid',
      sound: 'Sound', start: 'Start', breakApart: 'Break apart', breakHint: 'Send every piece back to the tray'
    }
  };

  var state = {
    lang: 'ar', sound: true, screen: 'gallery', pic: 0, cols: 3, rows: 3,
    pieces: [], placed: 0, moves: 0, t0: 0, elapsed: 0, timer: null,
    sel: -1, drag: null, solved: false
  };

  var $ = function (id) { return document.getElementById(id); };
  var t = function (k) { return T[state.lang][k]; };
  var fmtTime = function (ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    var m = Math.floor(s / 60);
    s = s % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  };

  /* ------------------------------------------------------------ storage */
  function store(key, val) {
    try {
      if (val === undefined) { var v = localStorage.getItem(key); return v ? JSON.parse(v) : null; }
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { /* private mode or sandboxed frame */ }
    return null;
  }
  var mem = {};
  function getPref(k, d) { var v = store('pz.' + k); if (v === null) v = (k in mem ? mem[k] : d); return v; }
  function setPref(k, v) { mem[k] = v; store('pz.' + k, v); }

  /* -------------------------------------------------------------- audio */
  var ac = null;
  /* a context created outside a tap, or paused by the system, stays silent
     until it is resumed, so always wake it up before scheduling a note */
  function audioCtx() {
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac && ac.state !== 'running' && ac.resume) ac.resume();
      return ac;
    } catch (e) { return null; }
  }
  function tone(freq, dur, type, vol, delay) {
    if (!state.sound) return;
    try {
      var ctx = audioCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + (delay || 0);
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    } catch (e) { /* audio unavailable */ }
  }
  function sndSnap() { tone(660, 0.12, 'triangle', 0.10); tone(990, 0.10, 'sine', 0.06, 0.05); }
  function sndWrong() { tone(150, 0.16, 'sawtooth', 0.06); }
  function sndWin() {
    [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.26, 'triangle', 0.10, i * 0.11); });
  }

  /* ------------------------------------------------------- jigsaw geometry */
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function arcCubics(cx, cy, r, a1, a2) {
    var out = [], delta = a2 - a1, n = Math.max(1, Math.ceil(Math.abs(delta) / (Math.PI / 2))), step = delta / n;
    var k = 4 / 3 * Math.tan(step / 4);
    for (var i = 0; i < n; i++) {
      var s0 = a1 + i * step, s1 = s0 + step;
      out.push([
        { x: cx + r * Math.cos(s0) - k * r * Math.sin(s0), y: cy + r * Math.sin(s0) + k * r * Math.cos(s0) },
        { x: cx + r * Math.cos(s1) + k * r * Math.sin(s1), y: cy + r * Math.sin(s1) - k * r * Math.cos(s1) },
        { x: cx + r * Math.cos(s1), y: cy + r * Math.sin(s1) }
      ]);
    }
    return out;
  }

  /* one edge from p0 to p1, returned as segments so both pieces that share it
     can walk exactly the same curve (one forward, one backward) */
  function edgeSegs(p0, p1, s, jitter, unit) {
    var L = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    var ex = (p1.x - p0.x) / L, ey = (p1.y - p0.y) / L;
    var nx = -ey, ny = ex;
    function M(x, y) { return { x: p0.x + ex * x + nx * (-s * y), y: p0.y + ey * x + ny * (-s * y) }; }
    var segs = [];
    function line(p) { segs.push({ t: 'L', to: p }); }
    if (!s) { line(p1); }
    else {
      var u = unit || L;
      var tc = (0.5 + jitter.shift * 0.035) * L;
      var r = (0.122 + jitter.depth * 0.010) * u;
      var d = 0.86 * r;
      var h = Math.sqrt(r * r - d * d);
      var a1 = Math.atan2(d, -h), a2 = Math.atan2(d, h);
      while (a2 < a1) a2 += Math.PI * 2;
      line(M(tc - h, 0));
      arcCubics(tc, -d, r, a1, a2).forEach(function (seg) {
        segs.push({ t: 'C', c1: M(seg[0].x, seg[0].y), c2: M(seg[1].x, seg[1].y), to: M(seg[2].x, seg[2].y) });
      });
      line(M(tc + h, 0));
      line(p1);
    }
    var cur = p0;
    segs.forEach(function (g) { g.from = cur; cur = g.to; });
    return segs;
  }

  function fmtPt(p) { return p.x.toFixed(2) + ' ' + p.y.toFixed(2); }
  function segsPath(segs, reverse) {
    var out = '', i, g;
    if (!reverse) {
      for (i = 0; i < segs.length; i++) {
        g = segs[i];
        out += (g.t === 'L') ? ' L' + fmtPt(g.to) : ' C' + fmtPt(g.c1) + ' ' + fmtPt(g.c2) + ' ' + fmtPt(g.to);
      }
    } else {
      for (i = segs.length - 1; i >= 0; i--) {
        g = segs[i];
        out += (g.t === 'L') ? ' L' + fmtPt(g.from) : ' C' + fmtPt(g.c2) + ' ' + fmtPt(g.c1) + ' ' + fmtPt(g.from);
      }
    }
    return out;
  }

  function buildPieces(cols, rows, seed) {
    var cw = BOX / cols, ch = BOX / rows, unit = Math.min(cw, ch), rand = rng(seed);
    var jit = function () { return { shift: rand() * 2 - 1, depth: rand() * 2 - 1 }; };
    var EH = [], EV = [], r, c;
    for (r = 0; r <= rows; r++) {
      EH.push([]); EV.push([]);
      for (c = 0; c <= cols; c++) { EH[r].push(null); EV[r].push(null); }
    }
    /* horizontal edges live at EH[between-row][col], drawn left to right */
    for (r = 1; r < rows; r++) for (c = 0; c < cols; c++) {
      EH[r][c] = edgeSegs({ x: c * cw, y: r * ch }, { x: (c + 1) * cw, y: r * ch }, rand() < 0.5 ? 1 : -1, jit(), unit);
    }
    /* vertical edges live at EV[row][between-col], drawn top to bottom */
    for (r = 0; r < rows; r++) for (c = 1; c < cols; c++) {
      EV[r][c] = edgeSegs({ x: c * cw, y: r * ch }, { x: c * cw, y: (r + 1) * ch }, rand() < 0.5 ? 1 : -1, jit(), unit);
    }

    var pieces = [];
    for (r = 0; r < rows; r++) {
      for (c = 0; c < cols; c++) {
        var x0 = c * cw, y0 = r * ch, x1 = x0 + cw, y1 = y0 + ch;
        var d = 'M' + x0.toFixed(2) + ' ' + y0.toFixed(2);
        d += (r === 0) ? (' L' + x1.toFixed(2) + ' ' + y0.toFixed(2)) : segsPath(EH[r][c], false);
        d += (c === cols - 1) ? (' L' + x1.toFixed(2) + ' ' + y1.toFixed(2)) : segsPath(EV[r][c + 1], false);
        d += (r === rows - 1) ? (' L' + x0.toFixed(2) + ' ' + y1.toFixed(2)) : segsPath(EH[r + 1][c], true);
        d += (c === 0) ? (' L' + x0.toFixed(2) + ' ' + y0.toFixed(2)) : segsPath(EV[r][c], true);
        d += ' Z';
        var bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
        function grow(p) {
          if (p.x < bx0) bx0 = p.x; if (p.y < by0) by0 = p.y;
          if (p.x > bx1) bx1 = p.x; if (p.y > by1) by1 = p.y;
        }
        grow({ x: x0, y: y0 }); grow({ x: x1, y: y1 });
        [EH[r] && EH[r][c], EV[r] && EV[r][c + 1], EH[r + 1] && EH[r + 1][c], EV[r] && EV[r][c]].forEach(function (segs) {
          if (!segs) return;
          segs.forEach(function (g) { grow(g.from); grow(g.to); if (g.c1) { grow(g.c1); grow(g.c2); } });
        });
        pieces.push({ r: r, c: c, d: d, box: { x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0 }, placed: false });
      }
    }
    return pieces;
  }

  /* -------------------------------------------------------------- svg bits */
  function svgEl(name, attrs) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) if (attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    return e;
  }
  function clipId(i) { return 'clip-' + state.cols + 'x' + state.rows + '-' + i; }
  function pieceMarkup(i) {
    var p = state.pieces[i];
    var b = p.box;
    return '<svg viewBox="' + b.x.toFixed(1) + ' ' + b.y.toFixed(1) + ' ' + b.w.toFixed(1) + ' ' + b.h.toFixed(1) +
      '" preserveAspectRatio="xMidYMid meet">' +
      '<g clip-path="url(#' + clipId(i) + ')"><use href="#' + sceneId() + '"/></g>' +
      '<path class="edge" d="' + p.d + '" vector-effect="non-scaling-stroke"/></svg>';
  }
  function sceneId() { return 'scene-' + SCENES[state.pic].id; }
  function sceneSvg(extra) {
    return '<svg viewBox="0 0 1000 1000" ' + (extra || '') + '><use href="#' + sceneId() + '"/></svg>';
  }

  /* ---------------------------------------------------------------- screens */
  function show(name) {
    state.screen = name;
    ['gallery', 'diff', 'board'].forEach(function (s) {
      $('s-' + s).classList.toggle('active', s === name);
    });
    $('backBtn').hidden = (name === 'gallery');
    if (name !== 'board') stopTimer();
  }

  function renderGallery() {
    var html = '<div class="screen-title"><span class="dot"></span>' + t('pickPic') + '</div><div class="gallery">';
    SCENES.forEach(function (s, i) {
      var done = getPref('done.' + s.id, false);
      html += '<button class="card" type="button" data-pic="' + i + '">' +
        '<svg viewBox="0 0 1000 1000" aria-hidden="true"><use href="#scene-' + s.id + '"/></svg>' +
        '<span class="card-foot"><span class="card-name">' + (state.lang === 'ar' ? s.ar : s.en) + '</span>' +
        (done ? '<span class="card-badge done">✓</span>' : '') + '</span></button>';
    });
    html += '</div>';
    var el = $('s-gallery');
    el.innerHTML = html;
    el.querySelectorAll('.card').forEach(function (b) {
      b.addEventListener('click', function () { state.pic = +b.dataset.pic; renderDiff(); show('diff'); });
    });
  }

  function renderDiff() {
    var s = SCENES[state.pic];
    var html = '<div class="diff-wrap">' +
      '<div class="preview-card">' + sceneSvg() +
      '<div class="pv-name">' + (state.lang === 'ar' ? s.ar : s.en) + '</div></div>' +
      '<div class="screen-title" style="margin:0 2px 2px"><span class="dot"></span>' + t('pickDiff') + '</div>' +
      '<div class="diffs">';
    LEVELS.forEach(function (lvl) {
      var count = lvl.cols * lvl.rows;
      var best = getPref('best.' + s.id + '.' + lvl.cols + 'x' + lvl.rows, null);
      var cells = '';
      for (var k = 0; k < count; k++) cells += '<i></i>';
      html += '<button class="diff-btn" type="button" data-cols="' + lvl.cols + '" data-rows="' + lvl.rows + '">' +
        '<span class="grid-ico" style="grid-template-columns:repeat(' + lvl.cols + ',1fr);grid-template-rows:repeat(' + lvl.rows + ',1fr)">' + cells + '</span>' +
        '<span class="d-txt"><span class="d-name">' + t(lvl.key) + '</span>' +
        '<span class="d-sub">' + lvl.cols + '×' + lvl.rows + ' · ' + count + ' ' + t('pieces') + '</span>' +
        '<span class="d-best">' + (best ? t('best') + ' · ' + fmtTime(best.ms) : '') + '</span></span>' +
        '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>';
    });
    html += '</div></div>';
    var el = $('s-diff');
    el.innerHTML = html;
    el.querySelectorAll('.diff-btn').forEach(function (b) {
      b.addEventListener('click', function () { startGame(+b.dataset.cols, +b.dataset.rows); });
    });
  }

  /* ------------------------------------------------------------ board setup */
  var boardEl = null, trayEl = null, scalePx = 1, boardRect = null;

  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h >>> 0;
  }

  function startGame(cols, rows) {
    state.cols = cols; state.rows = rows;
    state.pieces = buildPieces(cols, rows, hash(SCENES[state.pic].id + '-' + cols + 'x' + rows));
    state.placed = 0; state.moves = 0; state.solved = false; state.sel = -1;
    state.elapsed = 0;
    renderBoard();
    show('board');
    startTimer();
  }

  function renderBoard() {
    var cols = state.cols, rows = state.rows, count = cols * rows;
    var cells = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      cells += '<rect class="slot" x="' + (c * BOX / cols) + '" y="' + (r * BOX / rows) + '" width="' + (BOX / cols) + '" height="' + (BOX / rows) + '" data-r="' + r + '" data-c="' + c + '"/>';
    }
    var el = $('s-board');
    el.innerHTML =
      '<div class="hud">' +
      '<div class="hud-item"><span class="hud-k" data-k="time">' + t('time') + '</span><span class="hud-v" id="hudTime">0:00</span></div>' +
      '<div class="hud-item"><span class="hud-k" data-k="moves">' + t('moves') + '</span><span class="hud-v" id="hudMoves">0</span></div>' +
      '<div class="hud-item"><span class="hud-k" data-k="placed">' + t('placed') + '</span><span class="hud-v" id="hudPlaced">0/' + count + '</span></div>' +
      '<button class="hud-break" id="breakBtn" type="button" title="' + t('breakHint') + '">' +
      '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 4h6v3a2 2 0 1 0 4 0V4h6v6h-3a2 2 0 1 0 0 4h3v6h-6v-3a2 2 0 1 0-4 0v3H4v-6h3a2 2 0 1 0 0-4H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>' +
      '<span>' + t('breakApart') + '</span></button>' +
      '</div>' +
      '<div class="board-area"><svg class="board" id="board" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid meet"></svg></div>' +
      '<div class="tray" id="tray" style="--cols:4"></div>';

    boardEl = $('board');
    trayEl = $('tray');

    var defs = '<defs>';
    state.pieces.forEach(function (p, i) {
      /* grow each piece a hair so neighbouring pieces overlap instead of
         leaving a hairline seam where their anti-aliased edges meet */
      var cx = p.box.x + p.box.w / 2, cy = p.box.y + p.box.h / 2;
      defs += '<clipPath id="' + clipId(i) + '" clipPathUnits="userSpaceOnUse"><path d="' + p.d +
        '" transform="translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ') scale(1.006) translate(' +
        (-cx).toFixed(2) + ' ' + (-cy).toFixed(2) + ')"/></clipPath>';
    });
    defs += '<mask id="placedMask" maskUnits="userSpaceOnUse" x="-30" y="-30" width="1060" height="1060">' +
      '<rect x="-30" y="-30" width="1060" height="1060" fill="#000"/><g id="placedShapes"></g></mask></defs>';
    boardEl.innerHTML = defs +
      '<g id="gridLayer">' + cells + '</g>' +
      '<g id="placedLayer"><g id="placedArt" mask="url(#placedMask)"><use href="#' + sceneId() + '"/></g></g>';

    var order = [];
    for (var i = 0; i < state.pieces.length; i++) order.push(i);
    for (var k = order.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1)), tmp = order[k]; order[k] = order[j]; order[j] = tmp;
    }
    state.order = order;
    trayEl.innerHTML = order.map(function (i) {
      return '<div class="tray-cell" data-i="' + i + '">' + pieceMarkup(i) + '</div>';
    }).join('');

    $('breakBtn').addEventListener('click', breakApart);
    boardEl.addEventListener('click', onBoardClick);
    trayEl.addEventListener('pointerdown', onTrayDown);
    updateHud();
    requestAnimationFrame(layout);
  }

  function measure() {
    boardRect = boardEl.getBoundingClientRect();
    scalePx = boardRect.width / BOX;
  }

  /* size the board and the tray together so every piece stays on one screen */
  function visibleH() {
    var vv = window.visualViewport;
    var h = (vv && vv.height) ? vv.height : (window.innerHeight || document.documentElement.clientHeight);
    return Math.round(h);
  }

  function layout() {
    if (!boardEl || !trayEl) return;
    var main = $('s-board');
    var hud = main.querySelector('.hud');
    var vh = visibleH();
    document.documentElement.style.setProperty('--vvh', vh + 'px');
    var mainRect = main.getBoundingClientRect();
    var W = Math.floor(mainRect.width - 24);              /* board-screen side padding */
    var avail = Math.floor(vh - mainRect.top - 8);        /* real room down to the visible bottom */
    var hudH = hud ? hud.offsetHeight : 56;
    var N = state.cols * state.rows;
    var aspect = state.rows / state.cols;                 /* piece width / height */
    var gap = 6, pad = 8, bd = 2, trayGap = 10;
    var room = Math.max(170, avail - hudH - trayGap);
    /* try to keep pieces finger-sized first, then settle for smaller ones;
       only if nothing fits do we cap the tray and let it scroll */
    /* score every tray shape: a big board matters most, then finger-sized
       pieces, so 49 pieces get a wide flat tray instead of seven tall rows */
    var best = null, bestScore = -1;
    for (var tc = 4; tc <= 12; tc++) {
      var tr = Math.ceil(N / tc);
      var cellW = (W - pad * 2 - bd - (tc - 1) * gap) / tc;
      if (cellW < 26) continue;
      var cellH = cellW / aspect;
      var trayH = tr * cellH + (tr - 1) * gap + pad * 2 + bd;
      var board = Math.min(W, room - trayH);
      if (board < 140) continue;
      var score = board + 3 * Math.min(cellW, 40);
      if (score > bestScore) { bestScore = score; best = { cols: tc, cellW: cellW, cellH: cellH, board: board }; }
    }
    if (!best) {
      /* very short screen: keep the tray inside its own box and let it scroll */
      var tc2 = 10, tr2 = Math.ceil(N / tc2);
      var cw2 = (W - pad * 2 - bd - (tc2 - 1) * gap) / tc2;
      var trayMax = Math.max(104, Math.round(room * 0.55));
      best = { cols: tc2, cellW: cw2, cellH: cw2 / aspect, board: Math.max(120, room - trayMax - 8), scroll: trayMax };
    }
    trayEl.style.setProperty('--cols', best.cols);
    trayEl.style.setProperty('--cell-w', best.cellW.toFixed(1) + 'px');
    trayEl.style.setProperty('--cell-h', best.cellH.toFixed(1) + 'px');
    trayEl.style.maxHeight = best.scroll ? best.scroll + 'px' : 'none';
    trayEl.style.overflowY = best.scroll ? 'auto' : 'hidden';
    var size = Math.max(120, Math.floor(best.board));
    boardEl.style.width = size + 'px';
    boardEl.style.height = size + 'px';
    measure();
    fitGuard(room);
  }

  /* last safety pass: the board sits fully above the tray, the tray fully inside the screen */
  function fitGuard(room) {
    for (var k = 0; k < 6; k++) {
      var b = boardEl.getBoundingClientRect(), tr = trayEl.getBoundingClientRect();
      var vh = visibleH();
      var overlap = (b.bottom + 8) - tr.top;
      var below = tr.bottom - (vh - 2);
      var shrink = Math.max(overlap, below, 0);
      if (shrink <= 0.5) return;
      var size = Math.round(b.width - shrink);
      if (size < 120) {
        /* the board cannot give any more: cap the tray and let it scroll inside itself */
        var cap = Math.max(96, Math.round(room - b.height - 8));
        trayEl.style.maxHeight = cap + 'px';
        trayEl.style.overflowY = 'auto';
        continue;
      }
      boardEl.style.width = size + 'px';
      boardEl.style.height = size + 'px';
      measure();
    }
  }

  function updateHud() {
    var a = $('hudMoves'), b = $('hudPlaced'), k = $('breakBtn');
    if (a) a.textContent = state.moves;
    if (b) b.textContent = state.placed + '/' + (state.cols * state.rows);
    if (k) k.disabled = (state.placed === 0);
  }

  /* send every placed piece back to the tray and restart the attempt */
  function breakApart() {
    if (!boardEl || !trayEl || state.placed === 0) return;
    state.pieces.forEach(function (p) { p.placed = false; });
    state.placed = 0; state.moves = 0; state.sel = -1; state.solved = false;
    var shapes = $('placedShapes');
    if (shapes) shapes.innerHTML = '';
    Array.prototype.forEach.call(boardEl.querySelectorAll('.slot'), function (s) { s.style.visibility = ''; });
    var pl = $('placedLayer');
    if (pl) Array.prototype.forEach.call(pl.querySelectorAll('.flash'), function (f) { f.remove(); });
    Array.prototype.forEach.call(trayEl.querySelectorAll('.tray-cell'), function (c) {
      c.classList.remove('used', 'hide', 'sel');
      c.innerHTML = pieceMarkup(+c.dataset.i);
    });
    state.elapsed = 0;
    startTimer();
    updateHud();
    tone(360, 0.08, 'triangle', 0.06);
    requestAnimationFrame(function () { layout(); });
  }

  /* ----------------------------------------------------------------- timer */
  function startTimer() {
    stopTimer();
    state.t0 = Date.now() - state.elapsed;
    state.timer = setInterval(function () {
      state.elapsed = Date.now() - state.t0;
      var el = $('hudTime');
      if (el) el.textContent = fmtTime(state.elapsed);
    }, 250);
    var el = $('hudTime');
    if (el) el.textContent = fmtTime(state.elapsed);
  }
  function stopTimer() { if (state.timer) { clearInterval(state.timer); state.timer = null; } }

  /* ------------------------------------------------------------------ drag */
  function onTrayDown(ev) {
    var cellEl = ev.target.closest ? ev.target.closest('.tray-cell') : null;
    if (!cellEl || state.drag || state.solved) return;
    var i = +cellEl.dataset.i;
    if (state.pieces[i].placed || cellEl.classList.contains('used')) return;
    ev.preventDefault();
    measure();
    var p = state.pieces[i];
    var gw = p.box.w * scalePx, gh = p.box.h * scalePx;
    var lift = Math.min(58, gh * 0.42);
    var ghost = document.createElement('div');
    ghost.className = 'ghost';
    ghost.style.width = gw + 'px';
    ghost.style.height = gh + 'px';
    ghost.innerHTML = pieceMarkup(i);
    document.body.appendChild(ghost);
    state.drag = {
      i: i, ghost: ghost, lift: lift, moved: false, cell: cellEl,
      x0: ev.clientX, y0: ev.clientY, gw: gw, gh: gh, pid: ev.pointerId
    };
    moveGhost(ev.clientX, ev.clientY);
    cellEl.setPointerCapture && cellEl.setPointerCapture(ev.pointerId);
    cellEl.addEventListener('pointermove', onDragMove);
    cellEl.addEventListener('pointerup', onDragUp);
    cellEl.addEventListener('pointercancel', onDragUp);
  }

  function moveGhost(x, y) {
    var d = state.drag;
    d.ghost.style.transform = 'translate3d(' + (x - d.gw / 2) + 'px,' + (y - d.lift - d.gh / 2) + 'px,0)';
  }

  function onDragMove(ev) {
    var d = state.drag;
    if (!d) return;
    ev.preventDefault();
    if (Math.hypot(ev.clientX - d.x0, ev.clientY - d.y0) > 9) d.moved = true;
    moveGhost(ev.clientX, ev.clientY);
  }

  function onDragUp(ev) {
    var d = state.drag;
    if (!d) return;
    var cellEl = d.cell;
    cellEl.removeEventListener('pointermove', onDragMove);
    cellEl.removeEventListener('pointerup', onDragUp);
    cellEl.removeEventListener('pointercancel', onDragUp);
    state.drag = null;
    var p = state.pieces[d.i];
    /* a tap always just selects: never treat it as a drop, even when the tray
       sits close enough under the board that the lifted point lands on it */
    if (!d.moved) {
      d.ghost.remove();
      selectPiece(state.sel === d.i ? -1 : d.i);
      return;
    }
    var over = inBoard(ev.clientX, ev.clientY - d.lift);
    if (over) {
      var rc = cellAt(ev.clientX, ev.clientY - d.lift);
      if (rc && rc.r === p.r && rc.c === p.c) {
        placePiece(d.i, d.ghost);
      } else {
        state.moves++; updateHud(); sndWrong();
        var g = d.ghost;
        g.style.transition = 'transform .22s ease, opacity .22s ease';
        g.style.opacity = '0';
        g.style.transform += ' scale(.7)';
        setTimeout(function () { g.remove(); }, 240);
        if (cellEl) { cellEl.classList.add('hide'); setTimeout(function () { cellEl.classList.remove('hide'); }, 180); }
      }
      return;
    }
    d.ghost.remove();
  }

  function inBoard(x, y) {
    if (!boardRect) measure();
    return x >= boardRect.left && x <= boardRect.right && y >= boardRect.top && y <= boardRect.bottom;
  }
  function cellAt(x, y) {
    var bx = (x - boardRect.left) / scalePx, by = (y - boardRect.top) / scalePx;
    var c = Math.floor(bx / (BOX / state.cols)), r = Math.floor(by / (BOX / state.rows));
    if (r < 0 || c < 0 || r >= state.rows || c >= state.cols) return null;
    return { r: r, c: c };
  }

  function selectPiece(i) {
    state.sel = i;
    Array.prototype.forEach.call(trayEl.querySelectorAll('.tray-cell'), function (c) {
      c.classList.toggle('sel', +c.dataset.i === i);
    });
    if (i >= 0) tone(520, 0.07, 'sine', 0.05);
  }

  function onBoardClick(ev) {
    if (state.sel < 0 || state.solved || state.drag) return;
    var rc = cellAt(ev.clientX, ev.clientY);
    if (!rc) return;
    var i = state.sel, p = state.pieces[i];
    if (rc.r === p.r && rc.c === p.c) {
      var cellEl = trayEl.querySelector('.tray-cell[data-i="' + i + '"]');
      placePiece(i, cellEl);
      selectPiece(-1);
    } else {
      state.moves++; updateHud(); sndWrong();
    }
  }

  /* --------------------------------------------------------------- placing */
  function placePiece(i, fromEl) {
    var p = state.pieces[i];
    if (p.placed) return;
    p.placed = true;
    state.placed++;
    /* the picture is drawn once for the whole board and clipped to the union of
       the placed pieces, so neighbouring pieces never leave a seam */
    var shapes = $('placedShapes');
    if (shapes) shapes.appendChild(svgEl('path', { d: p.d, fill: '#fff', stroke: '#fff', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
    var slot = boardEl.querySelector('.slot[data-r="' + p.r + '"][data-c="' + p.c + '"]');
    if (slot) setTimeout(function () { slot.style.visibility = 'hidden'; }, 560);
    var flash = svgEl('path', { 'class': 'flash', d: p.d });
    if (fromEl && fromEl.classList && fromEl.classList.contains('ghost')) {
      var gr = fromEl.getBoundingClientRect();
      var dx = (gr.left - boardRect.left) / scalePx - p.box.x;
      var dy = (gr.top - boardRect.top) / scalePx - p.box.y;
      flash.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    }
    $('placedLayer').appendChild(flash);
    requestAnimationFrame(function () {
      flash.style.transform = 'translate(0px,0px)';
    });
    setTimeout(function () { flash.remove(); }, 560);
    var cellEl = fromEl && fromEl.classList && fromEl.classList.contains('tray-cell') ? fromEl :
      trayEl.querySelector('.tray-cell[data-i="' + i + '"]');
    if (cellEl) {
      cellEl.classList.add('hide');
      setTimeout(function () {
        cellEl.classList.remove('hide');
        cellEl.classList.add('used');
        cellEl.innerHTML = '';
      }, 180);
    }
    if (fromEl && fromEl.classList && fromEl.classList.contains('ghost')) fromEl.remove();
    state.moves++;
    updateHud();
    sndSnap();
    if (state.placed === state.cols * state.rows) finish();
  }

  /* ------------------------------------------------------------------- win */
  function finish() {
    state.solved = true;
    stopTimer();
    var s = SCENES[state.pic];
    var key = 'best.' + s.id + '.' + state.cols + 'x' + state.rows;
    var prev = getPref(key, null);
    if (!prev || state.elapsed < prev.ms) setPref(key, { ms: state.elapsed, moves: state.moves });
    setPref('done.' + s.id, true);
    sndWin();
    setTimeout(showWin, 420);
  }

  function showWin() {
    var s = SCENES[state.pic];
    var conf = '';
    var colors = ['#FFC24B', '#4FD1A5', '#4FC3F7', '#F06292', '#FF8A65', '#C792EA'];
    for (var i = 0; i < 30; i++) {
      var left = Math.random() * 100, dur = 1.6 + Math.random() * 1.6, delay = Math.random() * 0.6;
      conf += '<i style="left:' + left.toFixed(1) + '%;background:' + colors[i % colors.length] +
        ';animation-duration:' + dur.toFixed(2) + 's;animation-delay:' + delay.toFixed(2) + 's"></i>';
    }
    var el = $('win');
    el.innerHTML = '<div class="confetti">' + conf + '</div>' +
      '<div class="win-card">' +
      '<div class="win-art">' + sceneSvg() + '</div>' +
      '<div class="win-title">' + t('win') + '</div>' +
      '<div class="win-sub">' + (state.lang === 'ar' ? s.ar : s.en) + ' · ' + t('winSub') + '</div>' +
      '<div class="win-stats">' +
      '<div class="win-stat"><b>' + fmtTime(state.elapsed) + '</b><span>' + t('time') + '</span></div>' +
      '<div class="win-stat"><b>' + state.moves + '</b><span>' + t('moves') + '</span></div>' +
      '<div class="win-stat"><b>' + state.pieces.length + '</b><span>' + t('pieces') + '</span></div>' +
      '</div>' +
      '<div class="win-actions">' +
      '<button class="btn primary" type="button" id="winNext">' + t('next') + '</button>' +
      '<button class="btn" type="button" id="winAgain">' + t('again') + '</button>' +
      '<button class="btn plain" type="button" id="winAll">' + t('all') + '</button>' +
      '</div></div>';
    el.hidden = false;
    $('winNext').addEventListener('click', function () {
      el.hidden = true;
      state.pic = (state.pic + 1) % SCENES.length;
      startGame(state.cols, state.rows);
    });
    $('winAgain').addEventListener('click', function () { el.hidden = true; startGame(state.cols, state.rows); });
    $('winAll').addEventListener('click', function () { el.hidden = true; renderGallery(); show('gallery'); });
  }

  /* ------------------------------------------------------------ chrome/lang */
  var SOUND_ON = '<path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>';
  var SOUND_OFF = '<path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M17 9l4 6M21 9l-4 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>';

  function applyChrome() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    $('appName').textContent = t('name');
    $('appSub').textContent = t('sub');
    $('langBtn').textContent = state.lang === 'ar' ? 'EN' : 'ع';
    $('soundIcon').innerHTML = state.sound ? SOUND_ON : SOUND_OFF;
    $('backBtn').setAttribute('aria-label', t('back'));
    $('soundBtn').setAttribute('aria-label', t('sound'));
    if (state.screen === 'gallery') renderGallery();
    else if (state.screen === 'diff') renderDiff();
    else if (state.screen === 'board') {
      document.querySelectorAll('[data-k]').forEach(function (n) {
        n.textContent = t(n.dataset.k);
      });
    }
  }

  function goBack() {
    if (state.screen === 'board') { stopTimer(); renderDiff(); show('diff'); }
    else if (state.screen === 'diff') { renderGallery(); show('gallery'); }
  }

  /* ------------------------------------------------------------------- boot */
  function boot() {
    $('artdefs').innerHTML = SCENES.map(function (s) { return '<g id="scene-' + s.id + '">' + s.svg + '</g>'; }).join('');
    /* first visit is always Arabic, whatever the phone language is; only an
       explicit tap on the language button switches and sticks */
    state.lang = getPref('lang2', 'ar') === 'en' ? 'en' : 'ar';
    state.sound = getPref('sound', true) !== false;

    $('langBtn').addEventListener('click', function () {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      setPref('lang2', state.lang);
      applyChrome();
    });
    $('soundBtn').addEventListener('click', function () {
      state.sound = !state.sound;
      setPref('sound', state.sound);
      $('soundIcon').innerHTML = state.sound ? SOUND_ON : SOUND_OFF;
      if (state.sound) tone(660, 0.1, 'triangle', 0.09);
    });
    $('backBtn').addEventListener('click', goBack);
    document.addEventListener('pointerdown', function () { if (state.sound) audioCtx(); }, { passive: true });
    window.addEventListener('resize', function () { if (state.screen === 'board') layout(); });
    window.addEventListener('orientationchange', function () { setTimeout(function () { if (state.screen === 'board') layout(); }, 220); });

    var q = new URLSearchParams(location.search);
    var pic = q.get('pic');
    var n = q.get('n');
    if (pic !== null) state.pic = Math.max(0, Math.min(SCENES.length - 1, parseInt(pic, 10) || 0));
    if (q.get('lang') === 'en') state.lang = 'en';

    applyChrome();
    var screen = q.get('screen');
    if (screen === 'board') {
      var cols = parseInt(q.get('cols'), 10) || parseInt(n, 10) || 3;
      var rows = parseInt(q.get('rows'), 10) || parseInt(n, 10) || 3;
      startGame(cols, rows);
      var demo = q.get('demo');
      if (demo) runDemo(demo);
    } else if (screen === 'diff') {
      renderDiff(); show('diff');
    } else {
      renderGallery(); show('gallery');
    }
  }

  /* deterministic states used for review screenshots */
  function runDemo(kind) {
    var total = state.cols * state.rows;
    var target = kind === 'win' ? total : Math.round(total * 0.45);
    var idx = [];
    for (var i = 0; i < total; i++) idx.push(i);
    idx.sort(function (a, b) {
      var pa = state.pieces[a], pb = state.pieces[b];
      return (pa.r + pa.c) - (pb.r + pb.c);
    });
    idx.slice(0, target).forEach(function (i) {
      var p = state.pieces[i];
      p.placed = true; state.placed++;
      var shapes = $('placedShapes');
      if (shapes) shapes.appendChild(svgEl('path', { d: p.d, fill: '#fff', stroke: '#fff', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      var slot = boardEl.querySelector('.slot[data-r="' + p.r + '"][data-c="' + p.c + '"]');
      if (slot) slot.style.visibility = 'hidden';
      var cellEl = trayEl.querySelector('.tray-cell[data-i="' + i + '"]');
      if (cellEl) { cellEl.classList.add('used'); cellEl.innerHTML = ''; }
    });
    state.moves = kind === 'win' ? total : target + 3;
    state.elapsed = kind === 'win' ? 96000 : 47000;
    state.t0 = Date.now() - state.elapsed;
    updateHud();
    var el = $('hudTime'); if (el) el.textContent = fmtTime(state.elapsed);
    if (kind === 'win') { state.solved = true; stopTimer(); setTimeout(showWin, 60); }
  }

  /* small handle used by the automated check */
  window.__pz = {
    state: state,
    liftFor: function (i) { var p = state.pieces[i]; return Math.min(58, p.box.h * scalePx * 0.42); },
    cellCenter: function (r, c) {
      var rc = boardEl.getBoundingClientRect();
      return { x: rc.left + (c + 0.5) * rc.width / state.cols, y: rc.top + (r + 0.5) * rc.height / state.rows };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
