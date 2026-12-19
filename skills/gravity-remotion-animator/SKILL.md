---
name: gravity-remotion-animator
description: Membuat video motion graphics, kinetic typography, logo reveal, infografis data, angka beranimasi, grafik batang/garis, dan explainer dengan Remotion di E:\GRAVITY\studio. Gunakan saat Bos minta "video animasi", "motion graphic", "animasi teks", "infografis video", "fakta menarik", "angka statistik", atau "intro/outro logo".
---

# Motion Graphics & Infografis Remotion (`E:\GRAVITY\studio`)

Project Remotion berada di `E:\GRAVITY\studio`. Selalu jalankan via `npm.cmd` / `npx.cmd` di Windows PowerShell dengan `--concurrency=2` (ramah CPU i3-6006U / 8GB RAM). Muat skill `remotion-best-practices` untuk referensi API detail.

## 1. Prinsip Wajib Remotion
- Semua animasi WAJIB digerakkan oleh `useCurrentFrame()` + `interpolate()` / `spring()` — dilarang memakai CSS `@keyframes` atau `setTimeout`.
- Hindari CSS `filter: blur()` berat pada layer besar (pelan di CPU i3); gunakan gradien radial atau gambar pre-blur.
- Daftarkan komponen baru di `E:\GRAVITY\studio\src\Root.tsx` dengan `calculateMetadata` untuk durasi dinamis.
- **WAJIB**: Sertakan `<SpinningCoinWatermark />` (`E:\GRAVITY\studio\src\components\SpinningCoinWatermark.tsx`) di setiap komposisi, kecuali Bos eksplisit minta tanpa watermark.

## 2. Resep Cepat Animasi & Infografis
| Kebutuhan | Teknik Remotion |
|---|---|
| **Kinetic typography** | Pecah per kata, tiap kata `<Sequence from={i * 6}>` + `spring({ fps, frame, config: { damping: 18 } })` |
| **Angka statistik beranimasi** | `Math.round(interpolate(frame, [0, 30], [0, nilai], { extrapolateRight: 'clamp' }))` |
| **Grafik batang / garis** | SVG manual (tinggi bar = `spring * nilai`), deterministik per frame |
| **Logo reveal** | SVG path + `@remotion/paths` `evolvePath()` atau scale spring + kilau emas |
| **Audio SFX & Musik** | Sintesis gratis via `E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\buat_musik_latar.py` (menghasilkan `musik_latar.mp3` & `whoosh.mp3` bebas royalti) |

## 3. Alur Video Informasi / Data
1. Susun naskah JSON 5–8 adegan (`hook` → `poin` / `angka` / `grafik` / `kutipan` → `cta`). Teks maks 12 kata per layar; cantumkan `"Sumber: ..."` kecil bila memuat statistik/fakta.
2. Buat VO Indonesia gratis via `edge-tts` (`id-ID-GadisNeural` / `id-ID-ArdiNeural`) + ukur durasi agar adegan selalu sinkron.
3. Render:
   ```powershell
   Set-Location "E:\GRAVITY\studio"
   npx.cmd remotion render <CompositionId> "E:\GRAVITY\output\promo\<nama>_01.mp4" --props="<path.json>" --concurrency=2 --crf=22
   ```

## 4. Standar 11 Modul Produksi Remotion & Cloud Studio (`studio/`)
Di repositori ini, kode produksi Remotion tersimpan langsung di folder **`studio/`** (kompatibel baik disalin ke `E:\GRAVITY\studio` maupun dirender otomatis lewat **GitHub Actions → Google Drive**):
1. **Core Frame-Driven Rules**: Seluruh animasi wajib berbasis `useCurrentFrame()` + `useVideoConfig()` (tanpa CSS transition/`@keyframes`).
2. **Virtual Camera Rig (`VirtualCamera.tsx`)**: Pergerakan zoom & pan halus dalam satu scene utuh.
3. **Kinetic Typography (`KineticText.tsx`)**: Animasi kata demi kata berbasis `spring({ damping: 12 })`.
4. **Deterministic Backdrop & Particles (`EditorialBackdrop.tsx`)**: Wajib memakai `random('seed')` Remotion (bukan `Math.random()`) + dark glassmorphism grid tanpa `backdrop-filter: blur()` berat.
5. **UI Micro-Components (`SystemTerminalCard.tsx`)**: Kartu terminal macOS, efek ketik, kursor vektor, dan *click ripple*.
6. **Auto-Caption Karaoke (`KaraokeCaptionBar.tsx`)**: Word-level highlight memakai `@remotion/captions`.
7. **Audio-Reactive & Multi-Track SFX (`AudioReactiveSpectrum.tsx`, `SoundTrack.tsx`, `scripts/generate-sfx.mjs`)**: Spektrum FFT `useAudioData()` + `visualizeAudio()` serta generator WAV stereo otomatis tanpa aset berbayar.
8. **SVG Path Evolution (`OrbitalVectorPaths.tsx`)**: Garis vektor deterministik memakai `evolvePath()` dari `@remotion/paths`.
9. **Font Loading Guardrail (`fonts.ts`)**: Kunci Google Fonts dengan `delayRender()` + `waitUntilDone()` sebelum Frame 0.
10. **Tabular KPI Counter (`MetricsCounterRow.tsx`)**: Angka statistik stabil dengan `fontVariantNumeric: 'tabular-nums'`.
11. **9:16 Safe-Zone & Visual QA (`SafeZoneOverlay.tsx`, `npm run qa`)**: Area aman ketat (`TOP > 220px`, `BOTTOM > 320px`, kanan aman dari tombol UI Reels/TikTok) + `SpinningCoinWatermark.tsx` permanen **Support System**.
