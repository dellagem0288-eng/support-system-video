# Support System - Remotion 9:16 Video Project (Android Ready)

Logo `public/logo.jpg` sudah langsung disertakan di dalam paket ZIP ini!

## Cara Upload & Render Termudah dari HP Android (Tanpa Ekstrak Satu-Satu)

Karena pemilih file browser Android tidak bisa mengunggah folder bertingkat (termasuk folder tersembunyi `.github/`), gunakan fitur **GitHub Codespaces** gratis langsung dari Chrome Android:

1. Buka **Chrome** di Android, login ke `https://github.com`, lalu buat Repository baru bernama `support-system-video` (centang **Add a README file**, klik **Create repository**).
2. Di halaman repository tersebut, aktifkan **Situs Desktop** di menu titik tiga Chrome.
3. Ketuk tombol hijau **`<> Code`** -> pilih tab **`Codespaces`** -> ketuk **`Create codespace on main`**.
4. Tunggu sekitar 20 detik hingga tampilan editor terbuka di browser HP.
5. Di daftar file sebelah kiri, tekan agak lama (atau klik kanan) area kosong -> pilih **`Upload...`** -> pilih file **`support-system-remotion.zip`** ini langsung (tidak perlu diekstrak dulu di HP!).
6. Di panel **Terminal** bagian bawah Codespaces, jalankan 1 baris perintah ini untuk mengekstrak semua file dan menyimpannya ke GitHub:

```bash
unzip -o support-system-remotion.zip && rm support-system-remotion.zip && git add -A && git commit -m "Setup Remotion 9:16 project" && git push
```

7. Selesai! Sekarang Anda bisa menutup Codespaces, buka aplikasi **GitHub Mobile** -> masuk ke tab **Actions** -> pilih **Render Remotion ke Google Drive** -> ketuk **Run workflow**.
8. Untuk menghubungkan hasil MP4 otomatis ke Google Drive, buka file `google-apps-script/Code.gs` dan ikuti 3 baris petunjuk di bagian atasnya.
