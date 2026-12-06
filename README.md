# Keretak Belanggor — Website Profil Destinasi

Website satu halaman (statis, tanpa backend/database) yang memperkenalkan Keretak Belanggor, destinasi wisata pesisir di sekitar Sabang Ru’, Kelapa Kampit, Belitung Timur. Dibuat dari 8 foto asli pengunjung. Bukan situs resmi pengelola.

## Menjalankan di komputer

**Opsi A — Node.js (disarankan, tanpa instalasi paket):**

```bash
npm start
# buka http://localhost:3000
```

Port lain: `PORT=8080 npm start`.

**Opsi B — Tanpa Node.js:** buka `index.html` langsung di browser. Semua jalur file bersifat relatif sehingga tetap berfungsi.

## Hosting (statis)

- **Vercel:** *Add New → Project* (atau seret folder). Pilih **Framework Preset: Other**, kosongkan Build Command dan Output Directory (sudah diatur di `vercel.json`). Pastikan *Root Directory* menunjuk ke folder yang berisi `index.html` (bukan folder induknya). Website ini murni statis; `scripts/serve.js` hanya untuk `npm start` lokal dan diabaikan oleh Vercel.
- **Netlify:** masuk ke app.netlify.com → *Add new site* → *Deploy manually* → seret folder project ini (atau isi ZIP yang sudah diekstrak). Tidak perlu perintah build; `netlify.toml` sudah disertakan.
- **GitHub Pages / Cloudflare Pages / Vercel:** unggah isi folder ini apa adanya, publish direktori = root (`.`), tanpa build command.
- **Hosting biasa (cPanel dsb.):** unggah semua isi folder ke `public_html`.

## Struktur

```
keretak-belanggor/
├── index.html            Halaman utama (semua section)
├── scripts/serve.js      Server statis kecil untuk `npm start` (lokal saja)
├── vercel.json, .vercelignore, netlify.toml   Pengaturan hosting
├── package.json
├── netlify.toml          Pengaturan cache untuk Netlify
├── assets/
│   ├── css/style.css
│   ├── js/main.js        Menu, animasi scroll, lightbox, tombol berbagi
│   ├── icons/favicon.svg
│   └── images/
│       ├── web/          WebP 800px & 1400px (hero juga 2000px), dipakai di halaman
│       └── original/     Foto asli (cadangan, tidak dimuat oleh halaman)
└── README.md
```

## Mengubah isi

- Teks: edit `index.html`.
- Warna dan font: variabel di bagian atas `assets/css/style.css` (`:root`).
- Menambah informasi tiket/jam buka/fasilitas: ubah blok *Belum dipastikan* di section `#kunjungan` setelah datanya terkonfirmasi.
- Jika titik Google Maps sudah tersedia, ganti `href` tombol `#mapsBtn` dengan tautan titik tersebut.
- Pratinjau saat dibagikan (WhatsApp/Facebook) membutuhkan tag `og:image` dengan URL absolut; tambahkan setelah domain final diketahui.

## Catatan font

Judul memakai Fraunces dan teks memakai Figtree dari Google Fonts (dimuat dengan `display=swap`). Bila font tidak termuat (offline atau diblokir), website otomatis memakai font serif/sans bawaan perangkat.
