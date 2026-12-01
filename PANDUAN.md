# Panduan Photobooth Natal K3R 2026

**Ibadah Natal K3R Raanan Baru 2026**
Tema: *Terang Itu Bercahaya di Tengah Kegelapan* (Yohanes 1:5)
Rabu, 2 Desember 2026 · Aula "Jantje Kemur", SKKK Sentani

Panduan ini untuk panitia yang akan menjalankan photobooth di hari acara. Ikuti bagian 1 sampai 3 sekali sebelum acara, lalu pakai bagian 8 sebagai daftar periksa.

---

## 0. Isi paket

| File / folder | Isi |
|---|---|
| `index.html` | Aplikasi photobooth (halaman utama) |
| `css/style.css` | Tampilan wine, emas, krem |
| `js/config.js` | Teks acara, tema, tanggal, token, URL Web App |
| `js/templates.js` | Tiga belas bingkai foto (6 digambar di canvas + 7 dari gambar referensi) |
| `js/drive.js` | Pengiriman ke Google Drive dan antrean offline |
| `js/app.js` | Alur layar, kamera, hitung mundur, unduh, bagikan |
| `apps-script/Code.gs` | Server upload Google Apps Script |
| `img/logo.svg` | Logo K3R bawaan |
| `serve.ps1` | Server lokal untuk menjalankan aplikasi |
| `jalankan-kiosk.bat` | Membuka Chrome mode kios (layar penuh) |
| `deploy.ps1` | Deploy ke Vercel (opsional) |
| `vercel.json` | Pengaturan hosting Vercel |
| `dokumentasi/` | Dokumentasi proyek dan pratinjau bingkai |
| `dokumentasi/Dokumentasi Photobooth Natal K3R 2026.pdf` | Dokumen siap unggah ke Google Drive |
| `PANDUAN.md` | File ini |

Aplikasi tidak butuh instalasi. Semua bingkai digambar langsung oleh browser, jadi tidak ada file gambar bingkai yang bisa hilang.

---

## 1. Menyiapkan Google Drive (sekali saja)

Foto dikirim ke Google Drive memakai Google Apps Script. Prosesnya sekitar 10 menit.

### 1.1 Buat project Apps Script

1. Buka <https://script.google.com> dengan akun Google panitia.
2. Klik **New project**.
3. Klik nama "Untitled project" di kiri atas, ganti menjadi `Photobooth Natal K3R 2026`.
4. Hapus seluruh isi `Code.gs`, lalu tempel isi file `apps-script/Code.gs` dari paket ini.
5. Sesuaikan bagian atas file:

```js
var ROOT_FOLDER_ID = '';          // kosongkan = folder dibuat otomatis
var ROOT_FOLDER_NAME = 'Foto Natal K3R 2026';
var TOKEN = 'K3R-NATAL-2026';     // ganti dengan kata rahasia Anda
var SUBFOLDER_PER_DAY = true;     // subfolder per tanggal
var MAKE_FILE_PUBLIC = true;      // file bisa dibuka lewat link
```

6. Simpan dengan **Ctrl + S**.

> Ganti `TOKEN` dengan kata rahasia lain kalau mau. Token yang sama harus diisi di aplikasi photobooth. Token ini bukan password akun, hanya pengaman agar orang lain tidak bisa mengirim file ke folder Anda.

### 1.2 Deploy sebagai Web App

1. Klik **Deploy** di kanan atas, pilih **New deployment**.
2. Klik ikon gerigi di sebelah "Select type", pilih **Web app**.
3. Isi:
   - **Description**: `Photobooth Natal K3R 2026`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Klik **Deploy**.
5. Google meminta izin. Klik **Authorize access**, pilih akun, klik **Advanced**, lalu **Go to Photobooth Natal K3R 2026 (unsafe)**, dan **Allow**.
6. Salin **Web app URL**. Alamatnya berakhiran `/exec`, contoh:

```
https://script.google.com/macros/s/AKfycbx.../exec
```

> Akses **Anyone** wajib. Kalau memilih "Only myself", tamu tidak bisa mengirim foto karena browser mereka tidak login ke akun panitia.

### 1.3 Kalau kode diubah lagi

Setiap kali `Code.gs` diedit, buat versi baru:

**Deploy → Manage deployments → ikon pensil → Version: New version → Deploy**

URL `/exec` tetap sama, jadi tidak perlu mengubah pengaturan di aplikasi.

### 1.4 Folder tujuan

- Kalau `ROOT_FOLDER_ID` kosong, Apps Script otomatis membuat folder **Foto Natal K3R 2026** di Google Drive akun tersebut pada upload pertama.
- Kalau ingin folder tertentu, buat folder di Drive, buka foldernya, salin ID dari alamat:

```
https://drive.google.com/drive/folders/1AbCdEfGhIjKlMnOp
                                      └──── ID folder ────┘
```

lalu tempel ID itu ke `ROOT_FOLDER_ID` **atau** ke kolom "ID folder Drive" di aplikasi.

- Dengan `SUBFOLDER_PER_DAY = true`, foto masuk ke subfolder tanggal, misalnya `2026-12-02`.
- Nama file: `K3R-001_story1_143012.jpg` (kode sesi, jenis bingkai, jam).

---

## 2. Menjalankan di laptop acara

Kamera browser hanya aktif di alamat `http://localhost` atau `https://`. Jangan buka `index.html` dengan klik dua kali, karena kamera akan diblokir.

### 2.1 Cara cepat (Windows)

1. Buka folder `fotobooth-natal-k3r`.
2. Klik kanan di dalam folder, pilih **Open in Terminal** atau **Buka di PowerShell**.
3. Jalankan:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

4. Browser terbuka otomatis di <http://localhost:8080/>.
5. Kalau port 8080 dipakai aplikasi lain:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8090
```

6. Untuk mode layar penuh tanpa alamat, jalankan dulu server tanpa membuka browser:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1 -NoBrowser
```

lalu klik dua kali `jalankan-kiosk.bat`. Chrome akan terbuka penuh ke `http://localhost:8080/`. Keluar dari kios dengan **Alt + F4**.

> `jalankan-kiosk.bat` mencari Chrome di lokasi umum. Kalau Chrome tidak ditemukan, buka `http://localhost:8080/` manual di browser lalu tekan **F11**.

### 2.2 Cara alternatif

Kalau PowerShell dibatasi kebijakan kantor, gunakan server statis apa pun, misalnya:

```powershell
npx serve .
```

lalu buka alamat yang muncul. Syaratnya tetap `localhost` atau `https`.

### 2.4 Kamera di browser HP

Di HP, setelah memilih bingkai, muncul tombol **Depan** dan **Belakang** di
bawah pratinjau. Tekan sesuai kamera yang dipakai. Pilihan tersimpan di HP itu.
Tombol ini hanya muncul di perangkat sentuh; di laptop pakai **Ganti** atau
**Panel Operator**.

### 2.3 Memakai kamera DSLR Canon EOS

Browser tidak bisa memakai kamera EOS langsung dari port USB. Windows melihat
EOS sebagai kamera foto (PTP), bukan webcam, sehingga kamera harus diubah dulu
menjadi sumber video lewat salah satu cara berikut.

**Cara A — EOS Webcam Utility (paling mudah)**

1. Cek model Rebel di daftar kamera yang didukung **EOS Webcam Utility** di
   situs Canon, lalu unduh versi Windows-nya.
2. Pasang aplikasinya dan restart laptop.
3. Sambungkan kamera ke laptop dengan **kabel USB data** (bukan kabel
   charge-only).
4. Nyalakan kamera dan putar dial ke mode **Movie** (ikon film), bukan M/Av/Tv/P.
5. Jalankan **EOS Webcam Utility** di Windows dan biarkan tetap terbuka.
6. Buka photobooth, tekan **Ambil Foto**, lalu pilih bingkai. Di bawah pratinjau
   tekan **Ganti** dan pilih **EOS Webcam Utility**.
7. Pilihan tersimpan otomatis, jadi pemakaian berikutnya langsung memakai
   kamera itu.

**Cara B — capture card HDMI (paling stabil untuk acara)**

1. Sambungkan **HDMI out** kamera ke **capture card HDMI** (Cam Link,
   AVerMedia, atau capture card USB).
2. Colok capture card ke port **USB 3.0** laptop.
3. Di kamera, atur output HDMI ke 1080p dan matikan overlay informasi dengan
   tombol **DISP** sampai layar bersih.
4. Di photobooth tekan **Ganti**, lalu pilih perangkat capture. Namanya bisa
   muncul sebagai **USB Video**, **Cam Link**, atau **Capture**.
5. Capture card tidak butuh driver khusus karena muncul sebagai webcam biasa.

**Cara C — tethering USB + OBS (kalau model tidak didukung EOS Webcam Utility)**

1. Pasang **digiCamControl** (gratis) untuk menampilkan live view EOS lewat USB.
2. Pasang **OBS Studio**, tambahkan **Window Capture** ke jendela live view
   digiCamControl, lalu klik **Start Virtual Camera**.
3. Di photobooth tekan **Ganti** dan pilih **OBS Virtual Camera**.

Catatan saat acara:

- Pakai adaptor AC (battery coupler) atau baterai penuh. Mode Movie cepat
  menghabiskan baterai.
- Matikan **Auto Power Off** di menu kamera.
- Tutup **EOS Utility** saat memakai EOS Webcam Utility atau capture card,
  karena EOS Utility bisa mengunci koneksi USB.
- Auto fokus dan pencahayaan tetap diatur dari kamera. Setelah terpasang, buka
  **Panel Operator** (Ctrl+Shift+O) → **Tes kamera** untuk memastikan gambar
  masuk dan resolusinya terbaca.

---

## 3. Pengaturan di aplikasi

Saat pertama dibuka, muncul jendela **Pengaturan Awal**.

1. **URL Web App**: tempel URL `/exec` dari langkah 1.2.
2. **Token**: isi sama persis dengan `TOKEN` di `Code.gs`.
3. **ID folder Drive**: opsional. Kosongkan kalau ingin dibuat otomatis.
4. Klik **Tes Koneksi**. Harus muncul "Terhubung".
5. Klik **Simpan**.

Kalau ingin mengatur nanti, klik **Nanti saja**. Jendela ini tidak muncul lagi di perangkat itu, tetapi bisa dibuka lewat **Panel Operator**.

Foto tetap bisa diunduh walau Drive belum diatur. Hanya pengiriman otomatis ke Drive yang tidak jalan.

### 3.1 Panel Operator

Klik ikon gerigi di kanan atas, atau tekan **Ctrl + Shift + O**.

| Bagian | Fungsi |
|---|---|
| Nama acara | Teks di bilah atas dan judul halaman |
| URL Web App, Token, ID Folder | Pengaturan pengiriman |
| Antrean belum terkirim | Jumlah foto yang menunggu dikirim |
| Kirim ulang | Mengirim ulang antrean sekarang |
| Foto hari ini | Jumlah sesi di perangkat ini, reset otomatis tiap hari |
| Reset | Mengulang penghitung sesi dari nol |
| Logo halaman depan | Ganti logo dengan gambar PNG/JPG, disimpan di browser |
| Kirim foto uji | Mengirim gambar uji ke Drive dan menampilkan waktu tempuh |
| Upload terakhir | Status upload terakhir, berhasil atau gagal |
| Tes kamera | Membuka kamera dan menampilkan resolusinya |

Pengaturan disimpan di `localStorage` browser. Kalau memakai laptop lain atau menghapus data browser, isi ulang pengaturan.

---

## 4. Alur tamu

1. **Halaman depan**: tamu menekan **Ambil Foto**.
2. **Pilih bingkai**: tiga belas pilihan, tinggal sentuh.
3. **Kamera**: hitung mundur 3 detik per jepretan, sesuai jumlah foto bingkai.
4. **Cek hasil**: tamu bisa **Ulangi Foto** atau **Pakai & Simpan**.
5. **Selesai**: foto tampil, kode sesi muncul, lalu tamu menekan **Unduh Foto** atau **Bagikan**.

Halaman selesai kembali sendiri ke halaman depan setelah 60 detik tanpa aktivitas. Halaman pilih bingkai kembali sendiri setelah 2 menit. Ini menjaga booth siap untuk tamu berikutnya.

Kode sesi berurutan per hari di perangkat itu, misalnya `K3R-001`, `K3R-002`, dan seterusnya. Kode ini juga dipakai di nama file Drive.

---

## 5. Tiga belas bingkai

| Bingkai | Rasio | Foto | Ukuran desain | Ukuran file | Kegunaan |
|---|---|---|---|---|---|
| Story Utama | 9:16 | 1 | 1080 × 1920 | 1620 × 2880 | WhatsApp dan Instagram Story |
| Story Kolase 3 | 9:16 | 3 | 1080 × 1920 | 1620 × 2880 | Cerita berisi beberapa pose |
| Story Duo | 9:16 | 2 | 1080 × 1920 | 1620 × 2880 | Dua pose berurutan |
| Strip Empat | 1:3 | 4 | 600 × 1800 | 1080 × 3240 | Strip klasik untuk dicetak |
| Cetak 4R | 3:2 | 1 | 1800 × 1200 | 1800 × 1200 | Cetak 10 × 15 cm |
| Persegi | 1:1 | 1 | 1080 × 1080 | 1512 × 1512 | Feed Instagram dan cetak kecil |
| Referensi 1 | 9:16 | 1 | 1080 × 1920 | 1620 × 2880 | Foto penuh satu bingkai |
| Referensi 2 | 9:16 | 2 | 1080 × 1920 | 1620 × 2880 | Dua foto atas–bawah |
| Referensi 3 | 9:16 | 4 | 1080 × 1920 | 1620 × 2880 | Satu besar, dua sedang, satu besar |
| Referensi 4 | 9:16 | 8 | 1080 × 1920 | 1620 × 2880 | Kolase 2 × 4 |
| Referensi 5 | 9:16 | 4 | 1080 × 1920 | 1620 × 2880 | Satu kolom besar + dua kecil |
| Referensi 6 | 9:16 | 6 | 1080 × 1920 | 1620 × 2880 | Kolase 2 × 3 |
| Referensi 7 | 16:9 | 1 | 1920 × 1080 | 1920 × 1080 | Foto penuh alas lebar |

Bingkai canvas (enam pertama) memuat tema, ayat, nama organisasi, tanggal, dan tagar. Bingkai Referensi 1–7 memakai gambar desain asli: hanya area hitam pada gambar yang dipakai sebagai lubang foto, seluruh teks dan dekorasi tetap seperti desain semula.

Pratinjau ada di `dokumentasi/img/`.

### 5.1 Cetak

- **Cetak 4R** sudah 3:2 dan 1800 × 1200 piksel, setara 300 dpi untuk 10 × 15 cm. Paling aman untuk dicetak di lab foto.
- **Strip Empat** berukuran 1:3. Cetak sebagai strip 2 × 6 inci, atau dua strip dalam satu lembar 4R.
- Aplikasi tidak mencetak otomatis. Unduh foto, lalu cetak lewat aplikasi printer atau bawa ke lab foto.
- Saat memesan cetak, pilih **fit to paper** tanpa memotong tepi, karena teks berada dekat pinggir.

---

## 6. Unduh dan bagikan

- **Unduh Foto** menyimpan JPEG ke folder Download laptop.
- **Bagikan** memakai menu berbagi bawaan perangkat. Di laptop Windows, tombol ini biasanya tidak muncul karena berbagi file tidak didukung Chrome desktop. Di Android atau iPhone, tombol muncul dan bisa langsung ke WhatsApp.
- **QR code** di halaman selesai mengarah ke folder Drive, supaya tamu bisa membuka semua foto. QR dibuat lewat layanan `api.qrserver.com`, jadi butuh internet. Kalau offline, tautan folder tetap ada tetapi QR tidak tampil.
- Foto juga dikirim ke Drive panitia secara otomatis. Kalau gagal, foto masuk antrean dan dicoba lagi tiap 60 detik atau saat koneksi kembali.

---

## 7. Kalau internet bermasalah

Aplikasi tetap bisa memotret dan mengunduh tanpa internet. Yang berhenti hanya pengiriman ke Drive.

1. Foto yang gagal terkirim disimpan di antrean browser (IndexedDB).
2. Saat internet kembali, aplikasi mencoba mengirim ulang otomatis.
3. Panitia juga bisa membuka **Panel Operator → Kirim ulang**.
4. Jangan menghapus data browser, jangan pakai mode Incognito, dan jangan membersihkan cache sebelum antrean kosong.
5. Sebagai cadangan, minta tamu menekan **Unduh Foto**. File ada di folder Download laptop.

Kalau internet sama sekali tidak ada selama acara, siapkan satu laptop khusus unduh: tamu mengunduh fotonya, panitia menyimpan folder Download ke flashdisk di akhir acara.

---

## 8. Daftar periksa

### H-1, sehari sebelum acara

- [ ] Deploy Apps Script, tempel URL dan token di aplikasi.
- [ ] Klik **Tes Koneksi**, lalu **Kirim foto uji**. Cek file uji muncul di folder Drive.
- [ ] Coba semua bingkai, unduh hasilnya, buka di laptop dan ponsel.
- [ ] Cetak satu uji 4R dan satu uji strip. Periksa tepi tidak terpotong.
- [ ] Siapkan laptop acara, kamera (webcam USB atau DSLR EOS), tripod atau dudukan, lampu, kabel ekstensi, dan stopkontak.
- [ ] Kalau memakai DSLR: pasang EOS Webcam Utility atau capture card HDMI, lalu pilih kameranya di tombol **Ganti** pada layar ambil foto.
- [ ] Siapkan backdrop dan properti bernuansa Natal.
- [ ] Pasang `serve.ps1` dan `jalankan-kiosk.bat`, uji mode layar penuh.
- [ ] Matikan sleep, notifikasi Windows, dan tunda update otomatis.
- [ ] Siapkan hotspot ponsel sebagai cadangan internet.
- [ ] Siapkan papan kecil: "Foto gratis · pilih bingkai · unduh di sini".

### Hari H, 60 sampai 90 menit sebelum ibadah

- [ ] Nyalakan laptop, sambungkan kamera dan lampu.
- [ ] Jalankan `serve.ps1`, buka aplikasi, izinkan kamera.
- [ ] Buka **Panel Operator → Tes kamera**, pastikan gambar tajam dan terang.
  Kalau memakai DSLR, pastikan nama kamera EOS/capture yang muncul, bukan webcam laptop.
- [ ] **Kirim foto uji** lagi, pastikan folder Drive hari itu muncul.
- [ ] Atur tinggi kamera sejajar mata, kira-kira 140 sampai 155 cm.
- [ ] Uji satu sesi penuh dari awal sampai unduh.
- [ ] Kosongkan folder Download dan desktop.
- [ ] Buka mode kios.
- [ ] Setelah ibadah, cek antrean dan folder Drive setiap 30 sampai 60 menit.

### Setelah acara

- [ ] Pastikan antrean di Panel Operator menunjukkan 0.
- [ ] Buka folder Drive, unduh seluruh foto sebagai cadangan.
- [ ] Simpan folder cadangan di dua tempat, misalnya laptop dan flashdisk.
- [ ] Matikan server dengan **Ctrl + C** di PowerShell.
- [ ] Simpan token dan URL Web App di catatan panitia untuk acara berikutnya.

---

## 9. Masalah yang sering terjadi

| Gejala | Penyebab dan solusi |
|---|---|
| Kamera tidak bisa dibuka | Halaman dibuka lewat file `index.html`. Jalankan `serve.ps1` dan buka `http://localhost:8080/`. |
| Izin kamera ditolak | Klik ikon kunci atau kamera di kiri alamat, pilih **Kamera → Izinkan**, lalu **Coba Lagi**. |
| Kamera dipakai aplikasi lain | Tutup Zoom, Teams, Kamera Windows, atau tab lain yang memakai webcam. Untuk DSLR, tutup juga **EOS Utility**. |
| Tidak ada kamera terdeteksi | Cabut dan pasang ulang kamera, coba port USB lain, cek Device Manager. Untuk EOS, pasang **EOS Webcam Utility** atau capture card HDMI. |
| Kamera EOS tidak muncul di daftar | Kamera belum dalam mode **Movie**, kabel USB bukan kabel data, atau EOS Webcam Utility belum berjalan. Tekan **Ganti** → **Muat ulang** setelah kamera siap. |
| "URL Web App belum diatur" | Isi URL `/exec` dan token di Panel Operator, lalu simpan. |
| "URL harus berakhiran /exec" | Jangan pakai URL `/dev`. Ambil dari **Deploy → Manage deployments**. |
| "Token tidak cocok" | Token di aplikasi berbeda dengan `TOKEN` di `Code.gs`. Samakan, lalu deploy versi baru. |
| "Tidak bisa menghubungi Apps Script" | Akses deployment bukan **Anyone**, URL salah, atau internet mati. Perbaiki deploy. |
| "Respon tidak dikenali" | Web App belum di-deploy dengan akses **Anyone**, atau Google menampilkan halaman login. |
| "Folder tidak ditemukan" | ID folder salah atau akun tidak punya akses. Kosongkan ID agar folder dibuat otomatis. |
| Upload lambat | Koneksi lambat atau foto besar. Sabar, batas waktu 120 detik, ada satu percobaan ulang. |
| QR tidak muncul | Butuh internet untuk layanan QR. Tautan folder tetap bisa dibuka. |
| Tulisan bingkai berubah bentuk | Google Fonts tidak termuat karena offline. Aplikasi memakai Georgia/Segoe UI. Untuk offline penuh, unduh font ke folder lokal (lihat bagian 10). |
| Font baru tidak muncul di bingkai | Muat ulang halaman setelah mengganti `config.js` atau `templates.js`. |
| Foto tidak ada di Drive | Cek antrean, klik **Kirim ulang**, cek folder Drive akun yang dipakai deploy. |
| Halaman selesai cepat kembali | Memang diatur 60 detik. Ubah `autoResetMs` di `js/config.js` kalau perlu. |
| Layar kios tidak bisa ditutup | Tekan **Alt + F4**. Kalau tetap, tekan **Ctrl + Alt + Del** lalu keluar dari Chrome. |

---

## 10. Mengubah teks, warna, dan bingkai

### Teks acara

Semua teks bingkai ada di `js/config.js`:

```js
theme: 'Terang Itu Bercahaya di Tengah Kegelapan',
verse: 'Yohanes 1:5',
dateText: '2 Desember 2026',
venue: 'Aula "Jantje Kemur", SKKK Sentani',
hashtag: '#NatalK3R2026',
```

Ubah di situ, simpan, lalu muat ulang halaman. Kode bingkai tidak perlu disentuh.

### Warna

Palet ada di `js/templates.js` bagian `PALETTES`: `wine`, `night`, `forest`. Setiap bingkai memakai salah satunya lewat properti `palette`. Warna antarmuka ada di `css/style.css` bagian `:root`.

### Menambah atau menggeser bingkai

Setiap bingkai adalah objek di `TEMPLATES` (`js/templates.js`). Properti penting:

- `w`, `h`: ukuran desain.
- `scale`: pengali saat ekspor.
- `slots`: posisi dan ukuran lubang foto.
- `copy`: posisi blok teks.
- `camAspect`: rasio pratinjau kamera.

Setelah mengubah, muat ulang halaman dan uji ekspor.

### Font offline

Saat ini font dimuat dari Google Fonts. Kalau venue tidak punya internet sama sekali dan ingin tampilan tetap sama:

1. Unduh Cormorant Garamond dan Jost dari Google Fonts.
2. Simpan file `.woff2` di `css/font/`.
3. Tambahkan `@font-face` di `css/style.css`.
4. Hapus atau biarkan tautan Google Fonts di `index.html`.

Tanpa langkah ini, aplikasi tetap jalan dengan font cadangan.

---

## 11. Deploy online (opsional)

Aplikasi bisa diakses lewat internet, misalnya supaya tamu memakai ponsel masing-masing. Cara termudah adalah Vercel.

1. Pasang Node.js dan Vercel CLI:

```powershell
npm i -g vercel
```

2. Dari folder proyek:

```powershell
.\deploy.ps1
```

Atau langsung:

```powershell
vercel --prod
```

3. Ikuti pertanyaan Vercel, lalu salin alamat `https://...vercel.app`.

Kamera tetap bisa dipakai karena alamatnya `https`. Pengaturan endpoint dan token tetap disimpan per browser, jadi setiap perangkat perlu mengisi sekali, atau isi nilai awalnya di `js/config.js` sebelum deploy.

> Kalau `endpoint` dan `token` diisi langsung di `js/config.js`, siapa pun yang membuka situs bisa melihat token. Untuk acara internal ini biasanya dapat diterima, tetapi jangan taruh token di repositori publik. Lebih aman mengisi lewat Panel Operator di perangkat masing-masing.

---

## 12. Menyimpan dokumentasi sebagai PDF

Dokumentasi proyek sudah disiapkan dalam bentuk HTML siap cetak di `dokumentasi/DOKUMENTASI.html`. Versi PDF-nya juga sudah tersedia di `dokumentasi/Dokumentasi Photobooth Natal K3R 2026.pdf` dan bisa langsung diunggah ke Drive.

Kalau ingin membuat ulang PDF:

1. Buka file itu di Chrome (lewat server lokal: `http://localhost:8080/dokumentasi/DOKUMENTASI.html`).
2. Klik **Cetak / Simpan PDF** di kanan atas.
3. Pada tujuan cetak, pilih **Save as PDF**.
4. Buka **More settings**, centang **Background graphics** supaya warna sampul dan tabel ikut tersimpan.
5. Ukuran kertas **A4**, margin **None** atau **Default**.
6. Simpan, lalu unggah PDF dan `DOKUMENTASI.md` ke folder Drive panitia.

---

## 13. Keamanan dan privasi

- Token hanya menghentikan pengiriman liar. Token bukan enkripsi.
- Foto dikirim ke Google Drive akun panitia. Akses file diatur `MAKE_FILE_PUBLIC` di `Code.gs`.
- Kalau `MAKE_FILE_PUBLIC = true`, siapa pun yang punya link file bisa melihat foto. Umumkan ke tamu bahwa foto akan dibagikan lewat folder Drive.
- Kalau organisasi melarang tautan publik, set `MAKE_FILE_PUBLIC = false`. Foto tetap tersimpan, tetapi tamu tidak bisa membuka link tanpa izin.
- Jangan memakai folder Drive pribadi yang berisi dokumen lain. Buat folder khusus acara.
- Di akhir acara, putuskan apakah folder dibagikan permanen atau diarsipkan.

---

## 14. Catatan teknis

- Aplikasi statis: HTML, CSS, JavaScript. Tanpa build, tanpa framework.
- Browser yang disarankan: Chrome atau Edge versi terbaru.
- Kamera: `getUserMedia`, resolusi ideal 1920 × 1440, tanpa audio.
- Gambar diambil dari video, dicerminkan seperti cermin, lalu dipotong mengikuti lubang bingkai.
- Ekspor JPEG kualitas 0.92.
- Penyimpanan lokal: `localStorage` untuk pengaturan, logo, statistik, dan catatan upload terakhir. `IndexedDB` untuk antrean foto.
- Pengiriman: `POST` teks JSON ke Apps Script, menghindari preflight CORS.
- Server memeriksa token, ukuran, tipe JPEG, dan magic byte sebelum menyimpan.
- Batas ukuran base64 di server: 24 MB, cukup untuk foto cetak 4R.
- Zona waktu folder: `Asia/Jayapura`.

Kunci penyimpanan browser:

| Kunci | Isi |
|---|---|
| `pb_k3r_cfg_v1` | Pengaturan aplikasi |
| `pb_k3r_stats_v1` | Penghitung sesi harian |
| `pb_k3r_setup_skipped` | Penanda "Nanti saja" |
| `pb_k3r_logo_v1` | Logo yang diunggah operator |
| `pb_k3r_lastupload_v1` | Catatan upload terakhir |
| `pb_k3r_db` | Antrean foto (IndexedDB) |

---

## 15. Kontak

Photobooth Natal K3R Raanan Baru 2026.
Dokumentasi proyek: lihat `DOKUMENTASI.md` atau `dokumentasi/DOKUMENTASI.md`.
