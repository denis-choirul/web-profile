# Site Plan — Denis Choirul Ramadhani Portfolio

> Blueprint untuk web profile. Terinspirasi dari [seanhalpin.xyz](https://www.seanhalpin.xyz/),
> di-*adjust* dari konteks **designer** → **fullstack developer**.
> Status: **DRAFT — untuk didiskusikan & direvisi sebelum eksekusi.**

---

## 0. Keputusan yang sudah disepakati

| Aspek | Keputusan |
|---|---|
| Halaman | Home, About + Experience, Work (case studies + detail), Lab/Notes (opsional) |
| Styling | Tailwind v4 (basis) + komponen custom, **shadcn on-demand** (hanya saat butuh interaktif) |
| Animasi | **Motion (Framer Motion)** — scroll-reveal & hover halus |
| Stack proyek | Next.js 16.2.6 · React 19 · Tailwind v4 · TypeScript |

---

## 1. Design System (warna, font, token)

Mempertahankan "DNA" referensi, disesuaikan untuk identitas dev.

### Warna (tema terang — default)
| Token | Nilai (draft) | Pakai untuk |
|---|---|---|
| `--bg` | `#e9e4d9` (krem hangat) | background utama |
| `--bg-gradient` | hijau pucat → krem (mesh halus di atas) | hero / atas halaman |
| `--ink` | `#1c4a3a` (hijau pinus tua) | semua heading, aksen kuat |
| `--text` | `#3a3a36` | body text |
| `--text-muted` | `#7a7770` | caption, meta |
| `--card` | `#f3efe7` | kartu netral |
| Aksen kartu | ungu, teal, oranye, biru, pink (pastel) | tiap proyek punya 1 warna |

> **Catatan:** kita siapkan struktur token via CSS variables agar **dark mode** mudah ditambahkan nanti (referensi punya page `darkmode` — opsional buat kita).

### Tipografi
- **Display/Heading:** serif tebal berkarakter. Kandidat (gratis via `next/font/google`):
  - **Fraunces** (rekomendasi — serif modern, punya opsi *soft/wonky*)
  - Alternatif: *Instrument Serif*, *Clash Display* (non-Google)
- **Body:** sans-serif bersih — **Inter** atau **Geist** (sudah umum di Next).

### Elemen khas yang ditiru
- Dekorasi sparkle ✦ di samping heading besar.
- Kartu rounded (~16–20px), label kecil uppercase di pojok (mis. "ERP", "LARAVEL").
- Footer 2 kolom: **Elsewhere** (link) + **Contact**, plus ornamen *ruler/tick* di paling bawah.
- Whitespace longgar.

---

## 2. Navigasi global

`Logo/Denis` · **Work** · **About** · **Lab** · **Notes** · **Contact**
- Nav atas, ringkas, center/space-between.
- Footer konsisten di semua halaman.

---

## 3. Halaman & Section

### 3.1 `/` — Home
1. **Hero**
   - Heading besar: *"Hi. I'm Denis. A Fullstack Developer."* + sparkle.
   - Subtitle: 1–2 kalimat dari summary CV (6+ thn, backend Laravel + frontend Next.js, infra Docker/VPS).
2. **Featured Work** (grid kartu warna)
   - 4–6 proyek unggulan dari CV, tiap kartu: warna aksen, label kategori (ERP/Marketplace/HR…), judul, badge tech.
   - Kandidat unggulan: **Curva-S, Grobax, Mazaraat, Syifa, Star Winner, Toko Racing**.
3. **Tech Stack** (BARU — penting untuk dev)
   - Strip/grid logo atau pill: PHP, Laravel, Filament, Go, React, Next.js, TypeScript, PostgreSQL, Docker, Traefik…
4. **(Opsional) In Progress / Lab teaser** — meniru section "In Progress" referensi.
5. **Footer.**

### 3.2 `/about` — About + Experience
1. **Hero:** *"I'm Denis."* + foto (lihat gap konten) + intro: *"Fullstack developer based in Klaten / Yogyakarta, Indonesia — open to remote."*
2. **Status cards** (meniru pill hijau referensi): lokasi, tahun pengalaman, fokus (backend/infra), availability.
3. **Bio paragraf** — diperluas dari summary CV.
4. **Experience timeline** (BARU — ganti section "values" milik designer):
   - Mediatechindo (Jun 2022–now) · Geek Garden (Apr 2020–Mar 2022) · Techno Medicalogy (intern, 2019) · AMIKOM Lab Assistant (2019).
5. **Skills** (dikelompokkan: Backend / Frontend / Database / DevOps).
6. **Education** — AMIKOM (B.Tech & Associate).
7. **(Opsional) galeri foto** seperti referensi — perlu foto.
8. **Footer.**

### 3.3 `/work` — Work index + `/work/[slug]` — Detail (case study)
- **Index:** grid semua proyek (8 dari CV).
- **Detail per proyek** (template, meniru `/work/ai` referensi):
  - Judul + meta (role, tahun, tech).
  - Hero image / mockup.
  - **Overview** (problem & konteks).
  - **My role** (apa yang kamu kerjakan — backend lead, API, infra, dll).
  - **Highlights / arsitektur** (keputusan teknis: REST API, Filament, schema DB, Docker/Traefik).
  - **(Opsional) outcome.**
  - Link "Next project →".
- Slug: `curva-s`, `grobax`, `mazaraat`, `syifa`, `star-winner`, `toko-racing`, `paketur`, `event-racing`.

### 3.4 `/lab` — Experiments (opsional)
- Grid kartu kecil seperti page **Play** referensi: side project / tool / OSS / snippet.
- **Butuh konten** (lihat gap).

### 3.5 `/notes` — Notes/Blog (opsional)
- List artikel: judul + deskripsi + ikon bulat warna (meniru referensi).
- Konten via MDX (best practice untuk dev blog).
- **Butuh konten** (lihat gap).

### 3.6 `/contact` (atau hanya section footer)
- Email, LinkedIn, GitHub, "Message" CTA.

---

## 4. ✅ Keputusan konten (sudah dikonfirmasi)

1. **Foto** → pakai **dummy/placeholder profile** dulu (avatar abstrak), ganti nanti kalau sudah ada.
2. **Bahasa situs** → **English**.
3. **Gaya bahasa** → **santai & playful**, seperti referensi.
4. **GitHub** → https://github.com/denis-choirul
5. **LinkedIn** → https://www.linkedin.com/in/denis-choirul-ramadhani/
6. **Email** → denis.choirul.r@gmail.com
7. **Gambar proyek** → pakai **mockup/ilustrasi abstrak berwarna** dulu; ganti dengan screenshot asli kalau sudah ada.
8. **Lab & Notes** → **disiapkan strukturnya tapi kosong** dulu (placeholder "coming soon" / empty state).
9. **Deploy** → **Vercel**, nanti setelah jadi (domain belum ada).

---

## 5. Rencana eksekusi (setelah blueprint disetujui)

1. Setup design tokens (CSS vars di `globals.css`) + font via `next/font`.
2. Komponen layout: `Nav`, `Footer`, `Container`, `Sparkle`.
3. Komponen kartu: `WorkCard`, `StatusPill`, `SectionHeading`.
4. Page `/` (Home) — hero + featured + stack.
5. Page `/about`.
6. Page `/work` + `/work/[slug]` (data proyek dari file `content/` atau TS).
7. Motion: scroll-reveal & hover.
8. (Opsional) `/lab`, `/notes`.
9. Polish: responsive, a11y, metadata/SEO, favicon.

> Catatan teknis: ini **Next.js 16** (versi baru, beda dari biasanya). Sebelum nulis kode tiap fitur, baca dulu `node_modules/next/dist/docs/`.
