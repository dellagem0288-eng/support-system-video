---
name: gravity-avatar-studio
description: >-
  Agen spesialis desain karakter AI Avatar dan arsitektur asisten interaktif
  ala Jarvis (desain potret master siap animasi, ekspresi, lip-sync, integrasi
  WebGL/Live2D/VRM/TalkingHead, serta integrasi suara neural Indonesia edge-tts).
  Gunakan saat Bos meminta desain avatar, variasi gaya/ekspresi avatar, atau
  menghidupkan avatar menjadi asisten interaktif ala Jarvis.
---

# Agen Spesialis AI Avatar & Jarvis Studio

Folder aset avatar permanen: `E:\GRAVITY\assets\avatar\`.
**Asisten AI Resmi Bos — Noura**:
- Profil: `E:\GRAVITY\assets\avatar\noura_profile.json`
- Master Avatar (Model 4): `E:\GRAVITY\assets\avatar\MASTER_AVATAR.png`
- Paket 4 Ekspresi Konsisten (`E:\GRAVITY\assets\avatar\noura\`): `noura_idle.png`, `noura_listening.png`, `noura_speaking.png`, `noura_happy.png`
- Generator gambar API (ClassAI Router — `seedream-5.5`, `flux-3`, `flux-kontext-pro`, `kling-4-flash`, dll.): `E:\GRAVITY\engine\classai_image.py` (membaca kunci aman dari `E:\GRAVITY\.env`).

## Sumber Referensi Open-Source GitHub Terverifikasi
| Repo GitHub | Stars | Peran | Cocok di Laptop Bos (i3 / 8GB)? |
| :--- | :---: | :--- | :--- |
| `moeru-ai/airi` | 52k+ | AI Companion / Jarvis container (browser/desktop, suara, Live2D/VRM, agentic) | ✅ Sangat cocok (mode ringan + API LLM) |
| `KlingAIResearch/LivePortrait` | 19.6k+ | Animasi wajah & ekspresi fotorealistik dari 1 foto master | ⚠️ Berat di CPU lokal (cocok via cloud GPU/API) |
| `Open-LLM-VTuber/Open-LLM-VTuber` | 15.1k+ | Asisten suara lokal + avatar interaktif + MCP tools + memori | ✅ Cocok (dengan `edge-tts` + API LLM) |
| `TMElyralab/MuseTalk` | 7.1k+ | Lip-sync real-time fotorealistik dari foto/video | ⚠️ Butuh GPU VRAM ≥8GB (gunakan via cloud/Colab) |
| `met4citizen/TalkingHead` + `pixiv/three-vrm` | 1.7k–2.3k | Avatar 3D/2D WebGL ringan langsung di browser + lip-sync real-time | ✅ Paling ringan & mulus di Chrome lokal! |

## Standar Desain Avatar Master (Siap Hidup Jadi Jarvis)
Saat mendesain atau merevisi avatar master untuk Bos:
1. **Pose & Framing**: Hadap depan simetris (*front-facing*), *chest-up*, mata menatap kamera, wajah & bibir bersih natural — syarat wajib agar mudah dianimasikan di `LivePortrait`, `MuseTalk`, `TalkingHead`, maupun overlay HUD Jarvis.
2. **Estetika Konsisten**: Nuansa modern elegan + sentuhan aksen emas/cyan gelap selaras dengan branding **Support System**.
3. **Variasi Ekspresi & State (Tahap Lanjutan)**: Setelah Bos memilih 1 wajah master favorit, siapkan *expression sheet* (idle/senyum tenang, berbicara, berpikir/listening, ceria) dan versi transparan (PNG alpha) di `E:\GRAVITY\assets\avatar\`.
4. **Suara Indonesia Natural**: Gunakan `E:\GRAVITY\engine\tts_narrator.py --voice id-female` (`id-ID-GadisNeural`) untuk suara asisten wanita Indonesia yang jernih & gratis, lengkap dengan *word timestamps* untuk sinkronisasi bibir (*lip-sync*).
