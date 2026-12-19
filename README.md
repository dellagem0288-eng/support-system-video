# GRAVITY Video Studio — Unified Edition (`v2.3.0`)

Repositori tunggal (**All-in-One**) yang menggabungkan:
1. **Plugin Antigravity (`skills/`, `agents/`, `rules/`, `plugin.json`)**: **16 Skills**, **2 Agents**, dan **1 Rules Orchestrator** untuk produksi video otomatis berbasis **Antigravity**, **Remotion**, **HyperFrames**, **FFmpeg**, **Google Flow / Veo 3.1**, **faster-whisper**, dan **TTS Natural Bahasa Indonesia**.
2. **Executable Remotion Studio (`studio/`)**: Proyek kode Remotion `9:16` (`1080×1920`, 15 detik) lengkap dengan **11 Modul Produksi Remotion**, komponen wajib **`SpinningCoinWatermark.tsx`**, aset resmi **Support System** (`logo.jpg`), dan generator SFX WAV otomatis.
3. **Cloud Render Pipeline (`.github/workflows/render.yml` + `google-apps-script/Code.gs`)**: Mesin render gratis di server GitHub Actions yang otomatis mengirim video MP4 hasil render langsung ke **Google Drive** Anda.

---

## Struktur Repositori Gabungan

```text
.
├── .github/workflows/render.yml      # Cloud Render GitHub Actions -> Google Drive
├── google-apps-script/Code.gs        # Webhook penerima MP4 di Google Drive Anda
├── plugin.json                       # Manifest plugin Antigravity (v2.3.0)
├── rules/AGENTS.md                   # Orchestrator utama, profil hemat CPU i3, & aturan Support System
├── agents/                           # 2 Agen spesialis (eksperimen-video & riset-tren-video)
├── skills/                           # 16 Skill produksi video (Remotion, HyperFrames, Flow/Pika, FFmpeg, dll.)
└── studio/                           # Proyek Remotion aktif (bisa jalan di Cloud GitHub maupun E:\GRAVITY\studio)
    ├── package.json
    ├── remotion.config.ts            # Auto-adapt: Cloud GitHub / Laptop Core i3 (--concurrency=2) / Android Termux
    ├── scripts/generate-sfx.mjs      # Generator 5 track BGM & SFX WAV stereo bebas royalti
    ├── public/
    │   ├── logo.jpg                  # Emblem utama Support System
    │   └── branding/support_system_coin.jpg
    └── src/
        ├── Root.tsx                  # Komposisi SupportSystem916 (1080x1920, 450 frames @ 30fps)
        └── components/               # 11 Modul Produksi + SpinningCoinWatermark.tsx
```

---

## Cara 1: Upload Sekali & Render Otomatis di GitHub → Google Drive

Jika Anda mengunggah paket ini ke **1 Repository GitHub** lewat Codespaces:

```bash
unzip -o gravity-video-studio-unified.zip && rm gravity-video-studio-unified.zip && git add -A && git commit -m "Unified GRAVITY Video Studio + Support System Remotion" && git push
```

1. Pasang isi `google-apps-script/Code.gs` di `https://script.google.com` (**Terapkan → Deployment baru → Aplikasi web → Siapa saja**), lalu salin URL `/exec`-nya.
2. Di GitHub Repository Anda, buka **Settings → Secrets and variables → Actions → New repository secret**:
   - **Name:** `GDRIVE_WEBHOOK_URL`
   - **Secret:** *(tempel URL `/exec` tadi)*
3. Buka tab **Actions → Render Remotion ke Google Drive → Run workflow**. Hasil MP4 otomatis masuk ke folder **`Render Remotion`** di Google Drive Anda (sekaligus tersimpan di GitHub Artifacts).

---

## Cara 2: Pasang sebagai Plugin di Antigravity / Laptop Lokal (`E:\GRAVITY`)

1. Salin atau `git clone` repositori ini langsung ke direktori plugin Antigravity:
   - **Windows**: `%USERPROFILE%\.gemini\config\plugins\gravity-video-studio\`
   - **macOS / Linux**: `~/.gemini/config/plugins/gravity-video-studio/`
2. Untuk menjalankan Remotion Studio secara lokal di laptop (otomatis hemat CPU `--concurrency=2` di Core i3 / 8GB RAM):
   ```powershell
   cd studio
   npm.cmd install
   npm.cmd run dev
   ```
3. Ganti placeholder email/folder di `rules/AGENTS.md` (`<YOUR_GDRIVE_EMAIL>`, `<YOUR_GDRIVE_FOLDER_ID>`, `<YOUR_FLOW_ULTRA_EMAIL>`, dst.) di mesin lokal Anda bila diperlukan (jangan commit kredensial rahasia atau file `.env` ke GitHub publik).

---

## Daftar 16 Skills & 2 Agents Antigravity

| Skill / Agent | Fungsi Utama |
| --- | --- |
| `gravity-avatar-studio` | Desain karakter AI Avatar Noura & arsitektur asisten interaktif ala Jarvis |
| `gravity-beat-sync` | Edit video joget/transisi sinkron ketukan beat & drop lagu (`librosa`) |
| `gravity-ffmpeg-recipes` | Resep cepat FFmpeg (potong, gabung, rasio, blur bg, `-14 LUFS`, kompresi) |
| `gravity-flow-pika` | Orkestrator kolaborasi Google Flow / Veo 3.1 / Pika + Remotion `CinemaHybridReel` |
| `gravity-ig-viral` | Strategi konten viral Instagram (hook 0–1,5s, retensi, zona aman UI, cover, hashtag) |
| `gravity-long-video` | Perakitan video panjang 1–5+ menit multi-adegan + klip stok Pixabay gratis |
| `gravity-promo-maker` | Pembuatan video promosi website, aplikasi, dan produk via Remotion |
| `gravity-quote-summary` | Video ringkasan, edukasi singkat, dan quotes vertikal 9:16 + subtitle karaoke |
| `gravity-reference-editor` | *Video Reference Editing* (Mode A), *Consistent AI Character + Dark Glassmorphism B-Roll* (Mode B), & *Talking Head Videotrix Style* (Mode C) |
| `gravity-remotion-animator` | Motion graphics, kinetic typography, logo reveal, infografis data + **11 Modul Produksi Remotion** (`studio/`) |
| `gravity-video-editor` | Editing video lokal (potong jeda hening, deteksi scene, auto-subtitle karaoke) |
| `gravity-voice-natural` | Panduan & engine narasi suara Indonesia 1.0x anti-robot (`VoxCPM2` / `Gemini TTS`) |
| `gravity-youtube-clipper` | Pemotong video YouTube menjadi klip viral 30–60s vertikal 9:16 + ringkasan |
| `hyperframes` & `hyperframes-cli` | Pembuatan, preset frame, & CLI animasi video berbasis HTML/CSS/GSAP |
| `remotion-best-practices` | Referensi resmi pengembangan Remotion (captions, markup, maps, render, studio) |
| `agents/eksperimen-video.md` | Agen uji coba efek/template baru pada klip pendek 5–15 detik gratis |
| `agents/riset-tren-video.md` | Agen riset tren Reels/TikTok/Shorts Indonesia & audit keamanan repo GitHub |
