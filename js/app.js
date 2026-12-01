/* =========================================================
   PHOTOBOOTH NATAL K3R 2026 — logika aplikasi
   ========================================================= */

(function () {
  'use strict';

  const $ = function (sel) { return document.querySelector(sel); };
  const $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  const CFG_KEY = 'pb_k3r_cfg_v1';
  const STATS_KEY = 'pb_k3r_stats_v1';
  const SKIP_KEY = 'pb_k3r_setup_skipped';
  const LOGO_KEY = 'pb_k3r_logo_v1';
  const LAST_KEY = 'pb_k3r_lastupload_v1';
  const CAM_KEY = 'pb_k3r_cam_v1';

  const DEFAULT_CFG = Object.assign({
    eventName: 'Natal K3R Raanan Baru 2026',
    shortName: 'K3R',
    orgName: 'Kerukunan Keluarga Raanan Baru',
    year: '2026',
    theme: 'Terang Itu Bercahaya di Tengah Kegelapan',
    verse: 'Yohanes 1:5',
    dateText: '2 Desember 2026',
    venue: '',
    hashtag: '#NatalK3R2026',
    startTitle: 'Selamat Natal',
    startNote: '',
    endpoint: '',
    token: '',
    folderId: '',
    codePrefix: 'K3R',
    autoResetMs: 60000,
    docsFolderUrl: ''
  }, window.PB_CONFIG || {});

  const TEMPLATES = window.PB.TEMPLATES;
  const renderTemplate = window.PB.renderTemplate;

  const state = {
    template: null,
    captures: [],
    stream: null,
    camDeviceId: '',
    camLabel: '',
    code: '',
    filename: '',
    dataUrl: '',
    blob: null,
    busy: false,
    audioCtx: null,
    doneTimer: null,
    idleTimer: null,
    current: 'start',
    seqId: 0
  };

  let cfg = loadCfg();

  /* =========================================================
     Konfigurasi
     ========================================================= */

  function loadCfg() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (!raw) return Object.assign({}, DEFAULT_CFG);
      const merged = Object.assign({}, DEFAULT_CFG, JSON.parse(raw));
      if (!merged.endpoint) merged.endpoint = DEFAULT_CFG.endpoint;
      if (!merged.docsFolderUrl) merged.docsFolderUrl = DEFAULT_CFG.docsFolderUrl;
      return merged;
    } catch (e) {
      return Object.assign({}, DEFAULT_CFG);
    }
  }

  function saveCfg(patch) {
    cfg = Object.assign({}, cfg, patch);
    try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) { /* ignore */ }
    applyCfgToUI();
  }

  function applyCfgToUI() {
    $('#brandEvent').textContent = cfg.eventName || 'Photobooth Natal';
    document.title = 'Photobooth · ' + (cfg.eventName || 'Natal');

    const title = $('#startTitle');
    if (title) {
      const words = String(cfg.startTitle || 'Selamat Natal').trim().split(/\s+/);
      title.innerHTML = words.map(escapeHtml).join('<br>');
    }
    setText('#startTheme', cfg.theme || '');
    setText('#startVerse', cfg.verse || '');
    setText('#startYear', cfg.year || '');
    setText('#startEvent', [cfg.eventName, cfg.dateText, cfg.venue].filter(Boolean).join(' · '));

    $$('.docs-link').forEach(function (a) {
      if (cfg.docsFolderUrl) {
        a.href = cfg.docsFolderUrl;
        a.hidden = false;
      } else {
        a.hidden = true;
      }
    });
  }

  function setText(sel, text) {
    const el = $(sel);
    if (el) el.textContent = text;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  /* =========================================================
     Logo
     ========================================================= */

  function logoSource() {
    try {
      return localStorage.getItem(LOGO_KEY) || 'img/logo.svg';
    } catch (e) {
      return 'img/logo.svg';
    }
  }

  function applyLogo() {
    const img = $('#startLogo');
    if (!img) return;
    img.hidden = true;
    img.onload = function () { img.hidden = false; };
    img.onerror = function () { img.hidden = true; };
    img.src = logoSource();
    if (img.complete && img.naturalWidth > 0) img.hidden = false;
  }

  function shrinkImage(file, maxSize) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error('File tidak bisa dibaca')); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error('Format gambar tidak didukung')); };
        img.onload = function () {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * scale));
          c.height = Math.max(1, Math.round(img.height * scale));
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/png'));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function folderUrl() {
    return cfg.folderId
      ? 'https://drive.google.com/drive/folders/' + encodeURIComponent(cfg.folderId)
      : '';
  }

  /* =========================================================
     Catatan upload terakhir
     ========================================================= */

  function saveLastUpload(data) {
    try {
      localStorage.setItem(LAST_KEY, JSON.stringify({
        time: Date.now(),
        ok: !!data.ok,
        name: data.name || '',
        folderUrl: data.folderUrl || '',
        url: data.url || '',
        error: data.error || ''
      }));
    } catch (e) { /* ignore */ }
  }

  function showLastUpload() {
    const el = $('#opLastUpload');
    if (!el) return;
    let last = null;
    try { last = JSON.parse(localStorage.getItem(LAST_KEY) || 'null'); } catch (e) { last = null; }
    if (!last) {
      el.textContent = 'belum ada';
      el.className = 'op-note';
      return;
    }
    const jam = new Date(last.time).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    if (last.ok) {
      el.className = 'op-note ok';
      el.textContent = jam + ' · ' + (last.name || 'foto') + ' · berhasil';
    } else {
      el.className = 'op-note err';
      el.textContent = jam + ' · gagal: ' + (last.error || 'tidak diketahui');
    }
  }

  /* =========================================================
     Statistik & kode sesi
     ========================================================= */

  function today() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      const s = raw ? JSON.parse(raw) : null;
      if (!s || s.date !== today()) return { date: today(), count: 0 };
      return s;
    } catch (e) {
      return { date: today(), count: 0 };
    }
  }

  function bumpStats() {
    const s = loadStats();
    s.count += 1;
    try { localStorage.setItem(STATS_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
    return s;
  }

  function nextCode() {
    const s = loadStats();
    const prefix = (cfg.codePrefix || 'K3R').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'K3R';
    return prefix + '-' + String(s.count + 1).padStart(3, '0');
  }

  function timeStamp() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') +
      String(d.getMinutes()).padStart(2, '0') +
      String(d.getSeconds()).padStart(2, '0');
  }

  /* =========================================================
     Layar
     ========================================================= */

  const screens = {
    start: $('#screen-start'),
    templates: $('#screen-templates'),
    capture: $('#screen-capture'),
    review: $('#screen-review'),
    done: $('#screen-done')
  };

  function show(name) {
    state.current = name;
    Object.keys(screens).forEach(function (key) {
      screens[key].classList.toggle('active', key === name);
    });
    resetIdle();
  }

  function resetIdle() {
    clearTimeout(state.idleTimer);
    if (state.current === 'templates') {
      state.idleTimer = setTimeout(function () {
        if (state.current === 'templates') show('start');
      }, 120000);
    }
  }

  /* =========================================================
     Utilitas
     ========================================================= */

  function sleep(ms) {
    return new Promise(function (r) { setTimeout(r, ms); });
  }

  function beep(freq, dur, vol) {
    try {
      if (!state.audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        state.audioCtx = new AC();
      }
      const ac = state.audioCtx;
      if (ac.state === 'suspended') ac.resume();
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(ac.destination);
      const t = ac.currentTime;
      const level = vol || 0.08;
      gain.gain.setValueAtTime(level, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch (e) { /* audio opsional */ }
  }

  function toast(msg, ms) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('show'); }, ms || 3200);
  }

  function flash() {
    const el = $('#flash');
    el.classList.remove('fire');
    void el.offsetWidth;
    el.classList.add('fire');
  }

  function spawnLights() {
    const wrap = $('#lights');
    const count = 30;
    let html = '';
    for (let i = 0; i < count; i++) {
      const left = Math.random() * 100;
      const size = 1.6 + Math.random() * 3.4;
      const dur = 12 + Math.random() * 16;
      const delay = -Math.random() * 26;
      const opacity = 0.25 + Math.random() * 0.5;
      html += '<span class="dust" style="left:' + left.toFixed(2) + '%;width:' + size.toFixed(1) +
        'px;height:' + size.toFixed(1) + 'px;animation-duration:' + dur.toFixed(1) +
        's;animation-delay:' + delay.toFixed(1) + 's;opacity:' + opacity.toFixed(2) + '"></span>';
    }
    wrap.innerHTML = html;
  }

  /* =========================================================
     Grid bingkai
     ========================================================= */

  function buildTemplateCard(tpl) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'template-card';
    card.setAttribute('aria-label', tpl.name + ', ' + tpl.shots + ' foto, rasio ' + (tpl.ratio || ''));

    const thumb = document.createElement('span');
    thumb.className = 'tpl-thumb';

    const canvas = document.createElement('canvas');
    renderTemplate(canvas, tpl, [], cfg, 0.28);

    thumb.appendChild(canvas);

    const badge = document.createElement('span');
    badge.className = 'tpl-badge';
    badge.textContent = tpl.shots + ' foto · ' + (tpl.ratio || '');

    const name = document.createElement('span');
    name.className = 'tpl-name';
    name.textContent = tpl.name;

    const desc = document.createElement('span');
    desc.className = 'tpl-desc';
    desc.textContent = tpl.desc;

    card.appendChild(thumb);
    card.appendChild(badge);
    card.appendChild(name);
    card.appendChild(desc);
    card.addEventListener('click', function () { selectTemplate(tpl); });

    return card;
  }

  function buildTemplateGrid() {
    const grid = $('#templateGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const groups = window.PB.GROUPS || [];
    const order = groups.map(function (g) { return g.id; });
    const list = TEMPLATES.slice().sort(function (a, b) {
      return order.indexOf(a.group) - order.indexOf(b.group);
    });

    list.forEach(function (tpl) { grid.appendChild(buildTemplateCard(tpl)); });
  }

  function selectTemplate(tpl) {
    if (state.busy) return;
    state.template = tpl;
    state.captures = [];
    startSequence();
  }

  /* =========================================================
     Kamera
     ========================================================= */

  const CAM_HINTS = {
    NotAllowedError: 'Izin kamera ditolak. Klik ikon kunci atau kamera di kiri alamat halaman, pilih Kamera → Izinkan, lalu klik Coba Lagi.',
    PermissionDeniedError: 'Izin kamera ditolak. Klik ikon kunci di kiri alamat halaman, pilih Kamera → Izinkan, lalu klik Coba Lagi.',
    NotFoundError: 'Tidak ada kamera yang terdeteksi. Untuk kamera Canon EOS: pasang EOS Webcam Utility atau capture card HDMI, nyalakan kamera dalam mode Movie, lalu tekan Ganti dan pilih kameranya.',
    DevicesNotFoundError: 'Tidak ada kamera yang terdeteksi. Periksa sambungan kamera dan pastikan sudah muncul di Device Manager Windows.',
    NotReadableError: 'Kamera sedang dipakai aplikasi lain. Tutup EOS Utility, Zoom, Teams, Kamera Windows, atau tab lain yang memakai kamera, lalu klik Coba Lagi.',
    TrackStartError: 'Kamera sedang dipakai aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.',
    OverconstrainedError: 'Kamera tidak mendukung resolusi yang diminta. Coba lagi, aplikasi akan memakai pengaturan standar.',
    SecurityError: 'Akses kamera diblokir browser. Pastikan halaman dibuka lewat http://localhost:8080 atau https://, bukan dengan klik dua kali file index.html.',
    AbortError: 'Kamera gagal dimulai. Cabut dan pasang ulang kabel kamera, lalu coba lagi.'
  };

  function cameraHint(err) {
    const name = (err && err.name) || '';
    return CAM_HINTS[name] || 'Periksa izin kamera di browser dan pastikan kamera tidak dipakai aplikasi lain.';
  }

  function showCameraError(err) {
    $('#camErrorMsg').textContent = cameraHint(err);
    $('#camError').hidden = false;
  }

  function hideCameraError() {
    $('#camError').hidden = true;
  }

  /* ---------- pemilihan kamera (termasuk DSLR Canon EOS) ---------- */

  function loadCamPref() {
    try {
      const raw = localStorage.getItem(CAM_KEY);
      const val = raw ? JSON.parse(raw) : null;
      if (val && typeof val === 'object') return val;
    } catch (e) { /* ignore */ }
    return null;
  }

  function saveCamPref(deviceId, label, facing) {
    try {
      const prev = loadCamPref() || {};
      const val = {
        deviceId: (deviceId === undefined ? (prev.deviceId || '') : (deviceId || '')),
        label: (label === undefined ? (prev.label || '') : (label || '')),
        facing: (facing === undefined ? (prev.facing || 'user') : (facing || 'user'))
      };
      localStorage.setItem(CAM_KEY, JSON.stringify(val));
    } catch (e) { /* ignore */ }
  }

  async function videoInputs() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
    try {
      const all = await navigator.mediaDevices.enumerateDevices();
      return all.filter(function (d) { return d.kind === 'videoinput'; });
    } catch (e) {
      return [];
    }
  }

  // Kamera DSLR/capture card biasanya muncul dengan nama seperti ini.
  function looksLikeEos(label) {
    return /eos|canon|webcam utility|hdmi|capture|elgato|avermedia|cam ?link|digicam|dslr|mirrorless/i.test(label || '');
  }

  function updateCamName() {
    const el = $('#camName');
    if (!el) return;
    el.textContent = state.camLabel || 'kamera terdeteksi';
    el.title = state.camLabel || '';
  }

  function updateCamFacingUI() {
    const pref = loadCamPref() || {};
    const hasDevice = !!pref.deviceId;
    const facing = pref.facing || 'user';
    $$('.cam-facing-btn').forEach(function (btn) {
      btn.classList.toggle('active', !hasDevice && btn.dataset.facing === facing);
    });
  }

  async function switchFacing(f) {
    state.camLabel = 'Kamera ' + (f === 'environment' ? 'belakang' : 'depan');
    saveCamPref('', '', f);
    updateCamName();
    updateCamFacingUI();
    toast('Kamera ' + (f === 'environment' ? 'belakang' : 'depan') + ' disimpan.');
    if (state.stream) {
      stopCamera();
      try {
        await ensureCamera();
        if (state.current === 'capture' && !state.busy) startSequence();
      } catch (err) {
        showCameraError(err);
      }
    }
  }

  async function attachStream(stream, deviceId) {
    const video = $('#video');
    state.stream = stream;
    video.srcObject = stream;
    await video.play().catch(function () {});
    await sleep(350);

    const track = stream.getVideoTracks()[0];
    const settings = (track && track.getSettings) ? track.getSettings() : {};
    const trackId = settings.deviceId || '';

    const devices = await videoInputs();
    // Prioritaskan device yang memang kita minta, supaya pilihan tersimpan
    // tetap cocok dengan daftar kamera.
    state.camDeviceId = deviceId || trackId || state.camDeviceId || '';
    const match = devices.find(function (d) { return d.deviceId === state.camDeviceId; }) ||
      devices.find(function (d) { return d.deviceId === trackId; });
    state.camLabel = (match && match.label) || state.camLabel || '';
    updateCamName();
  }

  async function getStream(deviceId, facing) {
    const video = deviceId
      ? { deviceId: { exact: deviceId }, width: { ideal: 1920 }, height: { ideal: 1440 } }
      : { facingMode: { ideal: facing || 'user' }, width: { ideal: 1920 }, height: { ideal: 1440 } };
    try {
      return await navigator.mediaDevices.getUserMedia({ video: video, audio: false });
    } catch (err) {
      if (err && err.name === 'OverconstrainedError') {
        const simple = deviceId ? { deviceId: { exact: deviceId } } : (facing || 'user');
        return await navigator.mediaDevices.getUserMedia({ video: simple, audio: false });
      }
      throw err;
    }
  }

  async function ensureCamera() {
    if (state.stream && state.stream.active) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const e = new Error('Browser tidak mendukung kamera');
      e.name = 'SecurityError';
      throw e;
    }

    const pref = loadCamPref() || {};
    const devices = await videoInputs();

    const facing = pref.facing || 'user';

    let targetId = '';
    let auto = false;
    if (pref.deviceId) {
      if (!devices.length || devices.some(function (d) { return d.deviceId === pref.deviceId; })) {
        targetId = pref.deviceId;
        state.camLabel = pref.label || '';
      } else {
        saveCamPref('', '', undefined);
        state.camLabel = 'Kamera ' + (facing === 'environment' ? 'belakang' : 'depan');
        toast('Kamera pilihan tidak ditemukan. Memakai kamera lain.');
      }
    } else if (devices.some(function (d) { return d.label; })) {
      const pick = devices.find(function (d) { return looksLikeEos(d.label); });
      if (pick) {
        targetId = pick.deviceId;
        state.camLabel = pick.label;
        auto = true;
      } else {
        state.camLabel = 'Kamera ' + (facing === 'environment' ? 'belakang' : 'depan');
      }
    } else {
      state.camLabel = 'Kamera ' + (facing === 'environment' ? 'belakang' : 'depan');
    }

    let stream = null;
    if (targetId) {
      try {
        stream = await getStream(targetId, undefined);
        state.camDeviceId = targetId;
      } catch (err) {
        const gone = err && (err.name === 'NotFoundError' || err.name === 'OverconstrainedError');
        if (!gone) throw err;
        saveCamPref('', '', undefined);
        state.camLabel = 'Kamera ' + (facing === 'environment' ? 'belakang' : 'depan');
        targetId = '';
        toast('Kamera pilihan tidak bisa dibuka. Memakai kamera lain.');
      }
    }
    if (!stream) stream = await getStream('', facing);
    await attachStream(stream, targetId);

    if (auto && state.camDeviceId) saveCamPref(state.camDeviceId, state.camLabel, undefined);

    // Izin baru diberikan pada pemakaian pertama: nama kamera baru terbaca
    // sekarang. Kalau ada kamera EOS/capture, pindah otomatis sekali.
    if (!(loadCamPref() && loadCamPref().deviceId)) {
      const fresh = await videoInputs();
      const pick = fresh.find(function (d) {
        return looksLikeEos(d.label) && d.deviceId !== state.camDeviceId;
      });
      if (pick) {
        try {
          const next = await getStream(pick.deviceId, undefined);
          stopCamera();
          await attachStream(next, pick.deviceId);
          saveCamPref(state.camDeviceId, state.camLabel, undefined);
        } catch (e) { /* tetap di kamera sebelumnya */ }
      }
    }
  }

  function stopCamera() {
    if (!state.stream) return;
    state.stream.getTracks().forEach(function (t) { t.stop(); });
    state.stream = null;
    const video = $('#video');
    if (video) video.srcObject = null;
  }

  async function ensureCameraLabels() {
    let devices = await videoInputs();
    if (devices.some(function (d) { return d.label; })) return devices;
    // Nama kamera baru muncul setelah izin diberikan sekali.
    const tmp = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    tmp.getTracks().forEach(function (t) { t.stop(); });
    return await videoInputs();
  }

  async function renderCameraList() {
    const list = $('#camList');
    const status = $('#camStatus');
    list.innerHTML = '';
    status.className = 'status';
    status.textContent = 'Membaca daftar kamera...';

    let devices = [];
    try {
      devices = await ensureCameraLabels();
    } catch (err) {
      status.className = 'status err';
      status.textContent = cameraHint(err);
      return;
    }

    status.textContent = '';
    if (!devices.length) {
      list.innerHTML = '<p class="cam-empty">Tidak ada kamera terdeteksi. Colok kamera, lalu tekan Muat ulang.</p>';
      return;
    }

    if (!state.camDeviceId && state.stream) {
      const track = state.stream.getVideoTracks()[0];
      const settings = (track && track.getSettings) ? track.getSettings() : {};
      state.camDeviceId = settings.deviceId || '';
    }

    devices.forEach(function (d, i) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cam-item' + (d.deviceId === state.camDeviceId ? ' active' : '');

      const name = document.createElement('span');
      name.className = 'cam-item-name';
      name.textContent = d.label || ('Kamera ' + (i + 1));

      const tag = document.createElement('span');
      tag.className = 'cam-item-tag';
      tag.textContent = d.deviceId === state.camDeviceId
        ? 'Dipakai'
        : (looksLikeEos(d.label) ? 'Disarankan' : '');

      btn.appendChild(name);
      btn.appendChild(tag);
      btn.addEventListener('click', function () { chooseCamera(d); });
      list.appendChild(btn);
    });
  }

  async function openCameraPicker() {
    $('#cameraModal').classList.add('open');
    await renderCameraList();
  }

  async function chooseCamera(d) {
    if (state.busy) {
      toast('Tunggu sampai jepretan selesai.');
      return;
    }
    saveCamPref(d.deviceId, d.label);
    $('#cameraModal').classList.remove('open');

    state.camDeviceId = d.deviceId;
    state.camLabel = d.label || '';
    updateCamName();
    updateCamFacingUI();

    if (state.stream) stopCamera();

    if (state.current === 'capture') {
      hideCameraError();
      try {
        await ensureCamera();
        if (!state.busy) startSequence();
      } catch (err) {
        showCameraError(err);
      }
    } else {
      toast('Kamera disimpan: ' + (d.label || 'kamera'));
    }
  }

  function grabFrame() {
    const video = $('#video');
    const w = video.videoWidth || 1280;
    const h = video.videoHeight || 720;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    // mirror supaya sama dengan tampilan di layar
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, w, h);
    return c;
  }

  function fitCamera() {
    const wrap = $('#camWrap');
    const ar = (state.template && state.template.camAspect) || 4 / 3;
    const maxH = window.innerHeight * 0.6;
    const maxW = window.innerWidth * (ar < 1 ? 0.58 : 0.8);
    const h = Math.min(maxH, maxW / ar);
    const w = h * ar;
    wrap.style.aspectRatio = 'auto';
    wrap.style.width = Math.round(w) + 'px';
    wrap.style.height = Math.round(h) + 'px';
  }

  function buildDots(total, filled) {
    const wrap = $('#shotDots');
    wrap.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      if (i < filled) dot.className = 'on';
      wrap.appendChild(dot);
    }
  }

  function countdown(from) {
    return new Promise(function (resolve) {
      let n = from;
      const el = $('#countdown');
      el.classList.add('show');

      function tick() {
        if (n === 0) {
          el.classList.remove('show', 'pop');
          el.textContent = '';
          resolve();
          return;
        }
        el.textContent = String(n);
        el.classList.remove('pop');
        void el.offsetWidth;
        el.classList.add('pop');
        beep(n === 1 ? 1040 : 720, 0.12, 0.07);
        n -= 1;
        setTimeout(tick, 1000);
      }
      tick();
    });
  }

  async function startSequence() {
    const tpl = state.template;
    if (!tpl) return;

    const seqId = ++state.seqId;
    state.busy = true;
    state.captures = [];
    show('capture');
    fitCamera();
    hideCameraError();
    buildDots(tpl.shots, 0);
    $('#camHint').textContent = 'Bersiap...';
    $('#camNote').textContent = tpl.shots > 1
      ? 'Ada ' + tpl.shots + ' kali jepretan. Tetap di posisi yang sama.'
      : 'Berdiri di tengah bingkai, lihat ke kamera.';

    try {
      await ensureCamera();
    } catch (err) {
      state.busy = false;
      console.warn('Kamera gagal:', err);
      showCameraError(err);
      return;
    }

    if (seqId !== state.seqId) return;
    await sleep(800);
    if (seqId !== state.seqId) return;

    for (let i = 0; i < tpl.shots; i++) {
      if (seqId !== state.seqId) return;
      $('#camHint').textContent = 'Foto ' + (i + 1) + ' dari ' + tpl.shots;
      await countdown(3);
      if (seqId !== state.seqId) return;

      state.captures.push(grabFrame());
      flash();
      beep(1300, 0.07, 0.1);
      buildDots(tpl.shots, i + 1);
      await sleep(750);
    }

    if (seqId !== state.seqId) return;

    $('#camHint').textContent = 'Menyiapkan hasil...';
    await sleep(350);
    if (seqId !== state.seqId) return;

    renderReview();
    show('review');
    state.busy = false;
  }

  function cancelSequence() {
    state.seqId += 1;
    state.busy = false;
    stopCamera();
    hideCameraError();
    $('#countdown').classList.remove('show', 'pop');
    $('#countdown').textContent = '';
  }

  /* =========================================================
     Review
     ========================================================= */

  function renderReview() {
    if (!state.template) return;
    renderTemplate($('#previewCanvas'), state.template, state.captures, cfg, 1);
  }

  function setDoneState(kind, detail) {
    const icon = $('#doneIcon');
    const title = $('#doneTitle');
    const msg = $('#doneMsg');
    const note = $('#uploadNote');

    if (kind === 'uploading') {
      icon.className = 'done-icon busy';
      icon.textContent = '↑';
      title.textContent = 'Menyimpan foto...';
      msg.textContent = 'Foto sudah aman di perangkat ini. Sedang dikirim ke Drive panitia.';
      note.className = 'upload-note';
      note.textContent = 'Mengirim ke Drive...';
      return;
    }
    if (kind === 'saved') {
      icon.className = 'done-icon ok';
      icon.textContent = '✓';
      title.textContent = 'Foto tersimpan!';
      msg.textContent = 'Terima kasih sudah berfoto. Unduh hasilnya, lalu bergantian dengan yang lain.';
      note.className = 'upload-note ok';
      note.textContent = 'Sudah masuk ke Drive panitia.';
      return;
    }
    if (kind === 'queued') {
      icon.className = 'done-icon warn';
      icon.textContent = '!';
      title.textContent = 'Foto tersimpan di perangkat';
      msg.textContent = 'Foto belum terkirim ke Drive. Unduh hasilnya sekarang, lalu tunjukkan kode ini ke panitia: ' + state.code + '.';
      note.className = 'upload-note err';
      note.textContent = 'Belum terkirim ke Drive.';
      return;
    }
  }

  function startDoneTimer() {
    clearTimeout(state.doneTimer);
    const ms = Number(cfg.autoResetMs) || 60000;
    state.doneTimer = setTimeout(function () {
      if (state.current === 'done' && !state.busy) resetSession();
    }, ms);
  }

  async function approvePhoto() {
    if (state.busy || !state.template) return;
    state.busy = true;
    $('#btnApprove').disabled = true;

    const tpl = state.template;
    const finalCanvas = document.createElement('canvas');
    state.code = nextCode();
    state.filename = state.code + '_' + tpl.id + '_' + timeStamp() + '.jpg';
    const myCode = state.code;
    const myFilename = state.filename;

    renderTemplate(finalCanvas, tpl, state.captures, cfg, tpl.scale || 1);

    const dataUrl = finalCanvas.toDataURL('image/jpeg', 0.92);
    state.dataUrl = dataUrl;
    state.blob = null;

    const resultCanvas = $('#resultCanvas');
    resultCanvas.width = finalCanvas.width;
    resultCanvas.height = finalCanvas.height;
    resultCanvas.getContext('2d').drawImage(finalCanvas, 0, 0);

    $('#sessionCode').textContent = state.code;
    $('#uploadNote').className = 'upload-note';

    const folder = folderUrl();
    const folderLink = $('#folderLink');
    folderLink.href = folder || '#';
    folderLink.hidden = !folder;

    const fileLink = $('#fileLink');
    fileLink.hidden = true;
    fileLink.removeAttribute('href');

    const qr = $('#qrImg');
    if (folder) {
      qr.hidden = true;
      qr.onload = function () { qr.hidden = false; };
      qr.onerror = function () { qr.hidden = true; };
      qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=6&data=' + encodeURIComponent(folder);
    } else {
      qr.hidden = true;
      qr.removeAttribute('src');
    }

    bumpStats();
    stopCamera();
    show('done');
    setDoneState('uploading');
    clearTimeout(state.doneTimer);

    try {
      if (!cfg.endpoint) throw new Error('URL Web App belum diatur');
      const res = await window.Drive.upload({
        endpoint: cfg.endpoint,
        token: cfg.token,
        code: myCode,
        filename: myFilename,
        dataUrl: dataUrl
      });
      console.log('Tersimpan:', res);
      saveLastUpload({ ok: true, name: res && res.name, folderUrl: res && res.folderUrl, url: res && res.url });
      if (state.code !== myCode) return;
      if (res && res.folderUrl) {
        folderLink.href = res.folderUrl;
        folderLink.hidden = false;
        if (qr.hidden) {
          qr.onload = function () { qr.hidden = false; };
          qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=6&data=' + encodeURIComponent(res.folderUrl);
        }
      }
      if (res && res.url) {
        fileLink.href = res.url;
        fileLink.hidden = false;
      }
      saveLastUpload({ ok: true, name: res && res.name, folderUrl: res && res.folderUrl, url: res && res.url });
      setDoneState('saved', res);
    } catch (err) {
      console.warn('Upload gagal:', err);
      const alasan = String((err && err.message) || err);
      saveLastUpload({ ok: false, name: myFilename, error: alasan });
      await window.Drive.queueAdd({
        code: myCode,
        filename: myFilename,
        dataUrl: dataUrl,
        createdAt: Date.now(),
        error: alasan
      });
      if (state.code !== myCode) return;
      setDoneState('queued', alasan);
      toast('Foto tersimpan. Unduh hasilnya sebelum layar berganti.', 8000);
    }

    if (state.code !== myCode) return;
    state.busy = false;
    $('#btnApprove').disabled = false;
    startDoneTimer();
  }

  function resetSession() {
    clearTimeout(state.doneTimer);
    cancelSequence();
    state.template = null;
    state.captures = [];
    state.code = '';
    state.filename = '';
    state.dataUrl = '';
    state.blob = null;
    state.busy = false;
    $('#btnApprove').disabled = false;
    const rc = $('#resultCanvas');
    rc.getContext('2d').clearRect(0, 0, rc.width, rc.height);
    show('start');
  }

  /* =========================================================
     Unduh & bagikan
     ========================================================= */

  function downloadPhoto() {
    if (!state.dataUrl) {
      toast('Foto belum siap. Tunggu sebentar.');
      return;
    }
    const a = document.createElement('a');
    a.href = state.dataUrl;
    a.download = state.filename || ('foto-natal-k3r-' + Date.now() + '.jpg');
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast('Foto disimpan ke perangkat');
  }

  async function sharePhoto() {
    if (!state.dataUrl) return;
    try {
      if (!state.blob) {
        state.blob = await (await fetch(state.dataUrl)).blob();
      }
      const file = new File([state.blob], state.filename || 'foto-natal-k3r.jpg', { type: 'image/jpeg' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: cfg.eventName || 'Natal K3R',
          text: (cfg.theme || '') + ' · ' + (cfg.hashtag || '')
        });
      } else {
        downloadPhoto();
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      console.warn('Bagikan gagal:', err);
      downloadPhoto();
    }
  }

  function setupShareButton() {
    const btn = $('#btnShare');
    if (!btn) return;
    const canFiles = !!(navigator.canShare && navigator.canShare({
      files: [new File([new Uint8Array([0])], 'x.jpg', { type: 'image/jpeg' })]
    }));
    btn.hidden = !canFiles;
  }

  /* =========================================================
     Modal setup & operator
     ========================================================= */

  function openSetup() {
    $('#inpEndpoint').value = cfg.endpoint || '';
    $('#inpToken').value = cfg.token || '';
    $('#inpFolder').value = cfg.folderId || '';
    $('#setupStatus').textContent = '';
    $('#setupStatus').className = 'status';
    const link = $('#setupDocsLink');
    if (link && cfg.docsFolderUrl) link.href = cfg.docsFolderUrl;
    $('#setupModal').classList.add('open');
  }

  function closeSetup() {
    $('#setupModal').classList.remove('open');
  }

  function readSetupInputs() {
    const folder = $('#inpFolder').value.trim();
    const match = folder.match(/folders\/([A-Za-z0-9_-]+)/);
    return {
      endpoint: $('#inpEndpoint').value.trim(),
      token: $('#inpToken').value.trim(),
      folderId: match ? match[1] : folder
    };
  }

  async function testEndpoint(endpoint, statusEl) {
    statusEl.className = 'status';
    statusEl.textContent = 'Menghubungi server...';
    try {
      const res = await window.Drive.ping(endpoint);
      statusEl.textContent = 'Terhubung. Server aktif sejak ' + (res.time || 'baru saja') + '.';
      return true;
    } catch (err) {
      statusEl.className = 'status err';
      statusEl.textContent = 'Gagal: ' + ((err && err.message) || err);
      return false;
    }
  }

  function openOperator() {
    $('#opEvent').value = cfg.eventName || '';
    $('#opEndpoint').value = cfg.endpoint || '';
    $('#opToken').value = cfg.token || '';
    $('#opFolder').value = cfg.folderId || '';
    $('#opSessions').textContent = String(loadStats().count);
    $('#opStatus').textContent = '';
    $('#opStatus').className = 'status';
    const link = $('#opDocsLink');
    if (link) {
      link.href = cfg.docsFolderUrl || '#';
      link.hidden = !cfg.docsFolderUrl;
    }
    $('#operatorModal').classList.add('open');
    showLastUpload();
    refreshQueueCount();
  }

  function closeOperator() {
    $('#operatorModal').classList.remove('open');
  }

  async function refreshQueueCount() {
    const n = await window.Drive.queueCount();
    $('#opQueue').textContent = String(n);
    return n;
  }

  /* =========================================================
     Event
     ========================================================= */

  function wireEvents() {
    $('#btnStart').addEventListener('click', function () {
      beep(880, 0.08, 0.05);
      show('templates');
    });

    $$('[data-back]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.current === 'capture') cancelSequence();
        show(btn.getAttribute('data-back'));
      });
    });

    $('#btnRetake').addEventListener('click', function () {
      if (state.busy) return;
      startSequence();
    });

    $('#btnCamRetry').addEventListener('click', function () {
      hideCameraError();
      startSequence();
    });

    $('#btnApprove').addEventListener('click', approvePhoto);
    $('#btnDone').addEventListener('click', resetSession);
    $('#btnDownload').addEventListener('click', downloadPhoto);
    $('#btnShare').addEventListener('click', sharePhoto);
    $('#btnOperator').addEventListener('click', openOperator);

    // logo
    const logoInput = $('#opLogo');
    const pickLogo = $('#btnPickLogo');
    if (pickLogo && logoInput) {
      pickLogo.addEventListener('click', function () { logoInput.click(); });
      logoInput.addEventListener('change', async function () {
        const file = this.files && this.files[0];
        this.value = '';
        if (!file) return;
        const status = $('#opStatus');
        status.className = 'status';
        status.textContent = 'Memuat gambar...';
        try {
          const dataUrl = await shrinkImage(file, 420);
          localStorage.setItem(LOGO_KEY, dataUrl);
          applyLogo();
          status.textContent = 'Logo tersimpan di perangkat ini.';
          toast('Logo diperbarui');
        } catch (err) {
          status.className = 'status err';
          status.textContent = 'Gagal membaca gambar: ' + ((err && err.message) || err);
        }
      });
    }
    const clearLogo = $('#btnClearLogo');
    if (clearLogo) {
      clearLogo.addEventListener('click', function () {
        try { localStorage.removeItem(LOGO_KEY); } catch (e) { /* ignore */ }
        applyLogo();
        $('#opStatus').textContent = 'Logo dihapus, kembali ke logo bawaan.';
      });
    }

    // setup
    $('#btnSaveSetup').addEventListener('click', function () {
      const v = readSetupInputs();
      if (!v.endpoint) {
        $('#setupStatus').className = 'status err';
        $('#setupStatus').textContent = 'URL Web App wajib diisi.';
        return;
      }
      if (!/\/exec(\?|$)/.test(v.endpoint)) {
        $('#setupStatus').className = 'status err';
        $('#setupStatus').textContent = 'URL harus berakhiran /exec. Kalau berakhiran /dev, ambil dari Deploy → Manage deployments.';
        return;
      }
      saveCfg(v);
      buildTemplateGrid();
      try { localStorage.removeItem(SKIP_KEY); } catch (e) { /* ignore */ }
      closeSetup();
      toast('Pengaturan disimpan');
    });

    $('#btnSkipSetup').addEventListener('click', function () {
      try { localStorage.setItem(SKIP_KEY, '1'); } catch (e) { /* ignore */ }
      closeSetup();
      toast('Mode tanpa Drive. Foto tetap bisa diunduh ke perangkat.', 5000);
    });

    $('#btnTestSetup').addEventListener('click', function () {
      const v = readSetupInputs();
      testEndpoint(v.endpoint, $('#setupStatus'));
    });

    // operator
    $('#btnOpSave').addEventListener('click', function () {
      const folderInput = $('#opFolder').value.trim();
      const match = folderInput.match(/folders\/([A-Za-z0-9_-]+)/);
      saveCfg({
        eventName: $('#opEvent').value.trim() || DEFAULT_CFG.eventName,
        endpoint: $('#opEndpoint').value.trim(),
        token: $('#opToken').value.trim(),
        folderId: match ? match[1] : folderInput
      });
      buildTemplateGrid();
      applyLogo();
      $('#opStatus').textContent = 'Pengaturan disimpan.';
      toast('Pengaturan operator disimpan');
    });

    $('#btnOpClose').addEventListener('click', closeOperator);

    $('#btnRetryQueue').addEventListener('click', async function () {
      const status = $('#opStatus');
      status.className = 'status';
      status.textContent = 'Mengirim antrean...';
      const res = await window.Drive.flushQueue(cfg, function (done, total) {
        status.textContent = 'Mengirim ' + done + '/' + total + '...';
      });
      status.textContent = 'Selesai. Terkirim: ' + res.sent + ', gagal: ' + res.failed + '.';
      if (res.failed) status.className = 'status err';
      refreshQueueCount();
    });

    $('#btnResetStats').addEventListener('click', function () {
      try { localStorage.removeItem(STATS_KEY); } catch (e) { /* ignore */ }
      $('#opSessions').textContent = '0';
      toast('Penghitung sesi direset');
    });

    $('#btnTestUpload').addEventListener('click', async function () {
      const btn = this;
      const status = $('#opStatus');
      btn.disabled = true;
      status.className = 'status';
      status.textContent = 'Mengirim foto uji ke Drive...';

      const c = document.createElement('canvas');
      c.width = 900;
      c.height = 600;
      const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 900, 600);
      g.addColorStop(0, '#3a0b12');
      g.addColorStop(1, '#0b2a1e');
      x.fillStyle = g;
      x.fillRect(0, 0, 900, 600);
      x.textAlign = 'center';
      x.fillStyle = '#e8cd93';
      x.font = 'bold 44px Georgia, serif';
      x.fillText('TES UPLOAD', 450, 262);
      x.fillStyle = '#fbf4e7';
      x.font = '20px "Segoe UI", sans-serif';
      x.fillText(new Date().toLocaleString('id-ID'), 450, 314);
      x.fillStyle = 'rgba(251,244,231,0.55)';
      x.font = '14px "Segoe UI", sans-serif';
      x.fillText('Photobooth Natal K3R 2026', 450, 350);

      const t0 = Date.now();
      try {
        const res = await window.Drive.upload({
          endpoint: cfg.endpoint,
          token: cfg.token,
          code: 'TES',
          filename: 'tes-upload-' + Date.now() + '.jpg',
          dataUrl: c.toDataURL('image/jpeg', 0.9)
        });
        const detik = ((Date.now() - t0) / 1000).toFixed(1);
        status.textContent = 'Berhasil dalam ' + detik + ' detik. File: ' + res.name + ' ';
        if (res.folderUrl && /^https:\/\/drive\.google\.com\//.test(res.folderUrl)) {
          const a = document.createElement('a');
          a.href = res.folderUrl;
          a.target = '_blank';
          a.rel = 'noopener';
          a.className = 'link';
          a.textContent = 'Buka folder';
          status.appendChild(a);
        }
        saveLastUpload({ ok: true, name: res.name, folderUrl: res.folderUrl, url: res.url });
        showLastUpload();
        toast('Upload ke Drive berhasil (' + detik + ' detik)');
      } catch (err) {
        const detik = ((Date.now() - t0) / 1000).toFixed(1);
        const alasan = String((err && err.message) || err);
        status.className = 'status err';
        status.textContent = 'Gagal setelah ' + detik + ' detik: ' + alasan;
        saveLastUpload({ ok: false, name: 'foto uji', error: alasan });
        showLastUpload();
      } finally {
        btn.disabled = false;
      }
    });

    $('#btnTestCam').addEventListener('click', async function () {
      const status = $('#opStatus');
      status.className = 'status';
      status.textContent = 'Membuka kamera...';
      try {
        await ensureCamera();
        const v = $('#video');
        const track = state.stream && state.stream.getVideoTracks()[0];
        const settings = (track && track.getSettings) ? track.getSettings() : {};
        status.textContent = 'Kamera aktif: ' + (state.camLabel || settings.deviceId || 'tanpa nama') +
          ' · ' + v.videoWidth + '×' + v.videoHeight + ' px';
      } catch (err) {
        status.className = 'status err';
        status.textContent = 'Kamera gagal: ' + cameraHint(err);
      }
    });

    $('#btnPickCam').addEventListener('click', openCameraPicker);

    $$('.cam-facing-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchFacing(btn.dataset.facing);
      });
    });
    $('#btnOpPickCam').addEventListener('click', openCameraPicker);
    $('#btnCamRefresh').addEventListener('click', renderCameraList);
    $('#btnCamClose').addEventListener('click', function () {
      $('#cameraModal').classList.remove('open');
    });

    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      navigator.mediaDevices.addEventListener('devicechange', function () {
        if ($('#cameraModal').classList.contains('open')) renderCameraList();
      });
    }

    $$('.modal').forEach(function (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal && modal.id !== 'setupModal') {
          modal.classList.remove('open');
        }
      });
    });

    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.current === 'templates') show('start');
        else if (state.current === 'review') startSequence();
        else if (state.current === 'capture') {
          cancelSequence();
          show('templates');
        }
      }
      // shortcut operator: Ctrl+Shift+O
      if (e.ctrlKey && e.shiftKey && (e.key === 'O' || e.key === 'o')) {
        e.preventDefault();
        openOperator();
      }
    });

    window.addEventListener('resize', function () {
      if (state.current === 'capture') fitCamera();
    });

    window.addEventListener('online', function () {
      toast('Koneksi kembali. Mengirim foto yang tertunda...');
      window.Drive.flushQueue(cfg).then(function (res) {
        if (res.sent) toast(res.sent + ' foto berhasil dikirim ke Drive');
      });
    });

    window.addEventListener('beforeunload', function () {
      stopCamera();
    });
  }

  /* =========================================================
     Init
     ========================================================= */

  async function init() {
    applyCfgToUI();
    applyLogo();

    const camPref = loadCamPref();
    if (camPref) {
      if (camPref.label) state.camLabel = camPref.label;
      else state.camLabel = 'Kamera ' + (camPref.facing === 'environment' ? 'belakang' : 'depan');
      state.camFacing = camPref.facing || 'user';
      updateCamName();
    }
    updateCamFacingUI();

    wireEvents();
    spawnLights();
    setupShareButton();
    show('start');

    // Pramuat gambar bingkai referensi sebelum membangun grid,
    // supaya thumbnail dan hasil render langsung benar.
    try { await window.PB.loadImages(); } catch (e) { console.warn('Gagal memuat gambar bingkai', e); }
    buildTemplateGrid();

    // Render ulang bingkai setelah font selesai dimuat.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        buildTemplateGrid();
        if (state.current === 'review') renderReview();
      }).catch(function () {});
    }

    if (!cfg.endpoint) {
      let skipped = false;
      try { skipped = !!localStorage.getItem(SKIP_KEY); } catch (e) { /* ignore */ }
      if (!skipped) setTimeout(openSetup, 400);
    } else {
      window.Drive.flushQueue(cfg).then(function (res) {
        if (res.sent) toast(res.sent + ' foto tertunda berhasil dikirim');
      });

      setInterval(function () {
        if (!navigator.onLine) return;
        window.Drive.flushQueue(cfg).then(function (res) {
          if (res.sent) toast(res.sent + ' foto tertunda berhasil dikirim');
        });
      }, 60000);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
