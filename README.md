# MOMENT — Mother's Day Experience

Website ucapan Hari Ibu dari **Guido Bryan Nugroho** untuk **Mom — Christina Ifon**. Dibuat menggunakan HTML, CSS, dan JavaScript murni; tidak membutuhkan backend, database, package manager, atau proses build.

## Fitur

- Welcome screen dan landing page bertema floral yang elegan.
- Ilustrasi buket bunga berbasis SVG (tidak memakai foto pribadi).
- Kartu ucapan singkat dan surat digital dengan animasi amplop terbuka, kertas terbentang, tulisan muncul berurutan, dan area surat yang bisa di-scroll.
- Pesan kejutan sederhana.
- Tombol **Simpan kartu ucapan** yang membuat file PNG portrait berukuran tepat **1080 × 1920 piksel (rasio 9:16)**.
- Responsive untuk desktop dan ponsel.

## Pembaruan pengalaman surat

Saat amplop diketuk, tutup amplop terbuka lalu kertas surat terangkat dan terbentang. Isi surat muncul berurutan, dan indikator di bagian atas kertas mengikuti posisi scroll. Isi surat menggunakan teks persis yang diberikan untuk Mom.

## Menjalankan secara lokal

Buka `index.html` di browser modern. Untuk pengalaman yang lebih konsisten, jalankan server lokal sederhana dari folder project, misalnya:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Deploy ke GitHub Pages

1. Buat repository GitHub, misalnya `moment-mothers-day`.
2. Ekstrak ZIP ini, lalu upload seluruh isi folder project ke **root** repository. Pastikan `index.html` berada langsung di root, bukan di dalam folder tambahan.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/(root)`, lalu tekan **Save**.
6. Setelah GitHub Pages selesai menerbitkan situs, alamatnya akan berbentuk `https://USERNAME.github.io/REPOSITORY/`.

## Catatan penting

- Semua fitur inti berjalan di browser. Kartu PNG dibuat di perangkat pengunjung dan tidak dikirim ke server.
- File foto pribadi tidak diperlukan.
- CSS mencoba memuat font DM Sans dan Playfair Display dari Google Fonts. Jika font tidak dapat dimuat, website otomatis memakai font pengganti yang tersedia di perangkat.
- Tidak ada lagu bawaan agar project tidak menyertakan musik berhak cipta tanpa izin.
- Repository GitHub Pages bersifat publik pada konfigurasi umumnya. Jangan menaruh data pribadi atau foto sensitif di repository publik.

## Struktur folder

```text
MOMENT-Mothers-Day/
├── index.html
├── README.md
├── .nojekyll
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
└── js/
    ├── card.js
    └── main.js
```
