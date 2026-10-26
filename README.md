# Portofolio - Syamira Layna

Website portofolio satu halaman untuk fashion designer & stylist, dibangun dengan Next.js (App Router) + TypeScript + Tailwind CSS v4. Palet monokrom, tipografi editorial (Fraunces + Inter), dan pengalaman lookbook yang diarahkan untuk recruiter.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Build produksi:

```bash
npm run build
npm run start
```

> Font Fraunces & Inter diambil dari Google Fonts saat build (`next/font/google`). Pastikan koneksi internet aktif saat `npm run dev` / `npm run build`.

## Struktur proyek

```
app/
  layout.tsx              # font, metadata, viewport
  globals.css             # design tokens, reveal, marquee, scrollbar
  page.tsx                # merangkai seluruh section
components/
  Hero.tsx                # hero editorial, statistik, social links, ticker
  About.tsx               # profil, long bio, capabilities
  EducationExperience.tsx # experience, organizations, education, certifications
  ProjectsCatalog.tsx     # filter kategori + grid project
  ProjectCard.tsx         # kartu project dengan cover dari PDF
  ProjectModal.tsx        # case study: PDF slice viewer + detail + navigasi
  PdfPageViewer.tsx       # render halaman PDF dengan PDF.js
  Recognition.tsx         # achievements & portfolio deck CTA
  Contact.tsx             # CTA kontak, email, telepon, social
  FloatingNavbar.tsx      # navigasi utama
  Spine.tsx               # label vertikal di tepi kiri
  Footer.tsx
  BackToTopButton.tsx
  Reveal.tsx
hooks/
  useScrollReveal.ts
  useScrollPosition.ts
  useLockBodyScroll.ts
  useCarousel.ts
  useActiveSection.ts
data/
  portfolio.ts            # SEMUA konten (profil, skill, resume, project)
types/
  portfolio.ts            # tipe data TypeScript
scripts/
  build-portfolio-pdf-assets.mjs # slicing 32-page master PDF
public/
  assets/pdf/cv/           # CV + master portfolio PDF
  assets/pdf/projects/     # PDF slice per project
  assets/pdf/projects/covers/ # cover WebP hasil render PDF
  vendor/pdf.worker.min.mjs # worker PDF.js
```

## PDF slicing

Halaman project di website diambil dari master portfolio 32 halaman (`public/assets/pdf/cv/Syamira Layna_Fashion Portofolio.pdf`) menggunakan `pdf-lib` + `pdfjs-dist`.

Untuk setiap project, script `scripts/build-portfolio-pdf-assets.mjs`:

1. Merender halaman sumber yang relevan ke gambar 1800px.
2. Menyusun PDF slice baru yang ringan (hanya halaman project tersebut) dengan `pdf-lib`.
3. Membuat cover WebP untuk kartu project.

Jalankan ulang setelah master PDF berubah:

```bash
npm run pdf:build
```

Pemetaan halaman project ada di `projects` dalam script tersebut dan di `project.pdf.sourcePages` pada `data/portfolio.ts`.

Saat modal dibuka, `PdfPageViewer` memuat PDF slice lewat `pdfjs-dist` dan merender halaman aktif ke canvas. Dokumen di-cache per file, jadi berpindah halaman tidak mengunduh ulang PDF. Worker PDF.js disajikan dari `public/vendor/pdf.worker.min.mjs`.

## Mengubah konten

- Edit `data/portfolio.ts` untuk profil, skill, pendidikan, pengalaman, sertifikasi, achievement, dan project.
- Setiap project memiliki `pdf.file`, `pdf.pages`, `pdf.cover`, dan `pdf.sourcePages`.
- Ganti foto profil di `public/assets/img/profile/` lalu sesuaikan `profile.portrait.src`.
- CV mengarah ke `profile.cvHref`; master portfolio ke `profile.portfolioHref`.

## Interaksi & aksesibilitas

- Scroll reveal dengan `IntersectionObserver`, menghormati `prefers-reduced-motion`.
- Filter project berdasarkan kategori.
- Modal project: navigasi halaman PDF, panah keyboard, fokus terperangkap di dialog, Escape untuk menutup, body scroll dikunci.
- Gambar project monokrom dan resolve ke warna saat hover/focus.
- Ticker hero dan animasi dimatikan otomatis untuk pengguna yang mengurangi gerakan.