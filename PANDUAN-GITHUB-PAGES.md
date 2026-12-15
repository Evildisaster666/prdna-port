# Panduan Publikasi ke GitHub Pages (Windows 10/11)

## Sebelum mulai
Ekstrak ZIP (klik kanan → **Extract All**). Pada akun gratis, repository harus **Public**,
artinya semua file di dalamnya bisa dilihat siapa saja.

## A. Membuat akun GitHub
1. Buka https://github.com/signup.
2. Isi email, password, dan username, lalu verifikasi email.
3. Pilih username yang profesional karena akan menjadi bagian alamat website.

## B–C. Membuat repository dan memberi nama
1. Klik tanda **+** di kanan atas → **New repository**.
2. **Repository name**, pilih salah satu:

| Jenis | Nama repository | Alamat website |
|---|---|---|
| Repository biasa (*project site*) | bebas, mis. `portfolio` | `https://USERNAME.github.io/portfolio/` |
| Repository khusus (*user site*) | persis `USERNAME.github.io` | `https://USERNAME.github.io/` |

   Repository khusus hanya boleh satu per akun dan menjadi alamat utama Anda.
   Repository biasa bisa dibuat banyak. Website ini berjalan di keduanya tanpa diubah.
3. Pilih **Public**. Klik **Create repository**.

## D. Mengupload file
1. Di halaman repository kosong, klik **uploading an existing file**
   (atau **Add file → Upload files**).
2. Buka folder `personal-portfolio` di File Explorer.
3. Tekan **Ctrl+A** untuk memilih **isi** folder, lalu seret ke halaman GitHub.
   Jangan menyeret folder `personal-portfolio`-nya.
4. Tunggu semua file selesai, lalu klik **Commit changes**.

## E. Memastikan struktur benar
Di halaman utama repository harus langsung terlihat:
`index.html`, `404.html`, folder `css`, `js`, `assets`, `articles`.
Bila yang terlihat hanya satu folder `personal-portfolio`, upload ulang isinya saja.

## F. Mengaktifkan GitHub Pages
1. Masuk ke repository → **Settings**.
2. Pilih **Pages** di menu kiri.
3. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
4. **Branch**: `main`, folder: `/ (root)`.
5. Klik **Save**.

## G. Mengakses website
Tunggu 1–10 menit, muat ulang halaman **Settings → Pages**, lalu klik **Visit site**.
Setelah alamatnya diketahui, ganti `USERNAME` dan `NAMA-REPOSITORY` di `<head>`
pada `index.html`, `project.html`, `article.html`, lalu upload ulang ketiganya.
Untuk user site, hapus `/NAMA-REPOSITORY` dari alamat tersebut.

## H. Memperbarui website
**Edit teks:** buka `js/config.js` di GitHub → ikon pensil → ubah → **Commit changes**.

**Tambah foto:** buka folder tujuan (mis. `assets/images/gallery`) →
**Add file → Upload files** → **Commit changes** → daftarkan di `config.js`.

Perubahan tampil setelah beberapa menit. Tekan **Ctrl+F5**.
Status proses ada di tab **Actions** (centang hijau = selesai).

## I. Mengatasi masalah

| Gejala | Penyebab | Solusi |
|---|---|---|
| **404 Not Found** | Pages belum aktif, `index.html` tidak di root, atau alamat salah | Periksa langkah E dan F; cek nama repository di alamat |
| **CSS tidak terbaca** (tampilan polos) | folder `css` tidak terupload atau namanya berubah | Pastikan ada `css/style.css` |
| **JavaScript tidak berjalan** (kartu kosong) | salah ketik di `config.js`, atau folder `js` hilang | F12 → Console, perbaiki baris yang disebut; atau kembalikan versi lama lewat **History** |
| **Gambar tidak muncul** | nama/ekstensi beda huruf besar-kecil, atau file belum diupload | Samakan persis: `Foto.JPG` ≠ `foto.jpg` |
| **Path folder salah** | path diawali `/` atau memakai `\` | Tulis `assets/images/...` |
| **Belum ter-deploy** | proses masih berjalan atau gagal | Tunggu 10 menit; cek tab **Actions**, pilih **Re-run jobs** bila merah |
| Perubahan tidak terlihat | cache browser | Ctrl+F5 atau mode Incognito |

Di Windows, aktifkan **View → File name extensions** di File Explorer agar ekstensi ganda
seperti `foto.jpg.jpg` terlihat.
