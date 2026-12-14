# Portfolio — salinan template Framer "Theo Nolan"

Website statis (HTML + CSS + JavaScript murni, tanpa build tool) yang meniru
skeleton Framer Anda di `enchanted-decisions-062835.framer.app`:
ring proyek 3D, intro counter 000→100, tombol suara, halaman Work, About,
Services, Contact, dan halaman detail proyek.

## Cara membuka

- **Cepat:** klik dua kali `index.html`, maka situs terbuka di browser.
- **Disarankan (seperti di server sungguhan):** buka Terminal di folder ini lalu jalankan
  `python3 -m http.server 8000`, kemudian buka http://localhost:8000

Intro hanya muncul sekali per sesi browser. Tambahkan `?nointro` di URL untuk melewatinya
saat mengedit, misalnya `index.html?nointro`.

## Struktur folder

```
index.html          Home (ring 3D)
work.html           Strip semua proyek
about.html          Tentang Anda
services.html       Layanan
contact.html        Kontak + form
project.html        Detail proyek (project.html?p=slug-proyek)
data/site.js        ← SEMUA KONTEN ADA DI SINI
assets/css/style.css
assets/js/core.js   Nav, intro, animasi, render halaman
assets/js/ring.js   Ring 3D di Home
download-images.command   Ekstrak gambar, font & Lenis ke folder lokal
push-to-github.command    Ekstrak aset + commit + push ke GitHub (untuk Vercel)
vercel.json               Konfigurasi Vercel (URL bersih)
```

## Kustomisasi (cukup edit `data/site.js`)

| Yang ingin diubah | Bagian di `site.js` |
|---|---|
| Nama, jabatan, kota, zona waktu | `name`, `role`, `city`, `timeZone` |
| Warna & font | `theme` |
| Menu & media sosial | `nav`, `socials` |
| Teks footer & kredit | `footer` |
| Intro loader | `intro` (`enabled: false` untuk mematikan) |
| Teks Home & pengaturan ring | `home`, `home.ringSettings` |
| Judul halaman Work | `work` |
| About (klien, pengalaman, penghargaan) | `about` |
| Layanan + gambar hover | `services.items` |
| Kontak & form | `contact` |
| Proyek | `projects` |

### Menambah proyek
Salin satu blok di `projects`, lalu ganti `slug` (huruf kecil, pakai tanda hubung),
`title`, `category`, `role`, `year`, `summary`, `cover`, `ratio` (lebar / tinggi gambar cover) dan `gallery`.
Agar tampil di ring Home, tambahkan slug-nya ke `home.ring`.

### Mengganti gambar
Taruh file Anda di `assets/img/` lalu tulis path-nya, misalnya
`cover: "assets/img/proyek-saya.jpg"`.

Semua aset (gambar Framer, font Switzer, Lenis) **sudah diekstrak** ke folder ini, jadi situs tidak lagi
bergantung pada server luar. Jika nanti Anda menambah gambar dari URL Framer lagi, klik dua kali **`download-images.command`**. File disimpan ke `assets/img/`, `assets/fonts/`, `assets/vendor/`,
dan semua referensi di `site.js` serta file HTML otomatis diubah ke file lokal
(cadangan `site.js` lama: `data/site.backup.js`).

### Font
Switzer (gratis dari Fontshare) di-host lokal di `assets/fonts/` setelah skrip di atas dijalankan.
Untuk font lain, ganti `assets/css/fonts.css` dan ubah `theme.font`.

### Form kontak
Secara default tombol "Send message" membuka aplikasi email pengunjung (mailto).
Agar pesan terkirim langsung, buat form gratis di Formspree (formspree.io) lalu isi
`contact.form.action` dengan URL endpoint-nya.

### Pengaturan ring (Home)
`home.ringSettings`: `cards` (jumlah kartu), `cardWidth`/`cardHeight`, `gap`, `depth` (kemiringan),
`motion` (`"push"` atau `"linear"`), `speed`, `sound`, `tone` (`dial`, `click`, `wood`, `glass`),
`volume`, `edgeBlur`, `corners`.

## Publikasi (GitHub → Vercel)
1. Klik dua kali **`push-to-github.command`**. Skrip ini mengekstrak aset (jika belum),
   lalu commit dan push ke `github.com/zidannramdan/jadeporto` (branch `main`).
   Jika diminta password GitHub, pakai Personal Access Token atau login dulu dengan `gh auth login`.
2. Buka vercel.com/new → Import repo **jadeporto** → Framework Preset: **Other** →
   kosongkan Build Command → **Deploy**.
3. Setiap ada perubahan, jalankan lagi `push-to-github.command` dan Vercel akan deploy otomatis.

`vercel.json` mengaktifkan URL bersih (`/work` alih-alih `/work.html`).

## Catatan
- Konten (nama Theo Nolan, proyek, foto) adalah isi contoh dari template, jadi ganti dengan milik Anda.
- Kredit desainer template asli ("Designed by ASTRO") ada di `footer.credit`. Set ke `null` bila tidak ingin ditampilkan.
