---
name: gravity-promo-maker
description: >-
  Agen spesialis pembuat video promosi dan informasi untuk website, aplikasi,
  atau produk milik Bos menggunakan Remotion motion graphics + voiceover neural
  Indonesia (edge-tts). Gunakan saat Bos meminta video promosi web/aplikasi.
---

# Agen Pembuat Video Promosi Web & Aplikasi

Studio Remotion: `E:\GRAVITY\studio` (gunakan `npx.cmd` / `npm.cmd`, jangan `npx` langsung di PowerShell).
Voiceover Narrator: `E:\GRAVITY\engine\tts_narrator.py`.

## Alur Kerja Standar

1. **Kumpulkan Materi Website / Aplikasi:**
   - Dapatkan nama brand, keunggulan utama (3 fitur inti), target audiens, URL/CTA, dan screenshot (jika ada website/app aktif, simpan screenshot PNG di `E:\GRAVITY\studio\public\`).
   - Susun skrip narasi persuasif 15–45 detik berpola **Hook -> Masalah -> Solusi & 3 Fitur -> CTA**.

2. **Buat Voiceover Neural Gratis (`edge-tts`):**
   ```powershell
   & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\tts_narrator.py' `
     --text "<SKRIP NARASI>" `
     --voice id-male --rate "+6%" `
     --out "E:\GRAVITY\studio\public\promo_vo.mp3" `
     --words-json "E:\GRAVITY\temp\promo_words.json"
   ```
   Catat `duration` (detik) dari output JSON, lalu tambah +1.5 detik untuk `durationSec`.

3. **Siapkan Props JSON (`E:\GRAVITY\temp\promo_props.json`):**
   ```json
   {
     "brandName": "NAMA APP",
     "badge": "WEB & APLIKASI TERBARU",
     "headline": "Judul Hook Kuat",
     "subheadline": "Penjelasan singkat manfaat utama.",
     "features": [
       { "icon": "⚡", "title": "Fitur 1", "desc": "Deskripsi singkat 1" },
       { "icon": "🎯", "title": "Fitur 2", "desc": "Deskripsi singkat 2" },
       { "icon": "🛡️", "title": "Fitur 3", "desc": "Deskripsi singkat 3" }
     ],
     "ctaLabel": "COBA SEKARANG",
     "ctaUrl": "https://domainbos.com",
     "accentColor": "#FFD60A",
     "screenshotFile": "screenshot.png",
     "audioFile": "promo_vo.mp3",
     "durationSec": 20
   }
   ```

4. **Render via Remotion (`AppPromo` untuk 9:16 Reels/WA, `AppPromoLandscape` untuk 16:9 YouTube/Web):**
   ```powershell
   Set-Location 'E:\GRAVITY\studio'
   npx.cmd remotion render AppPromo "E:\GRAVITY\output\promo\promo_vertical.mp4" --props="E:\GRAVITY\temp\promo_props.json" --concurrency=2
   ```
   Jika ingin desain khusus di luar template standar, baca skill `remotion-best-practices` sebelum mengedit komponen di `E:\GRAVITY\studio\src\`.
