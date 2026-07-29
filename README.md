# Portofolio — Syamira Layna (Fashion Designer)

Website portofolio satu halaman untuk desainer mode, dibangun dengan Next.js (App Router) + TypeScript + Tailwind CSS v4. Palet monokrom, tipografi editorial (Fraunces + Inter), dan interaksi ala lookbook mode.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Untuk build produksi:

```bash
npm run build
npm run start
```

> Catatan: font Fraunces & Inter diambil dari Google Fonts saat build (`next/font/google`). Pastikan koneksi internet aktif saat `npm run dev` / `npm run build`.

## Struktur proyek

```
app/
  layout.tsx        # font + metadata global
  globals.css        # design tokens (warna, tipografi), animasi reveal
  page.tsx            # merangkai seluruh section jadi satu halaman
components/
  Hero.tsx                # hero: foto, deskripsi diri, tombol CV & Lihat Project
  EducationExperience.tsx # section pendidikan & pengalaman kerja
  ProjectsCatalog.tsx     # grid katalog project + state modal aktif
  ProjectCard.tsx         # satu kartu project (hover: grayscale → warna asli)
  ProjectModal.tsx         # popup carousel saat project diklik
  BackToTopButton.tsx      # tombol kembali ke atas, muncul setelah scroll
  Spine.tsx                # label vertikal di tepi kiri (elemen signature)
  Reveal.tsx                # wrapper animasi "muncul saat discroll"
  Footer.tsx
hooks/
  useScrollReveal.ts    # IntersectionObserver — trigger animasi saat elemen masuk viewport
  useScrollPosition.ts   # deteksi posisi scroll untuk tombol back-to-top
  useLockBodyScroll.ts   # kunci scroll body saat modal terbuka
  useCarousel.ts          # state carousel (index, next, prev, goTo) + navigasi keyboard
data/
  portfolio.ts   # SEMUA konten (profil, pendidikan, pengalaman, project) — edit di sini
types/
  portfolio.ts   # tipe data TypeScript untuk konten di atas
```

## Yang perlu diganti dengan konten asli

1. **`data/portfolio.ts`** — ganti nama, bio, riwayat pendidikan/pengalaman, dan daftar project sesuai data desainer yang sebenarnya.
2. **Foto** — gambar saat ini memakai placeholder dari `picsum.photos` (foto pribadi maupun katalog project). Ganti `src` di `data/portfolio.ts` dengan foto asli, misalnya:
   - Simpan foto di `public/images/...` lalu gunakan path lokal (`/images/nama-file.jpg`), atau
   - Gunakan URL dari layanan hosting gambar lain (tambahkan hostname-nya ke `next.config.ts` → `images.remotePatterns`).
3. **CV** — tombol "LIHAT CV" mengarah ke `/cv.pdf`. Taruh file PDF CV asli di folder `public/` dengan nama `cv.pdf` (atau ubah `cvHref` di `data/portfolio.ts`).

## Interaksi yang sudah dibangun

- **Scroll reveal** — setiap section & kartu project baru "muncul" (fade + slide up) ketika discroll ke area tersebut, memakai `useScrollReveal` + `IntersectionObserver`. Menghormati preferensi `prefers-reduced-motion`.
- **Tombol "Lihat Project"** — scroll halus ke bagian katalog.
- **Klik kartu project** — membuka popup carousel (`ProjectModal`) berisi galeri foto project, deskripsi, material, dan navigasi ke project sebelumnya/berikutnya. Bisa ditutup dengan tombol ✕, klik di luar modal, atau tombol `Esc`. Panah kiri/kanan keyboard menggerakkan carousel.
- **Back to top** — muncul mengambang di kanan bawah setelah scroll melewati ambang tertentu.
