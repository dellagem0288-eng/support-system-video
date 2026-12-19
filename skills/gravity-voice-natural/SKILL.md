---
name: gravity-voice-natural
description: >-
  Panduan & engine narasi suara Bahasa Indonesia paling halus, natural, dan
  tidak terdengar seperti AI/robot untuk semua video GRAVITY Studio. Menggabungkan
  pemenggalan klausa pendek, tempo 1.0x alami tanpa atempo speedup, preset
  VoxCPM2 smooth (`E:\GRAVITY\engine\tts_natural.py`), serta opsi Gemini 2.5
  Flash Preview TTS (AI Studio) dan referensi Colab Indo TTS hasil riset GitHub.
---

# GRAVITY Natural Indonesian Voiceover Skill

Gunakan skill ini **setiap kali membuat voiceover narasi Indonesia** agar intonasi terdengar luwes, ramah, berjeda alami seperti manusia asli, dan bebas nada robotik.

## Aturan Emas Intonasi Natural (Wajib Diterapkan)

1. **DILARANG `atempo > 1.05x`**:
   - Penyebab utama suara AI terdengar kaku/terburu-buru adalah percepatan pasca-proses (`atempo=1.15`–`1.20`).
   - Selalu render pada **tempo alami `1.0x`**. Jika video butuh lebih singkat, **padatkan jumlah kata di naskah**, bukan mempercepat audio!
2. **Pemenggalan Klausa Pendek (*Clause Chunking*)**:
   - Pecah naskah menjadi segmen **8–15 kata** sebelum dikirim ke TTS agar kurva nada akhir kalimat tetap hidup (otomatis dilakukan `split_clauses()` di `tts_natural.py`).
   - Sambungkan antarklausa dengan jeda hening ruang **160–220 ms**, bukan potongan nol keras.
3. **Tanda Baca Pengatur Napas & Penulisan Fonetik**:
   - Pakai koma (`,`), elipsis (`...`), dan tanda tanya (`?`) untuk mengatur naik-turun nada.
   - Eja singkatan huruf yang sering salah baca bila perlu (misal `UMKM` atau `AI`), dan hindari paragraf panjang tanpa koma.
4. **Parameter VoxCPM2 Optimal (`cfg=1.40–1.48`)**:
   - `cfg=2.0` membuat suara terlalu formal/ketat seperti penyiar mesin.
   - `cfg <= 1.25` berisiko memunculkan tarikan napas kasar atau kata terpeleset.
   - Sweet spot suara Noura paling halus: **`--cfg 1.42`** dengan instruksi santai + EQ hangat (`highpass=85`, lembutkan 3.2 kHz `-1.5 dB`, normalisasi `-15 LUFS`).

---

## Cara Menjalankan Engine (`E:\GRAVITY\engine\tts_natural.py`)

### Mode 1 — Gratis Tanpa API Key (`VoxCPM2 Smooth`, Apache-2.0)
Menggunakan kloning suara Noura (`E:\GRAVITY\temp\voice_test\noura_ref_voice.wav`) di HuggingFace Space `openbmb/VoxCPM-Demo`:

```powershell
& 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\tts_natural.py' `
  --backend voxcpm `
  --cfg 1.42 `
  --pause-ms 180 `
  --text "Foto baju atau produk masih pakai HP biasa? Tenang... sekarang bisa langsung jadi kelas iklan!" `
  --out "E:\GRAVITY\temp\narasi_halus.mp3"
```

### Mode 2 — Gemini 2.5 Flash Preview TTS (Intonasi Paling Manusiawi, Gratis AI Studio)
Jika `GEMINI_API_KEY` tersedia di environment (tier gratis AI Studio), gunakan suara wanita **`Aoede`** (hangat/storytelling) atau **`Zephyr`** (ceria/promo) dengan tag emosi seperti `[warmly]` atau `[cheerfully]`:

```powershell
& 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\tts_natural.py' `
  --backend gemini `
  --voice Aoede `
  --text "[warmly] Foto baju atau produk masih pakai HP biasa? Tenang, sekarang cukup dari HP saja!" `
  --out "E:\GRAVITY\temp\narasi_gemini.mp3"
```

---

## Rujukan Riset Repo GitHub & Colab (`E:\GRAVITY\riset\riset_tts_natural_indonesia.md`)
- **`OpenBMB/VoxCPM`** (Apache-2.0, ~43.8k stars) — Native 30 bahasa termasuk `id`; untuk suara percakapan wanita Indonesia kasual juga tersedia LoRA **`aisyahsyihab/voxcpm-lora-indonesian-female-v2`** (via Colab T4 gratis).
- **`SWivid/F5-TTS`** + **`Eempostor/F5-TTS-INDO-FINETUNE-V2`** (~131 jam korpus YouTube Indonesia) — Sangat natural gaya obrolan Indonesia, khusus non-komersial (**CC-BY-NC-4.0**) via Colab T4.
- **`fishaudio/fish-speech`** (`s1-mini`, ~33.7k stars) — Mendukung tag emosi `[excited]`, `[whisper]`, bobot **CC-BY-NC-SA-4.0**.
- **Wajib Verifikasi Audio**: Setiap audio hasil generasi WAJIB didengarkan lewat `read_file` sebelum dirender ke video final.
