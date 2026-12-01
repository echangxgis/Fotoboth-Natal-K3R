/**
 * =========================================================
 *  PHOTOBOOTH NATAL K3R 2026
 *  Endpoint upload foto ke Google Drive
 * =========================================================
 *
 *  Cara pakai singkat:
 *  1. Buka https://script.google.com  →  New project
 *  2. Hapus isi Code.gs, tempel seluruh file ini
 *  3. Ganti TOKEN di bawah dengan kata rahasia Anda
 *  4. Deploy → New deployment → Web app
 *       Execute as     : Me
 *       Who has access : Anyone
 *  5. Salin URL /exec ke jendela "Pengaturan Awal"
 *
 *  Panduan lengkap: PANDUAN.md
 * =========================================================
 */

/** ID folder Drive tujuan. Kosongkan agar dibuat otomatis. */
var ROOT_FOLDER_ID = '';

/** Nama folder yang dibuat otomatis kalau ROOT_FOLDER_ID kosong. */
var ROOT_FOLDER_NAME = 'Foto Natal K3R 2026';

/** Harus sama dengan Token yang diisi di aplikasi photobooth. */
var TOKEN = 'K3R-NATAL-2026';

/** Buat subfolder per tanggal di dalam folder utama. */
var SUBFOLDER_PER_DAY = true;

/** Jadikan file bisa dilihat siapa saja yang punya link. */
var MAKE_FILE_PUBLIC = true;

/** Batas ukuran base64 (karakter). 24 MB cukup untuk JPG besar. */
var MAX_BASE64_LENGTH = 24 * 1024 * 1024;

/** Zona waktu untuk penamaan folder. */
var TIMEZONE = 'Asia/Jayapura';


/* =========================================================
   Handler HTTP
   ========================================================= */

function doGet(e) {
  try {
    var root = getRootFolder();
    return json({
      ok: true,
      service: 'photobooth-k3r',
      version: 1,
      supports: ['photo'],
      folderId: root.getId(),
      folderName: root.getName(),
      time: new Date().toISOString()
    });
  } catch (err) {
    return json({
      ok: false,
      error: String((err && err.message) ? err.message : err)
    });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Body kosong');
    }

    var body = JSON.parse(e.postData.contents);

    if (String(body.token) !== String(TOKEN)) {
      throw new Error('Token tidak cocok');
    }
    if (!body.data) {
      throw new Error('Data file kosong');
    }
    if (body.data.length > MAX_BASE64_LENGTH) {
      throw new Error('File terlalu besar (maksimal ' + Math.round(MAX_BASE64_LENGTH / 1024 / 1024) + ' MB)');
    }

    var kind = body.kind === undefined ? 'photo' : body.kind;
    if (kind !== 'photo' || (body.mimeType !== undefined && body.mimeType !== 'image/jpeg')) {
      throw new Error('Hanya file JPG yang didukung');
    }

    var bytes = Utilities.base64Decode(body.data);
    if (bytes.length < 4 || (bytes[0] & 255) !== 255 ||
        (bytes[1] & 255) !== 216 || (bytes[2] & 255) !== 255) {
      throw new Error('Data file bukan JPG');
    }

    var root = getRootFolder();
    var target = SUBFOLDER_PER_DAY ? getOrCreateFolder(root, dayStamp()) : root;

    var code = sanitize(body.code || 'FOTO');
    var filename = sanitize(body.filename || (code + '_' + Date.now()));
    filename = ensureExtension(filename);

    var blob = Utilities.newBlob(bytes, 'image/jpeg', filename);
    var file = target.createFile(blob);

    if (MAKE_FILE_PUBLIC) {
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (shareErr) {
        Logger.log('Gagal set sharing: ' + shareErr);
      }
    }

    return json({
      ok: true,
      id: file.getId(),
      name: filename,
      url: file.getUrl(),
      folderUrl: target.getUrl(),
      folderId: target.getId()
    });

  } catch (err) {
    return json({
      ok: false,
      error: String((err && err.message) ? err.message : err)
    });
  }
}


/* =========================================================
   Utilitas
   ========================================================= */

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getRootFolder() {
  if (ROOT_FOLDER_ID) {
    return DriveApp.getFolderById(ROOT_FOLDER_ID);
  }
  var it = DriveApp.getFoldersByName(ROOT_FOLDER_NAME);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(ROOT_FOLDER_NAME);
}

function dayStamp() {
  return Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd');
}

function getOrCreateFolder(parent, name) {
  var it = parent.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return parent.createFolder(name);
}

function sanitize(value) {
  return String(value)
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '_')
    .slice(0, 120);
}

function ensureExtension(filename) {
  return filename.replace(/\.[a-z0-9]+$/i, '') + '.jpg';
}


/* =========================================================
   Alat bantu (jalankan manual dari editor kalau perlu)
   ========================================================= */

/**
 * Tes cepat: membuat satu file teks di folder tujuan.
 * Jalankan dari editor, lalu cek folder Drive.
 */
function testTulis() {
  var root = getRootFolder();
  var file = root.createFile(Utilities.newBlob('Tes photobooth ' + new Date(), 'text/plain', 'tes-photobooth.txt'));
  Logger.log('Folder: ' + root.getName() + ' (' + root.getId() + ')');
  Logger.log('Berhasil: ' + file.getUrl());
}

/**
 * Cek isi folder tujuan.
 */
function testBaca() {
  var root = getRootFolder();
  Logger.log('Nama folder: ' + root.getName());
  Logger.log('ID folder: ' + root.getId());
  Logger.log('Jumlah file di root: ' + root.getFiles().getFiles().length);
  var it = root.getFolders();
  var n = 0;
  while (it.hasNext()) { it.next(); n++; }
  Logger.log('Jumlah subfolder: ' + n);
}

/**
 * Hapus subfolder tanggal yang lebih lama dari N hari.
 * Jalankan manual di akhir acara.
 */
function hapusFolderLama() {
  var HARI = 30;
  var root = getRootFolder();
  var batas = new Date(Date.now() - HARI * 24 * 60 * 60 * 1000);
  var folders = root.getFolders();

  while (folders.hasNext()) {
    var f = folders.next();
    if (/^\d{4}-\d{2}-\d{2}$/.test(f.getName()) && f.getDateCreated() < batas) {
      Logger.log('Hapus: ' + f.getName());
      f.setTrashed(true);
    }
  }
}
