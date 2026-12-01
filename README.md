# Photobooth Natal K3R 2026

Aplikasi photobooth untuk **Ibadah Natal K3R Raanan Baru 2026**, Rabu 2 Desember 2026, Aula "Jantje Kemur", SKKK Sentani.

Tema: *Terang Itu Bercahaya di Tengah Kegelapan* (Yohanes 1:5).

## Mulai cepat

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Buka <http://localhost:8080/>, lalu isi URL Web App Apps Script dan token.

Panduan lengkap: **[PANDUAN.md](PANDUAN.md)**

## Isi

- Tiga belas bingkai: 3 story 9:16, strip 4 foto, cetak 4R, persegi, dan 7 bingkai referensi (1, 2, 4, 8, 4, 6, 1 foto).
- Kamera dengan hitung mundur, pratinjau, unduh, dan bagikan.
- Pilihan kamera: webcam bawaan, kamera DSLR Canon EOS (lewat EOS Webcam Utility atau capture card HDMI), atau OBS Virtual Camera.
- Upload otomatis ke Google Drive lewat Apps Script, dengan antrean offline.
- Panel operator: tes kamera, tes upload, antrean, statistik, ganti logo.

## Struktur

```
index.html          aplikasi
css/style.css       tampilan
js/config.js        teks acara dan pengaturan
js/templates.js     gambar bingkai
js/drive.js         upload dan antrean
js/app.js           alur layar dan kamera
apps-script/Code.gs server upload Drive
dokumentasi/        dokumentasi proyek dan pratinjau bingkai
```

## Dokumentasi

- [PANDUAN.md](PANDUAN.md): deploy, menjalankan, daftar periksa, troubleshooting.
- [dokumentasi/DOKUMENTASI.md](dokumentasi/DOKUMENTASI.md): dokumentasi proyek.
- [dokumentasi/DOKUMENTASI.html](dokumentasi/DOKUMENTASI.html): versi cetak, siap disimpan sebagai PDF.
- [dokumentasi/Dokumentasi Photobooth Natal K3R 2026.pdf](dokumentasi/Dokumentasi%20Photobooth%20Natal%20K3R%202026.pdf): PDF siap unggah ke Drive.

## Menjalankan tanpa internet

Aplikasi tetap bisa memotret dan mengunduh. Upload ke Drive masuk antrean dan dikirim saat internet kembali.
