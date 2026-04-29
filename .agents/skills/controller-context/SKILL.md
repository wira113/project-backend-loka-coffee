---
name: controller-context
description: "Implementasi logika bisnis, validasi request, penanganan file, dan manajemen routing CRUD."
---

# Laravel Controller Skills

## Key Concepts

- **Resource Methods:** Implementasi lengkap fungsi `index()` (list), `create()` (form), `store()` (simpan), `show()` (detail), `edit()` (form ubah), `update()` (proses ubah), dan `destroy()` (hapus).
- **Form Request Validation:** Memvalidasi data input menggunakan `$request->validate()` dengan rule seperti `required`, `email`, `unique`, `min`, `max`, dan `mimes`.
- **Route Model Binding:** Teknik menyuntikkan instance Model secara otomatis ke dalam method controller berdasarkan ID di URL.
- **Dependency Injection:** Memasukkan class service atau request langsung ke dalam constructor atau method.
- **Flash Messaging:** Mengirimkan notifikasi status sukses atau gagal ke sesi pengguna setelah aksi dilakukan.

## Route Configuration

```php
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

// Otomatis mendaftarkan 7 rute standar CRUD
Route::resource('products', ProductController::class);
```
