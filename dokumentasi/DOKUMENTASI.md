# Dokumentasi Proyek
## Photobooth Natal K3R Raanan Baru 2026

![Terang Itu Bercahaya di Tengah Kegelapan](img/bingkai-story1.jpg)

**Tema:** Terang Itu Bercahaya di Tengah Kegelapan
**Ayat:** Yohanes 1:5
**Acara:** Ibadah Natal K3R Raanan Baru 2026
**Hari dan tanggal:** Rabu, 2 Desember 2026
**Tempat:** Aula "Jantje Kemur", SKKK Sentani
**Penyelenggara:** Kerukunan Keluarga Raanan Baru

---

## 1. Ringkasan

Photobooth Natal K3R adalah aplikasi foto berbasis browser yang dibuat khusus untuk acara Natal K3R Raanan Baru 2026. Tamu memilih bingkai, berpose di depan kamera, lalu mengunduh hasilnya. Foto juga dikirim otomatis ke Google Drive panitia supaya seluruh dokumentasi acara terkumpul di satu folder.

Aplikasi berjalan tanpa instalasi dan tanpa server aplikasi sendiri. Cukup satu laptop, satu webcam, dan browser Chrome. Pengiriman ke Drive memakai Google Apps Script milik panitia, sehingga tidak ada biaya hosting dan tidak ada data yang lewat pihak ketiga selain Google.

Tujuan praktisnya:

1. Menjadi sudut foto yang cepat dan ramah tamu, tanpa antre panjang.
2. Menghasilkan foto yang sudah rapi, bertema, dan siap dibagikan ke WhatsApp atau Instagram.
3. Mengumpulkan dokumentasi acara secara otomatis, tanpa harus memindahkan file dari banyak ponsel.
4. Menjaga identitas visual acara tetap konsisten dengan undangan dan materi panitia.

---

## 2. Identitas visual

Palet dan tipografi mengikuti undangan Natal K3R: suasana malam yang hangat, cahaya lilin, dan bintang Natal.

| Unsur | Nilai |
|---|---|
| Wine tua | `#1d0509`, `#3a0b12`, `#100306` |
| Emas | `#e8cd93`, `#f7e6ba` |
| Krem | `#fbf4e7` |
| Hijau malam (varian) | `#04150e`, `#0b2a1e`, `#02100a` |
| Biru malam (varian) | `#04101c`, `#0a2233`, `#030b13` |
| Judul | Cormorant Garamond, italic |
| Teks kecil | Jost |
| Cadangan | Georgia, Segoe UI |

Ciri visual yang dipakai di semua bingkai:

- Latar gradasi gelap dengan cahaya lembut dari atas.
- Debu cahaya dan bintang kecil yang tersebar deterministik, sehingga hasil konsisten setiap render.
- Bintang empat sudut sebagai aksen, mengacu pada bintang Natal.
- Garis emas tipis sebagai bingkai dalam.
- Teks tema dicetak miring dengan Cormorant Garamond, ayat dan tanggal memakai Jost berhuruf jarak lebar.

Semua bingkai digambar dengan canvas. Tidak ada file PNG bingkai, jadi tidak ada aset yang bisa hilang atau salah timpa.

---

## 3. Bingkai

Tiga belas bingkai tersedia: enam bingkai gambar canvas (story, cetak, persegi) dan tujuh bingkai referensi berbasis gambar. Tiga bingkai story menjadi prioritas karena paling sering dipakai untuk WhatsApp dan Instagram.

### 3.1 Story Utama

![Story Utama](img/bingkai-story1.jpg)

| Properti | Nilai |
|---|---|
| ID | `story1` |
| Rasio | 9:16 |
| Jumlah foto | 1 |
| Ukuran desain | 1080 × 1920 |
| Ukuran ekspor | 1620 × 2880 |
| Palet | Wine |
| Kegunaan | Story WhatsApp, Instagram, status |

Foto besar memenuhi bagian atas, lalu melebur ke latar gelap. Blok teks berada di bawah: "Selamat Natal", tema, ayat, nama organisasi, tanggal, dan tagar. Paling cepat untuk antrean ramai.

### 3.2 Story Kolase 3

![Story Kolase 3](img/bingkai-story3.jpg)

| Properti | Nilai |
|---|---|
| ID | `story3` |
| Rasio | 9:16 |
| Jumlah foto | 3 |
| Ukuran desain | 1080 × 1920 |
| Ukuran ekspor | 1620 × 2880 |
| Palet | Wine |
| Kegunaan | Tiga pose dalam satu story |

Satu foto besar di atas, dua foto kecil di bawah. Cocok untuk tamu yang ingin beberapa pose, atau untuk keluarga.

### 3.3 Story Duo

![Story Duo](img/bingkai-story2.jpg)

| Properti | Nilai |
|---|---|
| ID | `story2` |
| Rasio | 9:16 |
| Jumlah foto | 2 |
| Ukuran desain | 1080 × 1920 |
| Ukuran ekspor | 1620 × 2880 |
| Palet | Night |
| Kegunaan | Dua pose berurutan |

Dua foto bertumpuk dengan judul "Natal K3R 2026" di atas. Varian warna biru malam memberi pilihan yang berbeda dari bingkai wine.

### 3.4 Strip Empat

![Strip Empat](img/bingkai-strip4.jpg)

| Properti | Nilai |
|---|---|
| ID | `strip4` |
| Rasio | 1:3 |
| Jumlah foto | 4 |
| Ukuran desain | 600 × 1800 |
| Ukuran ekspor | 1080 × 3240 |
| Palet | Wine |
| Kegunaan | Strip klasik untuk dicetak |

Empat foto berurutan seperti photobooth klasik. Bisa dicetak sebagai strip 2 × 6 inci, atau dua strip dalam satu lembar 4R.

### 3.5 Cetak 4R

![Cetak 4R](img/bingkai-print4r.jpg)

| Properti | Nilai |
|---|---|
| ID | `print4r` |
| Rasio | 3:2 |
| Jumlah foto | 1 |
| Ukuran desain | 1800 × 1200 |
| Ukuran ekspor | 1800 × 1200 |
| Palet | Forest |
| Kegunaan | Cetak 10 × 15 cm |

Satu foto besar di kiri, panel teks di kanan. Ukuran 1800 × 1200 piksel setara 300 dpi untuk cetak 4R. Paling aman untuk dicetak di lab foto.

### 3.6 Persegi

![Persegi](img/bingkai-square.jpg)

| Properti | Nilai |
|---|---|
| ID | `square` |
| Rasio | 1:1 |
| Jumlah foto | 1 |
| Ukuran desain | 1080 × 1080 |
| Ukuran ekspor | 1512 × 1512 |
| Palet | Forest |
| Kegunaan | Feed Instagram, cetak kecil |

Format serbaguna. Foto memenuhi bagian atas, teks di bawah, cocok untuk feed maupun cetak kecil.

### 3.7 Bingkai referensi (berbasis gambar)

Tujuh bingkai tambahan yang diambil dari referensi desain. Bingkai ini memakai gambar desain asli; area hitam pada gambar dijadikan lubang foto, sehingga foto tamu tampil persis di area foto tanpa mengubah teks, dekorasi, atau warna bingkai.

![Referensi 1](img/bingkai-ref1.jpg) ![Referensi 2](img/bingkai-ref2.jpg)

![Referensi 3](img/bingkai-ref3.jpg) ![Referensi 4](img/bingkai-ref4.jpg)

| ID | Jumlah foto | Ukuran desain | Ukuran ekspor | Susunan |
|---|---|---|---|---|
| `ref1` | 1 | 1080 × 1920 | 1620 × 2880 | Foto penuh satu bingkai |
| `ref2` | 2 | 1080 × 1920 | 1620 × 2880 | Atas dan bawah |
| `ref3` | 4 | 1080 × 1920 | 1620 × 2880 | Besar, dua sedang, besar |
| `ref4` | 8 | 1080 × 1920 | 1620 × 2880 | Kolase 2 × 4 |
| `ref5` | 4 | 1080 × 1920 | 1620 × 2880 | Satu kolom besar + dua kecil |
| `ref6` | 6 | 1080 × 1920 | 1620 × 2880 | Kolase 2 × 3 |
| `ref7` | 1 | 1920 × 1080 | 1920 × 1080 | Foto penuh alas lebar |

---

## 4. Alur tamu

```
Halaman depan
   ↓ Ambil Foto
Pilih bingkai (13 pilihan)
   ↓ Sentuh bingkai
Kamera + hitung mundur 3 detik per foto
   ↓
Cek hasil
   ├─ Ulangi Foto → kembali ke kamera
   └─ Pakai & Simpan
          ↓
       Halaman selesai
       ├─ Unduh Foto
       ├─ Bagikan (di ponsel)
       ├─ QR dan tautan folder Drive
       └─ Kembali otomatis setelah 60 detik
```

Detail yang diperhatikan:

- Hitung mundur disertai bunyi pendek, ada kilatan saat jepret.
- Titik indikator menunjukkan foto ke berapa dari total.
- Kamera dicerminkan seperti cermin, sesuai kebiasaan orang berpose.
- Hasil pratinjau memakai bingkai yang sama persis dengan hasil unduhan.
- Tombol **Ulangi Foto** mengulang seluruh sesi, bukan hanya satu jepretan, supaya konsisten.
- Kode sesi muncul di halaman selesai, misalnya `K3R-012`.
- Nama file: `K3R-012_story1_143012.jpg`.
- Halaman pilih bingkai kembali ke depan setelah 2 menit tanpa sentuhan.
- ESC berfungsi sebagai tombol kembali saat menguji aplikasi.

---

## 5. Fitur

### Untuk tamu

- Tiga belas bingkai siap pakai, tanpa perlu memilih filter.
- Hitung mundur dan suara pemandu.
- Pratinjau sebelum menyimpan.
- Unduh JPEG kualitas tinggi.
- Bagikan langsung ke aplikasi lain di ponsel.
- QR menuju folder Drive semua foto.
- Kode sesi untuk mencari foto bila ada masalah.

### Untuk panitia

- Pengaturan URL, token, dan folder Drive lewat antarmuka, tanpa mengedit kode.
- Panel operator dengan tes koneksi, tes kamera, dan tes upload.
- Penghitung sesi harian dan reset.
- Antrean offline dengan pengiriman ulang otomatis.
- Catatan upload terakhir, berhasil atau gagal.
- Ganti logo halaman depan tanpa mengubah file.
- Statistik dan pengaturan tersimpan di perangkat, jadi bertahan setelah browser ditutup.

### Untuk dokumentasi acara

- Foto otomatis masuk ke folder Drive panitia.
- Subfolder per tanggal, sehingga acara lain tidak tercampur.
- Nama file memuat kode sesi, bingkai, dan jam.
- File bisa dibuat dapat dilihat lewat link, sehingga tamu bisa mengunduh semua foto.
- Tetap ada salinan lokal lewat tombol unduh.

---

## 6. Arsitektur

```
┌─────────────────────────────┐
│ Browser tamu / laptop booth │
│                             │
│ index.html                  │
│  ├─ js/config.js            │ teks acara
│  ├─ js/templates.js         │ gambar 6 bingkai canvas + 7 bingkai referensi
│  ├─ js/drive.js             │ upload + antrean IndexedDB
│  └─ js/app.js               │ alur layar + kamera
│                             │
│ localStorage                │ pengaturan, statistik, logo
│ IndexedDB                   │ antrean foto offline
└──────────────┬──────────────┘
               │ POST JSON (text/plain)
               ▼
┌─────────────────────────────┐
│ Google Apps Script Web App  │
│  apps-script/Code.gs        │
│  ├─ cek token               │
│  ├─ cek JPEG + ukuran       │
│  ├─ folder otomatis         │
│  └─ simpan file             │
└──────────────┬──────────────┘
               ▼
┌─────────────────────────────┐
│ Google Drive panitia        │
│  Foto Natal K3R 2026/       │
│    2026-12-02/              │
│      K3R-001_story1_...jpg  │
└─────────────────────────────┘
```

### Alur data foto

1. Video kamera diambil ke canvas, dicerminkan, lalu dipotong sesuai lubang bingkai.
2. Setelah tamu menyetujui, bingkai dirender pada ukuran ekspor.
3. Canvas diubah menjadi JPEG data URL kualitas 0.92.
4. Data URL dikirim ke Apps Script sebagai JSON.
5. Apps Script memvalidasi token, ukuran, tipe, dan magic byte JPEG.
6. File disimpan ke folder tanggal. Server mengembalikan ID file, URL file, dan URL folder.
7. Aplikasi menampilkan tautan, QR, dan status.
8. Kalau gagal, foto dimasukkan ke antrean IndexedDB dan dicoba lagi nanti.

### Mengapa Apps Script

- Tidak perlu server sendiri, tidak ada biaya bulanan.
- File masuk langsung ke Drive akun panitia.
- Cukup satu kali deploy.
- Bisa dibatasi dengan token sederhana.
- Tidak ada dependensi npm atau build step.

Konsekuensinya, Apps Script memiliki batas kuota harian Google dan latensi beberapa detik per upload. Untuk acara satu hari dengan ratusan foto, kuota gratis biasanya cukup. Tetap siapkan mode unduh lokal sebagai cadangan.

---

## 7. Struktur file

```
fotobooth-natal-k3r/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  ├─ config.js
│  ├─ templates.js
│  ├─ drive.js
│  └─ app.js
├─ img/
│  └─ logo.svg
├─ apps-script/
│  └─ Code.gs
├─ dokumentasi/
│  ├─ DOKUMENTASI.md
│  ├─ DOKUMENTASI.html
│  └─ img/
│     ├─ bingkai-story1.jpg
│     ├─ bingkai-story3.jpg
│     ├─ bingkai-story2.jpg
│     ├─ bingkai-strip4.jpg
│     ├─ bingkai-print4r.jpg
│     └─ bingkai-square.jpg
├─ serve.ps1
├─ jalankan-kiosk.bat
├─ deploy.ps1
├─ vercel.json
├─ PANDUAN.md
├─ README.md
└─ .gitignore
```

Pemisahan tugas:

- `config.js` hanya berisi teks dan pengaturan. Panitia bisa mengubah tema, tanggal, atau tagar tanpa menyentuh kode gambar.
- `templates.js` hanya mengurus komposisi bingkai dan palet.
- `drive.js` hanya mengurus jaringan dan antrean.
- `app.js` mengurus alur layar, kamera, dan interaksi.
- `style.css` mengurus tampilan antarmuka.

---

## 8. Teknologi

| Bagian | Teknologi |
|---|---|
| Antarmuka | HTML, CSS, JavaScript tanpa framework |
| Bingkai | Canvas 2D |
| Kamera | MediaDevices.getUserMedia |
| Ekspor | Canvas.toDataURL('image/jpeg', 0.92) |
| Berbagi | Web Share API level 2 |
| Penyimpanan | localStorage, IndexedDB |
| Upload | Fetch API, JSON via text/plain |
| Server | Google Apps Script |
| Penyimpanan foto | Google Drive |
| Font | Google Fonts, dengan cadangan sistem |
| Hosting lokal | PowerShell HttpListener |
| Hosting online | Vercel (opsional) |

Tidak ada dependensi eksternal selain Google Fonts, layanan QR, Apps Script, dan Drive. Aplikasi tetap bisa memotret dan mengunduh saat offline.

---

## 9. Hasil pengujian

Pengujian dilakukan di Chrome pada Windows.

| Uji | Hasil |
|---|---|
| Halaman depan, tipografi, logo | Baik |
| Grid enam bingkai pada layar 1000 × 700 | Semua bingkai tampil, tidak terpotong |
| Kamera uji dan hitung mundur | Baik, 1 sampai 3 jepretan sesuai bingkai |
| Render bingkai story 9:16 | 1080 × 1920 dan 1620 × 2880 |
| Render bingkai cetak | 1800 × 1200 dan 1080 × 3240 |
| Render bingkai persegi | 1080 × 1080 dan 1512 × 1512 |
| Unduh JPEG | Berhasil, nama file sesuai kode sesi |
| Kode sesi harian | Berurutan `K3R-001`, `K3R-002` |
| Mode tanpa Drive | Foto tetap bisa diunduh, antrean tercatat |
| Tampilan ponsel | Grid dua kolom, hasil menyesuaikan layar |
| Teks tema dan ayat | Tidak bertabrakan setelah penyesuaian spasi |

Pengujian upload ke Drive dilakukan setelah Apps Script di-deploy oleh panitia, memakai tombol **Kirim foto uji** di Panel Operator.

---

## 10. Kebutuhan dan batasan

### Kebutuhan

- Laptop Windows 10 atau 11.
- Chrome atau Edge versi terbaru.
- Webcam USB atau kamera laptop.
- Internet untuk upload ke Drive dan memuat font.
- Akun Google panitia untuk Apps Script dan Drive.
- Layar minimal 1366 × 768, disarankan 1920 × 1080.

### Batasan

- Aplikasi tidak mencetak otomatis. Cetak dilakukan manual.
- Upload ke Drive butuh internet. Tanpa internet, foto hanya bisa diunduh.
- QR memakai layanan pihak ketiga, butuh internet.
- Data pengaturan dan antrean terikat pada browser dan laptop yang dipakai.
- Tidak ada autentikasi tamu. Siapa pun yang memegang tautan folder bisa melihat foto jika file dibuat publik.
- Apps Script punya kuota harian. Untuk acara besar, pantau antrean secara berkala.

---

## 11. Rekomendasi pengembangan

Kalau acara ini diulang tahun depan atau dipakai di acara lain:

1. **Beberapa bahasa**, misalnya Indonesia dan Inggris, untuk tamu luar.
2. **Filter ringan**, seperti hangat, hitam putih, atau film, langsung di canvas.
3. **Cetak otomatis** lewat printer foto dengan driver yang mendukung.
4. **Panel admin terpisah** untuk melihat statistik semua perangkat, bukan hanya laptop booth.
5. **Penyimpanan lokal permanen** memakai File System Access API di Chrome, supaya foto langsung tersimpan ke folder laptop tanpa unduh manual.
6. **Template tambahan** untuk keluarga, anak, atau pasangan.
7. **Penyesuaian ukuran teks otomatis** kalau tema acara berubah menjadi lebih panjang.

---

## 12. Berkas pendamping

- `PANDUAN.md`: langkah deploy Apps Script, menjalankan aplikasi, daftar periksa hari H, dan troubleshooting.
- `DOKUMENTASI.html`: versi cetak dokumen ini, siap disimpan sebagai PDF dan diunggah ke folder Drive.
- `Dokumentasi Photobooth Natal K3R 2026.pdf`: versi PDF siap unggah.
- `dokumentasi/img/`: pratinjau keenam bingkai.

---

## 13. Penutup

Photobooth ini dibuat untuk satu tujuan sederhana: supaya keluarga K3R punya kenangan Natal yang bisa langsung dibawa pulang, sementara panitia punya dokumentasi yang rapi tanpa kerja tambahan.

Terang itu bercahaya di tengah kegelapan, dan kegelapan itu tidak menguasainya.

**Yohanes 1:5**
