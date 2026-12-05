# Redesign Spotify

**Coded prototype** redesign aplikasi Spotify versi mobile, dibuat untuk tugas evaluasi dan redesign UX.

Prototype ini ditulis langsung dengan HTML, CSS, dan JavaScript. Isinya lima screen yang bisa diklik dan dicoba langsung di browser, tanpa perlu instalasi. Datanya masih contoh (dummy) dan musik tidak benar-benar diputar, karena fokusnya pada alur dan tampilan.

**Coba di sini:** https://gentaglng.github.io/spotify-redesign/

Paling nyaman dibuka di ponsel. Kalau dibuka di laptop, tampilannya berupa frame ponsel 390 × 844 di tengah layar.

## Screen

| Screen | Link langsung | Isi |
|---|---|---|
| Beranda | [#beranda](https://gentaglng.github.io/spotify-redesign/#beranda) | Saran sesuai jam dan kebiasaan, lanjutkan putar, item yang disematkan, pintasan Matchday dan mood |
| Koleksi | [#koleksi](https://gentaglng.github.io/spotify-redesign/#koleksi) | Kolom pencarian koleksi (tampilan), filter, grup otomatis, hapus dengan geser dan tombol Urungkan |
| Mood & Konteks | [#mood](https://gentaglng.github.io/spotify-redesign/#mood) | Pilih mood, aktivitas, dan durasi, lalu mix menyesuaikan |
| Mode Fokus | [#fokus](https://gentaglng.github.io/spotify-redesign/#fokus) | Timer sesi, musik instrumental, notifikasi ditahan sampai sesi selesai |
| Mode Matchday | [#matchday](https://gentaglng.github.io/spotify-redesign/#matchday) | Playlist pemanasan sebelum laga, mix setelah laga sesuai hasil pertandingan |

Menu Cari di navigasi bawah sengaja dinonaktifkan karena tidak termasuk cakupan redesign.

## Yang bisa dicoba

- Pilih filter di Koleksi, klik lagi untuk membatalkan.
- Klik **Hapus** pada item Galau Mode, lalu **Urungkan**.
- Di Mood & Konteks, ganti aktivitas ke *Nonton bola* atau *Ngoding* dan lihat tombol bawahnya berubah tujuan.
- Di Mode Fokus, timer berjalan dan bisa dijeda.
- Di Mode Matchday, buka tab *Setelah laga* lalu pilih Menang, Seri, atau Kalah.

## Teknologi

- HTML, CSS, dan JavaScript biasa, tanpa framework atau build tool.
- Perpindahan screen memakai hash di URL (`#beranda`, `#mood`, dan seterusnya).
- Warna, ukuran, dan jarak disimpan sebagai variabel CSS.
- Aksesibilitas: area sentuh minimal 44 × 44 px, kontras teks sesuai WCAG 2.1 AA, label untuk tombol ikon, `aria-pressed` untuk pilihan aktif, dan tab yang bisa dipakai dengan keyboard.

## Struktur

```
├── index.html
├── css/style.css
├── js/app.js
└── assets/
    └── fonts/   font Inter (.woff2) dan lisensinya (OFL.txt)
```

## Menjalankan di komputer sendiri

Clone repo ini lalu buka `index.html` dengan Live Server di VS Code, atau server statis apa pun:

```bash
gh repo clone gentaglng/spotify-redesign
cd spotify-redesign
npx serve .
```

## Kredit

- Font [Inter](https://github.com/rsms/inter) oleh Rasmus Andersson, lisensi SIL Open Font License 1.1 (lihat `assets/fonts/OFL.txt`).
- Ikon [Boxicons](https://boxicons.com) set regular, diambil lewat [Solid Icons](https://solid-icons.vercel.app).
- Prototype ini hanya untuk keperluan tugas kuliah dan tidak berafiliasi dengan Spotify.
