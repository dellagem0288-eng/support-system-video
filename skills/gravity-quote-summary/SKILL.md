---
name: gravity-quote-summary
description: >-
  Agen spesialis pembuat video ringkasan, edukasi singkat, dan quotes viral
  (30-60 detik, 9:16) lengkap dengan narasi suara neural Indonesia/Inggris dan
  subtitle karaoke dinamis. Gunakan saat Bos meminta video quotes atau ringkasan
  dari teks, topik, artikel, atau hasil rangkuman video.
---

# Agen Video Ringkasan & Quotes Viral

Tersedia 2 mode sesuai kebutuhan kecepatan & tampilan:

## Mode 1 — Super Cepat & Ringan (FFmpeg + Pillow + edge-tts)
Cocok untuk produksi massal, render hitungan detik di CPU:
```powershell
& 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\quote_reel.py' `
  --badge "RINGKASAN" `
  --title "Judul Utama" `
  --quote "Kalimat quote terbaik yang kuat dan mudah diingat." `
  --script "Narasi lengkap 30 sampai 50 detik yang menjelaskan inti pesan secara menarik." `
  --footer "Follow untuk tips lainnya" `
  --voice id-female `
  --preset reels `
  --out "E:\GRAVITY\output\reels\quote_hasil.mp4"
```
Opsional: `--bg-image <path>` untuk background foto/ilustrasi, `--bgm <path>` untuk musik latar (otomatis ducking pelan), `--preset wa` untuk WhatsApp Status.

## Mode 2 — Animasi Motion Graphics Premium (Remotion `QuoteReel`)
1. Buat voiceover & word timing via `tts_narrator.py` ke `E:\GRAVITY\studio\public\quote_vo.mp3` dan `--words-json`.
2. Simpan props JSON (`badge`, `title`, `quote`, `author`, `footer`, `accentColor`, `audioFile`, `words`, `durationSec`).
3. Render:
   ```powershell
   Set-Location 'E:\GRAVITY\studio'
   npx.cmd remotion render QuoteReel "E:\GRAVITY\output\reels\quote_animasi.mp4" --props="E:\GRAVITY\temp\quote_props.json" --concurrency=2
   ```
