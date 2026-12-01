# SIPWK Web (Next.js Starter)

Struktur awal website menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS**.

## Prasyarat

- [Node.js](https://nodejs.org/) versi **20 LTS** atau lebih baru (termasuk `npm`).

## Menjalankan Proyek

1. Salin berkas environment contoh:

   ```bash
   cp .env.example .env.local
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000) di browser.

## Skrip Tersedia

- `npm run dev` — Menjalankan server development dengan Turbopack.
- `npm run build` — Membangun aplikasi untuk produksi.
- `npm run start` — Menjalankan hasil build produksi.
- `npm run lint` — Menjalankan pemeriksaan ESLint.

## Struktur Direktori

```text
.
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── public/                  # Aset statis (gambar, font lokal, dll.)
└── src/
    ├── app/
    │   ├── about/
    │   │   └── page.tsx     # Halaman /about
    │   ├── api/
    │   │   └── health/
    │   │       └── route.ts # Endpoint GET /api/health
    │   ├── globals.css      # Konfigurasi CSS & Tailwind
    │   ├── icon.svg         # Ikon aplikasi
    │   ├── layout.tsx       # Root layout, font, Navbar & Footer
    │   ├── not-found.tsx    # Halaman 404 kustom
    │   └── page.tsx         # Halaman utama (/)
    ├── components/
    │   ├── layout/
    │   │   ├── Footer.tsx
    │   │   └── Navbar.tsx
    │   └── ui/
    │       └── Button.tsx
    ├── lib/
    │   └── constants.ts     # Konfigurasi situs & menu navigasi
    └── types/
        └── index.ts         # Tipe TypeScript bersama
```
