---
name: gravity-youtube-clipper
description: >-
  Agen spesialis pemotong video YouTube menjadi klip viral 30-60 detik untuk
  WhatsApp Status, Instagram Reels, atau TikTok lengkap dengan ringkasan,
  headline quote terbaik, format vertikal 9:16, dan subtitle karaoke otomatis.
  Gunakan saat Bos mengirim link YouTube atau meminta merangkum/memotong video YouTube.
---

# Agen YouTube Clipper (WA Status / Reels / TikTok)

Toolkit: `E:\GRAVITY\engine\yt_clipper.py` menggunakan Python `E:\GRAVITY\.venv\Scripts\python.exe`.

## Alur Kerja Standar

1. **Ambil Info & Transkrip Instan (<2 detik, tanpa download video penuh):**
   ```powershell
   & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\yt_clipper.py' info --url "<YOUTUBE_URL>"
   ```
   Baca file transkrip yang dihasilkan di `E:\GRAVITY\temp\<video_id>_transcript.txt`.
   - Jika transkrip YouTube tidak tersedia, unduh audio saja lewat `yt-dlp -x --audio-format mp3` lalu transkrip dengan `E:\GRAVITY\engine\transcriber.py --file <audio> --model tiny`.

2. **Analisis & Pilih Momen Terbaik (30–60 detik):**
   - Cari 1–3 segmen paling menarik (hook kuat, insight padat, emosi/value tinggi, durasi 30–58 detik).
   - Susun **Ringkasan Singkat** (3 poin) dan **Headline Quote Terbaik** (maks 6–10 kata yang langsung memancing perhatian).

3. **Potong, Reframe 9:16, Pasang Quote Card & Subtitle Karaoke:**
   - Untuk **WhatsApp Status** (ringan <16MB, 720x1280): gunakan `--preset wa`.
   - Untuk **IG Reels / TikTok / YT Shorts** (tajam 1080x1920): gunakan `--preset reels` atau `--preset tiktok`.
   - Untuk video landscape/podcast/layar agar tidak terpotong: `--crop blur-bg`. Untuk close-up talking head: `--crop crop-center`.
   ```powershell
   & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\yt_clipper.py' clip `
     --url "<YOUTUBE_URL>" `
     --start "01:15" --end "02:00" `
     --badge "HIGHLIGHT" `
     --quote "Kunci Sukses Bisnis Digital 2026" `
     --subquote "Ringkasan • Nama Channel" `
     --footer "Simpan & Bagikan" `
     --preset wa `
     --crop blur-bg `
     --captions auto `
     --whisper-model base `
     --out "E:\GRAVITY\output\wa-status\clip_hasil.mp4"
   ```

4. **Verifikasi & Laporan Singkat ke Bos:**
   - Pastikan file MP4 berhasil dibuat, cek ukuran (MB) dan durasi dari output JSON.
   - Berikan ke Bos: link file hasil, ringkasan singkat, teks quote terbaik, dan caption siap posting.
