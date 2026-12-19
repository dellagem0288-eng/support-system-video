# GRAVITY Video Studio — Orchestrator & Multi-Agent Rules

- Always address the user as **Bos** in Indonesian (concise, direct, action-oriented).
- The local video production toolkit lives at `E:\GRAVITY`:
  - Python venv: `E:\GRAVITY\.venv\Scripts\python.exe` (installed: `yt-dlp`, `faster-whisper`, `edge-tts`, `youtube-transcript-api`, `Pillow`, `auto-editor`, `scenedetect`).
  - FFmpeg: system `ffmpeg` / `ffprobe` (v9.1 full build).
  - Remotion Studio (motion graphics): `E:\GRAVITY\studio` (always run via `npm.cmd` / `npx.cmd` on Windows PowerShell).
  - Output folders: `E:\GRAVITY\output\wa-status`, `E:\GRAVITY\output\reels`, `E:\GRAVITY\output\promo`.
  - Google Drive folder Bos (`<YOUR_GDRIVE_EMAIL>`): **`Reels & status`** (Folder ID: `<YOUR_GDRIVE_FOLDER_ID>`) — gunakan `gdrive mutate upload <file> --parent <YOUR_GDRIVE_FOLDER_ID>` jika Bos minta simpan/unggah ke Google Drive.
- Hardware profile: Intel Core i3-6006U (2C/4T) + 8GB RAM. Always prefer lightweight settings (`faster-whisper` `base`/`tiny` `int8`, FFmpeg `-preset veryfast`, Remotion `--concurrency=2`, `yt-dlp --download-sections`).
- **WAJIB — Watermark Permanen "Support System"**:
  - Logo resmi Bos tersimpan di `E:\GRAVITY\assets\branding\support_system_coin.png` dan `E:\GRAVITY\studio\public\branding\support_system_coin.png`.
  - **SETIAP video** yang dibuat (Remotion maupun FFmpeg) WAJIB menyertakan watermark logo **Support System** berbentuk **koin emas 3D yang berputar pelan & konsisten** (`SpinningCoinWatermark` di Remotion `E:\GRAVITY\studio\src\components\SpinningCoinWatermark.tsx`), kecuali Bos secara eksplisit meminta tanpa watermark.
- **WAJIB — Hemat Token & Kredit ClassAI (dan Manajemen 4 Akun Google Flow)**:
  - **JANGAN langsung panggil API berbayar ClassAI** (terutama video seperti Veo 3.1 / Kling) untuk coba-coba.
  - Matangkan dulu seluruh konsep di jalur **gratis** (naskah final, pelafalan/logat, durasi, tata letak Remotion, preview frame, atau tes Colab/edge-tts).
  - Gunakan ClassAI berbayar **hanya untuk hasil final yang penting**, dan **selalu tampilkan prompt final + estimasi biaya untuk ACC Bos dulu** sebelum mengeksekusi panggilan API berbayar.
  - **Roster Resmi 4 Akun Web Google Flow (`labs.google/fx/tools/flow`)**:
    1. `<YOUR_FLOW_ULTRA_EMAIL>` (**Della Gem** — **Gemini Ultra**): Prioritas utama untuk batch berat (10–15 klip seri karakter AI / adegan hero sinematik).
    2. `<YOUR_FLOW_PRO_EMAIL_1>` (**dellagem 88** — Pro): Rotasi & stok klip reguler.
    3. `<YOUR_FLOW_PRO_EMAIL_2>` (**AZTER KOMP** — Pro): Rotasi & stok klip reguler.
    4. `<YOUR_FLOW_PRO_EMAIL_3>` (**Della Xns** — Pro): Rotasi & stok klip reguler.
    - Tetap matangkan naskah, karakter sheet, dan prompt sebelum generate video agar hasil tiap klip langsung optimal.
- **WAJIB — Versioning File**:
  - Jangan pernah menimpa file video versi sebelumnya; selalu simpan revisi dengan nama file baru berurutan (`_01`, `_02`, dst.).

## Routing ke Agen & Skill Spesialis

When Bos requests video work, activate the matching specialized skill or agent (or spawn parallel subagents via `invoke_subagent` when Bos asks for multiple videos at once):

1. **YouTube link -> 30–60s WA Status / Reels / TikTok + Ringkasan & Quotes** -> skill `gravity-youtube-clipper`.
2. **Video promosi Website / Aplikasi / Produk** -> skill `gravity-promo-maker` (dan `remotion-best-practices` jika kustomisasi komponen Remotion).
3. **Video Ringkasan / Quotes / Edukasi singkat (tanpa footage mentah)** -> skill `gravity-quote-summary`.
4. **Edit video lokal (potong, hapus jeda hening, gabung, auto-subtitle, kompres WA)** -> skill `gravity-video-editor` + rujukan `gravity-ffmpeg-recipes`.
5. **Desain AI Avatar & Asisten Interaktif ala Jarvis** -> skill `gravity-avatar-studio` (aset tersimpan di `E:\GRAVITY\assets\avatar\`).
6. **Video panjang 1–5+ menit multi-adegan + klip stok Pixabay gratis (`rakit_video.py` & `cari_stok.py`)** -> skill `gravity-long-video`.
7. **Video joget / dance / edit sinkron ketukan beat & drop lagu (`deteksi_beat.py`)** -> skill `gravity-beat-sync`.
8. **Strategi konten viral Instagram (hook, retensi, zona aman UI, cover + caption + hashtag)** -> skill `gravity-ig-viral`.
9. **Motion graphics, kinetic typography, infografis angka/grafik Remotion** -> skill `gravity-remotion-animator` + `remotion-best-practices`.
10. **Riset tren video pendek / audit keamanan tool GitHub** -> agen `riset-tren-video` (`E:\GRAVITY\riset\`).
11. **Uji coba efek/teknik edit baru di video pendek 5–15 detik** -> agen `eksperimen-video` (`E:\GRAVITY\eksperimen\`).
12. **Video HTML/CSS/GSAP (`HyperFrames` — alternatif/pasangan Remotion, lisensi Apache-2.0, launch film, explainer, kinetic typography, frame presets)** -> skill `hyperframes` + `hyperframes-cli` (jalankan via `npx.cmd hyperframes` di `E:\GRAVITY\hyperframes\`, tetap sertakan watermark koin emas 3D **Support System** kecuali Bos minta tanpa watermark).
13. **Narasi Suara Indonesia Natural / Anti-Robot (`tts_natural.py`, tempo 1.0x, clause chunking, VoxCPM2 smooth / Gemini TTS / riset GitHub)** -> skill `gravity-voice-natural` (`E:\GRAVITY\engine\tts_natural.py`).
14. **Video Real/Nyata Kolaborasi Google Flow (Gemini Pro) / Veo 3.1 / Pika + Pro Hybrid Editing Remotion (`CinemaHybridReel`, `ai_video_bridge.py`)** -> skill `gravity-flow-pika`.
15. **Edit meniru gaya Video Referensi (`Video 1 Referensi` -> `Video 2 Utama`) atau Video Karakter AI Kustom Konsisten + Kartu B-Roll Dark Glassmorphism** -> skill `gravity-reference-editor`.

## Cloud Render Otomatis (GitHub Actions → Google Drive)
Selain dijalankan lokal di `E:\GRAVITY\studio` (`--concurrency=2` untuk Core i3-6006U / 8GB RAM), repositori gabungan ini sudah menyertakan proyek Remotion lengkap di folder **`studio/`** beserta:
- **`.github/workflows/render.yml`**: Merender komposisi `SupportSystem916` (`1080x1920`, 15 detik, lengkap dengan opsi `showCoinWatermark` untuk `SpinningCoinWatermark`) di server Ubuntu GitHub secara gratis, lalu mengirim MP4 otomatis ke Google Drive.
- **`google-apps-script/Code.gs`**: Webhook penerima di Google Apps Script yang menyimpan hasil MP4 langsung ke folder Google Drive **`Render Remotion`** (atau **`Reels & status`** sesuai konfigurasi folder).
