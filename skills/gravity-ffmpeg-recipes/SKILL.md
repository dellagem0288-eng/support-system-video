---
name: gravity-ffmpeg-recipes
description: Kumpulan resep FFmpeg siap pakai dan cepat untuk potong, gabung, ubah rasio (9:16/1:1/16:9), blur background, crossfade, mixing musik, normalisasi -14 LUFS, speed ramp, GIF, kompres ukuran, dan ambil frame thumbnail di E:\GRAVITY. Gunakan sebagai rujukan teknis saat mengolah file media mentah atau finishing pasca-render.
---

# Resep FFmpeg Cepat (`E:\GRAVITY`)

Selalu cek input dulu:
```powershell
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact "input.mp4"
```

## Aturan Lokal
- Jangan timpa file asli di `E:\GRAVITY\assets\`; simpan hasil berurutan (`_01`, `_02`, dst.) di `E:\GRAVITY\output\`.
- Path Windows dengan spasi wajib pakai tanda kutip `"..."`.
- Preset ramah CPU i3-6006U: `-c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`.

## Resep Siap Pakai
| Tujuan | Opsi / Perintah |
|---|---|
| **Potong super cepat (tanpa re-encode)** | `ffmpeg -ss 00:00:05 -to 00:00:20 -i "in.mp4" -c copy "out.mp4"` |
| **Potong presisi frame** | `ffmpeg -i "in.mp4" -ss 5 -to 20 -c:v libx264 -preset veryfast -crf 19 -c:a aac "out.mp4"` |
| **16:9 → 9:16 (crop tengah)** | `-vf "crop=ih*9/16:ih,scale=720:1280"` |
| **16:9 → 9:16 (latar blur)** | `-filter_complex "[0:v]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,boxblur=20:5[bg];[0:v]scale=720:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2"` |
| **Gabung klip (codec sama)** | `daftar.txt` (`file 'a.mp4'`) → `ffmpeg -f concat -safe 0 -i daftar.txt -c copy "out.mp4"` |
| **Transisi crossfade** | `-filter_complex "[0][1]xfade=transition=fade:duration=0.5:offset=<durasiA-0.5>"` |
| **Campur musik di bawah VO** | `-filter_complex "[1:a]volume=0.18[m];[0:a][m]amix=inputs=2:duration=first:normalize=0"` |
| **Normalisasi loudness sosmed** | `-af "loudnorm=I=-14:TP=-1.5:LRA=11"` |
| **Buang jeda diam (analisa)** | `ffmpeg -i "in.mp4" -af "silencedetect=noise=-35dB:d=0.4" -f null -` |
| **Speed 2x** | `-filter_complex "[0:v]setpts=0.5*PTS[v];[0:a]atempo=2.0[a]" -map "[v]" -map "[a]"` |
| **Burn subtitle .srt/.ass** | `-vf "subtitles=sub.ass"` |
| **Ambil thumbnail / cek frame** | `ffmpeg -y -ss 3 -i "in.mp4" -frames:v 1 -q:v 2 "thumb.jpg"` |
| **Buat musik latar + whoosh gratis** | `E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\buat_musik_latar.py --durasi 35 --bpm 90 --out "E:\GRAVITY\studio\public\audio\musik_latar.mp3"` |

Setelah selesai, selalu laporkan durasi, resolusi, dan ukuran file hasil dari `ffprobe`.
