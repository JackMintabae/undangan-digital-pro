# Undangan Digital — Koleksi 11 Template PRO

Koleksi eksklusif **11 Template Undangan Pernikahan Digital PRO** berbasis **React + TypeScript + Tailwind CSS + Vite**, lengkap dengan desktop split-screen, cover video/poster, musik otomatis, partikel melayang khas tiap tema, galeri lightbox, RSVP, pesan suara/video 10 detik, amplop/angpao digital, dan ilustrasi footer transparan.

---

## Daftar 11 Template PRO

| # | Nama Tema | Folder Komponen | Query Preview |
|---|---|---|---|
| **PRO 01** | Crimson Floral Velvet | `src/templates/dea-juna` | `/?t=dea-juna` |
| **PRO 02** | Balinese Coastal Romance | `src/templates/partha-star` | `/?t=partha-star` |
| **PRO 03** | Modern Vogue Editorial | `src/templates/vogue-editorial` | `/?t=vogue` |
| **PRO 04** | Quiet Luxury Pearl | `src/templates/pearl-luxury` | `/?t=pearl` |
| **PRO 05** | Emerald Botanical Glasshouse | `src/templates/emerald-garden` | `/?t=emerald` |
| **PRO 06** | Modern Javanese Royal | `src/templates/javanese-royal` | `/?t=javanese` |
| **PRO 07** | Celestial Midnight Gala | `src/templates/celestial-midnight` | `/?t=celestial` |
| **PRO 08** | Tuscan Terracotta Sunset | `src/templates/tuscan-terracotta` | `/?t=tuscan` |
| **PRO 09** | Sakura Kyoto Silk | `src/templates/sakura-kyoto` | `/?t=sakura` |
| **PRO 10** | Royal Batak Ulos Heritage | `src/templates/batak-ulos` | `/?t=batak` |
| **PRO 11** | Imperial Chinoiserie Silk (Red & Golden Dragon) | `src/templates/chinese-imperial` | `/?t=chinese` |

> Tambahkan `&to=Nama+Tamu` pada URL untuk pratinjau nama tamu, contoh: `/?t=chinese&to=Bapak+Budi+%26+Ibu`

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000/` untuk melihat katalog semua 11 Template PRO.

---

## Panduan Singkat Integrasi ke Next.js

1. Salin folder `src/templates/`, `src/utils/audio.ts`, `public/assets/`, serta keyframes animasi dari `src/index.css` ke project Next.js.
2. Tambahkan `'use client';` pada komponen entry template saat dirender di Next.js App Router, dan gunakan `next/dynamic(..., { ssr: false })` untuk lazy-loading per template.
3. Kirim data custom pasangan/acara melalui prop `data` yang sudah tersedia pada masing-masing komponen template.
