---
name: laravel-migration
description: "Menyusun struktur database, tipe data kolom, indeks, dan mekanisme rollback secara terprogram."
---

# Laravel Migration Skills

## Key Concepts
* **Blueprint Schema:** Menggunakan class `Blueprint` untuk mendefinisikan tabel dan kolom di dalam database.
* **Column Types:** Implementasi berbagai tipe data seperti `string`, `text`, `integer`, `bigInteger`, `boolean`, `decimal`, `date`, dan `json`.
* **Database Constraints:** Menentukan aturan data menggunakan `nullable()`, `unique()`, `default()`, `unsigned()`, dan `charset()`.
* **Foreign Key Relations:** Menghubungkan antar tabel menggunakan `foreignId()`, `constrained()`, `onUpdate('cascade')`, dan `onDelete('cascade')`.
* **Schema Operations:** Kemampuan untuk melakukan `rename()`, `dropIfExists()`, atau `table()` untuk memodifikasi tabel yang sudah ada.

## Commands
```bash
# Membuat file migrasi baru untuk tabel spesifik
php artisan make:migration create_products_table

# Menjalankan seluruh migrasi yang belum tereksekusi
php artisan migrate

# Membatalkan batch migrasi terakhir
php artisan migrate:rollback

# Menghapus semua tabel dan menjalankan ulang semua migrasi
php artisan migrate:fresh