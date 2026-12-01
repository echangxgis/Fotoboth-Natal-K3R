/* =========================================================
   PHOTOBOOTH NATAL K3R — mesin bingkai
   =========================================================
   Semua bingkai digambar langsung di canvas, jadi aplikasi
   tetap jalan tanpa file gambar dan tidak ada aset yang hilang.
   Teks diambil dari window.PB_CONFIG (js/config.js).
   ========================================================= */

(function () {
  'use strict';

  const SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
  const SANS = 'Jost, "Segoe UI", system-ui, sans-serif';

  const GROUPS = [
    { id: 'story', label: 'Story 9:16', note: 'Paling pas untuk WhatsApp & Instagram' },
    { id: 'cetak', label: 'Cetak', note: 'Strip klasik & 4R untuk dicetak' },
    { id: 'serbaguna', label: 'Serbaguna', note: 'Persegi untuk feed dan cetak kecil' },
    { id: 'referensi', label: 'Referensi', note: 'Bingkai dari referensi desain' }
  ];

  const PALETTES = {
    wine: {
      bg: ['#1d0509', '#3a0b12', '#100306'],
      glowRgb: '255, 214, 150',
      gold: '#e8cd93',
      goldSoft: '#f7e6ba',
      cream: '#fbf4e7',
      muted: 'rgba(251, 244, 231, 0.58)',
      line: 'rgba(232, 205, 147, 0.52)',
      plate: 'rgba(20, 4, 8, 0.55)'
    },
    night: {
      bg: ['#04101c', '#0a2233', '#030b13'],
      glowRgb: '255, 220, 160',
      gold: '#e8cd93',
      goldSoft: '#f7e6ba',
      cream: '#f8f2e6',
      muted: 'rgba(248, 242, 230, 0.58)',
      line: 'rgba(232, 205, 147, 0.5)',
      plate: 'rgba(4, 14, 24, 0.55)'
    },
    forest: {
      bg: ['#04150e', '#0b2a1e', '#02100a'],
      glowRgb: '255, 216, 150',
      gold: '#e6c98d',
      goldSoft: '#f6e5b8',
      cream: '#f9f3e6',
      muted: 'rgba(249, 243, 230, 0.58)',
      line: 'rgba(230, 201, 141, 0.5)',
      plate: 'rgba(3, 14, 10, 0.55)'
    }
  };

  const slot = (x, y, w, h, r) => ({ x, y, w, h, r: r === undefined ? 22 : r });

  const TEMPLATES = [
    /* ---------------- Story 9:16 ---------------- */
    {
      id: 'story1', group: 'story', name: 'Story Utama', ratio: '9:16',
      desc: '1 foto besar · teks di bawah', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 0.86,
      slots: [slot(0, 0, 1080, 1250, 0)],
      fade: { from: 820, to: 1270, color: '18, 4, 7' },
      topFade: true,
      marks: true,
      copy: { y: 1580, w: 880, size: 56, centerY: true }
    },
    {
      id: 'story3', group: 'story', name: 'Story Kolase 3', ratio: '9:16',
      desc: '1 foto besar + 2 foto kecil', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 0.8,
      header: { y: 94, text: 'SELAMAT NATAL', size: 26, sub: false },
      slots: [
        slot(48, 235, 984, 690),
        slot(48, 941, 482, 548),
        slot(550, 941, 482, 548)
      ],
      copy: { y: 1556, w: 940, size: 44, kicker: false }
    },
    {
      id: 'story2', group: 'story', name: 'Story Duo', ratio: '9:16',
      desc: '2 foto berurutan', w: 1080, h: 1920, scale: 1.5,
      palette: 'night', camAspect: 0.85,
      header: { y: 84, text: 'NATAL K3R 2026', size: 24, sub: false },
      slots: [
        slot(48, 212, 984, 580),
        slot(48, 808, 984, 580)
      ],
      copy: { y: 1462, w: 940, size: 44, kicker: false }
    },

    /* ---------------- Cetak ---------------- */
    {
      id: 'strip4', group: 'cetak', name: 'Strip Empat', ratio: '1:3',
      desc: '4 foto · strip klasik', w: 600, h: 1800, scale: 1.8,
      palette: 'wine', camAspect: 1.65,
      header: { y: 64, text: 'SELAMAT NATAL', size: 19 },
      slots: [
        slot(34, 146, 532, 322, 12),
        slot(34, 484, 532, 322, 12),
        slot(34, 822, 532, 322, 12),
        slot(34, 1160, 532, 322, 12)
      ],
      rule: { y: 1512, x1: 62, x2: 538 },
      copy: { y: 1548, w: 482, size: 30, kicker: false, rules: false }
    },
    {
      id: 'print4r', group: 'cetak', name: 'Cetak 4R', ratio: '3:2',
      desc: '1 foto · 10 × 15 cm', w: 1800, h: 1200, scale: 1,
      palette: 'forest', camAspect: 1.05,
      slots: [slot(52, 52, 1116, 1096, 20)],
      divider: { x: 1216, y1: 92, y2: 1108 },
      mark: { x: 1490, y: 300, rx: 28, ry: 38 },
      copy: { x: 1490, y: 660, w: 486, size: 40, kicker: false, centerY: true, rules: true, hashtag: false },
      hashtagY: 1090
    },

    /* ---------------- Serbaguna ---------------- */
    {
      id: 'square', group: 'serbaguna', name: 'Persegi', ratio: '1:1',
      desc: '1 foto · 1080 × 1080', w: 1080, h: 1080, scale: 1.4,
      palette: 'forest', camAspect: 1.5,
      slots: [slot(0, 0, 1080, 720, 0)],
      fade: { from: 330, to: 760, color: '3, 14, 10' },
      copy: { y: 790, w: 900, size: 40, centerY: false }
    },

    /* ---------------- Referensi (bingkai dari gambar) ----------------
       Area hitam pada gambar bingkai dibuat transparan (alpha), jadi
       foto pengguna tampil persis di lubang foto. Slot di bawah ini
       hanya dipakai untuk menaruh fotonya, bukan untuk melubangi
       bingkai, sehingga desain bingkai tidak berubah sedikit pun. */
    {
      id: 'ref1', group: 'referensi', name: 'Referensi 1', ratio: '9:16',
      desc: '1 foto penuh · seluruh area hitam', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 9 / 16, bgImage: 'img/ref/ref1.png',
      slots: [slot(0, 0, 1080, 1920, 0)]
    },
    {
      id: 'ref2', group: 'referensi', name: 'Referensi 2', ratio: '9:16',
      desc: '2 foto · atas dan bawah', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 1.15, bgImage: 'img/ref/ref2.png',
      slots: [
        slot(125, 125, 818, 704, 0),
        slot(137, 1092, 818, 703, 0)
      ]
    },
    {
      id: 'ref3', group: 'referensi', name: 'Referensi 3', ratio: '9:16',
      desc: '4 foto · 1 besar + 2 sedang + 1 besar', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 1.3, bgImage: 'img/ref/ref3.png',
      slots: [
        slot(26, 30, 1028, 549, 0),
        slot(26, 614, 514, 549, 0),
        slot(566, 614, 488, 549, 0),
        slot(26, 1191, 1028, 706, 0)
      ]
    },
    {
      id: 'ref4', group: 'referensi', name: 'Referensi 4', ratio: '9:16',
      desc: '8 foto · kolom 2 × 4', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 1.0, bgImage: 'img/ref/ref4.png',
      slots: [
        slot(73, 14, 460, 460, 0), slot(548, 14, 460, 460, 0),
        slot(73, 490, 460, 460, 0), slot(548, 490, 460, 460, 0),
        slot(73, 965, 460, 460, 0), slot(548, 965, 460, 460, 0),
        slot(73, 1440, 460, 460, 0), slot(548, 1440, 460, 460, 0)
      ]
    },
    {
      id: 'ref5', group: 'referensi', name: 'Referensi 5', ratio: '9:16',
      desc: '4 foto · 1 kolom besar + 2 kecil', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 0.9, bgImage: 'img/ref/ref5.png',
      slots: [
        slot(74, 177, 443, 505, 0),
        slot(74, 682, 443, 505, 0),
        slot(563, 177, 444, 476, 0),
        slot(563, 710, 444, 477, 0)
      ]
    },
    {
      id: 'ref6', group: 'referensi', name: 'Referensi 6', ratio: '9:16',
      desc: '6 foto · kolom 2 × 3', w: 1080, h: 1920, scale: 1.5,
      palette: 'wine', camAspect: 0.85, bgImage: 'img/ref/ref6.png',
      slots: [
        slot(201, 99, 306, 460, 0), slot(554, 99, 460, 460, 0),
        slot(201, 644, 459, 461, 0), slot(708, 644, 306, 461, 0),
        slot(201, 1190, 306, 461, 0), slot(554, 1190, 460, 461, 0)
      ]
    },
    {
      id: 'ref7', group: 'referensi', name: 'Referensi 7', ratio: '16:9',
      desc: '1 foto penuh · seluruh area hitam', w: 1920, h: 1080, scale: 1.0,
      palette: 'wine', camAspect: 16 / 9, bgImage: 'img/ref/ref7.png',
      slots: [slot(0, 0, 1920, 1080, 0)]
    }
  ].map(tpl => Object.assign({}, tpl, { shots: tpl.slots.length }));

  /* =========================================================
     Utilitas gambar
     ========================================================= */

  function rgba(rgb, a) {
    return 'rgba(' + rgb + ', ' + a + ')';
  }

  function rounded(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function star4(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.moveTo(x, y - ry);
    ctx.quadraticCurveTo(x + rx * 0.18, y - ry * 0.18, x + rx, y);
    ctx.quadraticCurveTo(x + rx * 0.18, y + ry * 0.18, x, y + ry);
    ctx.quadraticCurveTo(x - rx * 0.18, y + ry * 0.18, x - rx, y);
    ctx.quadraticCurveTo(x - rx * 0.18, y - ry * 0.18, x, y - ry);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function sparkle(ctx, x, y, r, pal, strength) {
    const s = strength === undefined ? 1 : strength;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
    glow.addColorStop(0, rgba(pal.glowRgb, 0.42 * s));
    glow.addColorStop(0.35, rgba(pal.glowRgb, 0.16 * s));
    glow.addColorStop(1, rgba(pal.glowRgb, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 6, 0, Math.PI * 2);
    ctx.fill();

    // sinar tipis
    ctx.save();
    ctx.translate(x, y);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = r * (i % 2 ? 2.4 : 4.6);
      const g = ctx.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
      g.addColorStop(0, rgba(pal.glowRgb, 0.28 * s));
      g.addColorStop(1, rgba(pal.glowRgb, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * len - Math.sin(a) * r * 0.06, Math.sin(a) * len + Math.cos(a) * r * 0.06);
      ctx.lineTo(Math.cos(a) * len + Math.sin(a) * r * 0.06, Math.sin(a) * len - Math.cos(a) * r * 0.06);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    star4(ctx, x, y, r * 0.72, r, 'rgba(255, 248, 226, ' + (0.95 * s) + ')');
  }

  function seeded(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function drawBackground(ctx, tpl, pal) {
    const g = ctx.createLinearGradient(0, 0, tpl.w * 0.35, tpl.h);
    g.addColorStop(0, pal.bg[0]);
    g.addColorStop(0.55, pal.bg[1]);
    g.addColorStop(1, pal.bg[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, tpl.w, tpl.h);

    // cahaya utama dari atas
    const cx = tpl.w * 0.5;
    const cy = tpl.h * 0.16;
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, tpl.w * 0.95);
    glow.addColorStop(0, rgba(pal.glowRgb, 0.24));
    glow.addColorStop(0.35, rgba(pal.glowRgb, 0.09));
    glow.addColorStop(1, rgba(pal.glowRgb, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, tpl.w, tpl.h);

    // debu cahaya
    const rand = seeded(Math.round(tpl.w * 13 + tpl.h));
    const count = Math.round((tpl.w * tpl.h) / 22000);
    for (let i = 0; i < count; i++) {
      const x = rand() * tpl.w;
      const y = rand() * tpl.h;
      const r = 0.7 + rand() * 2.1;
      const a = 0.10 + rand() * 0.42;
      ctx.fillStyle = 'rgba(255, 246, 222, ' + a.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (i % 23 === 0) {
        ctx.fillStyle = rgba(pal.glowRgb, 0.5);
        star4(ctx, x, y, r * 1.6, r * 2.4, rgba(pal.glowRgb, 0.45));
      }
    }

    // vignette
    const vg = ctx.createRadialGradient(tpl.w / 2, tpl.h * 0.45, Math.min(tpl.w, tpl.h) * 0.3,
      tpl.w / 2, tpl.h * 0.5, Math.max(tpl.w, tpl.h) * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,0.45)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, tpl.w, tpl.h);
  }

  function drawInnerFrame(ctx, tpl, pal) {
    const inset = Math.max(14, Math.round(tpl.w * 0.022));
    ctx.save();
    ctx.strokeStyle = rgba(pal.glowRgb, 0.30);
    ctx.lineWidth = 1.4;
    rounded(ctx, inset, inset, tpl.w - inset * 2, tpl.h - inset * 2, 6);
    ctx.stroke();
    ctx.strokeStyle = rgba(pal.glowRgb, 0.12);
    ctx.lineWidth = 1;
    rounded(ctx, inset + 8, inset + 8, tpl.w - (inset + 8) * 2, tpl.h - (inset + 8) * 2, 4);
    ctx.stroke();
    ctx.restore();
  }

  function drawPhoto(ctx, s, img, pal, index, tpl, skipStroke) {
    ctx.save();
    rounded(ctx, s.x, s.y, s.w, s.h, s.r);
    ctx.clip();

    if (img) {
      const iw = img.videoWidth || img.width;
      const ih = img.videoHeight || img.height;
      const scale = Math.max(s.w / iw, s.h / ih);
      const sw = s.w / scale;
      const sh = s.h / scale;
      ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, s.x, s.y, s.w, s.h);

      // vignette halus di dalam foto supaya menyatu dengan bingkai
      const vg = ctx.createRadialGradient(
        s.x + s.w / 2, s.y + s.h / 2, Math.min(s.w, s.h) * 0.32,
        s.x + s.w / 2, s.y + s.h / 2, Math.max(s.w, s.h) * 0.78
      );
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.28)');
      ctx.fillStyle = vg;
      ctx.fillRect(s.x, s.y, s.w, s.h);
    } else {
      const plate = ctx.createLinearGradient(s.x, s.y, s.x + s.w, s.y + s.h);
      plate.addColorStop(0, 'rgba(255,255,255,0.055)');
      plate.addColorStop(1, 'rgba(255,255,255,0.02)');
      ctx.fillStyle = plate;
      ctx.fillRect(s.x, s.y, s.w, s.h);
      ctx.setLineDash([6, 7]);
      ctx.strokeStyle = rgba(pal.glowRgb, 0.22);
      ctx.lineWidth = 2;
      ctx.strokeRect(s.x + 3, s.y + 3, s.w - 6, s.h - 6);
      ctx.setLineDash([]);

      const cx = s.x + s.w / 2;
      const cy = s.y + s.h / 2;
      sparkle(ctx, cx, cy - Math.min(s.w, s.h) * 0.06, Math.min(s.w, s.h) * 0.05, pal, 0.7);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '500 ' + Math.round(Math.min(s.w, s.h) * 0.045) + 'px ' + SANS;
      ctx.fillStyle = rgba(pal.glowRgb, 0.5);
      ctx.fillText('FOTO ' + (index + 1), cx, cy + Math.min(s.w, s.h) * 0.12);
    }
    ctx.restore();

    if (!skipStroke) {
      ctx.strokeStyle = rgba(pal.glowRgb, s.r === 0 ? 0 : 0.55);
      ctx.lineWidth = tplLine(s);
      rounded(ctx, s.x, s.y, s.w, s.h, s.r);
      ctx.stroke();
    }
  }

  function tplLine(s) {
    return Math.max(1, Math.min(s.w, s.h) * 0.0026);
  }

  function drawFade(ctx, tpl, pal) {
    const f = tpl.fade;
    if (!f) return;
    const g = ctx.createLinearGradient(0, f.from, 0, f.to);
    g.addColorStop(0, 'rgba(' + f.color + ', 0)');
    g.addColorStop(0.5, 'rgba(' + f.color + ', 0.55)');
    g.addColorStop(1, 'rgba(' + f.color + ', 1)');
    ctx.fillStyle = g;
    // Canvas gradients hold their last stop, so the area below f.to
    // becomes solid and the photo edge blends in without a seam.
    ctx.fillRect(0, f.from, tpl.w, tpl.h - f.from);
  }

  function drawTextGlow(ctx, tpl, pal) {
    if (!tpl.fade || !tpl.copy || tpl.copy.x !== undefined) return;
    const cx = tpl.w / 2;
    const cy = tpl.copy.y;
    const r = tpl.w * 0.95;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, tpl.fade.to, tpl.w, tpl.h - tpl.fade.to);
    ctx.clip();
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, rgba(pal.glowRgb, 0.12));
    g.addColorStop(0.55, rgba(pal.glowRgb, 0.04));
    g.addColorStop(1, rgba(pal.glowRgb, 0));
    ctx.fillStyle = g;
    ctx.fillRect(0, cy - r, tpl.w, r * 2);
    ctx.restore();
  }

  function drawTopFade(ctx, tpl) {
    if (!tpl.topFade) return;
    const g = ctx.createLinearGradient(0, 0, 0, 300);
    g.addColorStop(0, 'rgba(8, 2, 4, 0.62)');
    g.addColorStop(1, 'rgba(8, 2, 4, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, tpl.w, 300);
  }

  function drawMarks(ctx, tpl, pal, cfg) {
    if (!tpl.marks) return;
    const inset = tpl.w * 0.07;
    ctx.save();
    ctx.textBaseline = 'middle';
    ctx.font = '500 ' + Math.round(tpl.w * 0.024) + 'px ' + SANS;
    ctx.fillStyle = 'rgba(251, 244, 231, 0.82)';
    ctx.textAlign = 'left';
    drawTracked(ctx, (cfg.shortName || 'K3R').toUpperCase(), inset, tpl.h * 0.055, tpl.w * 0.007, 'left');
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(251, 244, 231, 0.66)';
    drawTracked(ctx, cfg.year || '2026', tpl.w - inset, tpl.h * 0.055, tpl.w * 0.007, 'right');
    ctx.restore();
  }

  function drawHeader(ctx, tpl, pal, cfg) {
    if (!tpl.header) return;
    const h = tpl.header;
    sparkle(ctx, tpl.w / 2, h.y, tpl.w * 0.026, pal, 0.95);
    ctx.save();
    ctx.textBaseline = 'alphabetic';
    ctx.font = '500 ' + Math.round(h.size) + 'px ' + SANS;
    drawTracked(ctx, h.text, tpl.w / 2, h.y + tpl.w * 0.085, h.size * 0.42, 'center', pal.gold);
    if (tpl.header.sub !== false) {
      ctx.font = '400 ' + Math.round(h.size * 0.52) + 'px ' + SANS;
      drawTracked(ctx, ((cfg.shortName || 'K3R') + ' · ' + (cfg.year || '2026')).toUpperCase(),
        tpl.w / 2, h.y + tpl.w * 0.085 + h.size * 0.95, h.size * 0.24, 'center', pal.muted);
    }
    ctx.restore();
  }

  function drawRule(ctx, r, pal, tpl) {
    if (!r) return;
    const g = ctx.createLinearGradient(r.x1, 0, r.x2, 0);
    g.addColorStop(0, 'rgba(232,205,147,0)');
    g.addColorStop(0.5, rgba(tpl && tpl.glowRgb ? tpl.glowRgb : pal.glowRgb, 0.55));
    g.addColorStop(1, 'rgba(232,205,147,0)');
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(r.x1, r.y);
    ctx.lineTo(r.x2, r.y);
    ctx.stroke();
  }

  function drawDivider(ctx, d, pal) {
    if (!d) return;
    const g = ctx.createLinearGradient(0, d.y1, 0, d.y2);
    g.addColorStop(0, rgba(pal.glowRgb, 0));
    g.addColorStop(0.5, rgba(pal.glowRgb, 0.42));
    g.addColorStop(1, rgba(pal.glowRgb, 0));
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(d.x, d.y1);
    ctx.lineTo(d.x, d.y2);
    ctx.stroke();
  }

  /* =========================================================
     Teks
     ========================================================= */

  function trackedWidth(ctx, text, tracking) {
    let w = 0;
    for (let i = 0; i < text.length; i++) w += ctx.measureText(text[i]).width + tracking;
    return Math.max(0, w - (text.length ? tracking : 0));
  }

  function drawTracked(ctx, text, x, y, tracking, align, color) {
    const total = trackedWidth(ctx, text, tracking);
    let px = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
    const oldAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    if (color) ctx.fillStyle = color;
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], px, y);
      px += ctx.measureText(text[i]).width + tracking;
    }
    ctx.textAlign = oldAlign;
  }

  function wrapLines(ctx, text, maxW) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    words.forEach(function (word) {
      const next = cur ? cur + ' ' + word : word;
      if (cur && ctx.measureText(next).width > maxW) {
        lines.push(cur);
        cur = word;
      } else {
        cur = next;
      }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function buildCopy(ctx, box, cfg, pal) {
    const s = box.size;
    const ops = [];
    let y = 0;

    if (box.kicker !== false) {
      const ks = s * 0.47;
      ops.push({ kind: 'kicker', text: 'SELAMAT NATAL', size: ks, tracking: ks * 0.32, y: y + ks });
      y += ks + s * 0.34;
    }

    const themeSize = s * (box.themeScale || 1);
    ctx.font = 'italic 500 ' + Math.round(themeSize) + 'px ' + SERIF;
    const lines = wrapLines(ctx, cfg.theme || 'Terang Itu Bercahaya di Tengah Kegelapan', box.w);
    const lh = themeSize * 1.13;
    lines.forEach(function (line, i) {
      ops.push({ kind: 'theme', text: line, size: themeSize, y: y + themeSize + i * lh });
    });
    y += lines.length * lh + s * 0.52;

    if (cfg.verse) {
      const vs = s * 0.34;
      ops.push({ kind: 'verse', text: cfg.verse, size: vs, tracking: vs * 0.2, y: y + vs });
      y += vs + s * 0.26;
    }

    const ms = s * 0.32;
    ops.push({
      kind: 'meta',
      text: ((cfg.shortName || 'K3R') + ' · ' + (cfg.orgName || '')).toUpperCase(),
      size: ms,
      tracking: ms * 0.16,
      y: y + ms
    });
    y += ms + s * 0.2;

    if (cfg.dateText) {
      const ds = s * 0.29;
      ops.push({ kind: 'date', text: cfg.dateText, size: ds, tracking: ds * 0.18, y: y + ds });
      y += ds + s * 0.08;
    }

    if (box.hashtag !== false && cfg.hashtag) {
      const hs = s * 0.27;
      ops.push({ kind: 'hashtag', text: cfg.hashtag, size: hs, y: y + hs * 1.35 });
      y += hs * 1.35 + hs;
    }

    return { ops: ops, height: y };
  }

  function drawCopy(ctx, tpl, pal, cfg) {
    const box = tpl.copy;
    if (!box) return;
    const x = box.x === undefined ? tpl.w / 2 : box.x;
    const align = box.align || 'center';
    const built = buildCopy(ctx, box, cfg, pal);
    const top = box.centerY ? box.y - built.height / 2 : box.y;

    built.ops.forEach(function (op) {
      const y = top + op.y;
      if (op.kind === 'kicker') {
        ctx.font = '600 ' + Math.round(op.size) + 'px ' + SANS;
        drawTracked(ctx, op.text, x, y, op.tracking, align, pal.gold);
        return;
      }
      if (op.kind === 'theme') {
        ctx.font = 'italic 500 ' + Math.round(op.size) + 'px ' + SERIF;
        ctx.textAlign = align;
        ctx.textBaseline = 'alphabetic';
        ctx.fillStyle = 'rgba(251, 244, 231, 0.97)';
        ctx.fillText(op.text, x, y);
        return;
      }
      if (op.kind === 'verse') {
        ctx.font = '500 ' + Math.round(op.size) + 'px ' + SANS;
        if (box.rules !== false) {
          const w = trackedWidth(ctx, op.text, op.tracking);
          const gap = op.size * 1.1;
          const yRule = y - op.size * 0.34;
          ctx.strokeStyle = rgba(pal.glowRgb, 0.4);
          ctx.lineWidth = 1;
          const rw = Math.min(tpl.w * 0.07, 44);
          ctx.beginPath();
          ctx.moveTo(x - w / 2 - gap - rw, yRule);
          ctx.lineTo(x - w / 2 - gap, yRule);
          ctx.moveTo(x + w / 2 + gap, yRule);
          ctx.lineTo(x + w / 2 + gap + rw, yRule);
          ctx.stroke();
        }
        drawTracked(ctx, op.text, x, y, op.tracking, align, pal.goldSoft);
        return;
      }
      if (op.kind === 'meta') {
        ctx.font = '400 ' + Math.round(op.size) + 'px ' + SANS;
        drawTracked(ctx, op.text, x, y, op.tracking, align, pal.muted);
        return;
      }
      if (op.kind === 'date') {
        ctx.font = '400 ' + Math.round(op.size) + 'px ' + SANS;
        drawTracked(ctx, op.text, x, y, op.tracking, align, 'rgba(251, 244, 231, 0.46)');
        return;
      }
      if (op.kind === 'hashtag') {
        ctx.font = '500 ' + Math.round(op.size) + 'px ' + SANS;
        ctx.textAlign = align;
        ctx.fillStyle = rgba(pal.glowRgb, 0.7);
        ctx.fillText(op.text, x, y);
      }
    });

    if (tpl.hashtagY) {
      ctx.font = '500 ' + Math.round(tpl.w * 0.012) + 'px ' + SANS;
      ctx.textAlign = 'center';
      ctx.fillStyle = rgba(pal.glowRgb, 0.6);
      ctx.fillText(cfg.hashtag || '', tpl.w / 2, tpl.hashtagY);
    }
  }

  /* =========================================================
     Gambar referensi (bingkai berbasis gambar)
     ========================================================= */
  const IMAGE_CACHE = {};

  function processImage(tpl, img) {
    const c = document.createElement('canvas');
    c.width = tpl.w;
    c.height = tpl.h;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, tpl.w, tpl.h);
    // PNG bingkai referensi sudah punya area foto transparan (lubang
    // alpha), jadi tidak ada yang perlu dilubangi di sini dan desain
    // bingkai tetap utuh.
    return c;
  }

  function loadImage(tpl) {
    if (!tpl.bgImage) return Promise.resolve(null);
    if (IMAGE_CACHE[tpl.id]) return Promise.resolve(IMAGE_CACHE[tpl.id]);
    return new Promise(function (resolve) {
      const img = new Image();
      img.onload = function () {
        try {
          const processed = processImage(tpl, img);
          IMAGE_CACHE[tpl.id] = processed;
          resolve(processed);
        } catch (e) {
          IMAGE_CACHE[tpl.id] = null;
          resolve(null);
        }
      };
      img.onerror = function () {
        IMAGE_CACHE[tpl.id] = null;
        resolve(null);
      };
      img.src = tpl.bgImage;
    });
  }

  function loadAllImages() {
    const imgTpls = TEMPLATES.filter(function (t) { return !!t.bgImage; });
    return Promise.all(imgTpls.map(loadImage));
  }

  /* =========================================================
     Render
     ========================================================= */

  function renderTemplate(canvas, tpl, photos, cfg, scaleOverride) {
    cfg = cfg || window.PB_CONFIG || {};
    const scale = Number(scaleOverride) > 0 ? Number(scaleOverride) : (tpl.scale || 1);
    canvas.width = Math.round(tpl.w * scale);
    canvas.height = Math.round(tpl.h * scale);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.textBaseline = 'alphabetic';

    const pal = PALETTES[tpl.palette] || PALETTES.wine;

    drawBackground(ctx, tpl, pal);

    if (tpl.bgImage) {
      // gambar referensi: foto pengguna dulu, lalu overlay gambar
      // (area foto di gambar sudah transparan)
      tpl.slots.forEach(function (s, i) {
        const photo = photos && photos[i];
        if (photo) drawPhoto(ctx, s, photo, pal, i, tpl, true);
      });
      const processed = IMAGE_CACHE[tpl.id];
      if (processed) {
        ctx.drawImage(processed, 0, 0, tpl.w, tpl.h);
      } else {
        // placeholder saat gambar belum termuat
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(tpl.w / 2 - 120, tpl.h / 2 - 20, 240, 40);
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.font = '500 16px ' + SANS;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Memuat bingkai...', tpl.w / 2, tpl.h / 2);
        ctx.restore();
      }
      return canvas;
    }

    tpl.slots.forEach(function (s, i) {
      drawPhoto(ctx, s, photos && photos[i], pal, i, tpl, false);
    });

    drawInnerFrame(ctx, tpl, pal);
    drawFade(ctx, tpl, pal);
    drawTopFade(ctx, tpl);
    drawTextGlow(ctx, tpl, pal);
    drawDivider(ctx, tpl.divider, pal);
    if (tpl.header) drawHeader(ctx, tpl, pal, cfg);
    if (tpl.mark) sparkle(ctx, tpl.mark.x, tpl.mark.y, tpl.mark.rx, pal, 1);
    if (tpl.rule) drawRule(ctx, tpl.rule, pal, { glowRgb: pal.glowRgb });
    drawMarks(ctx, tpl, pal, cfg);
    drawCopy(ctx, tpl, pal, cfg);

    return canvas;
  }

  window.PB = window.PB || {};
  Object.assign(window.PB, {
    GROUPS: GROUPS,
    TEMPLATES: TEMPLATES,
    PALETTES: PALETTES,
    renderTemplate: renderTemplate,
    images: IMAGE_CACHE,
    loadImages: loadAllImages
  });
})();
