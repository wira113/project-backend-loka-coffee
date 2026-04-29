---
name: save-context
description: "Merangkum percakapan saat ini dan menyimpannya ke folder tersembunyi .agent_context"
---
# Save Context
## Instruksi untuk Agent
Ketika pengguna menjalankan `/save-context`, kamu WAJIB mengikuti langkah berikut secara berurutan:
1. **Persiapan Workspace (KRITIS):**
   - Cek apakah folder `.agent_context/` ada di root proyek. Jika tidak, buat foldernya.
   - Cek file `.gitignore` di root. Jika `.agent_context/` belum ada di dalamnya, tambahkan ke baris paling bawah.
2. **Draft Rangkuman:** Baca riwayat percakapan. Buat rangkuman berformat Markdown yang berisi: Tanggal & Waktu, File yang Diubah, Keputusan Penting, dan Langkah Selanjutnya.
3. **Simpan File (KRITIS):** Gunakan *file-writing tool* untuk menyimpan teks rangkuman tersebut ke `.agent_context/context-YYYY-MM-DD-HHMM.md`. Dilarang keras hanya membuat file kosong.
4. **Konfirmasi:** Berikan pesan di chat bahwa file berhasil disimpan, `.gitignore` telah diperbarui (jika iya), beserta ringkasan singkatnya.