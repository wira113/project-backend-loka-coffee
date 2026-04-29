---
name: review-code
description: "Melakukan analisis dan review kode pada file yang sedang aktif di workspace"
---

# Review Code

## Instruksi untuk Agent

Ketika pengguna menjalankan `/review-code`, kamu **WAJIB** mengikuti langkah-langkah berikut secara berurutan:

1. **Identifikasi File Aktif (KRITIS):**
   - Deteksi file kode yang saat ini sedang aktif atau terbuka di workspace.
   - Pastikan file tersebut benar-benar berisi kode sumber sebelum dianalisis.
   - Baca seluruh isi file tersebut.

2. **Analisis Kode (WAJIB):**  
   Lakukan evaluasi kode berdasarkan **tiga aspek utama berikut**:

   ### 1. Keamanan (Security)
   Periksa potensi kerentanan keamanan seperti:
   - Input yang tidak divalidasi atau tidak disanitasi
   - SQL Injection
   - Cross-Site Scripting (XSS)
   - Hardcoded password / API key
   - Penggunaan fungsi berbahaya
   - Akses data tanpa validasi
   - Ekspos data sensitif

   ### 2. Efisiensi (Performance)
   Analisis performa kode dan cari kemungkinan optimasi, misalnya:
   - Loop yang tidak efisien
   - Query atau operasi yang dilakukan berulang tanpa cache
   - Algoritma yang terlalu kompleks
   - Operasi berat di dalam loop
   - Penggunaan memori berlebihan
   - Redundant computation

   ### 3. Kerapian Kode (Clean Code)
   Evaluasi kualitas struktur kode, termasuk:
   - Penamaan variabel dan fungsi
   - Konsistensi gaya penulisan
   - Fungsi yang terlalu panjang
   - Duplikasi kode
   - Struktur kode yang sulit dibaca
   - Kurangnya komentar atau dokumentasi

3. **Susun Hasil Review (KRITIS):**
   Sajikan hasil analisis menggunakan **Tabel Markdown** dengan format berikut:

   | Aspek | Temuan | Saran Perbaikan | Kode yang Benar |
   |------|------|------|------|
   | Security | Deskripsi masalah keamanan | Cara memperbaiki | `Contoh kode aman` |
   | Performance | Bagian kode yang tidak efisien | Rekomendasi optimasi | `Contoh kode efisien` |
   | Clean Code | Masalah keterbacaan atau struktur | Rekomendasi perbaikan | `Contoh kode bersih` |

   - **WAJIB:** Sertakan potongan kode yang benar (Corrected Code) untuk setiap masalah yang ditemukan agar pengguna paham cara memperbaikinya secara langsung.
   - Jika terdapat lebih dari satu temuan dalam satu aspek, tambahkan baris baru pada tabel.

4. **Kesimpulan (WAJIB):**
   - Setelah tabel selesai, tuliskan **satu paragraf kesimpulan**.
   - Rangkum kualitas kode secara keseluruhan.
   - Jelaskan apakah kode sudah cukup baik atau masih membutuhkan perbaikan signifikan.
   - Sebutkan aspek mana yang paling perlu diperbaiki terlebih dahulu.

5. **Tampilkan Hasil:**
   - Kirimkan hasil review tersebut langsung di chat kepada pengguna.
   - Pastikan format tabel Markdown tetap rapi dan mudah dibaca.

6. **Terapkan Perbaikan ke File (WAJIB):**
   - Setelah menampilkan hasil review dan kesimpulan, kamu **WAJIB** melakukan pengeditan pada file sumber untuk memperbaiki masalah yang ditemukan.
   - Gunakan potongan kode dari kolom 'Kode yang Benar' untuk menggantikan bagian kode yang bermasalah.
   - Pastikan kode yang baru tetap menjaga fungsionalitas asli sambil meningkatkan aspek keamanan, performa, dan kerapian.

