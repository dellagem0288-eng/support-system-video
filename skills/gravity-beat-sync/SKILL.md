---
name: gravity-beat-sync
description: Edit video joget/dance, transisi musik, atau highlight yang sinkron tepat dengan ketukan (beat/drop) lagu — deteksi tempo & beat otomatis via librosa, cut on beat, zoom pulse, flash, shake, velocity edit (speed ramp), format 9:16. Gunakan saat Bos minta "video joget", "dance edit", "sync beat", "ikut ketukan lagu", atau "velocity edit".
---

# Beat-Sync & Video Joget Viral (`E:\GRAVITY`)

## 1. Deteksi Beat Otomatis (`librosa`)
```powershell
E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\deteksi_beat.py "E:\GRAVITY\assets\audio\<lagu>.mp3" --out "E:\GRAVITY\output\<lagu>_beats.json"
```
Menghasilkan JSON berisi `tempo` (BPM), `beats` (detik tiap ketukan), `downbeats` (tiap 4 ketukan terkuat), dan `perkiraan_drop` (momen energi puncak).

## 2. Pilihan Gaya Efek Beat-Sync
| Gaya | Teknik |
|---|---|
| **Cut on beat** | Ganti klip/angle tepat di setiap `downbeat`, atau di tiap `beat` saat bagian drop |
| **Zoom pulse** | Scale `1.0 -> 1.08 -> 1.0` selama 4 frame di setiap beat |
| **Flash** | Frame terang singkat 2 frame (`eq=brightness=0.4`) di beat kuat |
| **Shake** | Geser crop acak ±15 px selama 6 frame saat drop |
| **Velocity edit** | Perlambat `0.5x` lalu percepat `2x` tepat sebelum ketukan (speed ramp) |
| **Freeze + teks** | Freeze frame di pose terbaik + teks besar, lanjut di beat berikutnya |

## 3. Eksekusi
- **Cepat (FFmpeg)**: bangun ekspresi `between(t,b1,b1+0.13)+...` dari `beats.json` untuk zoom/flash; potong klip di timestamp downbeat lalu gabung.
- **Presisi (Remotion di `E:\GRAVITY\studio`)**: baca `beats.json`, konversi detik → frame (`Math.round(b * fps)`), picu efek zoom/flash/teks bila `frame` berada dalam N frame setelah beat. Selalu sertakan `SpinningCoinWatermark` (kecuali Bos minta tanpa watermark).
- Cek bagian drop dengan `ffprobe` & preview frame; geser offset ±1–2 frame jika terasa telat.

## 4. Hak Cipta Lagu & Etika
- Untuk IG/TikTok, lagu viral lebih aman dipasang langsung dari library aplikasi saat upload. Tawarkan export ganda: versi **dengan lagu** untuk preview + versi **tanpa musik** (`-an`) agar aman dipasang lagu asli di aplikasi.
- AI dance (foto → joget) hanya untuk avatar/foto milik Bos sendiri atau yang berizin.
