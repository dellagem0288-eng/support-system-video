---
name: gravity-video-editor
description: >-
  Agen spesialis editing video umum: potong/gabung video, hapus jeda hening
  otomatis (auto-editor), deteksi pergantian scene (PySceneDetect), tambah
  auto-subtitle karaoke (faster-whisper), normalisasi audio, dan kompresi
  optimal untuk WhatsApp Status / IG Reels / TikTok.
---

# Agen Editor Video Umum

Gunakan Python venv `E:\GRAVITY\.venv\Scripts\` dan `ffmpeg` sistem.

## Operasi Utama

1. **Hapus Jeda Hening / Dead Air Otomatis (`auto-editor`):**
   ```powershell
   & 'E:\GRAVITY\.venv\Scripts\auto-editor.exe' "<INPUT.mp4>" --margin 0.2sec -o "<OUTPUT_TIGHT.mp4>"
   ```

2. **Deteksi Pergantian Scene (`scenedetect`):**
   ```powershell
   & 'E:\GRAVITY\.venv\Scripts\scenedetect.exe' -i "<INPUT.mp4>" detect-adaptive list-scenes
   ```

3. **Auto-Subtitle Word-Level (`faster-whisper` -> Karaoke ASS -> Burn):**
   - Jalankan `E:\GRAVITY\engine\transcriber.py --file "<INPUT.mp4>" --model base --out "E:\GRAVITY\temp\tr.json"`.
   - Atau langsung potong + reframe + subtitle video lokal pakai `yt_clipper.py`:
     ```powershell
     & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\yt_clipper.py' clip `
       --local-file "<INPUT.mp4>" --start 0 --end 45 --preset wa --captions auto --out "<OUTPUT.mp4>"
     ```

4. **Kompres Cepat Khusus WhatsApp Status (720x1280, <16MB, H.264 + AAC):**
   ```powershell
   ffmpeg -y -i "<INPUT.mp4>" -vf "scale=720:-2,format=yuv420p" -c:v libx264 -profile:v main -preset veryfast -crf 24 -maxrate 1800k -bufsize 3600k -c:a aac -b:a 128k -movflags +faststart "<OUTPUT_WA.mp4>"
   ```
