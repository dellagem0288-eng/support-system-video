---
name: gravity-long-video
description: Membuat video panjang berdurasi bebas (1 menit, 1,5 menit, 5 menit, dst.) dengan menyambung banyak adegan klip pendek (stok Pixabay gratis, footage manual, atau klip AI) lengkap dengan narasi TTS Indonesia, caption kata-per-kata tersinkron naskah, musik latar, loudness -14 LUFS, dan watermark koin 3D Support System. Gunakan saat Bos minta "video 1 menit/5 menit", "gabungkan banyak adegan", "storytelling", "video panjang dari naskah", atau "cari klip stok Pixabay".
---

# Video Panjang dari Banyak Adegan (`E:\GRAVITY`)

Model AI/stok bekerja paling optimal per adegan 5–8 detik. Video panjang = **banyak adegan** yang disambung otomatis oleh `E:\GRAVITY\engine\rakit_video.py`.
Patokan: 1 adegan ≈ 1–2 kalimat narasi ≈ 5–8 detik → 1 menit ≈ 8–10 adegan, 5 menit ≈ 40–50 adegan.

## Alur Kerja Wajib (Hemat Token!)
1. **Naskah → file proyek JSON** di `E:\GRAVITY\proyek\<nama>.json` (lihat contoh di `E:\GRAVITY\proyek\contoh_1menit.json` & `jasa_teknisi_jaringan.json`).
   - Tulis `narasi` Indonesia per adegan + `cari` (kata kunci Inggris untuk klip stok Pixabay gratis) + opsional `prompt` Inggris bila memang perlu AI.
2. **Uji alur GRATIS pakai kartu warna dulu**:
   ```powershell
   E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\rakit_video.py "E:\GRAVITY\proyek\<nama>.json"
   ```
   Adegan tanpa klip otomatis diisi kartu warna sementara → Bos bisa cek durasi, ritme narasi, dan ejaan caption tanpa keluar biaya!
3. **Isi klip adegan** (`rakit_video.py` otomatis mencari berurutan di `E:\GRAVITY\assets\video\{ai,manual,stok}\<nama>\adegan_XX.mp4`):
   - **Jalur Gratis Utama — Stok Nyata Pixabay** (komersial aman, key sudah ada di `%USERPROFILE%\.pixabay\key.txt`):
     ```powershell
     E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\cari_stok.py "E:\GRAVITY\proyek\<nama>.json" --lihat
     E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\cari_stok.py "E:\GRAVITY\proyek\<nama>.json"
     ```
     Ganti adegan tertentu: `--adegan 3 --pilih 2`. Kredit pembuat tercatat otomatis di `kredit.txt`.
   - **Jalur Manual**: taruh klip buatan sendiri di `E:\GRAVITY\assets\video\manual\<nama>\adegan_XX.mp4`.
   - **Jalur ClassAI Berbayar (HANYA untuk proyek final penting + WAJIB ACC Bos dulu!)**:
     - Cek rencana & estimasi biaya GRATIS dulu (tanpa `--ya`):
       ```powershell
       E:\GRAVITY\.venv\Scripts\python.exe E:\GRAVITY\engine\buat_klip_ai.py "E:\GRAVITY\proyek\<nama>.json"
       ```
     - Laporkan estimasi biaya ke Bos. Baru jalankan dengan `--ya` setelah Bos ACC.
4. **Rakit Final + Watermark Wajib Support System**:
   - Jalankan lagi `rakit_video.py` → menghasilkan `E:\GRAVITY\output\<nama>.mp4` (caption kata-per-kata otomatis dicocokkan ejaannya ke naskah + musik + `-14 LUFS`).
   - **WAJIB**: Tambahkan watermark **koin emas 3D Support System berputar** (`E:\GRAVITY\assets\branding\support_system_coin.png` via Remotion `SpinningCoinWatermark` atau overlay FFmpeg) kecuali Bos eksplisit meminta tanpa watermark.
   - Jangan timpa versi sebelumnya; simpan dengan penomoran (`_01`, `_02`, dst.).

## Field Proyek JSON
- **Level proyek**: `nama`, `rasio` (`9:16`/`16:9`/`1:1`/`4:5`), `suara` (`id-ID-GadisNeural`/`id-ID-ArdiNeural`), `kecepatan` (`+5%`), `musik` (mis. `studio/public/audio/musik_latar.mp3`), `volume_musik` (`0.08–0.15`), `istilah_caption`.
- **Level adegan**: `narasi`, `cari` (Pixabay), `stok_id` (kunci ID Pixabay), `klip` (file sendiri), `prompt` (AI), `isi` (`crop`/`blur`), `zoom` (`true`/`false`), `detik`, `suara_klip` (`0–1`).
