---
name: gravity-flow-pika
description: >-
  Orkestrator kolaborasi video nyata (real-world subjects/objects) menggunakan
  Google Flow (kredit Gemini Pro / AI Pro), Veo 3.1 API, dan Pika (Pika web /
  fal.ai Pika v2.2 API), lalu merakitnya secara hybrid di Remotion CinemaHybridReel
  dengan narasi halus 1.0x (`tts_natural.py`), lower-third motion graphics,
  subtitle karaoke, audio -14 LUFS, dan watermark koin 3D Support System.
  Gunakan saat Bos minta video real/nyata ala Flow/Pika, subjek/produk asli
  bergerak realistis, atau integrasi kredit Gemini Pro Flow & Pika.
---

# GRAVITY Flow + Pika Cinema Hybrid Skill

Skill ini memadukan kekuatan terbaik dua dunia:
1. **Visual Nyata Kelas Film (`Google Flow / Veo 3.1` & `Pika`)** — untuk subjek manusia, makanan, skincare, fashion, suasana Indonesia yang nyata dan fotorealistik (bukan animasi/kartun).
2. **Pro Editing & Motion Graphics (`CinemaHybridReel` di Remotion + `tts_natural.py`)** — menyatukan klip MP4 asli dengan hook card, lower-third produk, subtitle karaoke, musik latar, audio `-14 LUFS`, dan koin 3D **Support System**.

## Penting — Batas Akses & API Resmi (Jangan Pernah Diterobos)
- **Kredit Web Google Flow (4 Akun Aktif Milik Bos — 1 Ultra + 3 Pro)**: Hanya dapat dipakai lewat antarmuka web resmi **Google Flow** (`labs.google/fx/tools/flow`), **tidak ada REST API publik**. Gunakan **Jalur Browser Terpandu** (`browser` subagent setelah Bos login di panel browser) atau arahkan unduhan MP4 ke `E:\GRAVITY\assets\video\flow-pika\<nama>\adegan_XX.mp4`.
  - **Prioritas 1 — Gemini Ultra (Batch Berat / Hero 10–15 Klip)**: `<YOUR_FLOW_ULTRA_EMAIL>` (*Della Gem*)
  - **Rotasi Pro #1**: `<YOUR_FLOW_PRO_EMAIL_1>` (*dellagem 88* — Pro)
  - **Rotasi Pro #2**: `<YOUR_FLOW_PRO_EMAIL_2>` (*AZTER KOMP* — Pro)
  - **Rotasi Pro #3**: `<YOUR_FLOW_PRO_EMAIL_3>` (*Della Xns* — Pro)
- **Veo 3.1 REST API Resmi**: Memakai `GEMINI_API_KEY` (dari Google AI Studio / kredit Developer Cloud yang terpisah dari kredit web Flow). Selalu minta ACC estimasi biaya dulu (`--ya`).
- **Pika API Resmi (`fal-ai/pika/v2.2` / `dev.pika.art`)**: Memakai `FAL_KEY` (di `.env` atau `%USERPROFILE%\.fal\key.txt`), atau lewat UI web `pika.art`.

---

## Alur Kerja Standar (`E:\GRAVITY\engine\ai_video_bridge.py`)

### Langkah 1 — Buat Rencana & Prompt Pack Flow + Veo 3.1 / Pika (Gratis)
Siapkan file proyek JSON di `E:\GRAVITY\proyek\<nama>.json` (tiap `adegan` bisa punya `narasi`, `prompt`, `foto`, `foto_akhir`, `referensi` hingga 3 gambar *Ingredients/Asset*, `badge`, `judul`, `subjudul`). Lalu jalankan:
```powershell
& 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\ai_video_bridge.py' "E:\GRAVITY\proyek\<nama>.json" --mode plan
```
Output: `E:\GRAVITY\assets\video\flow-pika\<nama>\director_pack.md` berisi prompt fotorealistik khusus **Flow (Veo 3.1)** dan **Pika (Real-Subject Lock)** untuk setiap adegan.

### Langkah 2 — Generate Klip Nyata (Pilih Sesuai Kredit yang Bos Pakai)
- **Jalur A (Pakai Kredit Web Flow Ultra/Pro — 4 Akun Aktif atau Web Pika)**:
  Panggil `browser` subagent dengan `director_pack.md` + foto referensi (`browser_sandbox/uploads/`) ke `labs.google/fx/tools/flow` (utamakan akun Ultra `<YOUR_FLOW_ULTRA_EMAIL>` untuk batch 10–15 klip atau rotasi 3 akun Pro: `<YOUR_FLOW_PRO_EMAIL_1>`, `<YOUR_FLOW_PRO_EMAIL_2>`, `<YOUR_FLOW_PRO_EMAIL_3>`) atau `pika.art`, lalu simpan hasilnya sebagai `E:\GRAVITY\assets\video\flow-pika\<nama>\adegan_01.mp4`, dst.
- **Jalur B (API Resmi Veo 3.1 — wajib preview biaya dulu sebelum `--ya`)**:
  ```powershell
  & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\ai_video_bridge.py' "E:\GRAVITY\proyek\<nama>.json" --mode veo
  # Jika Bos ACC biaya & GEMINI_API_KEY terpasang: tambahkan --ya
  ```
- **Jalur C (API Resmi Pika v2.2 via fal.ai — mendukung foto subjek nyata `image-to-video`)**:
  ```powershell
  & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\ai_video_bridge.py' "E:\GRAVITY\proyek\<nama>.json" --mode pika
  # Jika Bos ACC biaya & FAL_KEY terpasang: tambahkan --ya
  ```

### Langkah 3 — Pro Editing Hybrid (`build` ➔ Render `CinemaHybridReel`)
Setelah klip MP4 nyata tersedia di `assets/video/flow-pika/<nama>/` (atau masih memakai gambar referensi sebagai preview awal):
```powershell
& 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\ai_video_bridge.py' "E:\GRAVITY\proyek\<nama>.json" --mode build
Set-Location 'E:\GRAVITY\studio'
npx.cmd remotion render CinemaHybridReel "E:\GRAVITY\output\reels\<nama>_hybrid_01.mp4" --props="E:\GRAVITY\temp\cinema_<nama>\props_cinema.json" --concurrency=2 --crf=22
```

## Formula Prompt Real-World Terbaik (Flow & Pika)
- **Untuk Subjek / Produk Asli (`foto` referensi)**: Mulai dengan aksi kamera nyata (`slow dolly-in`, `handheld smartphone 35mm`, `gentle steam rising`), deskripsikan tekstur bahan asli (*warm skin tones, natural shadows, condensation droplets*), lalu kunci negatif (`no cartoon, no anime, no 3D plastic look, no text`).
- **Kualitas Audio**: `--mode build` otomatis memakai `tts_natural.py` (`tempo 1.0x`, `cfg=1.42`) + `faster-whisper` karaoke + `-14 LUFS` dan menyertakan watermark koin 3D **Support System**.
