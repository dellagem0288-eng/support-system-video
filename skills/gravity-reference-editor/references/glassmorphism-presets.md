# Presets Visual Dark Glassmorphism & Timing Editing (Ringan CPU i3-6006U)

## 1. Kartu B-Roll Dark Glassmorphism (Aman Performa Remotion)
Hindari CSS `backdrop-filter: blur(...)` karena sangat lambat saat dirender software-based di CPU Core i3-6006U. Gunakan tiruan *dark glassmorphism* yang identik secara visual namun 5x lebih cepat dirender:
- **Container Kartu**:
  - `background`: `linear-gradient(155deg, rgba(14, 21, 42, 0.92) 0%, rgba(7, 10, 22, 0.96) 100%)`
  - `border`: `2px solid rgba(59, 130, 246, 0.65)` (Biru Glow `#3B82F6`) atau `rgba(255, 214, 10, 0.65)` (Emas Support System)
  - `boxShadow`: `0 14px 36px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.14)`
  - `borderRadius`: `20 * s` (skala `s = width / 720`)

## 2. Tipografi & Highlight Kata Kunci
- **Font Utama**: `'Montserrat', 'Inter', 'Segoe UI', system-ui, sans-serif` (`fontWeight: 800–900`).
- **Warna Kata Biasa**: `#FFFFFF` dengan `textShadow: '0 3px 12px rgba(0,0,0,0.9)'`.
- **Warna Kata Kunci / Highlight**: `#3B82F6` (Electric Blue — sesuai gaya Dark Glow) atau `#FFD60A` (Gold — sesuai branding Support System).
- **Hierarki Ukuran**:
  - Kata biasa subtitle: `26–28 * s`
  - Kata kunci penekanan / B-Roll headline: `34–46 * s` (`spring({ damping: 12, stiffness: 180 })`)

## 3. Ritme Kamera, Transisi & SFX
- **Kamera Bergantian**:
  - Scene ganjil (`01, 03, 05, ...`): **Zoom In** halus (`1.00 -> 1.12` sepanjang durasi adegan).
  - Scene genap (`02, 04, 06, ...`): **Zoom Out** halus (`1.12 -> 1.00` sepanjang durasi adegan).
- **Transisi Cepat Antar Adegan**:
  - Durasi transisi `6–15 frame` (`~0.20–0.40s`) memakai `Easing.inOut(Easing.cubic)`: *Pull In Zoom* atau *Whip Slide* opaque (hindari opacity crossfade bertumpuk agar tidak terjadi teks ganda).
- **Audio & SFX**:
  - Normalisasi master suara: `loudnorm=I=-14:TP=-1.5:LRA=11`.
  - SFX transisi `audio/whoosh.mp3` pada `volume={0.07}`–`0.09` di awal pergantian adegan besar.

## 4. Varian Dark Glassmorphism Grid (Gaya Argon `TUTORIAL CEPAT 2`)
Untuk tampilan *Dark Glow* bertekstur grid tipis tanpa beban CPU:
- **Layer Latar & Grid Kartu**:
  - `backgroundColor`: `rgba(7, 13, 34, 0.90)`
  - `backgroundImage`: `'linear-gradient(rgba(59, 130, 246, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.12) 1px, transparent 1px)'`
  - `backgroundSize`: `${24 * s}px ${24 * s}px`
  - `border`: `1px solid rgba(96, 165, 250, 0.55)`
- **Header Pill Adegan Atas-Tengah**: `top: 52 * s`, border pill `1px solid rgba(96, 165, 250, 0.4)`, teks kecil huruf kapital (`04 • ORBITAL COMMAND DECK`).

## 5. Varian Talking Head Editorial (`Videotrix Style`)
Untuk video pembicara nyata / *Flow photo-to-talking-head*:
- **Kata Pengantar**: `'Inter', sans-serif`, `fontWeight: 500`, ukuran `22–26 * s`, warna `#F8FAFC`.
- **Kata Kunci Penekanan**: `'Cormorant Garamond', 'Noto Serif Display', Georgia, serif`, `fontStyle: 'italic'`, `fontWeight: 700`, ukuran `44–54 * s`, warna `#FFFFFF` atau `#86EFAC` dengan `textShadow: '0 0 24px rgba(34, 197, 94, 0.65), 0 4px 14px rgba(0,0,0,0.85)'` (bersih tanpa kotak/pill tebal menutupi wajah).
