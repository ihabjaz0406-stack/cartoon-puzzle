/* art.js - flat cartoon scenes drawn as SVG, viewBox 0 0 1000 1000.
   Everything is vector, so every piece stays sharp at any screen density. */
(function () {
  'use strict';

  function rnd(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }

  function stars(n, seed, maxY) {
    var r = rnd(seed), out = '';
    for (var i = 0; i < n; i++) {
      var x = r() * 1000, y = r() * (maxY || 780), rad = 1.4 + r() * 3.2, o = 0.35 + r() * 0.65;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + rad.toFixed(1) +
        '" fill="#fff" opacity="' + o.toFixed(2) + '"/>';
    }
    return out;
  }

  function sparkle(x, y, s, fill) {
    return '<path d="M' + x + ' ' + (y - s) + ' L' + (x + s * 0.28) + ' ' + (y - s * 0.28) + ' L' + (x + s) + ' ' + y +
      ' L' + (x + s * 0.28) + ' ' + (y + s * 0.28) + ' L' + x + ' ' + (y + s) + ' L' + (x - s * 0.28) + ' ' + (y + s * 0.28) +
      ' L' + (x - s) + ' ' + y + ' L' + (x - s * 0.28) + ' ' + (y - s * 0.28) + ' Z" fill="' + fill + '"/>';
  }

  function cloud(x, y, s, fill) {
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="' + (fill || '#fff') + '">' +
      '<ellipse cx="0" cy="6" rx="78" ry="40"/><ellipse cx="62" cy="18" rx="54" ry="30"/>' +
      '<ellipse cx="-62" cy="20" rx="48" ry="26"/><ellipse cx="10" cy="-14" rx="46" ry="30"/></g>';
  }

  function gull(x, y, s, fill) {
    return '<path transform="translate(' + x + ',' + y + ') scale(' + s + ')" d="M-26 0 q13 -14 26 0 q13 -14 26 0" ' +
      'fill="none" stroke="' + (fill || '#fff') + '" stroke-width="7" stroke-linecap="round"/>';
  }

  function fish(x, y, s, body, fin, flip) {
    var t = flip ? 'translate(' + x + ',' + y + ') scale(' + (-s) + ',' + s + ')' : 'translate(' + x + ',' + y + ') scale(' + s + ')';
    return '<g transform="' + t + '">' +
      '<path d="M-72 0 q26 -46 76 -44 q50 2 74 44 q-24 42 -74 44 q-50 2 -76 -44 Z" fill="' + body + '"/>' +
      '<path d="M-70 0 q-30 -34 -58 -40 q10 40 0 80 q28 -6 58 -40 Z" fill="' + fin + '"/>' +
      '<path d="M6 -40 q18 -34 46 -34 q-6 30 -22 40 Z" fill="' + fin + '"/>' +
      '<path d="M6 40 q18 34 46 34 q-6 -30 -22 -40 Z" fill="' + fin + '"/>' +
      '<circle cx="48" cy="-8" r="11" fill="#fff"/><circle cx="50" cy="-8" r="6" fill="#22303C"/>' +
      '<path d="M-20 -14 q22 -10 44 -2" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.45" stroke-linecap="round"/>' +
      '</g>';
  }

  /* ---------------------------------------------------------------- beach */
  function beach() {
    var waves = '';
    for (var i = 0; i < 3; i++) {
      var y = 650 + i * 46;
      waves += '<path d="M-20 ' + y + ' q50 -20 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" fill="none" stroke="#7FCBEF" stroke-width="11" stroke-linecap="round" opacity="' + (0.75 - i * 0.15) + '"/>';
    }
    var fronds = '';
    var angs = [-150, -110, -70, -20, 20, 60, 110, 160];
    for (var f = 0; f < angs.length; f++) {
      fronds += '<path transform="rotate(' + angs[f] + ')" d="M0 0 C46 -34 122 -46 196 -18 C120 -2 52 18 8 30 Z" fill="' +
        (f % 2 ? '#2F8F46' : '#3FA85A') + '"/>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="be-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FBDEC"/><stop offset="1" stop-color="#CFF1FF"/></linearGradient>' +
      '<linearGradient id="be-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E9BD6"/><stop offset="1" stop-color="#1668A8"/></linearGradient>' +
      '<linearGradient id="be-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAE7B4"/><stop offset="1" stop-color="#E7C578"/></linearGradient>' +
      '<clipPath id="be-umb"><path d="M548 566 Q700 386 852 566 Z"/></clipPath>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#be-sky)"/>' +
      '<circle cx="792" cy="176" r="132" fill="#FFE9A0" opacity="0.5"/>' +
      '<circle cx="792" cy="176" r="86" fill="#FFD34D"/>' +
      cloud(180, 150, 1) + cloud(600, 92, 0.72) + cloud(880, 330, 0.55) +
      gull(300, 300, 1) + gull(392, 262, 0.72) +
      '<rect y="596" width="1000" height="220" fill="url(#be-sea)"/>' +
      waves +
      '<path d="M0 762 C 180 716 330 796 520 772 C 700 750 858 700 1000 728 L1000 1000 L0 1000 Z" fill="url(#be-sand)"/>' +
      '<path d="M0 762 C 180 716 330 796 520 772 C 700 750 858 700 1000 728" fill="none" stroke="#FFF3D0" stroke-width="10"/>' +
      /* sailboat on the horizon */
      '<g transform="translate(424,556)">' +
      '<path d="M-56 26 L64 26 L46 62 L-38 62 Z" fill="#8A5A2B"/>' +
      '<rect x="-2" y="-72" width="7" height="98" fill="#6E4620"/>' +
      '<path d="M6 -68 L6 22 L58 22 Z" fill="#FFFDF6"/>' +
      '<path d="M-4 -60 L-4 22 L-44 22 Z" fill="#F2E4C8"/>' +
      '</g>' +
      /* palm */
      '<g transform="translate(196,540)">' +
      fronds +
      '<circle cx="-12" cy="14" r="13" fill="#8A5A2B"/><circle cx="14" cy="18" r="12" fill="#7A4E24"/>' +
      '<path d="M-14 0 C -40 120 -58 226 -44 330 L 26 340 C 10 226 34 112 34 0 Z" fill="#B5793F"/>' +
      '<path d="M-6 60 q28 8 54 0 M-10 140 q30 10 58 0 M-16 220 q30 10 56 0" fill="none" stroke="#9A6431" stroke-width="7"/>' +
      '</g>' +
      /* umbrella */
      '<rect x="694" y="520" width="12" height="330" rx="6" fill="#B9A18C"/>' +
      '<g clip-path="url(#be-umb)">' +
      '<rect x="540" y="380" width="320" height="200" fill="#FFF9F1"/>' +
      '<rect x="540" y="380" width="62" height="200" fill="#E5484D"/>' +
      '<rect x="664" y="380" width="62" height="200" fill="#E5484D"/>' +
      '<rect x="788" y="380" width="62" height="200" fill="#E5484D"/>' +
      '</g>' +
      '<circle cx="700" cy="384" r="13" fill="#E5484D"/>' +
      /* beach ball */
      '<g transform="translate(508,878)">' +
      '<circle r="76" fill="#FFFFFF"/>' +
      '<path d="M0 0 L0 -76 A76 76 0 0 1 65.8 38 Z" fill="#E5484D"/>' +
      '<path d="M0 0 L65.8 38 A76 76 0 0 1 -65.8 38 Z" fill="#2E86C1"/>' +
      '<path d="M0 0 L-65.8 38 A76 76 0 0 1 0 -76 Z" fill="#FFC93C"/>' +
      '<circle r="15" fill="#FFFFFF"/>' +
      '</g>' +
      /* towel */
      '<g transform="translate(772,842) rotate(-8)">' +
      '<rect x="-70" y="-42" width="140" height="84" rx="8" fill="#4FC3F7"/>' +
      '<rect x="-70" y="-16" width="140" height="12" fill="#FFF9F1"/>' +
      '<rect x="-70" y="12" width="140" height="12" fill="#FFF9F1"/>' +
      '</g>' +
      '<circle cx="330" cy="930" r="16" fill="#E7C578"/><circle cx="372" cy="962" r="11" fill="#E7C578"/>';
  }

  /* -------------------------------------------------------------- pyramids */
  function pyramids() {
    var birds = gull(240, 236, 0.9, '#8C5A2B') + gull(330, 200, 0.7, '#8C5A2B') + gull(700, 250, 0.8, '#8C5A2B');
    return '' +
      '<defs>' +
      '<linearGradient id="py-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F59B4B"/><stop offset="0.55" stop-color="#FFC56E"/><stop offset="1" stop-color="#FFE7B8"/></linearGradient>' +
      '<linearGradient id="py-dune1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFC57E"/><stop offset="1" stop-color="#E0AE5F"/></linearGradient>' +
      '<linearGradient id="py-dune2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0AE5F"/><stop offset="1" stop-color="#C98F3E"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#py-sky)"/>' +
      '<circle cx="500" cy="430" r="196" fill="#FFD98A" opacity="0.55"/>' +
      '<circle cx="500" cy="430" r="140" fill="#FFE9A8"/>' +
      birds +
      '<path d="M0 690 C 220 640 420 700 640 672 C 800 652 900 640 1000 660 L1000 1000 L0 1000 Z" fill="url(#py-dune1)"/>' +
      /* far pyramid */
      '<path d="M760 690 L860 470 L960 690 Z" fill="#D9A659"/>' +
      '<path d="M860 470 L960 690 L860 690 Z" fill="#B9863D"/>' +
      /* main pyramid */
      '<path d="M230 706 L500 296 L770 706 Z" fill="#E9BC72"/>' +
      '<path d="M500 296 L770 706 L500 706 Z" fill="#C9924A"/>' +
      '<path d="M500 296 L770 706 L500 706 Z" fill="#000" opacity="0.06"/>' +
      /* small pyramid */
      '<path d="M60 706 L172 540 L284 706 Z" fill="#DDAE63"/>' +
      '<path d="M172 540 L284 706 L172 706 Z" fill="#BB8740"/>' +
      '<path d="M0 760 C 240 720 460 790 700 762 C 840 746 920 740 1000 756 L1000 1000 L0 1000 Z" fill="url(#py-dune2)"/>' +
      /* camel */
      '<g transform="translate(292,842)"> <rect x="-86" y="-46" width="21" height="112" rx="9" fill="#A9743C"/> <rect x="-46" y="-46" width="21" height="112" rx="9" fill="#B8823F"/> <rect x="40" y="-46" width="21" height="112" rx="9" fill="#A9743C"/> <rect x="78" y="-46" width="21" height="112" rx="9" fill="#B8823F"/> <path d="M-104 -36 q0 -56 48 -58 q10 -56 56 -56 q46 0 56 56 q48 2 48 58 q0 28 -32 28 l-144 0 q-32 0 -32 -28 Z" fill="#C89251"/> <path d="M92 -84 q34 -4 46 -40 q8 -24 26 -26 q22 -2 24 18 q2 18 -18 24 q-12 4 -18 18 q-14 36 -44 46 Z" fill="#C89251"/> <ellipse cx="152" cy="-152" rx="11" ry="7" fill="#A9743C"/> <circle cx="150" cy="-142" r="5" fill="#3B2A1A"/> <path d="M-104 -44 q-20 6 -20 28" fill="none" stroke="#A9743C" stroke-width="9" stroke-linecap="round"/> <path d="M-76 -74 q30 -20 64 -14 q32 6 46 26 q-34 18 -62 16 q-32 -2 -48 -28 Z" fill="#E5484D"/> <path d="M-62 -66 q26 -12 50 -6" fill="none" stroke="#FFD166" stroke-width="7"/> </g>' +
      /* small palm */
      '<g transform="translate(880,760) scale(0.6)">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z" fill="#9C6A34"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-95)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#347B42"/>' +
      '<path transform="rotate(-50)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-10)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#347B42"/>' +
      '</g>';
  }

  /* --------------------------------------------------------------- felucca */
  function felucca() {
    return '' +
      '<defs>' +
      '<linearGradient id="fe-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8623C"/><stop offset="0.5" stop-color="#FF9E5E"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient>' +
      '<linearGradient id="fe-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C7DA0"/><stop offset="1" stop-color="#123F5A"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#fe-sky)"/>' +
      '<circle cx="716" cy="470" r="150" fill="#FFE0A0" opacity="0.5"/>' +
      '<circle cx="716" cy="470" r="104" fill="#FFE9B0"/>' +
      cloud(230, 190, 0.85, '#FFD9C0') + cloud(560, 130, 0.6, '#FFD9C0') +
      gull(250, 330, 1, '#8C3B2A') + gull(340, 292, 0.7, '#8C3B2A') + gull(880, 300, 0.8, '#8C3B2A') +
      '<rect y="620" width="1000" height="380" fill="url(#fe-water)"/>' +
      '<g stroke="#7FC8E8" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.5">' +
      '<path d="M60 680 q60 -16 120 0 t120 0"/><path d="M640 706 q60 -16 120 0 t120 0"/>' +
      '<path d="M120 810 q70 -18 140 0 t140 0"/><path d="M560 860 q70 -18 140 0 t140 0"/>' +
      '<path d="M300 930 q70 -18 140 0 t140 0"/>' +
      '</g>' +
      /* felucca */
      '<g transform="translate(470,660)">' +
      '<path d="M-190 34 q190 44 380 0 q-24 68 -190 68 q-166 0 -190 -68 Z" fill="#8A5A2B"/>' +
      '<path d="M-190 34 q190 44 380 0" fill="none" stroke="#C99A5B" stroke-width="10"/>' +
      '<rect x="-6" y="-268" width="13" height="304" fill="#6E4620"/>' +
      '<path d="M14 -258 C 150 -230 236 -90 214 26 L14 26 Z" fill="#FFFDF3"/>' +
      '<path d="M14 -258 C 92 -238 150 -150 158 -20 L14 -20 Z" fill="#F2E6CB"/>' +
      '<path d="M-14 -240 C -110 -206 -168 -96 -152 26 L-14 26 Z" fill="#FFF6E2"/>' +
      '<path d="M8 -272 l58 -18 l-14 34 Z" fill="#E5484D"/>' +
      '<circle cx="140" cy="-84" r="7" fill="#6E4620"/><circle cx="96" cy="-140" r="7" fill="#6E4620"/>' +
      '</g>' +
      /* shore palms */
      '<path d="M0 780 C 90 748 150 760 210 800 L210 1000 L0 1000 Z" fill="#1F4F44"/>' +
      '<g transform="translate(90,700) scale(0.75)" fill="#2C6B57">' +
      '<path d="M-10 0 C -26 80 -34 150 -26 210 L 20 214 C 10 150 22 78 22 0 Z"/>' +
      '<path transform="rotate(-135)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '<path transform="rotate(-80)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '<path transform="rotate(-30)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '</g>';
  }

  /* ------------------------------------------------------------------ city */
  function city() {
    function tower(x, w, h, fill, seed, cols) {
      var top = 760 - h, out = '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="' + fill + '"/>';
      var r = rnd(seed), cw = w / (cols + 1), ch = 46, rows = Math.floor((h - 40) / 62);
      for (var ry = 0; ry < rows; ry++) {
        for (var cx = 0; cx < cols; cx++) {
          var lit = r() > 0.42;
          out += '<rect x="' + (x + cw * (cx + 0.5)).toFixed(1) + '" y="' + (top + 30 + ry * ch) + '" width="' + (cw * 0.62).toFixed(1) +
            '" height="' + (ch * 0.6).toFixed(1) + '" rx="4" fill="' + (lit ? '#FFD166' : '#1B2A4A') + '"/>';
        }
      }
      return out;
    }
    return '' +
      '<defs>' +
      '<linearGradient id="ci-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101B36"/><stop offset="1" stop-color="#2B4C7E"/></linearGradient>' +
      '<linearGradient id="ci-street" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4A5A"/><stop offset="1" stop-color="#2E2E3A"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#ci-sky)"/>' +
      stars(70, 7, 620) +
      '<circle cx="806" cy="150" r="76" fill="#FFE9A8"/>' +
      '<circle cx="838" cy="128" r="70" fill="#152A4E"/>' +
      sparkle(180, 120, 26, '#FFE9A8') + sparkle(420, 210, 18, '#BFE3FF') +
      tower(40, 170, 380, '#2B4166', 11, 3) +
      tower(190, 150, 500, '#35507C', 23, 2) +
      tower(320, 190, 300, '#28405F', 31, 3) +
      tower(490, 160, 440, '#33507E', 43, 2) +
      tower(640, 200, 340, '#27405E', 57, 3) +
      tower(820, 150, 470, '#35507C', 61, 2) +
      '<rect x="0" y="758" width="1000" height="60" fill="#5B5B6B"/>' +
      '<rect x="0" y="818" width="1000" height="182" fill="url(#ci-street)"/>' +
      '<g fill="#F2F2F2" opacity="0.9">' +
      '<rect x="120" y="880" width="80" height="20" rx="6"/><rect x="240" y="880" width="80" height="20" rx="6"/>' +
      '<rect x="360" y="880" width="80" height="20" rx="6"/><rect x="480" y="880" width="80" height="20" rx="6"/>' +
      '<rect x="600" y="880" width="80" height="20" rx="6"/><rect x="720" y="880" width="80" height="20" rx="6"/>' +
      '</g>' +
      /* street lamp */
      '<rect x="902" y="560" width="14" height="210" rx="6" fill="#1E2A3A"/>' +
      '<path d="M909 566 q0 -46 -46 -46" fill="none" stroke="#1E2A3A" stroke-width="14" stroke-linecap="round"/>' +
      '<circle cx="856" cy="522" r="30" fill="#FFE9A8" opacity="0.35"/>' +
      '<circle cx="856" cy="522" r="17" fill="#FFE9A8"/>' +
      /* car */
      '<g transform="translate(320,842)">' +
      '<path d="M-150 46 q-4 -50 40 -56 l30 -4 q26 -40 78 -40 q56 0 80 40 l56 8 q34 8 30 52 Z" fill="#E5484D"/>' +
      '<path d="M-44 -8 q22 -34 62 -34 q42 0 62 34 Z" fill="#BFE3FF"/>' +
      '<rect x="-150" y="18" width="366" height="12" fill="#000" opacity="0.12"/>' +
      '<circle cx="-84" cy="46" r="34" fill="#1B1B22"/><circle cx="-84" cy="46" r="15" fill="#9AA5B1"/>' +
      '<circle cx="118" cy="46" r="34" fill="#1B1B22"/><circle cx="118" cy="46" r="15" fill="#9AA5B1"/>' +
      '<circle cx="-142" cy="6" r="12" fill="#FFE9A8"/>' +
      '<rect x="196" y="-6" width="18" height="26" rx="6" fill="#FFD166"/>' +
      '</g>' +
      /* tree */
      '<rect x="86" y="700" width="18" height="120" fill="#6B4A2B"/>' +
      '<circle cx="95" cy="672" r="62" fill="#2E7D4F"/><circle cx="52" cy="700" r="44" fill="#27683F"/><circle cx="140" cy="698" r="46" fill="#2E7D4F"/>';
  }

  /* -------------------------------------------------------------- underwater */
  function underwater() {
    return '' +
      '<defs>' +
      '<linearGradient id="un-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#48C2E0"/><stop offset="0.6" stop-color="#1E86B0"/><stop offset="1" stop-color="#0B4A6B"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#un-sea)"/>' +
      '<g fill="#BFF0FF" opacity="0.16">' +
      '<path d="M120 0 L250 0 L470 1000 L250 1000 Z"/><path d="M430 0 L520 0 L720 1000 L600 1000 Z"/><path d="M780 0 L880 0 L980 1000 L860 1000 Z"/>' +
      '</g>' +
      '<path d="M0 810 C 180 764 330 828 520 806 C 700 786 860 800 1000 776 L1000 1000 L0 1000 Z" fill="#F2DCA6"/>' +
      '<path d="M0 810 C 180 764 330 828 520 806 C 700 786 860 800 1000 776" fill="none" stroke="#FFEFC8" stroke-width="12"/>' +
      /* rocks */
      '<path d="M60 820 q30 -70 92 -60 q66 10 66 66 Z" fill="#3F5D6B"/>' +
      '<path d="M760 830 q26 -60 84 -54 q60 6 62 58 Z" fill="#35505C"/>' +
      /* seaweed */
      '<g fill="none" stroke="#2FA36B" stroke-width="26" stroke-linecap="round">' +
      '<path d="M170 830 q-40 -80 6 -140 q40 -54 4 -116"/>' +
      '<path d="M214 838 q36 -70 -4 -128"/>' +
      '<path d="M840 840 q-34 -78 8 -136"/>' +
      '</g>' +
      /* coral */
      '<g stroke="#F06292" stroke-width="30" stroke-linecap="round" fill="none">' +
      '<path d="M330 830 l0 -70"/><path d="M330 786 l-44 -50"/><path d="M330 786 l46 -54"/><path d="M300 762 l-16 -44"/><path d="M362 750 l18 -44"/>' +
      '</g>' +
      '<g stroke="#FF8A65" stroke-width="24" stroke-linecap="round" fill="none">' +
      '<path d="M690 830 l0 -56"/><path d="M690 800 l-38 -40"/><path d="M690 800 l40 -44"/>' +
      '</g>' +
      /* starfish */
      '<g transform="translate(872,890) scale(0.9)">' +
      '<path d="M0 -70 L20 -22 L72 -20 L30 12 L44 62 L0 34 L-44 62 L-30 12 L-72 -20 L-20 -22 Z" fill="#FF9F45"/>' +
      '<circle r="10" fill="#FFD166"/>' +
      '</g>' +
      /* fish */
      fish(330, 430, 1.15, '#FF9F45', '#E5701F') +
      fish(730, 300, 0.9, '#4FC3F7', '#1E88C7', true) +
      fish(560, 620, 0.8, '#FFD166', '#E0A32E', true) +
      fish(190, 560, 0.7, '#C792EA', '#9C64C4') +
      fish(880, 520, 0.62, '#7BE0C0', '#3FAF8F', true) +
      /* bubbles */
      '<g fill="none" stroke="#DFF6FF" stroke-width="7" opacity="0.75">' +
      '<circle cx="470" cy="330" r="18"/><circle cx="506" cy="270" r="12"/><circle cx="452" cy="228" r="9"/>' +
      '<circle cx="800" cy="640" r="14"/><circle cx="826" cy="596" r="9"/>' +
      '</g>' +
      /* turtle */
      '<g transform="translate(620,780)">' +
      '<ellipse cx="0" cy="0" rx="74" ry="52" fill="#2E7D4F"/>' +
      '<ellipse cx="0" cy="-6" rx="52" ry="34" fill="#3FA85A"/>' +
      '<circle cx="66" cy="-14" r="22" fill="#2E7D4F"/>' +
      '<circle cx="74" cy="-20" r="5" fill="#10222B"/>' +
      '<path d="M-56 -30 q-34 -22 -52 -6 q18 22 44 26 Z" fill="#2E7D4F"/>' +
      '<path d="M-56 26 q-34 22 -52 6 q18 -22 44 -26 Z" fill="#2E7D4F"/>' +
      '</g>';
  }

  /* ----------------------------------------------------------------- space */
  function space() {
    return '' +
      '<defs>' +
      '<linearGradient id="sp-bg" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="#0A1030"/><stop offset="1" stop-color="#221A4A"/></linearGradient>' +
      '<linearGradient id="sp-planet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC98A"/><stop offset="1" stop-color="#E08A4B"/></linearGradient>' +
      '<linearGradient id="sp-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E8EEF6"/><stop offset="1" stop-color="#AEBECD"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#sp-bg)"/>' +
      stars(120, 3) +
      sparkle(200, 170, 30, '#FFFFFF') + sparkle(700, 110, 22, '#BFE3FF') + sparkle(880, 470, 18, '#FFE9A8') +
      /* planet with ring */
      '<g transform="translate(268,712)">' +
      '<circle r="196" fill="url(#sp-planet)"/>' +
      '<path d="M-196 -44 q196 74 392 0" fill="none" stroke="#C9783C" stroke-width="16" opacity="0.45"/>' +
      '<path d="M-190 40 q190 68 380 0" fill="none" stroke="#C9783C" stroke-width="12" opacity="0.35"/>' +
      '<g transform="rotate(-18)">' +
      '<ellipse rx="286" ry="76" fill="none" stroke="#9FE8FF" stroke-width="26" opacity="0.85"/>' +
      '</g>' +
      '</g>' +
      /* moon */
      '<g transform="translate(806,838)">' +
      '<circle r="96" fill="#D7DCE4"/>' +
      '<circle cx="-30" cy="-24" r="22" fill="#B9C0CB"/><circle cx="26" cy="18" r="16" fill="#B9C0CB"/><circle cx="-6" cy="46" r="11" fill="#B9C0CB"/>' +
      '</g>' +
      /* comet */
      '<g transform="translate(700,300) rotate(-28)">' +
      '<path d="M-16 -18 L-210 -34 L-196 24 L-16 18 Z" fill="#9FE8FF" opacity="0.45"/>' +
      '<circle r="26" fill="#DFF6FF"/>' +
      '</g>' +
      /* rocket */
      '<g transform="translate(540,470) rotate(24)">' +
      '<path d="M0 -230 C 62 -150 74 -40 60 96 L-60 96 C-74 -40 -62 -150 0 -230 Z" fill="url(#sp-body)"/>' +
      '<path d="M0 -230 C 34 -186 52 -130 58 -66 L-58 -66 C-52 -130 -34 -186 0 -230 Z" fill="#E5484D"/>' +
      '<circle cx="0" cy="-8" r="44" fill="#3AA6D8"/><circle cx="0" cy="-8" r="30" fill="#BFE3FF"/>' +
      '<path d="M-60 20 L-132 118 L-60 96 Z" fill="#E5484D"/>' +
      '<path d="M60 20 L132 118 L60 96 Z" fill="#E5484D"/>' +
      '<rect x="-30" y="96" width="60" height="26" rx="8" fill="#8FA0B3"/>' +
      '<path d="M-34 126 q34 96 68 0 q-10 66 -34 96 q-24 -30 -34 -96 Z" fill="#FFB03A"/>' +
      '<path d="M-18 130 q18 60 36 0 q-6 42 -18 62 q-12 -20 -18 -62 Z" fill="#FFE9A8"/>' +
      '</g>' +
      /* small ufo */
      '<g transform="translate(160,300)">' +
      '<ellipse rx="76" ry="26" fill="#8FA0B3"/>' +
      '<path d="M-46 -6 q46 -50 92 0 Z" fill="#9FE8FF"/>' +
      '<circle cx="-34" cy="8" r="8" fill="#FFD166"/><circle cx="0" cy="12" r="8" fill="#FFD166"/><circle cx="34" cy="8" r="8" fill="#FFD166"/>' +
      '</g>';
  }

  /* ------------------------------------------------------------ cairo tower */
  function cairo() {
    var ribs = '';
    for (var i = 0; i < 9; i++) {
      var ry = 296 + i * 50, t = (ry - 250) / 490, hw = 44 + t * 32;
      ribs += '<rect x="' + (500 - hw).toFixed(1) + '" y="' + ry + '" width="' + (hw * 2).toFixed(1) + '" height="8" fill="#CFC3AC" opacity="0.7"/>';
    }
    var lattice = '';
    for (var j = 0; j < 6; j++) lattice += '<rect x="' + (436 + j * 26) + '" y="150" width="7" height="100" fill="#D8CCB4" opacity="0.85"/>';
    return '' +
      '<defs>' +
      '<linearGradient id="ca-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9B54"/><stop offset="0.58" stop-color="#FFC98B"/><stop offset="1" stop-color="#FFE8C8"/></linearGradient>' +
      '<linearGradient id="ca-nile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A9BC4"/><stop offset="1" stop-color="#1E5A7E"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#ca-sky)"/>' +
      '<circle cx="806" cy="268" r="128" fill="#FFF3CE" opacity="0.55"/>' +
      '<circle cx="806" cy="268" r="84" fill="#FFE49B"/>' +
      cloud(210, 180, 0.9, '#FFE0BC') + cloud(690, 120, 0.6, '#FFE0BC') +
      gull(240, 330, 0.9, '#B4682F') + gull(320, 296, 0.65, '#B4682F') +
      /* distant city */
      '<g fill="#C98A57" opacity="0.75">' +
      '<rect x="40" y="640" width="120" height="130"/><rect x="180" y="672" width="86" height="98"/>' +
      '<rect x="770" y="656" width="110" height="114"/><rect x="900" y="690" width="80" height="80"/>' +
      '</g>' +
      '<g fill="#B87A4A" opacity="0.6">' +
      '<rect x="60" y="690" width="26" height="26"/><rect x="100" y="690" width="26" height="26"/>' +
      '<rect x="790" y="700" width="24" height="24"/><rect x="826" y="700" width="24" height="24"/>' +
      '</g>' +
      /* tower */
      '<path d="M430 252 L570 252 L556 148 L444 148 Z" fill="#F2EADA"/>' +
      '<path d="M500 252 L570 252 L556 148 L500 148 Z" fill="#D8CCB4"/>' +
      lattice +
      '<rect x="428" y="140" width="144" height="16" rx="6" fill="#E3D8C2"/>' +
      '<rect x="494" y="86" width="10" height="56" fill="#B9AE99"/>' +
      '<circle cx="499" cy="80" r="12" fill="#E5484D"/>' +
      '<path d="M424 740 L456 252 L544 252 L576 740 Z" fill="#EFE6D4"/>' +
      '<path d="M500 252 L544 252 L576 740 L500 740 Z" fill="#D8CCB4"/>' +
      ribs +
      '<rect x="406" y="734" width="188" height="32" rx="9" fill="#DACDB6"/>' +
      '<rect x="462" y="690" width="76" height="46" rx="7" fill="#C7BAA2"/>' +
      /* nile */
      '<rect y="766" width="1000" height="234" fill="url(#ca-nile)"/>' +
      '<g stroke="#8FD3EF" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.55">' +
      '<path d="M60 812 q60 -14 120 0 t120 0"/><path d="M560 846 q60 -14 120 0 t120 0"/>' +
      '<path d="M180 920 q70 -16 140 0 t140 0"/><path d="M620 962 q70 -16 140 0 t140 0"/>' +
      '</g>' +
      /* felucca on the water */
      '<g transform="translate(236,846) scale(0.62)">' +
      '<path d="M-120 26 q120 30 240 0 q-16 46 -120 46 q-104 0 -120 -46 Z" fill="#7B4E24"/>' +
      '<rect x="-5" y="-150" width="10" height="176" fill="#6E4620"/>' +
      '<path d="M10 -142 C 96 -122 150 -50 136 18 L10 18 Z" fill="#FFFDF3"/>' +
      '<path d="M-10 -132 C -70 -108 -104 -44 -94 18 L-10 18 Z" fill="#FFF3DF"/>' +
      '</g>' +
      /* palms on the bank */
      '<g transform="translate(868,764) scale(0.66)">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z" fill="#8A5A2B"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-95)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-50)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-5)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#2F7A3E"/>' +
      '</g>';
  }

  /* ------------------------------------------------------- khan el-khalili */
  function khan() {
    var lamps = '';
    var xs = [230, 400, 600, 770];
    for (var i = 0; i < xs.length; i++) {
      var x = xs[i], drop = 120 + (i % 2) * 54;
      lamps += '<g transform="translate(' + x + ',' + drop + ')">' +
        '<line x1="0" y1="-70" x2="0" y2="-16" stroke="#8C6B3F" stroke-width="4"/>' +
        '<circle cy="16" r="34" fill="#FFD98A" opacity="0.35"/>' +
        '<path d="M-20 -16 L20 -16 L14 34 L-14 34 Z" fill="#C99A3F"/>' +
        '<path d="M-11 -10 L11 -10 L7 28 L-7 28 Z" fill="#FFF0B8"/>' +
        '<circle cy="-18" r="6" fill="#B9832E"/>' +
        '</g>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="kh-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98F5E"/><stop offset="1" stop-color="#8A5636"/></linearGradient>' +
      '<linearGradient id="kh-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A48"/><stop offset="1" stop-color="#7B4A3A"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#kh-wall)"/>' +
      /* awning across the top of the wall */
      '<rect y="52" width="1000" height="76" fill="#8E2F33"/>' +
      '<rect y="128" width="1000" height="14" fill="#E8C46A"/>' +
      /* stone courses */
      '<g stroke="#A97048" stroke-width="4" opacity="0.55">' +
      '<path d="M0 120 H1000 M0 200 H1000 M0 280 H1000 M0 940 H1000"/>' +
      '<path d="M120 120 V200 M340 120 V200 M620 120 V200 M860 120 V200 M200 200 V280 M520 200 V280 M760 200 V280"/>' +
      '</g>' +
      /* arch opening */
      '<path d="M300 1000 L300 470 Q500 300 700 470 L700 1000 Z" fill="url(#kh-in)"/>' +
      '<path d="M300 470 Q500 300 700 470" fill="none" stroke="#E0B98A" stroke-width="18"/>' +
      '<circle cx="500" cy="580" r="180" fill="#FFCE7A" opacity="0.2"/>' +
      /* a lit shop at the end of the alley */
      '<rect x="356" y="640" width="288" height="210" rx="12" fill="#6B4460"/>' +
      '<path d="M356 640 L644 640 L618 692 L382 692 Z" fill="#C9542F"/>' +
      '<g fill="#FFD98A" opacity="0.92"><rect x="382" y="706" width="66" height="86" rx="6"/><rect x="468" y="706" width="64" height="86" rx="6"/><rect x="552" y="706" width="66" height="86" rx="6"/></g>' +
      '<path d="M330 1000 L330 838 Q500 786 670 838 L670 1000 Z" fill="#7B4A3A" opacity="0.8"/>' +
      /* lamp hanging inside the arch */
      '<g transform="translate(500,548)"><line y1="-124" y2="-16" stroke="#8C6B3F" stroke-width="5"/>' +
      '<circle cy="20" r="44" fill="#FFD98A" opacity="0.3"/>' +
      '<path d="M-28 -16 L28 -16 L20 48 L-20 48 Z" fill="#C99A3F"/>' +
      '<path d="M-15 -8 L15 -8 L10 40 L-10 40 Z" fill="#FFF0B8"/></g>' +
      lamps +
      /* left shop: brass pots and stacked fabric */
      '<rect x="20" y="640" width="270" height="360" rx="14" fill="#7B4A2E"/>' +
      '<rect x="20" y="640" width="270" height="40" fill="#9A6338"/>' +
      '<g fill="#D9A64B"><ellipse cx="90" cy="742" rx="52" ry="16"/><path d="M38 742 q52 -66 104 0 q-14 40 -52 40 q-38 0 -52 -40 Z"/></g>' +
      '<g fill="#C98F35"><ellipse cx="196" cy="766" rx="44" ry="14"/><path d="M152 766 q44 -56 88 0 q-12 34 -44 34 q-32 0 -44 -34 Z"/></g>' +
      '<rect x="46" y="820" width="216" height="30" rx="6" fill="#B5322F"/>' +
      '<rect x="46" y="856" width="216" height="26" rx="6" fill="#2F7FC1"/>' +
      '<rect x="46" y="888" width="216" height="26" rx="6" fill="#E0A62E"/>' +
      /* right: hanging rug */
      '<g transform="translate(792,470)">' +
      '<rect x="-96" y="0" width="192" height="330" rx="10" fill="#8E2F33"/>' +
      '<rect x="-78" y="18" width="156" height="294" rx="6" fill="#B5453C"/>' +
      '<rect x="-78" y="70" width="156" height="26" fill="#E8C46A"/>' +
      '<rect x="-78" y="150" width="156" height="26" fill="#E8C46A"/>' +
      '<rect x="-78" y="230" width="156" height="26" fill="#E8C46A"/>' +
      '<path d="M-40 120 l40 44 l40 -44" fill="none" stroke="#2E6E7E" stroke-width="14"/>' +
      '<path d="M-40 200 l40 44 l40 -44" fill="none" stroke="#2E6E7E" stroke-width="14"/>' +
      '</g>' +
      /* floor */
      '<path d="M0 900 L1000 900 L1000 1000 L0 1000 Z" fill="#6E4430"/>' +
      '<g stroke="#8A5A3E" stroke-width="5" opacity="0.7"><path d="M0 930 H1000 M0 966 H1000"/></g>';
  }

  /* ---------------------------------------------------------------- tram */
  function tram() {
    var win = '';
    for (var i = 0; i < 5; i++) win += '<rect x="' + (286 + i * 96) + '" y="512" width="70" height="80" rx="10" fill="#BFE6FF"/>';
    return '' +
      '<defs>' +
      '<linearGradient id="tr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#67BDEB"/><stop offset="1" stop-color="#D6F0FF"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#tr-sky)"/>' +
      '<circle cx="150" cy="150" r="76" fill="#FFE9A0"/>' +
      cloud(700, 130, 0.85) + cloud(300, 92, 0.6) +
      gull(420, 220, 0.7, '#5A7F98') +
      /* buildings */
      '<rect x="30" y="250" width="200" height="470" fill="#F0D9B8"/>' +
      '<rect x="30" y="250" width="200" height="34" fill="#D9B98D"/>' +
      '<rect x="250" y="330" width="170" height="390" fill="#CFE0CE"/>' +
      '<rect x="250" y="330" width="170" height="30" fill="#A9C3A8"/>' +
      '<rect x="700" y="290" width="230" height="430" fill="#F3C9C0"/>' +
      '<rect x="700" y="290" width="230" height="32" fill="#D9A79C"/>' +
      '<g fill="#7FA8C4">' +
      '<rect x="56" y="310" width="44" height="56" rx="6"/><rect x="124" y="310" width="44" height="56" rx="6"/>' +
      '<rect x="56" y="400" width="44" height="56" rx="6"/><rect x="124" y="400" width="44" height="56" rx="6"/>' +
      '<rect x="56" y="490" width="44" height="56" rx="6"/><rect x="124" y="490" width="44" height="56" rx="6"/>' +
      '<rect x="278" y="380" width="40" height="52" rx="6"/><rect x="342" y="380" width="40" height="52" rx="6"/>' +
      '<rect x="278" y="470" width="40" height="52" rx="6"/><rect x="342" y="470" width="40" height="52" rx="6"/>' +
      '<rect x="730" y="350" width="46" height="58" rx="6"/><rect x="800" y="350" width="46" height="58" rx="6"/><rect x="870" y="350" width="46" height="58" rx="6"/>' +
      '<rect x="730" y="440" width="46" height="58" rx="6"/><rect x="800" y="440" width="46" height="58" rx="6"/><rect x="870" y="440" width="46" height="58" rx="6"/>' +
      '</g>' +
      /* road */
      '<rect y="720" width="1000" height="280" fill="#6E7681"/>' +
      '<rect y="720" width="1000" height="26" fill="#8B939E"/>' +
      /* overhead wire */
      '<path d="M0 400 Q500 470 1000 400" fill="none" stroke="#3C4652" stroke-width="5"/>' +
      /* tram */
      '<rect x="250" y="470" width="500" height="270" rx="34" fill="#2F7FC1"/>' +
      '<rect x="250" y="470" width="500" height="34" rx="17" fill="#1F639B"/>' +
      '<rect x="250" y="620" width="500" height="120" rx="24" fill="#F3E6C8"/>' +
      '<rect x="250" y="700" width="500" height="40" fill="#E5484D"/>' +
      win +
      '<rect x="262" y="512" width="14" height="80" rx="7" fill="#BFE6FF"/>' +
      '<rect x="724" y="512" width="14" height="80" rx="7" fill="#BFE6FF"/>' +
      '<rect x="486" y="500" width="28" height="104" rx="8" fill="#1F639B" opacity="0.6"/>' +
      '<circle cx="278" cy="600" r="16" fill="#FFE9A0"/>' +
      '<path d="M400 470 L500 404 L600 470" fill="none" stroke="#3C4652" stroke-width="9"/>' +
      '<rect x="492" y="392" width="16" height="18" rx="4" fill="#3C4652"/>' +
      '<g fill="#3C4652"><circle cx="330" cy="742" r="30"/><circle cx="670" cy="742" r="30"/></g>' +
      '<g fill="#9AA6B4"><circle cx="330" cy="742" r="12"/><circle cx="670" cy="742" r="12"/></g>' +
      /* rails */
      '<g stroke="#C7CED8" stroke-width="9"><path d="M40 786 H960"/><path d="M40 812 H960"/></g>' +
      /* palm + lamps */
      '<g transform="translate(940,700) scale(0.6)">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z" fill="#8A5A2B"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-90)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-40)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '</g>' +
      '<g transform="translate(90,600)"><rect x="-6" y="0" width="12" height="180" fill="#5A6472"/><circle cy="-14" r="22" fill="#FFE9A0"/></g>';
  }

  /* ------------------------------------------------------------------ farm */
  function farm() {
    var rows = '';
    for (var i = 0; i < 4; i++) {
      rows += '<path d="M' + (-60 + i * 40) + ' 900 Q500 ' + (800 - i * 34) + ' ' + (1060 - i * 40) + ' 900" fill="none" stroke="#5FA83F" stroke-width="16" opacity="0.5"/>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="fa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#77C8F0"/><stop offset="1" stop-color="#DFF3FF"/></linearGradient>' +
      '<linearGradient id="fa-field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CCB4F"/><stop offset="1" stop-color="#5A9E33"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#fa-sky)"/>' +
      '<circle cx="180" cy="160" r="86" fill="#FFE072"/>' +
      '<circle cx="180" cy="160" r="118" fill="#FFE072" opacity="0.28"/>' +
      cloud(640, 150, 0.9) + cloud(860, 240, 0.6) + cloud(420, 108, 0.55) +
      gull(320, 300, 0.8, '#4A7A94') + gull(400, 268, 0.6, '#4A7A94') +
      '<path d="M0 560 Q220 500 460 548 Q720 596 1000 536 L1000 1000 L0 1000 Z" fill="#9AD46A"/>' +
      '<path d="M0 660 Q260 610 520 656 Q760 700 1000 640 L1000 1000 L0 1000 Z" fill="url(#fa-field)"/>' +
      rows +
      /* mud house */
      '<g transform="translate(760,470)">' +
      '<path d="M-150 190 L-150 20 L150 20 L150 190 Z" fill="#D9A96E"/>' +
      '<path d="M-150 20 Q0 -96 150 20 Z" fill="#C08F55"/>' +
      '<rect x="-118" y="80" width="60" height="110" rx="6" fill="#8A5A2B"/>' +
      '<rect x="10" y="80" width="58" height="52" rx="6" fill="#6E4620"/>' +
      '<path d="M-150 190 L150 190 L150 204 L-150 204 Z" fill="#B07E48"/>' +
      '<circle cx="0" cy="-46" r="26" fill="#E8D5A8"/>' +
      '</g>' +
      /* palm */
      '<g transform="translate(126,600) scale(0.9)">' +
      '<path d="M-14 0 C -38 110 -52 190 -40 260 L 26 268 C 12 188 32 100 32 0 Z" fill="#A9743C"/>' +
      '<path transform="rotate(-145)" d="M0 0 C46 -34 122 -46 196 -18 C120 -2 52 18 8 30 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-100)" d="M0 0 C46 -34 122 -46 196 -18 C120 -2 52 18 8 30 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-55)" d="M0 0 C46 -34 122 -46 196 -18 C120 -2 52 18 8 30 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-10)" d="M0 0 C46 -34 122 -46 196 -18 C120 -2 52 18 8 30 Z" fill="#2F7A3E"/>' +
      '</g>' +
      /* haystack */
      '<g transform="translate(250,692) scale(0.78)"><path d="M-90 60 Q0 -80 90 60 Z" fill="#E8C46A"/><path d="M-90 60 H90 V74 H-90 Z" fill="#D3AC51"/></g>' +
      /* water buffalo */
      '<g transform="translate(452,800) scale(0.92)">' +
      '<rect x="-96" y="-16" width="22" height="86" rx="10" fill="#4A4A52"/><rect x="-50" y="-16" width="22" height="86" rx="10" fill="#3C3C44"/>' +
      '<rect x="34" y="-16" width="22" height="86" rx="10" fill="#4A4A52"/><rect x="78" y="-16" width="22" height="86" rx="10" fill="#3C3C44"/>' +
      '<path d="M-110 -30 q0 -56 54 -56 l96 0 q56 0 56 56 q0 30 -34 30 l-138 0 q-34 0 -34 -30 Z" fill="#565660"/>' +
      '<path d="M-110 -44 q-40 -6 -48 -34 q26 4 44 14" fill="none" stroke="#565660" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M-96 -70 q28 -18 62 -12 q30 6 44 24 q-32 16 -58 14 q-30 -2 -48 -26 Z" fill="#3B3B45"/>' +
      '<ellipse cx="112" cy="-84" rx="46" ry="40" fill="#4E4E58"/>' +
      '<path d="M92 -112 q-30 -30 -6 -44 q16 -8 22 8" fill="none" stroke="#E8E2D4" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M132 -112 q30 -30 6 -44 q-16 -8 -22 8" fill="none" stroke="#E8E2D4" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="126" cy="-88" r="6" fill="#1B1B20"/>' +
      '<ellipse cx="150" cy="-62" rx="34" ry="22" fill="#5E5E68"/>' +
      '<circle cx="168" cy="-64" r="4" fill="#2A2A30"/>' +
      '</g>' +
      /* donkey */
      '<g transform="translate(878,842) scale(0.58)">' +
      '<rect x="-84" y="-14" width="18" height="74" rx="8" fill="#9AA0A8"/><rect x="-46" y="-14" width="18" height="74" rx="8" fill="#8A9099"/>' +
      '<rect x="34" y="-14" width="18" height="74" rx="8" fill="#9AA0A8"/><rect x="70" y="-14" width="18" height="74" rx="8" fill="#8A9099"/>' +
      '<path d="M-96 -26 q0 -46 44 -46 l84 0 q44 0 44 46 q0 26 -28 26 l-116 0 q-28 0 -28 -26 Z" fill="#A7ADB5"/>' +
      '<path d="M-96 -40 q-24 4 -30 34" fill="none" stroke="#A7ADB5" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M92 -58 q22 -46 46 -58 l14 10 q-16 18 -22 44 q-4 26 -22 34 Z" fill="#A7ADB5"/>' +
      '<path d="M132 -108 q-6 -26 6 -34 q12 10 10 30 Z" fill="#8A9099"/>' +
      '<circle cx="136" cy="-66" r="5" fill="#22262B"/>' +
      '<rect x="-40" y="-46" width="66" height="20" rx="8" fill="#C0553B"/>' +
      '</g>';
  }

  /* ---------------------------------------------------------------- mosque */
  function mosque() {
    return '' +
      '<defs>' +
      '<linearGradient id="mq-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2350"/><stop offset="0.55" stop-color="#7B4A72"/><stop offset="1" stop-color="#F0A06A"/></linearGradient>' +
      '<linearGradient id="mq-dome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FD1C5"/><stop offset="1" stop-color="#2A9E96"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#mq-sky)"/>' +
      stars(40, 7, 420) +
      '<circle cx="176" cy="170" r="66" fill="#FFF3D0"/>' +
      '<circle cx="206" cy="150" r="58" fill="#2A2350" opacity="0.92"/>' +
      /* distant skyline */
      '<g fill="#3B2E5A" opacity="0.75">' +
      '<rect x="0" y="620" width="120" height="200"/><rect x="150" y="660" width="90" height="160"/>' +
      '<rect x="820" y="650" width="100" height="170"/><rect x="930" y="690" width="70" height="130"/>' +
      '</g>' +
      /* minarets */
      '<g transform="translate(250,760)">' +
      '<rect x="-26" y="-420" width="52" height="420" fill="#E9DCC0"/>' +
      '<rect x="-26" y="-420" width="18" height="420" fill="#D3C4A6"/>' +
      '<rect x="-40" y="-286" width="80" height="18" rx="6" fill="#C9B695"/>' +
      '<rect x="-34" y="-140" width="68" height="16" rx="6" fill="#C9B695"/>' +
      '<path d="M-30 -420 q30 -66 60 0 Z" fill="#4FD1C5"/>' +
      '<rect x="-3" y="-506" width="6" height="34" fill="#E9DCC0"/>' +
      '<circle cx="0" cy="-514" r="12" fill="#FFE9A8"/>' +
      '<circle cx="10" cy="-524" r="10" fill="#3B2E5A"/>' +
      '</g>' +
      '<g transform="translate(760,760) scale(0.86)">' +
      '<rect x="-26" y="-420" width="52" height="420" fill="#E9DCC0"/>' +
      '<rect x="-26" y="-420" width="18" height="420" fill="#D3C4A6"/>' +
      '<rect x="-40" y="-286" width="80" height="18" rx="6" fill="#C9B695"/>' +
      '<rect x="-34" y="-140" width="68" height="16" rx="6" fill="#C9B695"/>' +
      '<path d="M-30 -420 q30 -66 60 0 Z" fill="#4FD1C5"/>' +
      '<rect x="-3" y="-506" width="6" height="34" fill="#E9DCC0"/>' +
      '<circle cx="0" cy="-514" r="12" fill="#FFE9A8"/>' +
      '<circle cx="10" cy="-524" r="10" fill="#3B2E5A"/>' +
      '</g>' +
      /* main building */
      '<rect x="290" y="640" width="420" height="200" fill="#E9DCC0"/>' +
      '<rect x="290" y="640" width="420" height="18" fill="#D3C4A6"/>' +
      '<path d="M360 640 q140 -230 280 0 Z" fill="url(#mq-dome)"/>' +
      '<path d="M500 412 q6 -40 24 -52" fill="none" stroke="#FFE9A8" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="528" cy="356" r="12" fill="#FFE9A8"/>' +
      '<path d="M300 640 q46 -96 92 0 Z" fill="#3FB8AE"/>' +
      '<path d="M608 640 q46 -96 92 0 Z" fill="#3FB8AE"/>' +
      /* lit arches */
      '<g fill="#FFD98A">' +
      '<path d="M352 840 L352 730 q26 -30 52 0 L404 840 Z"/>' +
      '<path d="M474 840 L474 726 q26 -30 52 0 L526 840 Z"/>' +
      '<path d="M596 840 L596 730 q26 -30 52 0 L648 840 Z"/>' +
      '</g>' +
      /* ground + palms */
      '<rect y="840" width="1000" height="160" fill="#3A2C4E"/>' +
      '<g transform="translate(120,846) scale(0.62)" fill="#22344A">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '<path transform="rotate(-90)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '<path transform="rotate(-40)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '</g>';
  }

  /* --------------------------------------------------------------- fishing */
  function fishing() {
    return '' +
      '<defs>' +
      '<linearGradient id="fi-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B4E8C"/><stop offset="0.5" stop-color="#E97A6B"/><stop offset="1" stop-color="#FFD9A0"/></linearGradient>' +
      '<linearGradient id="fi-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C97A63"/><stop offset="0.35" stop-color="#5A6E92"/><stop offset="1" stop-color="#26334C"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#fi-sky)"/>' +
      '<circle cx="520" cy="560" r="110" fill="#FFE0A0" opacity="0.85"/>' +
      cloud(200, 240, 0.9, '#F3B8A8') + cloud(760, 190, 0.7, '#F3B8A8') + cloud(430, 300, 0.55, '#FFD3BC') +
      gull(240, 380, 1, '#4A3B52') + gull(330, 340, 0.7, '#4A3B52') + gull(820, 330, 0.8, '#4A3B52') +
      '<rect y="600" width="1000" height="400" fill="url(#fi-sea)"/>' +
      '<g stroke="#FFC79A" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.45">' +
      '<path d="M400 640 q60 -12 120 0 t120 0"/><path d="M300 720 q70 -14 140 0 t140 0"/>' +
      '<path d="M520 800 q80 -16 160 0 t160 0"/><path d="M120 870 q80 -16 160 0 t160 0"/>' +
      '</g>' +
      /* boat */
      '<g transform="translate(470,700)">' +
      '<path d="M-230 40 q230 54 460 0 q-28 84 -230 84 q-202 0 -230 -84 Z" fill="#2C2338"/>' +
      '<path d="M-230 40 q230 54 460 0" fill="none" stroke="#6B5A6E" stroke-width="12"/>' +
      '<rect x="-6" y="-250" width="14" height="292" fill="#3A2F44"/>' +
      '<path d="M8 -240 L188 40 L8 40 Z" fill="#3A2F44"/>' +
      '<path d="M-10 -190 L-150 40 L-10 40 Z" fill="#2C2338"/>' +
      '<path d="M-230 40 q230 54 460 0" fill="none" stroke="#E5484D" stroke-width="8" opacity="0.7"/>' +
      /* fisherman + net */
      '<g transform="translate(-120,-40)">' +
      '<circle cy="-96" r="20" fill="#2C2338"/>' +
      '<path d="M-18 -76 L18 -76 L26 40 L-26 40 Z" fill="#2C2338"/>' +
      '<path d="M-26 10 L-96 30" stroke="#2C2338" stroke-width="12" stroke-linecap="round"/>' +
      '</g>' +
      '<path d="M-216 30 q120 90 240 6" fill="none" stroke="#3A2F44" stroke-width="6" stroke-dasharray="10 10"/>' +
      '</g>' +
      /* shore */
      '<path d="M0 880 Q120 840 240 884 L240 1000 L0 1000 Z" fill="#1E2A3E"/>' +
      '<g transform="translate(96,838) scale(0.5)" fill="#16233A">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '<path transform="rotate(-80)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '<path transform="rotate(-20)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z"/>' +
      '</g>';
  }

  /* --------------------------------------------------------------- balloon */
  function balloon() {
    return '' +
      '<defs>' +
      '<linearGradient id="bl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC7EE"/><stop offset="0.6" stop-color="#FFD9AE"/><stop offset="1" stop-color="#FFEFD2"/></linearGradient>' +
      '<clipPath id="bl-env"><path d="M500 120 C 660 120 750 260 750 380 C 750 500 590 600 500 700 C 410 600 250 500 250 380 C 250 260 340 120 500 120 Z"/></clipPath>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#bl-sky)"/>' +
      '<circle cx="806" cy="200" r="90" fill="#FFF0C0" opacity="0.85"/>' +
      cloud(220, 200, 0.8) + cloud(700, 320, 0.6) + cloud(120, 420, 0.5) +
      gull(180, 300, 0.7, '#8A6A4A') + gull(860, 430, 0.6, '#8A6A4A') +
      /* big balloon */
      '<g transform="translate(0,20)">' +
      '<g clip-path="url(#bl-env)">' +
      '<rect x="230" y="110" width="540" height="600" fill="#E5484D"/>' +
      '<path d="M420 110 L420 700 L500 700 L500 110 Z" fill="#FFC24B"/>' +
      '<path d="M580 110 L580 700 L640 700 L640 110 Z" fill="#2FA5A0"/>' +
      '<path d="M300 110 L300 700 L350 700 L350 110 Z" fill="#FFE9A8"/>' +
      '<path d="M660 110 L660 700 L706 700 L706 110 Z" fill="#FFE9A8"/>' +
      '</g>' +
      '<path d="M500 120 C 660 120 750 260 750 380 C 750 500 590 600 500 700 C 410 600 250 500 250 380 C 250 260 340 120 500 120 Z" fill="none" stroke="#B33A3E" stroke-width="6" opacity="0.35"/>' +
      '<g stroke="#6E4620" stroke-width="6"><path d="M446 700 L470 764"/><path d="M554 700 L530 764"/></g>' +
      '<rect x="466" y="764" width="68" height="52" rx="10" fill="#A9743C"/>' +
      '<path d="M470 772 L530 772" stroke="#8A5A2B" stroke-width="6"/>' +
      '<circle cx="486" cy="752" r="12" fill="#3A2F44"/><circle cx="514" cy="752" r="12" fill="#3A2F44"/>' +
      '</g>' +
      /* small balloon */
      '<g transform="translate(800,470) scale(0.34)">' +
      '<path d="M0 -180 C 120 -180 190 -70 190 20 C 190 110 60 190 0 260 C -60 190 -190 110 -190 20 C -190 -70 -120 -180 0 -180 Z" fill="#2FA5A0"/>' +
      '<path d="M-60 -176 L-60 246 L60 246 L60 -176 Z" fill="#FFE9A8" opacity="0.85"/>' +
      '<rect x="-30" y="262" width="60" height="44" rx="8" fill="#A9743C"/>' +
      '</g>' +
      /* luxor temple columns */
      '<rect x="16" y="628" width="342" height="58" rx="8" fill="#D9B486"/>' +
      '<g fill="#E0B98A">' +
      '<rect x="36" y="686" width="64" height="244"/><rect x="126" y="686" width="64" height="244"/>' +
      '<rect x="216" y="686" width="64" height="244"/><rect x="306" y="686" width="52" height="244"/>' +
      '</g>' +
      '<g fill="#C79A6B">' +
      '<rect x="36" y="686" width="17" height="244"/><rect x="126" y="686" width="17" height="244"/>' +
      '<rect x="216" y="686" width="17" height="244"/><rect x="306" y="686" width="14" height="244"/>' +
      '</g>' +
      '<rect x="22" y="668" width="330" height="26" rx="8" fill="#C79A6B"/>' +
      /* fields + palms + river */
      '<path d="M0 900 Q260 860 520 900 Q760 936 1000 890 L1000 1000 L0 1000 Z" fill="#6FB843"/>' +
      '<path d="M520 900 Q760 936 1000 890 L1000 1000 L520 1000 Z" fill="#4E9A34"/>' +
      '<g transform="translate(700,830) scale(0.5)">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z" fill="#8A5A2B"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-90)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-40)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '</g>' +
      '<g transform="translate(880,880) scale(0.42)">' +
      '<path d="M-12 0 C -34 90 -46 160 -36 220 L 22 226 C 10 158 28 84 28 0 Z" fill="#8A5A2B"/>' +
      '<path transform="rotate(-140)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-80)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-20)" d="M0 0 C40 -30 106 -40 170 -14 C104 0 46 16 8 26 Z" fill="#3E8E4E"/>' +
      '</g>';
  }

  /* ----------------------------------------------------------------- oasis */
  function oasis() {
    return '' +
      '<defs>' +
      '<linearGradient id="oa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7A34B"/><stop offset="0.55" stop-color="#FFCE8A"/><stop offset="1" stop-color="#FFEBC4"/></linearGradient>' +
      '<linearGradient id="oa-pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FC3F7"/><stop offset="1" stop-color="#1B7FB8"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#oa-sky)"/>' +
      '<circle cx="500" cy="330" r="120" fill="#FFF0BE" opacity="0.9"/>' +
      '<circle cx="500" cy="330" r="160" fill="#FFE9A8" opacity="0.3"/>' +
      gull(300, 250, 0.8, '#B4682F') + gull(380, 220, 0.6, '#B4682F') +
      '<path d="M0 560 Q240 470 500 520 Q760 570 1000 500 L1000 1000 L0 1000 Z" fill="#EFC47E"/>' +
      '<path d="M0 660 Q260 590 520 640 Q780 690 1000 620 L1000 1000 L0 1000 Z" fill="#E0AE5F"/>' +
      /* pool */
      '<ellipse cx="500" cy="820" rx="330" ry="130" fill="url(#oa-pool)"/>' +
      '<ellipse cx="500" cy="820" rx="330" ry="130" fill="none" stroke="#FFE9A8" stroke-width="8" opacity="0.5"/>' +
      '<g stroke="#BFEBFF" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.6">' +
      '<path d="M330 800 q50 -12 100 0 t100 0"/><path d="M470 852 q60 -14 120 0 t120 0"/>' +
      '</g>' +
      /* palms cluster */
      '<g transform="translate(250,700) scale(1.05)">' +
      '<path d="M-16 0 C -44 120 -58 210 -44 290 L 26 298 C 12 208 34 110 34 0 Z" fill="#A9743C"/>' +
      '<path transform="rotate(-150)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-105)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-60)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-15)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#2F7A3E"/>' +
      '<circle cx="-8" cy="16" r="15" fill="#8A5A2B"/><circle cx="16" cy="20" r="13" fill="#7A4E24"/>' +
      '</g>' +
      '<g transform="translate(690,740) scale(0.8)">' +
      '<path d="M-16 0 C -44 120 -58 210 -44 290 L 26 298 C 12 208 34 110 34 0 Z" fill="#A9743C"/>' +
      '<path transform="rotate(-145)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#3E8E4E"/>' +
      '<path transform="rotate(-95)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#2F7A3E"/>' +
      '<path transform="rotate(-45)" d="M0 0 C50 -36 132 -48 212 -18 C130 -2 56 20 8 32 Z" fill="#3E8E4E"/>' +
      '</g>' +
      /* reeds */
      '<g stroke="#3E8E4E" stroke-width="9" stroke-linecap="round" fill="none">' +
      '<path d="M300 900 q-16 -70 6 -120"/><path d="M330 910 q-10 -60 12 -104"/><path d="M690 906 q14 -66 -8 -114"/>' +
      '</g>' +
      /* tent */
      '<g transform="translate(830,760)">' +
      '<path d="M-80 60 L0 -60 L80 60 Z" fill="#8A5A2B"/>' +
      '<path d="M-80 60 L0 -60 L0 60 Z" fill="#A9743C"/>' +
      '<path d="M-18 60 L0 16 L18 60 Z" fill="#4A2F1A"/>' +
      '</g>';
  }

  /* -------------------------------------------------------------- football */
  function football() {
    var crowd = '';
    var cols = ['#E5484D', '#FFC24B', '#4FC3F7', '#4FD1A5', '#F06292'];
    var r = rnd(31);
    for (var i = 0; i < 190; i++) {
      crowd += '<circle cx="' + (r() * 940 + 30).toFixed(0) + '" cy="' + (238 + r() * 96).toFixed(0) + '" r="' + (7 + r() * 5).toFixed(1) +
        '" fill="' + cols[i % cols.length] + '" opacity="0.85"/>';
    }
    var net = '';
    for (var g = 1; g < 9; g++) net += '<path d="M' + (300 + g * 44) + ' 584 V764" stroke="#FFFFFF" stroke-width="3" opacity="0.6"/>';
    for (var h = 1; h < 5; h++) net += '<path d="M300 ' + (584 + h * 36) + ' H700" stroke="#FFFFFF" stroke-width="3" opacity="0.6"/>';
    return '' +
      '<defs>' +
      '<linearGradient id="fb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C6FA8"/><stop offset="1" stop-color="#7FC0E8"/></linearGradient>' +
      '<linearGradient id="fb-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#57A83C"/><stop offset="1" stop-color="#3A7F28"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#fb-sky)"/>' +
      /* stands */
      '<rect y="196" width="1000" height="212" fill="#22344F"/>' +
      '<rect y="186" width="1000" height="18" fill="#16233A"/>' +
      crowd +
      '<rect y="400" width="1000" height="40" fill="#1B2B45"/>' +
      '<g fill="#1B2B45"><rect x="60" y="120" width="16" height="300"/><rect x="920" y="120" width="16" height="300"/></g>' +
      '<g fill="#FFE9A8"><rect x="20" y="86" width="96" height="40" rx="8"/><rect x="884" y="86" width="96" height="40" rx="8"/></g>' +
      '<rect y="440" width="1000" height="560" fill="url(#fb-grass)"/>' +
      '<g fill="#4E9A34" opacity="0.5"><rect y="470" width="1000" height="60"/><rect y="600" width="1000" height="60"/><rect y="730" width="1000" height="60"/><rect y="860" width="1000" height="60"/></g>' +
      /* pitch lines */
      '<g stroke="#FFFFFF" stroke-width="8" fill="none" opacity="0.9">' +
      '<path d="M60 1000 V520 H940 V1000"/>' +
      '<path d="M120 1000 V560 H880 V1000"/>' +
      '<path d="M340 1000 Q500 900 660 1000"/>' +
      '</g>' +
      /* goal */
      '<g stroke="#F4F7FB" stroke-width="14" fill="none"><path d="M300 764 V584 H700 V764"/></g>' +
      net +
      /* corner flag */
      '<path d="M900 560 V470" stroke="#F4F7FB" stroke-width="8"/>' +
      '<path d="M900 472 L962 492 L900 512 Z" fill="#E5484D"/>' +
      /* ball */
      '<g transform="translate(500,880)">' +
      '<circle r="84" fill="#FFFFFF"/>' +
      '<path d="M0 -84 A84 84 0 0 1 0 84 A84 84 0 0 1 0 -84 Z" fill="#F0F3F7"/>' +
      '<path d="M0 -34 L32 -10 L20 30 L-20 30 L-32 -10 Z" fill="#22303C"/>' +
      '<path d="M0 -84 L-22 -58 L-54 -66 L-64 -34 L-44 -6 L-32 -10 L-20 -34 Z" fill="#22303C" opacity="0.9"/>' +
      '<path d="M0 -84 L22 -58 L54 -66 L64 -34 L44 -6 L32 -10 L20 -34 Z" fill="#22303C" opacity="0.9"/>' +
      '<path d="M20 30 L44 52 L64 34 L64 6 L44 -6 L32 -10 Z" fill="#22303C" opacity="0.9"/>' +
      '<path d="M-20 30 L-44 52 L-64 34 L-64 6 L-44 -6 L-32 -10 Z" fill="#22303C" opacity="0.9"/>' +
      '<path d="M-20 30 L0 60 L20 30 Z" fill="#22303C" opacity="0.9"/>' +
      '<circle r="84" fill="none" stroke="#C9D3DD" stroke-width="5"/>' +
      '</g>';
  }

  /* ------------------------------------------------------------------- cat */
  function cat() {
    return '' +
      '<defs>' +
      '<linearGradient id="ct-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0A86A"/><stop offset="1" stop-color="#C0854A"/></linearGradient>' +
      '<clipPath id="ct-win"><path d="M300 700 L300 420 Q500 270 700 420 L700 700 Z"/></clipPath>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#ct-wall)"/>' +
      /* window */
      '<path d="M300 700 L300 420 Q500 270 700 420 L700 700 Z" fill="#8FD3F0"/>' +
      '<g clip-path="url(#ct-win)">' +
      '<circle cx="600" cy="400" r="60" fill="#FFE9A8"/>' +
      cloud(390, 400, 0.5, '#FFFFFF') +
      '<path d="M300 640 Q420 600 520 646 Q620 690 700 640 L700 700 L300 700 Z" fill="#B9D8A8"/>' +
      '</g>' +
      /* mashrabiya lattice */
      '<g stroke="#7A4E24" stroke-width="7" opacity="0.85">' +
      '<path d="M380 700 V420"/><path d="M500 700 V330"/><path d="M620 700 V420"/>' +
      '<path d="M300 500 H700"/><path d="M320 600 H680"/>' +
      '</g>' +
      '<path d="M300 700 L300 420 Q500 270 700 420 L700 700" fill="none" stroke="#8A5A2B" stroke-width="26"/>' +
      '<path d="M300 700 L300 420 Q500 270 700 420 L700 700" fill="none" stroke="#A9743C" stroke-width="12"/>' +
      /* sill */
      '<rect x="250" y="700" width="500" height="42" rx="10" fill="#8A5A2B"/>' +
      '<rect x="250" y="700" width="500" height="14" rx="7" fill="#B5793F"/>' +
      /* hanging lamp */
      '<g transform="translate(830,220)"><line y1="-90" y2="-20" stroke="#6E4620" stroke-width="5"/>' +
      '<path d="M-34 20 L34 20 L22 -18 L-22 -18 Z" fill="#C99A3F"/><circle cy="34" r="20" fill="#FFE9A8" opacity="0.8"/></g>' +
      /* plant */
      '<g transform="translate(180,690)">' +
      '<path d="M-46 60 L46 60 L34 130 L-34 130 Z" fill="#B5643C"/>' +
      '<path d="M0 60 C -10 10 -50 -6 -64 -50 C -30 -44 -6 -22 0 10 C 6 -22 30 -44 64 -50 C 50 -6 10 10 0 60 Z" fill="#3E8E4E"/>' +
      '</g>' +
      /* cat */
      '<g transform="translate(520,700)">' +
      '<path d="M-96 0 q-16 -104 44 -132 q-6 -40 14 -40 q20 0 26 22 q26 -10 44 8 q-4 12 -22 16 q34 34 26 126 Z" fill="#E8913F"/>' +
      '<path d="M-30 -134 q-4 -34 14 -34 q18 0 22 22" fill="#E8913F"/>' +
      '<path d="M20 -140 q14 -22 28 -14 q10 8 4 26" fill="#E8913F"/>' +
      '<path d="M-96 0 q-16 -104 44 -132" fill="none" stroke="#C9762C" stroke-width="10"/>' +
      '<g stroke="#C9762C" stroke-width="9" stroke-linecap="round" opacity="0.8">' +
      '<path d="M-40 -104 q22 -12 40 -2"/><path d="M-46 -74 q24 -12 44 -2"/><path d="M-50 -44 q26 -12 46 -2"/>' +
      '</g>' +
      '<circle cx="-22" cy="-112" r="7" fill="#22303C"/><circle cx="16" cy="-112" r="7" fill="#22303C"/>' +
      '<path d="M-3 -98 l-8 8 l16 0 Z" fill="#C0553B"/>' +
      '<g stroke="#22303C" stroke-width="4" opacity="0.7"><path d="M-46 -100 L-78 -108"/><path d="M-46 -92 L-80 -92"/><path d="M40 -100 L72 -108"/><path d="M40 -92 L74 -92"/></g>' +
      '<path d="M-96 0 q120 30 196 -6" fill="none" stroke="#E8913F" stroke-width="26" stroke-linecap="round"/>' +
      '</g>';
  }

  /* ---------------------------------------------------------------- market */
  function market() {
    var oranges = '', mangoes = '';
    var r = rnd(11);
    for (var i = 0; i < 12; i++) {
      oranges += '<circle cx="' + (40 + (i % 6) * 30) + '" cy="' + (12 + Math.floor(i / 6) * 26) + '" r="15" fill="#F08A24"/>';
      mangoes += '<ellipse cx="' + (44 + (i % 6) * 28) + '" cy="' + (14 + Math.floor(i / 6) * 26) + '" rx="14" ry="17" fill="#F2B01E"/>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="mk-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D9B0"/><stop offset="1" stop-color="#D9B486"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#mk-bg)"/>' +
      /* wall arches */
      '<g fill="#C99A6B" opacity="0.5">' +
      '<path d="M60 700 L60 420 q90 -90 180 0 L240 700 Z"/><path d="M380 700 L380 420 q90 -90 180 0 L560 700 Z"/><path d="M700 700 L700 420 q90 -90 180 0 L880 700 Z"/>' +
      '</g>' +
      /* awning */
      '<g>' +
      '<path d="M20 300 L980 300 L960 400 L40 400 Z" fill="#E5484D"/>' +
      '<path d="M120 300 L200 400 L280 400 L200 300 Z" fill="#FFF9F1"/>' +
      '<path d="M360 300 L440 400 L520 400 L440 300 Z" fill="#FFF9F1"/>' +
      '<path d="M600 300 L680 400 L760 400 L680 300 Z" fill="#FFF9F1"/>' +
      '<path d="M840 300 L920 400 L960 400 L900 300 Z" fill="#FFF9F1"/>' +
      '<rect x="20" y="286" width="960" height="22" rx="10" fill="#B5322F"/>' +
      '</g>' +
      /* hanging bananas + scale */
      '<g transform="translate(170,410)">' +
      '<path d="M0 0 q-6 60 16 96 q18 30 44 26 q-14 -22 -14 -50 q0 -40 -10 -72 Z" fill="#F2C744"/>' +
      '<path d="M20 6 q-4 52 14 84" fill="none" stroke="#D9A62E" stroke-width="6"/>' +
      '</g>' +
      '<g transform="translate(830,400)">' +
      '<line y1="-30" y2="30" stroke="#7A4E24" stroke-width="6"/>' +
      '<path d="M-56 30 H56" stroke="#C99A3F" stroke-width="8"/>' +
      '<path d="M-56 30 L-56 70" stroke="#C99A3F" stroke-width="4"/><circle cx="-56" cy="82" r="18" fill="#B9832E"/>' +
      '<path d="M56 30 L56 70" stroke="#C99A3F" stroke-width="4"/><circle cx="56" cy="82" r="18" fill="#B9832E"/>' +
      '</g>' +
      /* counter */
      '<rect x="40" y="700" width="920" height="300" rx="16" fill="#8A5A2B"/>' +
      '<rect x="40" y="700" width="920" height="40" rx="14" fill="#A9743C"/>' +
      '<g stroke="#6E4620" stroke-width="6" opacity="0.7"><path d="M40 820 H960"/><path d="M40 930 H960"/></g>' +
      /* crates */
      '<g transform="translate(90,600)"><rect width="200" height="120" rx="10" fill="#C08F55"/><rect y="46" width="200" height="10" fill="#A9743C"/><g transform="translate(20,0)">' + oranges + '</g></g>' +
      '<g transform="translate(330,596)"><rect width="200" height="124" rx="10" fill="#B9832E"/><rect y="48" width="200" height="10" fill="#9A6A24"/><g transform="translate(20,0)">' + mangoes + '</g></g>' +
      /* watermelon halves */
      '<g transform="translate(640,660)">' +
      '<path d="M-70 0 A70 70 0 0 1 70 0 Z" fill="#2E8B57"/>' +
      '<path d="M-58 0 A58 58 0 0 1 58 0 Z" fill="#FF6B6B"/>' +
      '<g fill="#22303C"><circle cx="-30" cy="-18" r="6"/><circle cx="0" cy="-34" r="6"/><circle cx="30" cy="-18" r="6"/><circle cx="-12" cy="-8" r="6"/><circle cx="16" cy="-6" r="6"/></g>' +
      '</g>' +
      '<g transform="translate(790,664) scale(0.8)">' +
      '<path d="M-70 0 A70 70 0 0 1 70 0 Z" fill="#2E8B57"/>' +
      '<path d="M-58 0 A58 58 0 0 1 58 0 Z" fill="#FF6B6B"/>' +
      '<g fill="#22303C"><circle cx="-24" cy="-16" r="6"/><circle cx="6" cy="-30" r="6"/><circle cx="30" cy="-14" r="6"/></g>' +
      '</g>' +
      /* price tags */
      '<g transform="translate(200,740)"><rect width="80" height="42" rx="8" fill="#FFF9F1"/><text x="40" y="28" font-size="24" font-family="sans-serif" font-weight="700" fill="#B5322F" text-anchor="middle">10</text></g>' +
      '<g transform="translate(430,740)"><rect width="80" height="42" rx="8" fill="#FFF9F1"/><text x="40" y="28" font-size="24" font-family="sans-serif" font-weight="700" fill="#B5322F" text-anchor="middle">15</text></g>';
  }

  /* -------------------------------------------------------------- waterfall */
  function waterfall() {
    var falls = '';
    for (var i = 0; i < 5; i++) {
      falls += '<rect x="' + (410 + i * 44) + '" y="360" width="' + (18 - i * 2) + '" height="' + (360 + i * 16) + '" fill="#FFFFFF" opacity="' + (0.75 - i * 0.08) + '"/>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="wf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD8F5"/><stop offset="1" stop-color="#DFF6FF"/></linearGradient>' +
      '<linearGradient id="wf-pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FC3F7"/><stop offset="1" stop-color="#1478A8"/></linearGradient>' +
      '<linearGradient id="wf-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A8A6E"/><stop offset="1" stop-color="#4E5C48"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#wf-sky)"/>' +
      '<circle cx="820" cy="180" r="76" fill="#FFF3C0"/>' +
      cloud(220, 170, 0.8) + cloud(640, 120, 0.55) +
      /* cliffs */
      '<path d="M0 300 Q120 240 240 300 Q330 340 400 320 L400 1000 L0 1000 Z" fill="url(#wf-rock)"/>' +
      '<path d="M1000 280 Q880 220 760 300 Q680 350 600 330 L600 1000 L1000 1000 Z" fill="url(#wf-rock)"/>' +
      '<path d="M0 300 Q120 240 240 300 Q330 340 400 320" fill="none" stroke="#8CA37C" stroke-width="22"/>' +
      '<path d="M1000 280 Q880 220 760 300 Q680 350 600 330" fill="none" stroke="#8CA37C" stroke-width="22"/>' +
      /* river top */
      '<path d="M400 320 L600 330 L600 360 L400 360 Z" fill="#6FC6EC"/>' +
      falls +
      /* pool */
      '<ellipse cx="500" cy="790" rx="360" ry="140" fill="url(#wf-pool)"/>' +
      '<ellipse cx="500" cy="790" rx="360" ry="140" fill="none" stroke="#BFEBFF" stroke-width="8" opacity="0.6"/>' +
      '<g fill="#FFFFFF" opacity="0.85">' +
      '<circle cx="420" cy="742" r="26"/><circle cx="500" cy="726" r="20"/><circle cx="570" cy="748" r="24"/>' +
      '<circle cx="340" cy="776" r="16"/><circle cx="660" cy="780" r="18"/>' +
      '</g>' +
      /* rainbow */
      '<g fill="none" stroke-width="12" opacity="0.5">' +
      '<path d="M320 700 A220 220 0 0 1 700 700" stroke="#FF6B6B"/>' +
      '<path d="M340 700 A200 200 0 0 1 680 700" stroke="#FFC24B"/>' +
      '<path d="M360 700 A180 180 0 0 1 660 700" stroke="#4FD1A5"/>' +
      '</g>' +
      /* rocks + ferns */
      '<g fill="#5C6A52"><ellipse cx="220" cy="880" rx="110" ry="60"/><ellipse cx="800" cy="900" rx="130" ry="66"/></g>' +
      '<g fill="#3E8E4E">' +
      '<path d="M120 860 q-60 -50 -30 -110 q40 30 44 96 Z"/>' +
      '<path d="M180 890 q-70 -30 -60 -100 q46 18 64 84 Z"/>' +
      '<path d="M860 866 q60 -50 30 -110 q-40 30 -44 96 Z"/>' +
      '<path d="M800 896 q70 -30 60 -100 q-46 18 -64 84 Z"/>' +
      '</g>' +
      '<g stroke="#2F7A3E" stroke-width="10" stroke-linecap="round" fill="none">' +
      '<path d="M420 900 q-14 -60 8 -104"/><path d="M580 906 q14 -60 -8 -104"/>' +
      '</g>';
  }

  /* ------------------------------------------------------------------ snow */
  function snow() {
    var flakes = '', r = rnd(23);
    for (var i = 0; i < 60; i++) {
      flakes += '<circle cx="' + (r() * 1000).toFixed(0) + '" cy="' + (r() * 760).toFixed(0) + '" r="' + (2 + r() * 5).toFixed(1) + '" fill="#FFFFFF" opacity="' + (0.45 + r() * 0.5).toFixed(2) + '"/>';
    }
    var pines = '';
    var px = [80, 180, 300, 700, 820, 920];
    for (var p = 0; p < px.length; p++) {
      var s = 0.6 + (p % 3) * 0.18;
      pines += '<g transform="translate(' + px[p] + ',' + (760 - (p % 2) * 40) + ') scale(' + s + ')">' +
        '<rect x="-10" y="0" width="20" height="70" fill="#5A4632"/>' +
        '<path d="M0 -190 L86 -20 L-86 -20 Z" fill="#2F6B4F"/>' +
        '<path d="M0 -190 L86 -20 L0 -20 Z" fill="#265741"/>' +
        '<path d="M0 -190 L40 -104 L-40 -104 Z" fill="#F4FAFF" opacity="0.9"/>' +
        '</g>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="sn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F6FA8"/><stop offset="1" stop-color="#BFE4FA"/></linearGradient>' +
      '<linearGradient id="sn-peak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9DCEC"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#sn-sky)"/>' +
      '<circle cx="180" cy="150" r="72" fill="#FFF6D8" opacity="0.9"/>' +
      /* far peaks */
      '<path d="M120 620 L340 250 L560 620 Z" fill="#9FB9D0"/>' +
      '<path d="M340 250 L560 620 L340 620 Z" fill="#88A5BE"/>' +
      '<path d="M340 250 L420 380 L340 400 L270 380 Z" fill="#F4FAFF"/>' +
      '<path d="M480 620 L720 220 L960 620 Z" fill="#B4CBDE"/>' +
      '<path d="M720 220 L960 620 L720 620 Z" fill="#9AB3C8"/>' +
      '<path d="M720 220 L800 356 L720 380 L640 356 Z" fill="#FFFFFF"/>' +
      /* near slope */
      '<path d="M0 640 Q220 590 460 640 Q720 692 1000 630 L1000 1000 L0 1000 Z" fill="#F4FAFF"/>' +
      '<path d="M0 720 Q260 680 520 726 Q760 768 1000 716 L1000 1000 L0 1000 Z" fill="#DDEBF6"/>' +
      pines +
      /* cabin */
      '<g transform="translate(560,700)">' +
      '<path d="M-96 96 L-96 -10 L96 -10 L96 96 Z" fill="#8A5A2B"/>' +
      '<path d="M-120 -10 L0 -96 L120 -10 Z" fill="#6E4620"/>' +
      '<path d="M-120 -10 L0 -96 L120 -10 Z" fill="#FFFFFF" opacity="0.35"/>' +
      '<rect x="-58" y="20" width="44" height="44" rx="6" fill="#FFE9A8"/>' +
      '<rect x="14" y="20" width="44" height="44" rx="6" fill="#FFD98A"/>' +
      '<rect x="-14" y="46" width="34" height="50" rx="6" fill="#4A2F1A"/>' +
      '<path d="M52 -96 q18 -40 44 -52" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.85"/>' +
      '</g>' +
      flakes;
  }

  /* --------------------------------------------------------------- birthday */
  function birthday() {
    var flags = '';
    var cols = ['#E5484D', '#FFC24B', '#4FC3F7', '#4FD1A5', '#F06292'];
    for (var i = 0; i < 12; i++) {
      flags += '<path d="M' + (30 + i * 84) + ' 130 L' + (72 + i * 84) + ' 130 L' + (51 + i * 84) + ' 178 Z" fill="' + cols[i % cols.length] + '"/>';
    }
    var conf = '', r = rnd(5);
    for (var c = 0; c < 40; c++) {
      conf += '<rect x="' + (r() * 980).toFixed(0) + '" y="' + (r() * 700).toFixed(0) + '" width="' + (8 + r() * 10).toFixed(0) + '" height="' + (8 + r() * 10).toFixed(0) +
        '" rx="3" fill="' + cols[c % cols.length] + '" opacity="' + (0.5 + r() * 0.5).toFixed(2) + '" transform="rotate(' + (r() * 90).toFixed(0) + ' ' + (r() * 40).toFixed(0) + ' ' + (r() * 40).toFixed(0) + ')"/>';
    }
    return '' +
      '<defs>' +
      '<linearGradient id="bd-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4C77"/><stop offset="1" stop-color="#5B6E9E"/></linearGradient>' +
      '</defs>' +
      '<rect width="1000" height="1000" fill="url(#bd-wall)"/>' +
      '<path d="M0 120 Q500 190 1000 120" fill="none" stroke="#8FA0C8" stroke-width="6"/>' +
      flags +
      conf +
      /* balloons */
      '<g transform="translate(150,330)">' +
      '<path d="M0 -110 C 70 -110 110 -50 110 10 C 110 80 40 130 0 170 C -40 130 -110 80 -110 10 C -110 -50 -70 -110 0 -110 Z" fill="#E5484D"/>' +
      '<path d="M-30 -106 C -70 -60 -70 40 -20 150" fill="none" stroke="#FFFFFF" stroke-width="14" opacity="0.25"/>' +
      '<path d="M0 170 q10 60 -14 96" fill="none" stroke="#E8EAF2" stroke-width="5"/>' +
      '</g>' +
      '<g transform="translate(860,300) scale(0.8)">' +
      '<path d="M0 -110 C 70 -110 110 -50 110 10 C 110 80 40 130 0 170 C -40 130 -110 80 -110 10 C -110 -50 -70 -110 0 -110 Z" fill="#FFC24B"/>' +
      '<path d="M-30 -106 C -70 -60 -70 40 -20 150" fill="none" stroke="#FFFFFF" stroke-width="14" opacity="0.3"/>' +
      '<path d="M0 170 q-12 60 10 96" fill="none" stroke="#E8EAF2" stroke-width="5"/>' +
      '</g>' +
      '<g transform="translate(760,200) scale(0.55)">' +
      '<path d="M0 -110 C 70 -110 110 -50 110 10 C 110 80 40 130 0 170 C -40 130 -110 80 -110 10 C -110 -50 -70 -110 0 -110 Z" fill="#4FD1A5"/>' +
      '<path d="M0 170 q10 60 -14 96" fill="none" stroke="#E8EAF2" stroke-width="7"/>' +
      '</g>' +
      /* table */
      '<rect y="720" width="1000" height="280" fill="#2E3A5C"/>' +
      '<rect y="700" width="1000" height="34" rx="10" fill="#8A5A2B"/>' +
      '<rect y="734" width="1000" height="18" fill="#6E4620"/>' +
      /* cake */
      '<g transform="translate(500,700)">' +
      '<ellipse cy="6" rx="220" ry="26" fill="#1F2942" opacity="0.55"/>' +
      '<rect x="-180" y="-24" width="360" height="42" rx="12" fill="#FFF3DC"/>' +
      '<rect x="-150" y="-118" width="300" height="96" rx="14" fill="#F3B8C4"/>' +
      '<rect x="-150" y="-118" width="300" height="20" rx="10" fill="#FFD9E2"/>' +
      '<path d="M-150 -70 q40 26 76 0 q38 -26 74 0 q38 26 74 0 q38 -26 76 0 L150 -40 L-150 -40 Z" fill="#FFFFFF" opacity="0.65"/>' +
      '<rect x="-96" y="-186" width="192" height="72" rx="12" fill="#FFE3B0"/>' +
      '<path d="M-96 -150 q34 22 64 0 q32 -22 64 0 q32 22 64 0 L96 -114 L-96 -114 Z" fill="#FFFFFF" opacity="0.6"/>' +
      /* candles */
      '<g>' +
      '<rect x="-70" y="-244" width="14" height="60" rx="6" fill="#4FC3F7"/><rect x="-16" y="-244" width="14" height="60" rx="6" fill="#4FD1A5"/>' +
      '<rect x="38" y="-244" width="14" height="60" rx="6" fill="#FFC24B"/>' +
      '<path d="M-63 -252 q10 -22 0 -34 q14 14 8 34 Z" fill="#FFB03A"/>' +
      '<path d="M-9 -252 q10 -22 0 -34 q14 14 8 34 Z" fill="#FFB03A"/>' +
      '<path d="M45 -252 q10 -22 0 -34 q14 14 8 34 Z" fill="#FFB03A"/>' +
      '<circle cx="-63" cy="-250" r="16" fill="#FFE9A8" opacity="0.35"/>' +
      '<circle cx="-9" cy="-250" r="16" fill="#FFE9A8" opacity="0.35"/>' +
      '<circle cx="45" cy="-250" r="16" fill="#FFE9A8" opacity="0.35"/>' +
      '</g>' +
      '</g>' +
      /* gifts */
      '<g transform="translate(190,760)">' +
      '<rect width="130" height="110" rx="10" fill="#4FC3F7"/><rect x="54" width="22" height="110" fill="#FFF3DC"/>' +
      '<rect y="44" width="130" height="22" fill="#FFF3DC"/>' +
      '<path d="M40 0 q25 -34 45 0 q-24 8 -45 0 Z" fill="#FFF3DC"/><path d="M90 0 q-25 -34 -45 0 q24 8 45 0 Z" fill="#FFF3DC"/>' +
      '</g>' +
      '<g transform="translate(690,780) scale(0.85)">' +
      '<rect width="120" height="96" rx="10" fill="#F06292"/><rect x="50" width="20" height="96" fill="#FFF3DC"/>' +
      '<rect y="38" width="120" height="20" fill="#FFF3DC"/>' +
      '</g>';
  }

  window.SCENES = [
    { id: 'beach', ar: 'يوم في البحر', en: 'Beach Day', svg: beach() },
    { id: 'pyramids', ar: 'الصحراء والأهرامات', en: 'Pyramids at Sunset', svg: pyramids() },
    { id: 'felucca', ar: 'فلوكة على النيل', en: 'Felucca on the Nile', svg: felucca() },
    { id: 'city', ar: 'المدينة بالليل', en: 'City at Night', svg: city() },
    { id: 'underwater', ar: 'عالم تحت الماء', en: 'Under the Sea', svg: underwater() },
    { id: 'space', ar: 'رحلة للفضاء', en: 'Space Trip', svg: space() },
    { id: 'cairo', ar: 'برج القاهرة', en: 'Cairo Tower', svg: cairo() },
    { id: 'khan', ar: 'خان الخليلي', en: 'Khan el-Khalili', svg: khan() },
    { id: 'tram', ar: 'ترام الإسكندرية', en: 'Alexandria Tram', svg: tram() },
    { id: 'farm', ar: 'يوم في المزرعة', en: 'Farm Day', svg: farm() },
    { id: 'mosque', ar: 'المآذن وقت المغرب', en: 'Minarets at Dusk', svg: mosque() },
    { id: 'fishing', ar: 'مركب الصيد', en: 'Fishing Boat at Dawn', svg: fishing() },
    { id: 'balloon', ar: 'بالون فوق الأقصر', en: 'Balloon over Luxor', svg: balloon() },
    { id: 'oasis', ar: 'واحة في الصحراء', en: 'Desert Oasis', svg: oasis() },
    { id: 'football', ar: 'ملعب الكورة', en: 'Football Pitch', svg: football() },
    { id: 'cat', ar: 'القطة على الشباك', en: 'Cat on the Window', svg: cat() },
    { id: 'market', ar: 'سوق الفاكهة', en: 'Fruit Market', svg: market() },
    { id: 'waterfall', ar: 'الشلال', en: 'Waterfall', svg: waterfall() },
    { id: 'snow', ar: 'جبل التلج', en: 'Snowy Mountain', svg: snow() },
    { id: 'birthday', ar: 'عيد ميلاد', en: 'Birthday Party', svg: birthday() }
  ];
})();
