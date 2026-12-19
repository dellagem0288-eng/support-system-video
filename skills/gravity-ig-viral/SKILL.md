---
name: gravity-ig-viral
description: Strategi & paket produksi konten Instagram (Reels, Feed, Story) agar peluang FYP/Explore maksimal — spesifikasi teknis IG, formula hook 0–1.5 detik, struktur retensi, zona aman UI, cover 1080x1920, serta caption & hashtag spesifik. Gunakan saat Bos minta "video viral IG", "konten Instagram", "paket upload Reels", atau "biar rame/explore".
---

# Strategi & Paket Upload Viral Instagram (`E:\GRAVITY`)

## 1. Spesifikasi Teknis & Zona Aman UI
| Format | Resolusi | Durasi Ideal | Catatan |
|---|---|---|---|
| **Reels** | `1080x1920` (atau `720x1280` hemat render) 9:16 | `15–60 dtk` (maks 90 dtk aman) | Cover 9:16, area aman grid profil tengah 3:4 |
| **Feed Video** | `1080x1350` (4:5) | `≤ 60 dtk` | — |
| **Story / WA Status** | `1080x1920` (9:16) | `≤ 60 dtk` per slide | — |

- Export: `H.264`, `yuv420p`, `AAC 48 kHz`, loudness `-14 LUFS`, `-movflags +faststart`.
- **Zona aman UI**: hindari menaruh teks penting di `250 px` paling atas, `400 px` paling bawah, dan `150 px` paling kanan (area tombol Like/Comment/Share).
- **Watermark Wajib**: Koin 3D emas **Support System** berputar pelan tetap terpasang rapi di zona aman.

## 2. Struktur Retensi (Tonton Ulang, Save, Share)
1. **Hook 0–1,5 detik**: visual bergerak + teks punchline besar (*"Ternyata..."*, *"Jangan lakukan X sebelum..."*, *"3 hal yang..."*, tunjukkan hasil dulu, atau pertanyaan pancingan).
2. **Pattern interrupt tiap 2–3 detik**: ganti klip, punch-in zoom `1.10–1.15x`, teks baru, atau SFX `whoosh.mp3` (`E:\GRAVITY\studio\public\audio\whoosh.mp3`).
3. **Payoff padat** tanpa jeda diam > 0,5 detik.
4. **Loop mulus** (akhir menyambung ke awal) + **CTA pemicu save/share** (*"Simpan biar nggak lupa"*, *"Kirim ke teman yang..."*).

## 3. Paket Upload Lengkap (Selalu Siapkan)
Setiap selesai render konten IG, buat 3 file berurutan (tanpa menimpa versi lama):
1. Video final: `E:\GRAVITY\output\reels\<nama>_ig.mp4`
2. Cover thumbnail: `E:\GRAVITY\output\reels\<nama>_cover.jpg` (frame terbaik / judul besar di tengah 3:4)
3. Teks upload: `E:\GRAVITY\output\reels\<nama>_caption.txt` berisi:
   - Baris 1: Hook singkat pemancing klik
   - Isi: 2–4 kalimat bernilai + CTA
   - **3–5 hashtag spesifik niche** (bukan spam 30 hashtag umum)
   - Saran audio/lagu dari library IG bila relevan.
