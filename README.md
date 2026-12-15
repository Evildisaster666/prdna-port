# Personal Professional Portfolio — Himawan Adi Pradana, S.Pd.

Website statis (HTML, CSS, JavaScript) bertema *cyberpunk professional* untuk GitHub Pages.
Tidak perlu server, database, instalasi, atau proses build.

- Panduan upload & GitHub Pages: **PANDUAN-GITHUB-PAGES.md**
- Daftar periksa sebelum publikasi: **CHECKLIST.md**

## 1. Struktur folder

```
personal-portfolio/
├── index.html          halaman utama
├── project.html        detail proyek (project.html?id=...)
├── article.html        isi artikel (article.html?id=...)
├── 404.html            halaman tidak ditemukan
├── favicon.svg
├── .nojekyll           agar GitHub menyajikan file apa adanya
├── css/style.css
├── js/
│   ├── config.js       ← SEMUA KONTEN DIUBAH DI SINI
│   ├── main.js         navigasi, tema, animasi, formulir
│   ├── projects.js     proyek, filter, artikel
│   ├── gallery.js      galeri, sertifikat, lightbox
│   └── icons.js        ikon SVG
├── assets/
│   ├── images/{profile,projects,gallery,certificates,thumbnails}/
│   ├── images/og-image.png   pratinjau saat tautan dibagikan
│   ├── icons/
│   └── docs/           tempat CV
└── articles/
```

## 2. Menjalankan di komputer

1. Klik kanan file ZIP → **Extract All**.
2. Klik dua kali `index.html`. Website terbuka di browser.

Untuk mengedit, pakai **Visual Studio Code** atau **Notepad++** (Notepad biasa juga bisa).
Setelah menyimpan perubahan, tekan **Ctrl+F5** di browser.

## 3. Aturan mengedit `js/config.js`

- Teks diapit tanda kutip: `"seperti ini"`. Bila di dalam teks perlu tanda kutip, pakai kutip miring “ ” atau kutip tunggal.
- Antar data dipisahkan koma.
- Data yang belum ada biarkan `""`. Website akan memberi penjelasan kepada pengunjung.
- Buat salinan cadangan sebelum mengedit.
- Bila muncul pita merah "config.js gagal dimuat", ada koma atau kutip yang salah. Tekan **F12 → Console** untuk melihat nomor barisnya.

Gambar: nama file huruf kecil tanpa spasi, misalnya `praktik-splicing-01.jpg`.
Kecilkan dulu (misalnya di https://squoosh.app): lebar ±1200 px, ukuran di bawah 300 KB.

## 4. Cara memperbarui konten

### Mengganti foto profil
1. Siapkan foto potret (rasio sekitar 16:19, misalnya 800×950 px).
2. Simpan sebagai `assets/images/profile/foto.jpg`.
3. Di `config.js`: `photo: "assets/images/profile/foto.jpg",`

### Mengganti deskripsi profil
Di bagian `profile`: `about` (tiap teks = satu paragraf), `heroDescription`, `fields`,
`learningFocus`, `interests`.
Riwayat pendidikan dan pengalaman:
```js
education: ["S1 ..., Universitas ... (tahun)"],
experience: ["Guru TJKT, SMK ... (tahun – sekarang)"]
```

### Menambahkan CV
Simpan `assets/docs/CV.pdf`, lalu isi `cv: "assets/docs/CV.pdf",`

### Menambahkan proyek
Di dalam `projects: [ ... ]`, tambahkan blok (beri koma setelah blok sebelumnya):
```js
{ id: "nama-proyek", title: "Nama Proyek", status: "Dalam pengerjaan",
  image: "assets/images/projects/nama-proyek.jpg",
  categories: ["IoT"],
  summary: "Ringkasan singkat.",
  overview: "", background: "", objectives: [], components: [],
  technology: [], principle: [], implementation: "", results: "",
  gallery: [ { image: "assets/images/projects/foto-1.jpg", caption: "Keterangan" } ] }
```
`id` harus unik. Kategori yang tersedia untuk filter: Networking, Fiber Optic, IoT,
Programming, Educational Technology, Electronics.

Isi keenam proyek bawaan adalah **rancangan contoh**. Sesuaikan dengan proyek Anda yang
sebenarnya, atau hapus yang tidak pernah dibuat.

### Menambahkan foto dokumentasi
1. Simpan foto di `assets/images/gallery/`.
2. Tambahkan di `gallery`:
```js
{ image: "assets/images/gallery/praktik-01.jpg", category: "Teaching Activities",
  caption: "Praktik konfigurasi router", link: "" },
```
Isi `link` dengan tautan album Google Drive bila ada. `galleryFullLink` untuk album utama.

> Wajah dan nama peserta didik adalah data pribadi. Minta izin sekolah/orang tua sebelum dipublikasikan.

### Menautkan dokumen mengajar
Di `teaching`, isi `link` pada kategori (tombol *View Documentation*) atau pada tiap item.
Di Google Drive: **Bagikan → Siapa saja yang memiliki link → Pelihat → Salin link**.

### Menambahkan artikel
```js
{ id: "belajar-otdr", published: true, title: "Judul", date: "2027-01-31",
  category: "Fiber Optic Technology",
  thumbnail: "assets/images/thumbnails/otdr.jpg",
  summary: "Ringkasan 1–2 kalimat.",
  content: ["Paragraf pertama.", "## Subjudul", "Paragraf berikutnya."] },
```
Hapus artikel contoh setelah Anda punya tulisan sendiri.

### Menambahkan sertifikat
Simpan gambar di `assets/images/certificates/`, lalu:
```js
{ type: "Sertifikat Pelatihan", name: "Nama kegiatan", issuer: "Lembaga",
  year: "2026", image: "assets/images/certificates/pelatihan-1.jpg" },
```
Tutupi NIK, tanggal lahir, atau tanda tangan bila ada.

### Mengubah nomor WhatsApp
`whatsapp: "6281234567890",` (diawali 62, tanpa +, spasi, atau strip)

### Mengubah email
`email: "nama@email.com",`

### Mengganti tautan media sosial
Isi tautan lengkap: `instagram: "https://instagram.com/username",` begitu juga
`facebook`, `linkedin`, `github`.

### Mengisi daftar guru mapel (untuk siswa)
Di `config.js`, bagian `teachers`. Satu blok = satu guru:
```js
{ name: "Nama Guru, S.Pd.", subject: "Matematika", whatsapp: "6281234567890", email: "guru@email.com" },
```
Nomor WhatsApp boleh dikosongkan; tombolnya tetap tampil dan memberi penjelasan.
Baris pertama (pemilik situs) otomatis memakai nomor di bagian `contact`.
Minta izin setiap guru sebelum nomornya dipublikasikan, karena website bersifat publik.
Daftar topik pesan diubah di `topics`.

## 5. Formulir kontak

GitHub Pages tidak bisa mengirim email sendiri. Urutan yang dipakai website:

| Kondisi di config | Saat "Send Message" ditekan |
|---|---|
| `formspree` diisi | pesan dikirim lewat Formspree |
| hanya `whatsapp` | WhatsApp terbuka berisi pesan; pengunjung menekan kirim |
| hanya `email` | aplikasi email pengunjung terbuka |
| semua kosong | muncul penjelasan bahwa pesan belum terkirim |

Mengaktifkan Formspree: daftar di https://formspree.io → **New form** → salin endpoint
(`https://formspree.io/f/xxxxxxx`) → tempel ke `formspree: "..."`. Paket gratis memiliki
batas jumlah pesan per bulan. Endpoint ini memang boleh terlihat publik.
**Jangan pernah** menaruh password, API key rahasia, atau token di repository.

## 6. Hal yang tidak diatur `config.js`

- Judul tab, deskripsi SEO, dan Open Graph ada di bagian `<head>` pada `index.html`,
  `project.html`, dan `article.html` (media sosial tidak menjalankan JavaScript).
- Ganti `USERNAME` dan `NAMA-REPOSITORY` di ketiga file tersebut dengan milik Anda.
- Judul dan kalimat pengantar tiap bagian ada di `index.html`.
- Teks nama yang tertulis di HTML hanya cadangan; yang tampil diambil dari config.
- Warna utama ada di bagian `:root` pada `css/style.css`.
- `assets/images/og-image.png` bisa diganti gambar 1200×630 px dengan nama yang sama.

## 7. Layanan eksternal

| Layanan | Fungsi | Bila gagal |
|---|---|---|
| Google Fonts | Space Grotesk, Inter, JetBrains Mono | font sistem dipakai |
| Formspree (opsional) | mengirim formulir | gunakan tombol WhatsApp |
