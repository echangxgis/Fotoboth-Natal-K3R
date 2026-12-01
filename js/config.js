/* =========================================================
   KONFIGURASI PHOTOBOOTH NATAL K3R 2026
   =========================================================
   Semua teks yang tercetak di bingkai diambil dari file ini.
   Ubah di sini saja, tidak perlu menyentuh kode lain.

   endpoint & token  : diisi setelah Apps Script di-deploy
                       (lihat PANDUAN.md, Bagian 1)
   folderId          : opsional. Kalau kosong, Apps Script
                       membuat folder "Foto Natal K3R 2026"
                       otomatis di Google Drive Anda.
   ========================================================= */

window.PB_CONFIG = {
  /* ---------- Identitas acara ---------- */
  eventName: 'Ibadah Natal K3R Raanan Baru 2026',
  shortName: 'K3R',
  orgName: 'Kerukunan Keluarga Raanan Baru',
  year: '2026',

  /* ---------- Teks di setiap bingkai ---------- */
  theme: 'Terang Itu Bercahaya di Tengah Kegelapan',
  verse: 'Yohanes 1:5',
  dateText: '2 Desember 2026',
  venue: 'Aula “Jantje Kemur”, SKKK Sentani',
  hashtag: '#NatalK3R2026',

  /* ---------- Halaman depan ---------- */
  startTitle: 'Selamat Natal',
  startNote: 'Foto gratis. Pilih bingkai, berpose, lalu unduh hasilnya.',

  /* ---------- Pengiriman ke Google Drive ---------- */
  endpoint: 'https://script.google.com/macros/s/AKfycbyfFR8RbrVLC4FfGKsbG6f7Tb_p_hBCHYpUJxqUaAnJ50c1i__haMVPzzb3JHLWTB0D/exec',
  token: 'K3R-NATAL-2026',
  folderId: '1FBmISboaulfdlvf4PwXuvd5x6xRA1oPu',
  codePrefix: 'K3R',
  autoResetMs: 60000,

  /* ---------- Tautan dokumentasi (folder Drive panitia) ---------- */
  docsFolderUrl: 'https://drive.google.com/drive/folders/1qKxmNtGJkkqI-rnVihNJUQ8v9K5W2Mi5'
};
