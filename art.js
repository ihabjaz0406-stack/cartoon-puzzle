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

  window.SCENES = [
    { id: 'beach', ar: 'يوم في البحر', en: 'Beach Day', svg: beach() },
    { id: 'pyramids', ar: 'الصحراء والأهرامات', en: 'Pyramids at Sunset', svg: pyramids() },
    { id: 'felucca', ar: 'فلوكة على النيل', en: 'Felucca on the Nile', svg: felucca() },
    { id: 'city', ar: 'المدينة بالليل', en: 'City at Night', svg: city() },
    { id: 'underwater', ar: 'عالم تحت الماء', en: 'Under the Sea', svg: underwater() },
    { id: 'space', ar: 'رحلة للفضاء', en: 'Space Trip', svg: space() }
  ];
})();
