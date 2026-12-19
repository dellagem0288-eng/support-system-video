---
name: gravity-reference-editor
description: >-
  Master workflow Video Reference Editing (meniru persis gaya editing Video 1
  ke Video 2 tanpa mengubah konteks/identitas pembicara Video 2) dan produksi
  Video Karakter AI Kustom Konsisten + Motion B-Roll Dark Glassmorphism (10–15
  adegan, Zoom In/Out bergantian, caption highlight #3B82F6). Gunakan saat Bos
  minta "tiru gaya video ini", "edit video saya ikut referensi ini", "video
  karakter AI konsisten", "kartu B-Roll glassmorphism", atau menyebut master
  prompt editing referensi.
---

# GRAVITY Reference Editor & Custom AI Character B-Roll Skill

Skill ini menggabungkan tiga alur profesional dari modul Google Drive Bos menjadi satu pipeline terpadu di `E:\GRAVITY`:
1. **Mode A — Video Reference Editing** (`Video 1 Referensi Gaya` → terapkan ke `Video 2 Utama`).
2. **Mode B — Karakter AI Kustom Konsisten + Motion B-Roll Dark Glassmorphism** (`VO 1.0x` → `1 Character Sheet` → `10–15 Klip Flow / Gambar` → `Remotion B-Roll Grid & Auto-Captions`). Mendukung baik model fotorealistik maupun gaya *Dark Glow Vector* ala Gemini Argon (`TUTORIAL CEPAT 2` & `TUTORIAL 1 4 ARGON`).
3. **Mode C — Talking Head dari 1 Foto Mati (`Google Flow`) + Tipografi Editorial Referensi (`Videotrix Style`)** (`1 foto wajah` → `klip berbicara di Flow` → `overlay tipografi Inter + Noto Serif Display Italic di Remotion`).

Lihat rujukan pendukung di folder skill ini:
- [references/glassmorphism-presets.md](references/glassmorphism-presets.md) — spesifikasi tipografi, warna `#3B82F6` + dark glass, kartu B-Roll hemat CPU (tanpa `backdrop-filter`), & ritme transisi.
- [references/niche-50-playbook.md](references/niche-50-playbook.md) — katalog 50 niche konten + hook cerita + konsep karakter & kartu B-Roll.

---

## Mode A: Video Reference Editing (Video 1 → Video 2)

### 1. Ekstrak & Analisis Video 1 (Master Reference)
Jangan menebak gaya Video 1 tanpa melihat langsung:
1. Cek metadata Video 1 via `ffprobe`, lalu ekstrak **6–10 frame representatif** + audio-nya ke `E:\GRAVITY\temp\ref_edit\`:
   ```powershell
   $out = "E:\GRAVITY\temp\ref_edit"
   New-Item -ItemType Directory -Force -Path $out | Out-Null
   ffprobe -v error -show_entries format=duration -show_entries stream=width,height,r_frame_rate -of json "<video1>"
   for ($i = 1; $i -le 8; $i++) { ... ffmpeg -ss <t> -i "<video1>" -frames:v 1 -q:v 3 "$out\ref_0$i.jpg" }
   ffmpeg -y -v error -i "<video1>" -vn -acodec libmp3lame -b:a 128k "$out\ref_audio.mp3"
   ```
2. Buka semua frame & audio memakai `read_file`, lalu catat 11 parameter Video 1:
   - Gaya visual umum & palet warna latar.
   - Font, ukuran, ketebalan, kapitalisasi, dan hierarki teks.
   - Warna kata biasa vs kata kunci (*highlight*) dan bayangan/stroke.
   - Posisi teks (tengah/bawah/atas) & margin aman UI.
   - Animasi masuk/keluar teks (pop, slide, scale) & *timing* terhadap ucapan.
   - Bentuk B-Roll, kartu data/grafik, ikon, dan elemen dekoratif.
   - Gaya transisi antar-kalimat & antar-adegan (*zoom pull-in*, *whip pan*, *slide push*).
   - Pergerakan kamera (*zoom in / zoom out / framing*) & tempo pergantian visual.

### 2. Kunci Timing Audio Video 2 (Main Video)
1. Ekstrak audio Video 2 (atau gunakan VO baru bila memang video berbasis VO) lalu transkrip presisi kata-per-kata via `faster-whisper`:
   ```powershell
   & 'E:\GRAVITY\.venv\Scripts\python.exe' 'E:\GRAVITY\engine\transcriber.py' --file "<video2_audio>" --model base --lang id --out "$out\v2_words.json"
   ```
2. **Aturan Wajib Video 2**:
   - **JANGAN** mengubah konteks, makna, dialog, atau informasi asli Video 2.
   - **JANGAN** menyalin isi pembicaraan Video 1 ke Video 2.
   - **JANGAN** membuang bagian pembicaraan penting Video 2.
   - Pertahankan identitas pembicara Video 2 dan jangan memaksakan efek yang bertabrakan dengan konteks ucapan.

### 3. Terapkan & Render di Remotion (`E:\GRAVITY\studio`)
- Rakit Video 2 di Remotion (`CinemaHybridReel` atau komposisi khusus turunan gaya Video 1), sinkronkan *highlight* tipografi + kartu B-Roll tepat di kata kunci `v2_words.json`, gunakan `--concurrency=2`, normalkan audio ke `-14 LUFS`, sertakan watermark koin emas 3D **Support System** (kecuali Bos minta tanpa watermark), dan simpan dengan versioning baru (`_01`, `_02`, dst.).
- Ekstrak minimal 6 frame QA dari hasil render + cek via `read_file` sebelum diserahkan ke Bos.

---

## Mode B: Karakter AI Kustom Konsisten + Motion B-Roll

### Alur 5 Langkah (Mengunci Konsistensi Karakter)
1. **Naskah & Voice Over Natural (30–60 detik)**:
   - Buat alur dengan *hook* 1,5 detik pertama yang kuat (`storytelling`, `fakta mengejutkan`, atau pertanyaan pancingan — rujuk `references/niche-50-playbook.md`).
   - Buat audio VO 1.0x alami via `E:\GRAVITY\engine\tts_natural.py` (Gemini `Aoede` / `voxcpm`) lalu transkrip timestamp kata dengan `transcriber.py`.
2. **Pecah Menjadi 10–15 Adegan Visual Beragam**:
   - Setiap kalimat/klausa WAJIB punya aksi karakter dan lokasi berbeda (jangan monoton/berulang).
   - Atur ritme kamera bergantian: **Scene Ganjil (1, 3, 5, ...)** = *Zoom In*; **Scene Genap (2, 4, 6, ...)** = *Zoom Out*.
3. **Buat 1 Gambar Karakter Utama (*Character Sheet*) — Jalur Gratis**:
   - Gunakan subagent `image-generator` untuk membuat **1 gambar dasar karakter** (wajah/helm/kostum terkunci jelas) sebagai *Consistent Character Keyframe*, cek hasilnya dengan `read_file`.
4. **Hidupkan Adegan (Wajib Hemat Kredit!)**:
   - **Jalur Gratis (Default / Draft)**: Generate variasi gambar adegan memakai `image-generator` (mengunci karakter dari *Character Sheet*) lalu beri gerakan kamera halus *Zoom In / Zoom Out* + B-Roll di **Remotion**.
   - **Jalur Google Flow (1 Akun Ultra + 3 Akun Pro Milik Bos)**: Jika Bos menghendaki klip video gerak penuh dari Google Flow, matangkan dulu naskah + *Character Sheet* + daftar prompt siap pakai, lalu gunakan mode **Ingredients / Reference Image** di `labs.google/fx/tools/flow` dengan *Camera Control* Zoom In (ganjil) / Zoom Out (genap). Prioritaskan akun **Gemini Ultra** (`<YOUR_FLOW_ULTRA_EMAIL>`) untuk batch penuh 10–15 klip atau rotasi ke 3 akun Pro (`<YOUR_FLOW_PRO_EMAIL_1>`, `<YOUR_FLOW_PRO_EMAIL_2>`, `<YOUR_FLOW_PRO_EMAIL_3>`) merujuk skill `gravity-flow-pika`.
5. **Finishing Motion Graphics, Caption & B-Roll Glassmorphism**:
   - Gabungkan klip 10–15 adegan + VO + transisi cepat `0.2s` (*Pull In / Whip Pan* + `whoosh.mp3` volume rendah `0.07–0.09`).
   - Pasang **Auto Captions** font tebal (`Montserrat Bold / Inter Bold`), kata biasa `#FFFFFF`, kata kunci `#3B82F6` (Biru Menyala) atau `#FFD60A` (Emas). Untuk varian *Dark Glow Vector* ala Gemini Argon (`TUTORIAL CEPAT 2`), taruh badge pill `01 • NAMA ADEGAN` di atas tengah dan teks headline kontras (mis. satu kata kecil putih + satu kata besar bercahaya) di bagian atas di atas ilustrasi karakter.
   - Tampilkan **Kartu Animasi B-Roll Dark Glassmorphism** (kurva naik, grafik bar, progress bar `%`, metrik 3 kolom, atau checklist pill) bertekstur **grid halus 1px** (`references/glassmorphism-presets.md`) di area tengah/bawah saat narator menyebut data/poin penting, plus watermark koin emas 3D **Support System**.

---

## Mode C: Talking Head dari 1 Foto → Video Berbicara (`Videotrix Editorial Style`)

Alur ini mengadaptasi langsung pelajaran `Tutorial Talking head gemini.mov` tanpa memerlukan perekaman kamera ulang:
1. **Naskah Pendek Ber-Hook Kuat (15–30 detik)**:
   - Buka dengan hook 0–3 detik yang langsung menghentikan scroll (*"Stop scrolling!..."*) diikuti isi singkat dan CTA jelas.
   - Siapkan prompt emosi suara (`Female/Male, Indonesian language, Excited / Engaging / Friendly`) bila dialog dibangkitkan langsung di Flow, atau rekam VO terpisah via `tts_natural.py` (`gemini` / `voxcpm`).
2. **Hidupkan 1 Foto Mati di Google Flow (`<YOUR_FLOW_ULTRA_EMAIL>` Ultra / Pro)**:
   - Gunakan **1 foto potret wajah** sebagai input referensi di Google Flow (`labs.google/fx/tools/flow`) agar subjek berbicara natural lengkap dengan gerakan tangan & ekspresi wajah mengikuti naskah (hasilkan klip MP4 tanpa teks/clean feed).
3. **Terapkan Gaya Editorial Referensi (`Videotrix Style`) di Remotion**:
   - Pastikan wajah & gerak tangan pembicara **tetap utuh dan bebas dari kotak teks berat**.
   - Padukan **Tipografi Hierarki Kontras**: kata pengantar memakai *Sans-Serif geometris* kecil bersih (`Inter Regular/Medium`, putih), sedangkan kata kunci utama memakai *Editorial Serif Bold Italic* (`Noto Serif Display` / `Cormorant Garamond`, besar `42–52 * s`) dengan *radial text-shadow glow* warna aksen (hijau zamrud `#22C55E`, biru elektrik `#3B82F6`, atau emas `#FFD60A`).
   - Pasang watermark koin emas 3D **Support System**, normalkan audio `-14 LUFS`, lalu cek 6 frame QA + audio via `read_file`.
