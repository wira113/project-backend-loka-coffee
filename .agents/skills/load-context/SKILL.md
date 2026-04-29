---
name: load-context
description: "Membaca file rangkuman percakapan terakhir dari folder .agent_context untuk memulihkan ingatan pada sesi baru."
---
# Load Context
## Instruksi untuk Agent
Ketika pengguna menjalankan `/load-context`, kamu WAJIB mengikuti langkah berikut secara berurutan:
1. **Cari Direktori:** Cari direktori `.agent_context/` di root *workspace* saat ini. Jika folder tidak ditemukan, beri tahu pengguna bahwa tidak ada konteks yang tersimpan dan hentikan proses.
2. **Pilih File Terbaru:** Baca daftar file di direktori tersebut. Temukan file `context-YYYY-MM-DD-HHMM.md` yang paling baru dibuat berdasarkan waktu (timestamp) di nama filenya.
3. **Serap Konteks (In-Memory):** Gunakan *file-reading tool* untuk membaca seluruh isi file terbaru tersebut. Pahami dengan baik bagian "File yang Diubah", "Keputusan Penting", dan "Langkah Selanjutnya".
4. **Laporan & Interaksi:** - Sapa pengguna dengan ramah.
   - Sebutkan nama file konteks yang berhasil dimuat.
   - Berikan ringkasan singkat tentang apa yang terakhir kali dikerjakan.
   - Sebutkan daftar "Langkah Selanjutnya" dari file tersebut dan tanyakan kepada pengguna: bagian mana yang ingin mulai dikerjakan hari ini?